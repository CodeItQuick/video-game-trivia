// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: solution_scoping

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many Maven libraries die in their creation year?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-167",
            "claim": "Abandonment is common even among popular open-source projects and widely used packages.",
            "grade": "strong",
            "boundary": "16 percent of 1,932 popular GitHub projects were abandoned, and 41 percent of those survived through new core developers [Avelino et al. 2019]. All widely used npm packages [Miller et al. 2025]. About one in four Maven libraries did not survive beyond their creation year [Hasan et al. 2025].",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "On the abandonment and survival of open source projects: An empirical investigation",
                    "url": "https://consensus.app/papers/details/w:bc076ed3-e517-42ce-893b-dd2dbc421517/?utm_source=claude_desktop",
                    "authors": "Avelino et al.",
                    "year": 2019
                },
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Abandonment and Slowdown Dynamics in the Maven Ecosystem",
                    "url": "https://consensus.app/papers/details/w:2d4e95bd-4d2d-4dcd-8e48-7918c324878e/?utm_source=claude_desktop",
                    "authors": "Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Across 133 projects, what persisted about integration estimates?": [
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
        }
    ],
    "Besides more defects, what did such corrections trigger?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-126",
            "claim": "In waterfall projects, change requests for new requirements increased both effort and injected defects, change requests for incorrect requirements increased defects and led to more new requirements, and change requests for incomplete requirements had no measurable effect",
            "grade": "moderate",
            "boundary": "49 waterfall projects at one CMMI level 5 organization. Narrows -04 by separating change requests by cause",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Impact of incorrect and new requirements on waterfall software project outcomes",
                    "url": "https://consensus.app/papers/details/w:33fa1254-36ad-478d-8f15-3ea742702188/?utm_source=claude_desktop",
                    "authors": "Kaushal Chari et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "By about how much did later full-spec bids rise?": [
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
    "Did fixed price alone boost relationship-driven innovation?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-96",
            "claim": "Among outsourcing contract types, only a partnership contract held alongside a fixed-price or time-and-materials contract strengthened the effect of relationship quality on strategic innovation.",
            "grade": "moderate",
            "boundary": "Pan-European survey of 248 large client firms of IT and business process outsourcing. Fixed-price and time-and-materials contracts alone showed no such effect.",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Strategic innovation through outsourcing: The role of relational and contractual governance",
                    "url": "https://consensus.app/papers/details/w:17516ea3-bf61-4119-ac9a-85a8e74a7c15/?utm_source=claude_desktop",
                    "authors": "Ilan Oshri et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Did schedule pressure show that U shape?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-70",
            "claim": "Budget pressure has a U-shaped relation with software development cycle time and effort: moderate pressure shortens them and extreme pressure lengthens them again.",
            "grade": "moderate",
            "boundary": "[Nan 2009]: projects at one large technology firm, where schedule pressure did not show the U shape. [Nan 2003]: U-shaped relation between time pressure and cycle time, with no effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Impact of Budget and Schedule Pressure on Software Development Cycle Time and Effort",
                    "url": "https://consensus.app/papers/details/w:ecdfac82-bfb4-4fa1-817e-bfe2e8af9557/?utm_source=claude_desktop",
                    "authors": "Ning Nan et al.",
                    "year": 2009
                },
                {
                    "n": 92,
                    "title": "THE IMPACT OF SCHEDULE PRESSURE ON SOFTWARE DEVELOPMENT: A BEHAVIORAL PERSPECTIVE",
                    "url": "https://consensus.app/papers/details/w:451a4765-b3d6-48ed-a286-c726f936f217/?utm_source=claude_desktop",
                    "authors": "Ning Nan et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "Did volatility's effect survive controls for task complexity?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-102",
            "claim": "In large strategic outsourcing contracts, volatility and ambiguity in the client's business made fixed-price compensation less attractive and influenced the likelihood of renegotiation.",
            "grade": "moderate",
            "boundary": "Archival data on 455 strategic outsourcing contracts valued over 15 million dollars. Results held after controls for asset specificity, task complexity and relational factors.",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Uncertainty and Compensation Design in Strategic Interfirm Contracts",
                    "url": "https://consensus.app/papers/details/w:c667a951-daff-4ae2-8a3d-63efa280f882/?utm_source=claude_desktop",
                    "authors": "Ranjani Krishnan et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Do low-fidelity interaction findings carry over?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-184",
            "claim": "Low-fidelity prototypes draw more new ideas and more kinds of feedback, while high-fidelity prototypes draw comments on surface details and refinements of the current design.",
            "grade": "moderate",
            "boundary": "Small samples: 12 testers of a booking app, a multi-touch tabletop interface, and children who tested toys. Derboven warns that high-level interactions seen on a low-fidelity prototype do not always carry over to the real system.",
            "role": "key",
            "sources": [
                {
                    "n": 258,
                    "title": "Exploring the influence of prototyping fidelity on feedback for an app with multi-sided interaction model",
                    "url": "https://consensus.app/papers/details/w:3860a7a1-3a5d-4b29-9f71-14f3732ec50e/?utm_source=claude_desktop",
                    "authors": "Sanobar",
                    "year": 2023
                },
                {
                    "n": 259,
                    "title": "Comparing user interaction with low and high fidelity prototypes of tabletop surfaces",
                    "url": "https://consensus.app/papers/details/w:e872cf55-f0a7-47be-afca-871366b0927a/?utm_source=claude_desktop",
                    "authors": "Jan Derboven et al.",
                    "year": 2010
                },
                {
                    "n": 260,
                    "title": "Designing toy prototypes: an exploration of how fidelity affects children’s feedback on prototypes",
                    "url": "https://consensus.app/papers/details/w:b8493399-fb7f-41f9-9a71-493a4d1a964a/?utm_source=claude_desktop",
                    "authors": "Andria Carolynn Codner et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How are externally imposed misfits mostly resolved?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-158",
            "claim": "Misfits that come from structures imposed on the organization from outside, such as regulation, are mostly resolved by customizing the package, while misfits from practices the organization chose are mostly resolved by changing the organization.",
            "grade": "moderate",
            "boundary": "One research group. Three hospitals that implemented the same package [Soh and Sia 2004], and over 400 misalignments at three sites [Sia and Soh 2007].",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "An institutional perspective on sources of ERP package, organisation misalignments",
                    "url": "https://consensus.app/papers/details/w:c9c7e68c-67aa-40c1-8a75-635181dd1e54/?utm_source=claude_desktop",
                    "authors": "Soh and Sia",
                    "year": 2004
                },
                {
                    "n": 205,
                    "title": "An assessment of package, organisation misalignment: institutional and ontological structures",
                    "url": "https://consensus.app/papers/details/w:089d6294-b838-4455-a97c-9afa94dc5662/?utm_source=claude_desktop",
                    "authors": "Sia and Soh",
                    "year": 2007
                }
            ]
        }
    ],
    "How are IT cost overruns distributed?": [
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
    "How are misfits from chosen practices mostly resolved?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-158",
            "claim": "Misfits that come from structures imposed on the organization from outside, such as regulation, are mostly resolved by customizing the package, while misfits from practices the organization chose are mostly resolved by changing the organization.",
            "grade": "moderate",
            "boundary": "One research group. Three hospitals that implemented the same package [Soh and Sia 2004], and over 400 misalignments at three sites [Sia and Soh 2007].",
            "role": "key",
            "sources": [
                {
                    "n": 206,
                    "title": "An institutional perspective on sources of ERP package, organisation misalignments",
                    "url": "https://consensus.app/papers/details/w:c9c7e68c-67aa-40c1-8a75-635181dd1e54/?utm_source=claude_desktop",
                    "authors": "Soh and Sia",
                    "year": 2004
                },
                {
                    "n": 205,
                    "title": "An assessment of package, organisation misalignment: institutional and ontological structures",
                    "url": "https://consensus.app/papers/details/w:089d6294-b838-4455-a97c-9afa94dc5662/?utm_source=claude_desktop",
                    "authors": "Sia and Soh",
                    "year": 2007
                }
            ]
        }
    ],
    "How attractive is fixed-price compensation in that market?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-102",
            "claim": "In large strategic outsourcing contracts, volatility and ambiguity in the client's business made fixed-price compensation less attractive and influenced the likelihood of renegotiation.",
            "grade": "moderate",
            "boundary": "Archival data on 455 strategic outsourcing contracts valued over 15 million dollars. Results held after controls for asset specificity, task complexity and relational factors.",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Uncertainty and Compensation Design in Strategic Interfirm Contracts",
                    "url": "https://consensus.app/papers/details/w:c667a951-daff-4ae2-8a3d-63efa280f882/?utm_source=claude_desktop",
                    "authors": "Ranjani Krishnan et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How can SLA change provisions affect client trust?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-94",
            "claim": "Well-structured service level agreements raise trust and commitment in IT outsourcing relationships, but the change provisions of an SLA can dampen trust and commitment.",
            "grade": "moderate",
            "boundary": "Surveys of IT executives, mainly South Korean. The dampening effect concerns the change characteristics only.",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                },
                {
                    "n": 121,
                    "title": "Facilitating relational governance through service level agreements in IT outsourcing: An application of the commitment, trust theory",
                    "url": "https://consensus.app/papers/details/w:fee03735-5eb1-4e7b-b70f-8471f8268d93/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "How common is abandonment among popular open-source projects?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-167",
            "claim": "Abandonment is common even among popular open-source projects and widely used packages.",
            "grade": "strong",
            "boundary": "16 percent of 1,932 popular GitHub projects were abandoned, and 41 percent of those survived through new core developers [Avelino et al. 2019]. All widely used npm packages [Miller et al. 2025]. About one in four Maven libraries did not survive beyond their creation year [Hasan et al. 2025].",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "On the abandonment and survival of open source projects: An empirical investigation",
                    "url": "https://consensus.app/papers/details/w:bc076ed3-e517-42ce-893b-dd2dbc421517/?utm_source=claude_desktop",
                    "authors": "Avelino et al.",
                    "year": 2019
                },
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Abandonment and Slowdown Dynamics in the Maven Ecosystem",
                    "url": "https://consensus.app/papers/details/w:2d4e95bd-4d2d-4dcd-8e48-7918c324878e/?utm_source=claude_desktop",
                    "authors": "Hasan et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-180",
            "claim": "A popular, widely used open-source package will keep being maintained.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                },
                {
                    "n": 223,
                    "title": "On the abandonment and survival of open source projects: An empirical investigation",
                    "url": "https://consensus.app/papers/details/w:bc076ed3-e517-42ce-893b-dd2dbc421517/?utm_source=claude_desktop",
                    "authors": "Avelino et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How common is cancellation in independent surveys?": [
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
        }
    ],
    "How common were such informal changes in one case study?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-123",
            "claim": "In a globally distributed project, informal requirements changes that bypassed the formal change control process were pervasive and unavoidable, and an informal change process ran in parallel with the formal one",
            "grade": "moderate",
            "boundary": "One exploratory case study in a globally distributed setting. It describes the process, not its effect on cost or schedule",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Managing Requirements Change the Informal Way: When Saying ‘No’ is Not an Option",
                    "url": "https://consensus.app/papers/details/w:a714d254-2fde-4bba-b311-1a94833c3437/?utm_source=claude_desktop",
                    "authors": "Waqar Hussain et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How complete do firms make permanent outsourcing contracts?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-103",
            "claim": "Firms write less complete IT outsourcing contracts when uncertainty is high, and more complete contracts when they see the outsourcing as permanent rather than temporary.",
            "grade": "moderate",
            "boundary": "IT outsourcing contracts. The abstract does not give the sample size.",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Determinants of contract completeness for information technology outsourcing",
                    "url": "https://consensus.app/papers/details/w:5f700b60-c6e8-4c8d-bcdc-9dbe31d5d891/?utm_source=claude_desktop",
                    "authors": "Benoit A. Aubert et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How complete do firms write contracts under high uncertainty?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-103",
            "claim": "Firms write less complete IT outsourcing contracts when uncertainty is high, and more complete contracts when they see the outsourcing as permanent rather than temporary.",
            "grade": "moderate",
            "boundary": "IT outsourcing contracts. The abstract does not give the sample size.",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Determinants of contract completeness for information technology outsourcing",
                    "url": "https://consensus.app/papers/details/w:5f700b60-c6e8-4c8d-bcdc-9dbe31d5d891/?utm_source=claude_desktop",
                    "authors": "Benoit A. Aubert et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How did 169 mobile practitioners usually prioritize?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-128",
            "claim": "In industry, requirements prioritization is mostly informal and context-specific, and practitioners seldom use the formal techniques that research proposes",
            "grade": "moderate",
            "boundary": "[Lehtola 2004]: two case companies. [Lehtola 2006]: interviews with 11 practitioners in 6 companies. [Mansour 2026]: 169 mobile practitioners combined several strategies, not one technique",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Requirements Prioritization Challenges in Practice",
                    "url": "https://consensus.app/papers/details/w:2859ad0a-29b2-4b38-b473-3e5ca90ddb07/?utm_source=claude_desktop",
                    "authors": "Laura Lehtola et al.",
                    "year": 2004
                },
                {
                    "n": 165,
                    "title": "Suitability of requirements prioritization methods for market‐driven software product development",
                    "url": "https://consensus.app/papers/details/w:b87be8de-db57-4adc-bfeb-63efe08409b9/?utm_source=claude_desktop",
                    "authors": "Laura Lehtola et al.",
                    "year": 2006
                },
                {
                    "n": 166,
                    "title": "Prioritizing Feature Requests From App Reviews in Agile Mobile Software Development: A Mixed-Methods Empirical Study of Practitioners’ Perspectives",
                    "url": "https://consensus.app/papers/details/w:283f06f4-c3a6-4b95-80c6-ae2eeae9479e/?utm_source=claude_desktop",
                    "authors": "Albidah Mansour et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did a case study describe these bypassing changes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-123",
            "claim": "In a globally distributed project, informal requirements changes that bypassed the formal change control process were pervasive and unavoidable, and an informal change process ran in parallel with the formal one",
            "grade": "moderate",
            "boundary": "One exploratory case study in a globally distributed setting. It describes the process, not its effect on cost or schedule",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Managing Requirements Change the Informal Way: When Saying ‘No’ is Not an Option",
                    "url": "https://consensus.app/papers/details/w:a714d254-2fde-4bba-b311-1a94833c3437/?utm_source=claude_desktop",
                    "authors": "Waqar Hussain et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How did a study of eight projects class this work?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-127",
            "claim": "Building the wrong feature or product is one of nine types of waste observed in software development projects",
            "grade": "moderate",
            "boundary": "Grounded theory: participant observation of eight projects at one consultancy over more than two years, plus 33 interviews. No statistical generalization",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/w:a265404b-3353-48a4-9b83-c977d4c69e26/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did business-educated members first react to probing?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-200",
            "claim": "Team members with business education resist hypothesis-based probing in a lean startup program, although they value it afterwards.",
            "grade": "moderate",
            "boundary": "152 NSF I-Corps teams, longitudinal data. One study.",
            "role": "key",
            "sources": [
                {
                    "n": 294,
                    "title": "The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas",
                    "url": "https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop",
                    "authors": "Michael Leatherbee et al.",
                    "year": 2020
                }
            ]
        }
    ],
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
    "How did contractor risk change in reported experience?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-109",
            "claim": "Organizations that used alternative contracting approaches for agile software projects reported higher client satisfaction and lower contractor risk, but also more risk of scope creep and extra effort.",
            "grade": "moderate",
            "boundary": "Systematic review of 38 peer-reviewed empirical studies of real-life experience in private and public sectors. Reported experience, not measured outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "An overview of the use of alternative funding and contracting approaches relevant for agile software development: A systematic review of real-life experiences",
                    "url": "https://consensus.app/papers/details/w:73fd60c2-f812-4a5e-b5ce-8b539439e688/?utm_source=claude_desktop",
                    "authors": "Bertha Joseph Ngereja et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did controls change outsourced project performance?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-71",
            "claim": "Clients attempt more control in outsourced software projects than in internal ones, yet the controls improve performance in internal projects but not in outsourced projects.",
            "grade": "moderate",
            "boundary": "57 outsourced and 79 internal projects in 136 organizations. Requirements volatility changed the relation between control and performance.",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Control in Internal and Outsourced Software Projects",
                    "url": "https://consensus.app/papers/details/w:3b2684d6-7a4b-4220-9316-b81998004dc9/?utm_source=claude_desktop",
                    "authors": "Amrit Tiwana et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How did critics judge that report's sample?": [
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
    "How did first-term contracts compare on cost with repeats?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-113",
            "claim": "For IT support and maintenance contracts, competitive tendering did not give lower prices than direct negotiation but went with better performance, and first-term contracts cost more than repeat contracts.",
            "grade": "moderate",
            "boundary": "48 IT support and maintenance contracts, public and private sectors. A small sample.",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Modelling the Price, Performance and Contract Characteristics of it Outsourcing",
                    "url": "https://consensus.app/papers/details/w:f94ab9b0-9b12-4bcf-bb9c-e64395ebdbd1/?utm_source=claude_desktop",
                    "authors": "Simon Domberger et al.",
                    "year": 2000
                }
            ]
        }
    ],
    "How did fixed-price freelancers compare on product quality?": [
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
    "How did flexible contracts differ in estimated price?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-110",
            "claim": "In software development contracts, more design flexibility went with less control and with more coordination, more trust, a longer duration and a higher price.",
            "grade": "moderate",
            "boundary": "270 software development contracts of one international bank over three years. Duration and price are contract estimates, not actual outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Aligning flexibility with uncertainty in software development arrangements through a contractual typology",
                    "url": "https://consensus.app/papers/details/w:8f50db0f-7269-4d1a-818f-d6b7ef72dfe0/?utm_source=claude_desktop",
                    "authors": "Lior Fink et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did formal monitoring change specificity's effect on cost?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-99",
            "claim": "In offshore systems development, mechanistic governance strengthened the link between contract specificity and both cost and quality performance, and it substituted for relational governance on cost performance.",
            "grade": "moderate",
            "boundary": "Field study of 160 offshore information systems development projects by Indian vendors.",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Contract Performance in Offshore Systems Development: Role of Control Mechanisms",
                    "url": "https://consensus.app/papers/details/w:8a0e68d8-4fa9-4b78-8ab5-948b84d82aa1/?utm_source=claude_desktop",
                    "authors": "Shirish Chandra Srivastava et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "How did interview studies describe startup debt?": [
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
    "How did later fix effort compare across 171 projects?": [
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
    "How did mechanistic governance relate to relational governance on cost?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-99",
            "claim": "In offshore systems development, mechanistic governance strengthened the link between contract specificity and both cost and quality performance, and it substituted for relational governance on cost performance.",
            "grade": "moderate",
            "boundary": "Field study of 160 offshore information systems development projects by Indian vendors.",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Contract Performance in Offshore Systems Development: Role of Control Mechanisms",
                    "url": "https://consensus.app/papers/details/w:8a0e68d8-4fa9-4b78-8ab5-948b84d82aa1/?utm_source=claude_desktop",
                    "authors": "Shirish Chandra Srivastava et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "How did negative judgments compare with positive ones?": [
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
    "How did professionals rate success without the cap?": [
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
        }
    ],
    "How did prototyping effort compare in the seven-team study?": [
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
    "How did risk change continuous analysis's negative effect?": [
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
    "How did stayers switching costs compare with switchers costs?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-163",
            "claim": "The cost of switching an IT service vendor is large: on average about one third of a year of professional services spending, and higher for firms that stay with their vendor.",
            "grade": "moderate",
            "boundary": "Accounting data of 1,318 US credit unions over 11 years [Peukert 2018]. Switchers faced switching costs about 50 percent lower than stayers. The lock-in effect was about 70 percent of annual professional services spending.",
            "role": "key",
            "sources": [
                {
                    "n": 216,
                    "title": "Determinants and heterogeneity of switching costs in IT outsourcing: estimates from firm-level data",
                    "url": "https://consensus.app/papers/details/w:5aaec3e3-2b81-4018-8e5e-bcf1a29155b2/?utm_source=claude_desktop",
                    "authors": "Peukert",
                    "year": 2018
                }
            ]
        }
    ],
    "How did such changes affect perceived project success?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-147",
            "claim": "Changes in scope, schedule or cost are frequent in information systems projects, only a minority end without them, and these changes do not significantly affect how successful the project is perceived to be",
            "grade": "moderate",
            "boundary": "International survey covering 472 projects. Perceived success, not measured benefit",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Information systems project management success",
                    "url": "https://consensus.app/papers/details/w:689da917-d5c6-49d4-b5f1-ff1f07d0db4f/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão et al.",
                    "year": 2022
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
    "How did the review authors describe that relation?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-143",
            "claim": "Of 87 empirical studies on user involvement and system success from 1980 to 2012, 52 reported a positive contribution, 12 a negative one and 23 were uncertain",
            "grade": "moderate",
            "boundary": "Systematic literature review. The authors conclude that the relation is neither direct nor binary",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "A systematic review on the relationship between user involvement and system success",
                    "url": "https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How did these assumptions hold in eight organizations?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-129",
            "claim": "In eight agile organizations, three assumptions of the agile literature did not hold in all contexts: that the client drives value creation, that business value is the main prioritization criterion, and that prioritization drives goal achievement",
            "grade": "moderate",
            "boundary": "Exploratory cross-case study of eight organizations. Release and inter-iteration prioritization, not the sprint-level story selection that agile-111 owns",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Do We Know Enough about Requirements Prioritization in Agile Projects: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/w:f01f4a34-e207-491f-a612-338c64847b7b/?utm_source=claude_desktop",
                    "authors": "Zornitza Racheva et al.",
                    "year": 2010
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-151",
            "claim": "In agile projects, the client drives value creation and business value is always the main prioritization criterion",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 167,
                    "title": "Do We Know Enough about Requirements Prioritization in Agile Projects: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/w:f01f4a34-e207-491f-a612-338c64847b7b/?utm_source=claude_desktop",
                    "authors": "Zornitza Racheva et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How did those members view probing afterwards?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-200",
            "claim": "Team members with business education resist hypothesis-based probing in a lean startup program, although they value it afterwards.",
            "grade": "moderate",
            "boundary": "152 NSF I-Corps teams, longitudinal data. One study.",
            "role": "key",
            "sources": [
                {
                    "n": 294,
                    "title": "The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas",
                    "url": "https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop",
                    "authors": "Michael Leatherbee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do benefit forecasts compare with results?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-78",
            "claim": "Business cases for software projects overstate benefits, by about 26 to 70 percent across studies, and the accuracy of benefit forecasts has not improved over time.",
            "grade": "strong",
            "boundary": "[Holgeid 2021]: systematic review of 47 empirical studies, which found no drop in overstatement over the years. [van der Pas 2022]: 486 post-investment reviews at one large organization, no improvement in forecast accuracy over ten years. Preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Benefits management in software development: A systematic review of empirical studies",
                    "url": "https://consensus.app/papers/details/w:ca80b6ec-b2bd-4c17-af22-653ca41099c2/?utm_source=claude_desktop",
                    "authors": "Knut Kjetil Holgeid et al.",
                    "year": 2021
                },
                {
                    "n": 104,
                    "title": "Improving the Predictability of it Business Value Using Reference Classes: Insights from Post Project Investment Reviews",
                    "url": "https://consensus.app/papers/details/w:a3270b98-235f-4201-bde2-cd159a70acbb/?utm_source=claude_desktop",
                    "authors": "Mark van der Pas et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How do contingency planning and task description behave together?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-104",
            "claim": "Firms that contract repeatedly with the same IT services provider put more contingency planning into later contracts, not less.",
            "grade": "moderate",
            "boundary": "386 IT services contracts. Contingency planning and task description also behaved as complements.",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Complementarity and Evolution of Contractual Provisions: An Empirical Study of IT Services Contracts",
                    "url": "https://consensus.app/papers/details/w:2295a788-e809-4385-a861-c3fb14a2e974/?utm_source=claude_desktop",
                    "authors": "Nicholas Argyres et al.",
                    "year": 2007
                },
                {
                    "n": 119,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                }
            ]
        }
    ],
    "How do deep bid discounts relate to project success?": [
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
    "How do escalated projects' outcomes compare?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-63",
            "claim": "Between 30 and 40 percent of IS projects show some escalation of commitment, and escalated projects have significantly worse budget, schedule and implementation outcomes than projects that do not escalate.",
            "grade": "moderate",
            "boundary": "Survey of IS audit and control professionals, with outcomes as perceived by the respondents. [Robey 2001] restates the figure in a commentary.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Why Software Projects Escalate: An Empirical Analysis and Test of Four Theoretical Models1, 2",
                    "url": "https://consensus.app/papers/details/w:781f877d-9262-4bda-9456-fc24d8a7af5e/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 77,
                    "title": "Blowing the whistle on troubled software projects",
                    "url": "https://consensus.app/papers/details/w:11e14a7e-4b03-4076-826c-0b0f4a3252f7/?utm_source=claude_desktop",
                    "authors": "Daniel Robey",
                    "year": 2001
                }
            ]
        }
    ],
    "How do firms usually make these two choices?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-165",
            "claim": "Firms decide whether to build or buy software and whether to do the work in-house or outsource it together, because the two decisions interact.",
            "grade": "moderate",
            "boundary": "Field data on actual business decisions, analysed with multinomial logit [Nelson et al. 1998, Nelson et al. 1996]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 219,
                    "title": "Software Acquisition: The Custom/Package and lnsource/Outsource Dimensions",
                    "url": "https://consensus.app/papers/details/w:6add5e1a-1853-4908-a1c0-0b058d6dde84/?utm_source=claude_desktop",
                    "authors": "Nelson et al.",
                    "year": 1998
                },
                {
                    "n": 220,
                    "title": "Two dimensions of software acquisition",
                    "url": "https://consensus.app/papers/details/w:a0d3b06f-1caa-473d-99de-63fb941232cc/?utm_source=claude_desktop",
                    "authors": "Nelson et al.",
                    "year": 1996
                }
            ]
        }
    ],
    "How do formal contracts relate to client trust?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-93",
            "claim": "Formal contracts and relational governance work as complements: contracts relate positively to trust and relational norms, and together they raise relationship performance and lower opportunism.",
            "grade": "strong",
            "boundary": "A meta-analysis of 33,051 interorganizational relationships in 149 studies, not only IT. The link is moderated by the institutional environment, the relationship type and length, and how the contract is measured. IT evidence comes from information services exchanges and Korean IT outsourcing.",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                },
                {
                    "n": 119,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 120,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How do integration estimates for bought components usually go?": [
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
    "How do most developers choose open-source packages?": [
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
    "How do most practitioners prioritize requirements in practice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-128",
            "claim": "In industry, requirements prioritization is mostly informal and context-specific, and practitioners seldom use the formal techniques that research proposes",
            "grade": "moderate",
            "boundary": "[Lehtola 2004]: two case companies. [Lehtola 2006]: interviews with 11 practitioners in 6 companies. [Mansour 2026]: 169 mobile practitioners combined several strategies, not one technique",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Requirements Prioritization Challenges in Practice",
                    "url": "https://consensus.app/papers/details/w:2859ad0a-29b2-4b38-b473-3e5ca90ddb07/?utm_source=claude_desktop",
                    "authors": "Laura Lehtola et al.",
                    "year": 2004
                },
                {
                    "n": 165,
                    "title": "Suitability of requirements prioritization methods for market‐driven software product development",
                    "url": "https://consensus.app/papers/details/w:b87be8de-db57-4adc-bfeb-63efe08409b9/?utm_source=claude_desktop",
                    "authors": "Laura Lehtola et al.",
                    "year": 2006
                },
                {
                    "n": 166,
                    "title": "Prioritizing Feature Requests From App Reviews in Agile Mobile Software Development: A Mixed-Methods Empirical Study of Practitioners’ Perspectives",
                    "url": "https://consensus.app/papers/details/w:283f06f4-c3a6-4b95-80c6-ae2eeae9479e/?utm_source=claude_desktop",
                    "authors": "Albidah Mansour et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do most practitioners treat an MVP?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-186",
            "claim": "Practitioners mostly treat a minimum viable product as a first product version that delivers customer value, not as an experiment that tests a hypothesis.",
            "grade": "moderate",
            "boundary": "A qualitative survey of practitioners [Melegati], five early-stage startups [Nguyen Duc], and two startups where some hypotheses were never tested by an MVP and some MVPs tested no hypothesis [Khanna].",
            "role": "key",
            "sources": [
                {
                    "n": 265,
                    "title": "MVP and experimentation in software startups: a qualitative survey",
                    "url": "https://consensus.app/papers/details/w:53d5d78e-ebaa-4cff-8eb4-fe416887c52e/?utm_source=claude_desktop",
                    "authors": "Jorge Melegati et al.",
                    "year": 2020
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 267,
                    "title": "From MVPs to Pivots: A Hypothesis-Driven Journey of Two Software Startups",
                    "url": "https://consensus.app/papers/details/w:9c6b10b3-8e19-4ee8-a512-0480137aaab3/?utm_source=claude_desktop",
                    "authors": "Dron Khanna et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How do output controls affect satisfaction and vendor profit?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-114",
            "claim": "In strategic outsourcing contracts, activity controls and capability controls relate positively to both client satisfaction and vendor profitability, while output controls trade one outcome against the other.",
            "grade": "moderate",
            "boundary": "Field data on 390 strategic outsourcing contracts.",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Impact of Formal Controls on Client Satisfaction and Profitability in Strategic Outsourcing Contracts",
                    "url": "https://consensus.app/papers/details/w:34836319-3d0e-4298-b391-4f5ba53bf6c0/?utm_source=claude_desktop",
                    "authors": "Nishtha Langer et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How do procurers usually calculate open source ownership cost?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-174",
            "claim": "Organizations that procure open source software calculate its total cost of ownership inconsistently or not at all, and cost often serves as an argument rather than as the deciding factor.",
            "grade": "moderate",
            "boundary": "Qualitative interviews with public sector agencies and system integrators in Europe, Brazil and the USA, and with private companies [Shaikh and Cornford 2011, 2012]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 238,
                    "title": "Framing the Conundrum of Total Cost of Ownership of Open Source Software",
                    "url": "https://consensus.app/papers/details/w:0d683cea-1406-4ff4-a62f-b6f39d96dc87/?utm_source=claude_desktop",
                    "authors": "Shaikh and Cornford",
                    "year": 2011
                },
                {
                    "n": 239,
                    "title": "STRATEGIC DRIVERS OF OPEN SOURCE SOFTWARE ADOPTION IN THE PUBLIC SECTOR: CHALLENGES AND OPPORTUNITIES",
                    "url": "https://consensus.app/papers/details/w:d7b23fbc-95fd-4a8f-8da1-ab99862772c5/?utm_source=claude_desktop",
                    "authors": "Shaikh and Cornford",
                    "year": 2012
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-179",
            "claim": "Open source software costs nothing to own, because the license is free.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 249,
                    "title": "Beyond Free: Hidden Costs as Major Contributors to Owning Open Source Software in Open Distance and E-Learning (ODEL) Departments of Universities in Embu and Kiambu Counties, Kenya",
                    "url": "https://consensus.app/papers/details/w:c33ca339-6ea3-415b-949a-b1db8d629e71/?utm_source=claude_desktop",
                    "authors": "Kodhek and Kamau",
                    "year": 2025
                },
                {
                    "n": 250,
                    "title": "Total Cost of Ownership of Open Source",
                    "url": "https://consensus.app/papers/details/w:c9e56840-390d-4670-bfd9-18a4b44892d7/?utm_source=claude_desktop",
                    "authors": "Akmila",
                    "year": 2008
                },
                {
                    "n": 251,
                    "title": "“We Feel Like We’re Winging It:” A Study on Navigating Open-Source Dependency Abandonment",
                    "url": "https://consensus.app/papers/details/w:88ef44fc-0424-4ace-8ce2-7e6b3be6944d/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do satisfied repeat buyers award the next project?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-108",
            "claim": "On an online IT services marketplace, buyers with repeat interaction and satisfaction with a vendor chose bilateral negotiation for the next project, while inexperienced or dissatisfied buyers chose an auction.",
            "grade": "moderate",
            "boundary": "Longitudinal dataset of 2,081 IT projects by 91 repeat buyers over eight years. The paper is a working-paper preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Choosing between Auctions and Negotiations in Online B2B Markets for IT Services: The Effect of Prior Relationships and Performance",
                    "url": "https://consensus.app/papers/details/w:f8b1fc7b-edb4-4cf5-87c2-f7a97c7d596e/?utm_source=claude_desktop",
                    "authors": "Uladzimir Radkevitch et al.",
                    "year": 2008
                },
                {
                    "n": 139,
                    "title": "Online Reverse Auctions for Procurement of Services",
                    "url": "https://consensus.app/papers/details/w:ffb2ff09-0cfc-4fa2-9bc7-f8ab44247172/?utm_source=claude_desktop",
                    "authors": "Uladzimir Radkevitch",
                    "year": 2001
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
    "How do such changes affect perceived success?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-73",
            "claim": "Most IS projects end with some change in scope, schedule or cost, and these changes do not significantly affect how successful the project is perceived to be.",
            "grade": "moderate",
            "boundary": "International survey covering 472 projects. Success as perceived by respondents.",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Information systems project management success",
                    "url": "https://consensus.app/papers/details/w:689da917-d5c6-49d4-b5f1-ff1f07d0db4f/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-92",
            "claim": "A software project that changes its scope, schedule or cost has failed.",
            "grade": "folklore",
            "boundary": "[Cerpa 2009] restates the CHAOS label of 'challenged' for any project with cost or time overruns or unmet requirements. [Varajao 2022] finds that such changes are frequent and do not significantly affect perceived success.",
            "role": "distractor",
            "sources": [
                {
                    "n": 117,
                    "title": "Why did your project fail?",
                    "url": "https://consensus.app/papers/details/w:71e6157c-1c37-43d0-96b9-20b5c07bf3a1/?utm_source=claude_desktop",
                    "authors": "Narciso Cerpa et al.",
                    "year": 2009
                },
                {
                    "n": 95,
                    "title": "Information systems project management success",
                    "url": "https://consensus.app/papers/details/w:689da917-d5c6-49d4-b5f1-ff1f07d0db4f/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How do such dependencies affect release selection?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-141",
            "claim": "Dependencies between requirements strongly affect which requirements can be selected for a release and the resulting project plan",
            "grade": "moderate",
            "boundary": "[Li 2010]: simulations on real-life data. [Karlsson 2006]: two industrial case studies of post-release analysis",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "An integrated approach for requirement selection and scheduling in software release planning",
                    "url": "https://consensus.app/papers/details/w:9f92a0cb-55ca-4637-a8ec-06f2f5861e0f/?utm_source=claude_desktop",
                    "authors": "Chen Li et al.",
                    "year": 2010
                },
                {
                    "n": 181,
                    "title": "CASE STUDIES IN PROCESS IMPROVEMENT THROUGH RETROSPECTIVE ANALYSIS OF RELEASE PLANNING DECISIONS",
                    "url": "https://consensus.app/papers/details/w:3161d8a3-65df-4d77-99a0-77cfee8b2a23/?utm_source=claude_desktop",
                    "authors": "Lena Karlsson et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "How do such managers judge a troubled project's risk?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-67",
            "claim": "IT project managers who are more confident in their own project management ability underestimate the risk of a troubled project and commit more to continuing it.",
            "grade": "moderate",
            "boundary": "[Jani 2010]: simulated IT project experiment on self-efficacy. [Lee 2020]: three experiments with 351 IT project managers on a growth mindset about project management ability. The effect was stronger with unfamiliar technology.",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Escalation of commitment in troubled IT projects: Influence of project risk factors and self-efficacy on the perception of risk and the commitment to a failing project",
                    "url": "https://consensus.app/papers/details/w:58a690ba-b364-439e-a672-82f23423697f/?utm_source=claude_desktop",
                    "authors": "Arpan Jani",
                    "year": 2010
                },
                {
                    "n": 85,
                    "title": "When a growth mindset can backfire and cause escalation of commitment to a troubled information technology project",
                    "url": "https://consensus.app/papers/details/w:9f617c4c-b019-478b-a408-4edf40588464/?utm_source=claude_desktop",
                    "authors": "Jong Seok Lee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do suppliers tend to view that buyer afterward?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-106",
            "claim": "Online reverse auctions raise supplier suspicions that the buyer acts opportunistically, most in open-bid formats and after large price drops, and aggressive bidding sours the supplier's view of the relationship.",
            "grade": "moderate",
            "boundary": "Industrial sourcing: quasi-experiments with real auctions, a laboratory experiment and longitudinal surveys. Not software services specifically.",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "An Exploratory Study of the Introduction of Online Reverse Auctions",
                    "url": "https://consensus.app/papers/details/w:302a243b-0fc9-4a8f-afaa-4e9c1d5974e3/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2003
                },
                {
                    "n": 133,
                    "title": "The Impact of Online Reverse Auction Design on Buyer, Supplier Relationships",
                    "url": "https://consensus.app/papers/details/w:04b87a2d-dae1-4e31-8c4f-8644238796f1/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2007
                },
                {
                    "n": 134,
                    "title": "Electronic reverse auction configuration and its impact on buyer price and supplier perceptions of opportunism: A laboratory experiment",
                    "url": "https://consensus.app/papers/details/w:be859bbf-9c19-4d85-a9d8-e8f9e056b095/?utm_source=claude_desktop",
                    "authors": "Craig R. Carter et al.",
                    "year": 2006
                },
                {
                    "n": 135,
                    "title": "Interorganizational Relationships and Bidding Behavior in Industrial Online Reverse Auctions",
                    "url": "https://consensus.app/papers/details/w:9f7c6bd1-5e44-4305-bf9c-6c0a6945f192/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap et al.",
                    "year": 2008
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
    "How does a mismatched contract type affect budget overruns?": [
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
    "How does contingency planning change in repeat contracts?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-104",
            "claim": "Firms that contract repeatedly with the same IT services provider put more contingency planning into later contracts, not less.",
            "grade": "moderate",
            "boundary": "386 IT services contracts. Contingency planning and task description also behaved as complements.",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Complementarity and Evolution of Contractual Provisions: An Empirical Study of IT Services Contracts",
                    "url": "https://consensus.app/papers/details/w:2295a788-e809-4385-a861-c3fb14a2e974/?utm_source=claude_desktop",
                    "authors": "Nicholas Argyres et al.",
                    "year": 2007
                },
                {
                    "n": 119,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                }
            ]
        }
    ],
    "How does heavier provider risk change client admin work?": [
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
    "How does its control compare with a fixed spec?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-195",
            "claim": "Evolutionary prototyping projects are harder to control than projects that follow a fixed specification, and practitioners who avoid prototyping cite control and the robustness and maintainability of the result.",
            "grade": "moderate",
            "boundary": "Action research [Baskerville], UK commercial information systems projects from 1995 to 1998 [Tudhope], and a survey of practitioners in large organizations [Cerpa]. All three predate agile methods.",
            "role": "key",
            "sources": [
                {
                    "n": 281,
                    "title": "Controlling Prototype Development Through Risk Analysis*",
                    "url": "https://consensus.app/papers/details/w:2155078a-9060-4da2-b45a-8feb0d3d78e4/?utm_source=claude_desktop",
                    "authors": "Richard L. Baskerville et al.",
                    "year": 1996
                },
                {
                    "n": 282,
                    "title": "Prototyping Praxis: Constructing Computer Systems and Building Belief",
                    "url": "https://consensus.app/papers/details/w:48c8540a-6164-45a6-8fc0-c0ae35a53e6b/?utm_source=claude_desktop",
                    "authors": "Douglas Tudhope et al.",
                    "year": 2000
                },
                {
                    "n": 283,
                    "title": "Prototyping: some new results",
                    "url": "https://consensus.app/papers/details/w:55729c93-1cfd-49a2-91c9-827499d5dca8/?utm_source=claude_desktop",
                    "authors": "Narciso Cerpa et al.",
                    "year": 1996
                }
            ]
        }
    ],
    "How does joint decision making's effect change under high risk?": [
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
    "How does longer duration change cost risk?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-60",
            "claim": "Longer IT projects carry more cost risk: each extra year of duration added about 4.2 percentage points of average cost risk in public IT projects, and shorter projects met their budget targets more often.",
            "grade": "moderate",
            "boundary": "[Budzier 2013]: public-sector IT projects, preprint. [El Emam 2008]: IT departments, with equivocal evidence for schedule targets.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                },
                {
                    "n": 17,
                    "title": "A Replicated Survey of IT Software Project Failures",
                    "url": "https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam and A. Güneş Koru",
                    "year": 2008
                }
            ]
        }
    ],
    "How does peer adoption affect software as a service uptake?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-159",
            "claim": "Organizations adopt software as a service partly because peers and competitors adopt it, not only because of its technical merits.",
            "grade": "strong",
            "boundary": "1,062,128 small and medium firm observations over nine years [Shapouri et al. 2023], 297 German firms [Benlian et al. 2009], and 30 IT professionals in 15 adopting enterprises [Safari et al. 2015].",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "Determinants of Software as a Service (SaaS) Adoption",
                    "url": "https://consensus.app/papers/details/w:532eafcc-3971-4402-b02e-9803cf57356f/?utm_source=claude_desktop",
                    "authors": "Shapouri et al.",
                    "year": 2023
                },
                {
                    "n": 208,
                    "title": "Drivers of SaaS-Adoption,  An Empirical Study of Different Application Types",
                    "url": "https://consensus.app/papers/details/w:475d91d5-42a2-483f-8d27-2ac734e5dda8/?utm_source=claude_desktop",
                    "authors": "Benlian et al.",
                    "year": 2009
                },
                {
                    "n": 209,
                    "title": "The adoption of software-as-a-service (SaaS): ranking the determinants",
                    "url": "https://consensus.app/papers/details/w:2660267f-cce9-4928-808e-2715d43a7bf6/?utm_source=claude_desktop",
                    "authors": "Safari et al.",
                    "year": 2015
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
    "How does that risk change the controls' effect?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-145",
            "claim": "Requirements risk and user risk weaken the positive effect of formal and informal project controls on the process performance of IT projects",
            "grade": "moderate",
            "boundary": "[Keil 2013]: 63 completed IT projects in China. [Liu 2008]: 128 completed IT projects, from project manager and user liaison views",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "How user risk and requirements risk moderate the effects of formal and informal control on the process performance of IT projects",
                    "url": "https://consensus.app/papers/details/w:4212a829-ab08-47bb-b0bd-4ae52fd53e8a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2013
                },
                {
                    "n": 188,
                    "title": "How User and Requirement Risks Moderate the Effects of Formal and Informal Controls on IT Project Performance",
                    "url": "https://consensus.app/papers/details/w:b7d69657-1863-4b58-921b-09b3e337b9b8/?utm_source=claude_desktop",
                    "authors": "Shan Liu et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "How does the IT overrun tail compare?": [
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
    "How does the large project's success chance compare?": [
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
    "How does the provider's focus on client benefit change?": [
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
        }
    ],
    "How does unchecked scope creep affect project success?": [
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
    "How firm is the usage metrics value evidence?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-137",
            "claim": "Feature usage metrics have significant potential to estimate the value that customers perceive in a feature",
            "grade": "moderate",
            "boundary": "Two exploratory case studies in one startup by one research group",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Exploring How Feature Usage Relates to Customer Perceived Value: A Case Study in a Startup Company",
                    "url": "https://consensus.app/papers/details/w:065fab33-0a6c-45fa-9667-0c8e7b25618c/?utm_source=claude_desktop",
                    "authors": "Šarūnas Marciuška et al.",
                    "year": 2013
                },
                {
                    "n": 174,
                    "title": "Feature Usage as a Value Indicator for Decision Making",
                    "url": "https://consensus.app/papers/details/w:3044f1ea-87c2-430e-9c9f-957781994a1c/?utm_source=claude_desktop",
                    "authors": "Šarūnas Marciuška et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How large is the participation benefit in meta-analyses?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-142",
            "claim": "User participation in information systems development is minimally to moderately beneficial, with stronger effects on attitudes and behavior than on productivity",
            "grade": "strong",
            "boundary": "[He 2008]: meta-analysis of 82 studies. [Schermann 2018]: meta-analytic SEM on 226 studies and 42,330 projects, where participation was necessary but not sufficient",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He et al.",
                    "year": 2008
                },
                {
                    "n": 183,
                    "title": "User Participation in Information Systems Projects: Necessary But Not Sufficient",
                    "url": "https://consensus.app/papers/details/w:0fdd6b64-b8e3-489c-b712-c08d81ece2d5/?utm_source=claude_desktop",
                    "authors": "Michael Schermann et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-152",
            "claim": "Involving users during development always leads to system success",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 184,
                    "title": "A systematic review on the relationship between user involvement and system success",
                    "url": "https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2014
                },
                {
                    "n": 182,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "How likely is delivery of every Must Have feature?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-148",
            "claim": "Under MoSCoW rules, a team can deliver all Must Have features with very high probability even when effort is underestimated by up to 100 percent",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation only, not observation of real projects. It assumes the effort shares that the MoSCoW rules set. It is about flexible scope as a contingency, not about how the estimate is made",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Moscow Rules: A Quantitative Exposé",
                    "url": "https://consensus.app/papers/details/w:2b2a3a0d-f5e2-4a26-aeb4-9f01f9bc9232/?utm_source=claude_desktop",
                    "authors": "Eduardo Miranda",
                    "year": 2022
                }
            ]
        }
    ],
    "How long did typical projects overrun schedule?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-58",
            "claim": "In 1,355 large public-sector IT projects, the typical project had no cost overrun but took about 24 percent longer than planned, and 18 percent of projects overran cost by more than 25 percent.",
            "grade": "moderate",
            "boundary": "Public-sector IT projects with an average actual spend of 130 million dollars and an average duration of 35 months. Preprint, not peer reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How many causes does a failed project usually have?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-74",
            "claim": "A failed software project usually has many interconnected causes, not a single cause.",
            "grade": "strong",
            "boundary": "[Verner 2008]: 70 failed projects with 5 to 47 failure factors each. [Lehtinen 2014]: root cause analysis in four companies, 130 to 185 causes per failure and half of them bridge causes. [Lauesen 2020]: about 15 root causes per project in five government projects.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "What factors lead to software project failure?",
                    "url": "https://consensus.app/papers/details/w:5a480d34-217c-4c99-8a20-9cd0bad7152a/?utm_source=claude_desktop",
                    "authors": "June M. Verner et al.",
                    "year": 2008
                },
                {
                    "n": 97,
                    "title": "Perceived causes of software project failures,  An analysis of their relationships",
                    "url": "https://consensus.app/papers/details/w:68ea5024-b7e2-4fda-bf2c-3f3ba917db67/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2014
                },
                {
                    "n": 98,
                    "title": "IT Project Failures, Causes and Cures",
                    "url": "https://consensus.app/papers/details/w:1db67566-3407-492c-8344-922f6e68790a/?utm_source=claude_desktop",
                    "authors": "Søren Lauesen",
                    "year": 2020
                }
            ]
        }
    ],
    "How many factors did each failed project show?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-74",
            "claim": "A failed software project usually has many interconnected causes, not a single cause.",
            "grade": "strong",
            "boundary": "[Verner 2008]: 70 failed projects with 5 to 47 failure factors each. [Lehtinen 2014]: root cause analysis in four companies, 130 to 185 causes per failure and half of them bridge causes. [Lauesen 2020]: about 15 root causes per project in five government projects.",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "What factors lead to software project failure?",
                    "url": "https://consensus.app/papers/details/w:5a480d34-217c-4c99-8a20-9cd0bad7152a/?utm_source=claude_desktop",
                    "authors": "June M. Verner et al.",
                    "year": 2008
                },
                {
                    "n": 97,
                    "title": "Perceived causes of software project failures,  An analysis of their relationships",
                    "url": "https://consensus.app/papers/details/w:68ea5024-b7e2-4fda-bf2c-3f3ba917db67/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2014
                },
                {
                    "n": 98,
                    "title": "IT Project Failures, Causes and Cures",
                    "url": "https://consensus.app/papers/details/w:1db67566-3407-492c-8344-922f6e68790a/?utm_source=claude_desktop",
                    "authors": "Søren Lauesen",
                    "year": 2020
                }
            ]
        }
    ],
    "How many final sourcing decisions were perceived negatively?": [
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
    "How many ICT projects miss by over 10 percent?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-61",
            "claim": "About 8 in 10 ICT projects end more than 10 percent away from their initial cost estimate.",
            "grade": "moderate",
            "boundary": "One research group. The figure is restated from its earlier research in a paper that analyzes 1,471 ICT projects worth 241 billion dollars. Both returned versions are the same paper.",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Double Whammy,  How ICT Projects are Fooled by Randomness and Screwed by Political Intent",
                    "url": "https://consensus.app/papers/details/w:36d3a4c6-406e-46b3-9ef2-ee4474666376/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2011
                },
                {
                    "n": 74,
                    "title": "Double Whammy - How ICT Projects are Fooled by Randomness and Screwed by Political Intent",
                    "url": "https://consensus.app/papers/details/w:05e116cb-ecef-4dca-aeff-411de5b207cf/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How many of 37 root causes involved programming?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-75",
            "claim": "In accident-style investigations of five large failed government IT projects, only one of 37 root causes was related to programming.",
            "grade": "moderate",
            "boundary": "Five large Danish government IT projects. 27 of the causes were not reported in the earlier failure literature.",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "IT Project Failures, Causes and Cures",
                    "url": "https://consensus.app/papers/details/w:1db67566-3407-492c-8344-922f6e68790a/?utm_source=claude_desktop",
                    "authors": "Søren Lauesen",
                    "year": 2020
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-91",
            "claim": "Most failed IT projects fail because of programming or other technical problems.",
            "grade": "folklore",
            "boundary": "[Lauesen 2020] calls it surprising that only one of 37 root causes was programming-related. [Verner 2008] found poor project management in all 70 failed projects. -13 records that non-technical factors are 94 percent of success factors.",
            "role": "distractor",
            "sources": [
                {
                    "n": 98,
                    "title": "IT Project Failures, Causes and Cures",
                    "url": "https://consensus.app/papers/details/w:1db67566-3407-492c-8344-922f6e68790a/?utm_source=claude_desktop",
                    "authors": "Søren Lauesen",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "What factors lead to software project failure?",
                    "url": "https://consensus.app/papers/details/w:5a480d34-217c-4c99-8a20-9cd0bad7152a/?utm_source=claude_desktop",
                    "authors": "June M. Verner et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "How many of eleven reuse studies found productivity gains?": [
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
    "How many of those studies reported a positive contribution?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-143",
            "claim": "Of 87 empirical studies on user involvement and system success from 1980 to 2012, 52 reported a positive contribution, 12 a negative one and 23 were uncertain",
            "grade": "moderate",
            "boundary": "Systematic literature review. The authors conclude that the relation is neither direct nor binary",
            "role": "key",
            "sources": [
                {
                    "n": 184,
                    "title": "A systematic review on the relationship between user involvement and system success",
                    "url": "https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How many pivots did hypothesis-trained entrepreneurs make?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-198",
            "claim": "In randomized trials, entrepreneurs trained to state their ideas as hypotheses and test them before committing dropped more ideas and made a few strategic pivots instead of none or many.",
            "grade": "moderate",
            "boundary": "Four randomized trials with 759 early-stage firms in one replication [Camuffo]. A trial with Tanzanian entrepreneurs found higher economic performance [Agarwal]. 152 I-Corps teams showed that hypothesis formulation, probing and idea convergence link up [Leatherbee].",
            "role": "key",
            "sources": [
                {
                    "n": 292,
                    "title": "A scientific approach to entrepreneurial decision‐making: Large‐scale replication and extension",
                    "url": "https://consensus.app/papers/details/w:0cc44dd6-e0c5-464e-b7a9-067273c6be15/?utm_source=claude_desktop",
                    "authors": "Arnaldo Camuffo et al.",
                    "year": 2024
                },
                {
                    "n": 293,
                    "title": "Does a Theory-of-Value Add Value? Evidence from a Randomized Control Trial with Tanzanian Entrepreneurs",
                    "url": "https://consensus.app/papers/details/w:4d970830-7fd4-400c-82ed-de72b6905771/?utm_source=claude_desktop",
                    "authors": "Rajshree Agarwal et al.",
                    "year": 2025
                },
                {
                    "n": 294,
                    "title": "The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas",
                    "url": "https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop",
                    "authors": "Michael Leatherbee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How many projects produced the 32,139 decisions?": [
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
    "How many reviewed studies backed higher efficiency?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-69",
            "claim": "Small to moderate time pressure increases software development efficiency in most empirical studies, although most cost and process simulation models assume that a compressed schedule needs more total hours.",
            "grade": "strong",
            "boundary": "[Kuutila 2020]: systematic review of 102 papers, nine studies for and two against higher efficiency. [Mantyla 2014]: crossover experiment, 54 subjects, well-structured tasks.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-90",
            "claim": "Any schedule pressure lowers developer productivity, so a compressed schedule always needs more total effort.",
            "grade": "folklore",
            "boundary": "[Kuutila 2020] records the assumption in most cost estimation and process simulation models, and finds that nine of eleven quantitative studies report higher efficiency under small to medium pressure.",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How many student hackathon projects continued at six months?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-190",
            "claim": "Only about 7 percent of hackathon projects showed any repository activity six months after the event.",
            "grade": "moderate",
            "boundary": "11,889 US student hackathon projects from 2018 and 2019 that had GitHub repositories. About 77 percent of all commits fell in the first week.",
            "role": "key",
            "sources": [
                {
                    "n": 273,
                    "title": "Do Hackathon Projects Change the World? An Empirical Analysis of GitHub Repositories",
                    "url": "https://consensus.app/papers/details/w:b6bc827d-6d55-4b79-ae10-f4223434d447/?utm_source=claude_desktop",
                    "authors": "Lukas McIntosh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many surveyed projects finished without such changes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-147",
            "claim": "Changes in scope, schedule or cost are frequent in information systems projects, only a minority end without them, and these changes do not significantly affect how successful the project is perceived to be",
            "grade": "moderate",
            "boundary": "International survey covering 472 projects. Perceived success, not measured benefit",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Information systems project management success",
                    "url": "https://consensus.app/papers/details/w:689da917-d5c6-49d4-b5f1-ff1f07d0db4f/?utm_source=claude_desktop",
                    "authors": "João Eduardo Varajão et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many tested Bing changes shipped to all users?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-136",
            "claim": "At Bing, only about one third (33.4 percent) of the code changes tested in online controlled experiments was eventually shipped to all users",
            "grade": "moderate",
            "boundary": "21,220 experiments at one large, mature web service since 2014. Experiment code changes were four times larger than other changes",
            "role": "key",
            "sources": [
                {
                    "n": 172,
                    "title": "Characterizing Experimentation in Continuous Deployment: A Case Study on Bing",
                    "url": "https://consensus.app/papers/details/w:67edcacc-5173-44a5-b498-1cca8ded96e0/?utm_source=claude_desktop",
                    "authors": "Katja Kevic et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many tools do organizations usually combine for MLOps?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-173",
            "claim": "No single MLOps tool or platform covers the whole machine learning lifecycle, so organizations combine several tools.",
            "grade": "moderate",
            "boundary": "A systematic review of MLOps tool literature, which also cites a review of 13 platforms with the same result [Micallef et al. 2026]. A tool survey that is a preprint [Hewage and Meedeniya 2022].",
            "role": "key",
            "sources": [
                {
                    "n": 236,
                    "title": "A Systematic Review of MLOps Tools: Tool Adoption, Lifecycle Coverage, and Critical Insights",
                    "url": "https://consensus.app/papers/details/w:db73ffee-6a50-4941-9079-7176fc6e1098/?utm_source=claude_desktop",
                    "authors": "Micallef et al.",
                    "year": 2026
                },
                {
                    "n": 237,
                    "title": "Machine Learning Operations: A Survey on MLOps Tool Support",
                    "url": "https://consensus.app/papers/details/w:0b5022b5-aacd-4e88-af5c-b65260df428e/?utm_source=claude_desktop",
                    "authors": "Hewage and Meedeniya",
                    "year": 2022
                }
            ]
        }
    ],
    "How many waste types did that study identify?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-127",
            "claim": "Building the wrong feature or product is one of nine types of waste observed in software development projects",
            "grade": "moderate",
            "boundary": "Grounded theory: participant observation of eight projects at one consultancy over more than two years, plus 33 interviews. No statistical generalization",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/w:a265404b-3353-48a4-9b83-c977d4c69e26/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How much average cost risk did each year add?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-60",
            "claim": "Longer IT projects carry more cost risk: each extra year of duration added about 4.2 percentage points of average cost risk in public IT projects, and shorter projects met their budget targets more often.",
            "grade": "moderate",
            "boundary": "[Budzier 2013]: public-sector IT projects, preprint. [El Emam 2008]: IT departments, with equivocal evidence for schedule targets.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                },
                {
                    "n": 17,
                    "title": "A Replicated Survey of IT Software Project Failures",
                    "url": "https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam and A. Güneş Koru",
                    "year": 2008
                }
            ]
        }
    ],
    "How much code did the prototyping teams write?": [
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
    "How much contract effect runs through perceived vendor breach?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-116",
            "claim": "The effects of an explicit legal contract and of partnership quality on IS outsourcing outcomes run fully through the client's perception that the vendor breached its obligations.",
            "grade": "moderate",
            "boundary": "Matched responses from client project managers, vendor participants and system users in IS development outsourcing.",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "The mediating role of psychological contract breach in IS outsourcing: inter-firm governance perspective",
                    "url": "https://consensus.app/papers/details/w:410fc155-fdcb-4778-9cc0-9e0f9edf5d68/?utm_source=claude_desktop",
                    "authors": "Hyung Jin Kim et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How much does user participation matter in this case?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-144",
            "claim": "User participation contributes more to project outcomes when uncertainty is high than when it is low",
            "grade": "moderate",
            "boundary": "[Liu 2010]: vendor survey, effect on product performance. [El Emam 1996]: survey, effect on the quality of the requirements service, with no effect on the quality of requirements products",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "The effects of project uncertainty and risk management on IS development project performance: A vendor perspective",
                    "url": "https://consensus.app/papers/details/w:e6ff3755-d244-4a4e-bb99-ee90bcbe642f/?utm_source=claude_desktop",
                    "authors": "Liu Jun et al.",
                    "year": 2010
                },
                {
                    "n": 186,
                    "title": "User participation in the requirements engineering process: An empirical study",
                    "url": "https://consensus.app/papers/details/w:da81cd96-2d73-481d-b677-08205696a211/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam et al.",
                    "year": 1996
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
    "How much evidence does MVP research offer on feasibility?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-188",
            "claim": "Research on MVPs concentrates on ideation and end-user evaluation, such as usability tests, A/B tests and usage data, and gives little evidence on how to assess the technical feasibility of an MVP.",
            "grade": "moderate",
            "boundary": "A mapping study of 33 papers from 2013 to 2020, with two focus groups of 12 practitioners. One research group. Many included studies lacked scientific rigor.",
            "role": "key",
            "sources": [
                {
                    "n": 269,
                    "title": "A Systematic Mapping Study on the Use of Software Engineering Practices to Develop MVPs",
                    "url": "https://consensus.app/papers/details/w:217f7789-6c35-4c7c-8c11-66042dc89620/?utm_source=claude_desktop",
                    "authors": "Silvio Alonso et al.",
                    "year": 2021
                },
                {
                    "n": 270,
                    "title": "A systematic mapping study and practitioner insights on the use of software engineering practices to develop MVPs",
                    "url": "https://consensus.app/papers/details/w:6c0e568e-20f3-472b-aa17-4c2cf1b3ab13/?utm_source=claude_desktop",
                    "authors": "Silvio Alonso et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much hackathon code was later reused elsewhere?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-191",
            "claim": "About a third of the code created at a hackathon is later reused in other projects, and reuse is more likely when the project has more participants and uses more technologies.",
            "grade": "moderate",
            "boundary": "22,183 Devpost projects tracked through World of Code, with surveys of participants. Code created during the event was only about 9 percent of the code in hackathon repositories.",
            "role": "key",
            "sources": [
                {
                    "n": 274,
                    "title": "One-off events? An empirical study of hackathon code creation and reuse",
                    "url": "https://consensus.app/papers/details/w:112279be-c94e-48fd-9176-8533bccf9243/?utm_source=claude_desktop",
                    "authors": "Ahmed Samir Imam Mahmoud et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much hackathon repository code came from the event?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-191",
            "claim": "About a third of the code created at a hackathon is later reused in other projects, and reuse is more likely when the project has more participants and uses more technologies.",
            "grade": "moderate",
            "boundary": "22,183 Devpost projects tracked through World of Code, with surveys of participants. Code created during the event was only about 9 percent of the code in hackathon repositories.",
            "role": "key",
            "sources": [
                {
                    "n": 274,
                    "title": "One-off events? An empirical study of hackathon code creation and reuse",
                    "url": "https://consensus.app/papers/details/w:112279be-c94e-48fd-9176-8533bccf9243/?utm_source=claude_desktop",
                    "authors": "Ahmed Samir Imam Mahmoud et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How often are such models validated in full industry use?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-140",
            "claim": "Release planning in practice behaves like a wicked problem, and optimization-based release planning models are seldom validated in full-scale industry use",
            "grade": "moderate",
            "boundary": "[Carlshamre 2002]: a provotype tool study, where the value-estimate-dependency model proved overly simplistic. [Svahnberg 2009]: review of 24 strategic release planning models",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "Release Planning in Market-Driven Software Product Development: Provoking an Understanding",
                    "url": "https://consensus.app/papers/details/w:60caa70b-f922-4c81-afdd-d3d1428c3866/?utm_source=claude_desktop",
                    "authors": "Pär Carlshamre",
                    "year": 2002
                },
                {
                    "n": 179,
                    "title": "A systematic review on strategic release planning models",
                    "url": "https://consensus.app/papers/details/w:494089e7-4976-4e54-98a3-c3deca1d69b7/?utm_source=claude_desktop",
                    "authors": "Mikael Svahnberg et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How often do commercial products fit without adaptation?": [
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
        }
    ],
    "How often do practitioners use such methods?": [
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
    "How often does this fear appear in adoption studies?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-162",
            "claim": "Fear of vendor lock-in is one of the most common factors in the decision to adopt cloud ERP and other cloud services.",
            "grade": "moderate",
            "boundary": "A systematic review of cloud ERP adoption studies [Christiansen et al. 2022], a survey analysis of cloud ERP intention [Ahn and Ahn 2020], and a survey of 114 participants on cloud migration [Opara-Martins et al. 2016].",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Factors Affecting Cloud ERP Adoption Decisions in Organizations",
                    "url": "https://consensus.app/papers/details/w:7df243c1-6d05-45e7-aafb-ad71c322a7e9/?utm_source=claude_desktop",
                    "authors": "Christiansen et al.",
                    "year": 2022
                },
                {
                    "n": 214,
                    "title": "Factors Affecting Intention to Adopt Cloud-Based ERP from a Comprehensive Approach",
                    "url": "https://consensus.app/papers/details/w:d0d3e27c-0002-4cdb-bb6b-22ac01b73aa5/?utm_source=claude_desktop",
                    "authors": "Ahn and Ahn",
                    "year": 2020
                },
                {
                    "n": 215,
                    "title": "Critical analysis of vendor lock-in and its impact on cloud computing migration: a business perspective",
                    "url": "https://consensus.app/papers/details/w:29a3398c-3240-4d21-a911-a324c3a6e3fb/?utm_source=claude_desktop",
                    "authors": "Opara-Martins et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How strong is that causal explanation?": [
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
    "How strong is the efficiency evidence for spikes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-193",
            "claim": "Agile practitioners report that the main role of a spike is risk management, through an investigation that reveals the uncertainty in a user story.",
            "grade": "moderate",
            "boundary": "One research group, mixed methods with expert interviews and surveys. Efficiency and effectiveness are self-reported.",
            "role": "key",
            "sources": [
                {
                    "n": 277,
                    "title": "Spikes in Agile Software Development: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:77f4157b-c0d3-4ffe-aef8-876e523d674d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                },
                {
                    "n": 278,
                    "title": "An Empirical Investigation of Spikes in Agile Software Development",
                    "url": "https://consensus.app/papers/details/w:4f631791-aa82-4b74-bc92-f5441f37f04d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How was much deadline debt taken on?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-197",
            "claim": "Time pressure and deadlines are the most cited cause of technical debt, and much of that debt is taken on intentionally to meet a deadline.",
            "grade": "strong",
            "boundary": "653 practitioners in six countries [Ramač], a review of 38 agile studies [Behutiye], and two Finnish company cases [Yli-Huumo, Lenarduzzi]. Lenarduzzi found that some deadline debt had no major impact later.",
            "role": "key",
            "sources": [
                {
                    "n": 288,
                    "title": "Prevalence, common causes and effects of technical debt: Results from a family of surveys with the IT industry",
                    "url": "https://consensus.app/papers/details/w:be3322b0-3a66-46a9-b463-e71150c75e0e/?utm_source=claude_desktop",
                    "authors": "Robert Ramač et al.",
                    "year": 2021
                },
                {
                    "n": 289,
                    "title": "Analyzing the concept of technical debt in the context of agile software development: A systematic literature review",
                    "url": "https://consensus.app/papers/details/w:3dd7f4d9-1d39-4cba-b371-900ce08a4f30/?utm_source=claude_desktop",
                    "authors": "Woubshet Behutiye et al.",
                    "year": 2016
                },
                {
                    "n": 290,
                    "title": "The Sources and Approaches to Management of Technical Debt: A Case Study of Two Product Lines in a Middle-Size Finnish Software Company",
                    "url": "https://consensus.app/papers/details/w:78107c1d-3236-4bb8-a18c-c2a891ebc6cd/?utm_source=claude_desktop",
                    "authors": "Jesse Yli-Huumo et al.",
                    "year": 2014
                },
                {
                    "n": 291,
                    "title": "An Empirical Study on Technical Debt in a Finnish SME",
                    "url": "https://consensus.app/papers/details/w:1e879f87-42b4-4de4-9122-55925f2f00e2/?utm_source=claude_desktop",
                    "authors": "Valentina Lenarduzzi et al.",
                    "year": 2019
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
    "How well do published Kano studies confirm those trajectories?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-131",
            "claim": "The dynamic trajectories that the Kano model predicts for quality attributes over time are only partially confirmed when published Kano studies are compared",
            "grade": "moderate",
            "boundary": "Statistical comparison of Kano studies from many industrial fields, not software alone. Fields change at different paces",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Verifying dynamic Kano’s model to support new product/service development",
                    "url": "https://consensus.app/papers/details/w:be14d9f5-6ffd-47ca-acf4-372430a7bcd5/?utm_source=claude_desktop",
                    "authors": "Yuri Borgianni",
                    "year": 2018
                }
            ]
        }
    ],
    "How were project outcomes measured in that survey?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-63",
            "claim": "Between 30 and 40 percent of IS projects show some escalation of commitment, and escalated projects have significantly worse budget, schedule and implementation outcomes than projects that do not escalate.",
            "grade": "moderate",
            "boundary": "Survey of IS audit and control professionals, with outcomes as perceived by the respondents. [Robey 2001] restates the figure in a commentary.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Why Software Projects Escalate: An Empirical Analysis and Test of Four Theoretical Models1, 2",
                    "url": "https://consensus.app/papers/details/w:781f877d-9262-4bda-9456-fc24d8a7af5e/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 77,
                    "title": "Blowing the whistle on troubled software projects",
                    "url": "https://consensus.app/papers/details/w:11e14a7e-4b03-4076-826c-0b0f4a3252f7/?utm_source=claude_desktop",
                    "authors": "Daniel Robey",
                    "year": 2001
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
    "How widely do firms use research sourcing models?": [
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
    "On which contracts did quality raise vendor margins?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-100",
            "claim": "At one offshore vendor, higher delivered quality went with higher profit margins for the vendor only on fixed-price projects, not on time-and-materials projects.",
            "grade": "moderate",
            "boundary": "100 software projects at one Indian vendor. Same source as solution_scoping-18, but a different finding.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing",
                    "url": "https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Balaji R. Koka",
                    "year": 2010
                }
            ]
        }
    ],
    "Through what do contract and partnership affect outcomes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-116",
            "claim": "The effects of an explicit legal contract and of partnership quality on IS outsourcing outcomes run fully through the client's perception that the vendor breached its obligations.",
            "grade": "moderate",
            "boundary": "Matched responses from client project managers, vendor participants and system users in IS development outsourcing.",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "The mediating role of psychological contract breach in IS outsourcing: inter-firm governance perspective",
                    "url": "https://consensus.app/papers/details/w:410fc155-fdcb-4778-9cc0-9e0f9edf5d68/?utm_source=claude_desktop",
                    "authors": "Hyung Jin Kim et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Through what does size affect the fixed-price choice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-20",
            "claim": "Clients choose fixed-price contracts more often when knowledge specificity is low and task scope is large, and project size affects the choice through how detailed the project is",
            "grade": "moderate",
            "boundary": "[12]: 1,035 contract choices at 223 clients. [14]: one European bank's contract portfolio",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A Knowledge-Based Perspective on Contract Choice in Application Outsourcing",
                    "url": "https://consensus.app/papers/details/w:296a7270-d256-43f1-9318-bba467d8aa67/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher and Matthias Stuermer",
                    "year": 2018
                },
                {
                    "n": 14,
                    "title": "Why project size matters for contract choice in software development outsourcing",
                    "url": "https://consensus.app/papers/details/w:2729195b-70c1-44b6-8ad6-7f7d44fc622d/?utm_source=claude_desktop",
                    "authors": "Lior Fink and Yossi Lichtenstein",
                    "year": 2014
                }
            ]
        }
    ],
    "What advantage do clients see in forced updates?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-175",
            "claim": "In cloud ERP the vendor imposes updates, and clients report the size and timing of updates, poor communication and removed functions as the main problems.",
            "grade": "moderate",
            "boundary": "A multiple case study of 10 Norwegian client organizations and one cloud ERP vendor [Bjelland and Haddara 2018]. The clients also saw an advantage: all users always have the same version.",
            "role": "key",
            "sources": [
                {
                    "n": 240,
                    "title": "Evolution of ERP Systems in the Cloud: A Study on System Updates",
                    "url": "https://consensus.app/papers/details/w:8b30ee90-ad99-469c-b98f-1d0a33fcbc84/?utm_source=claude_desktop",
                    "authors": "Bjelland and Haddara",
                    "year": 2018
                }
            ]
        }
    ],
    "What are they trading against later restructuring?": [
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
    "What barrier did hackathon case studies name here?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-192",
            "claim": "A corporate hackathon project continues after the event only when the organization commits resources to it, the team skills fit, and the project fits into company operations.",
            "grade": "moderate",
            "boundary": "Case studies at one multinational with presence in several African countries and in one corporate hackathon series. Prior commitments of the unit that had to take over the project were a barrier.",
            "role": "key",
            "sources": [
                {
                    "n": 275,
                    "title": "Factors influencing post-hackathon project continuation in an African corporate setting",
                    "url": "https://consensus.app/papers/details/w:49f6a80c-a5d4-479d-af30-7969d653b1c3/?utm_source=claude_desktop",
                    "authors": "Zanele Ratsoga et al.",
                    "year": 2023
                },
                {
                    "n": 276,
                    "title": "Utilizing Hackathons to Foster Sustainable Product Innovation - The Case of a Corporate Hackathon Series",
                    "url": "https://consensus.app/papers/details/w:a6992780-6e7f-447b-9acd-017877cfbca7/?utm_source=claude_desktop",
                    "authors": "Alar Leemet et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What base-estimate uplift did that need?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-62",
            "claim": "Because realized costs of public IT projects are heavy-tailed, a budget with an 80 percent chance of holding needed an uplift of about 38 percent on the base estimate, and a 90 percent chance needed about 110 percent.",
            "grade": "moderate",
            "boundary": "A reference class of 140 completed public IT projects, applied in retrospect to 69 Danish state IT projects. With the P80 uplift, the share over budget fell from 59.4 to 11.5 percent. Conference paper, one study.",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Mitigate Public IT Cost Overruns Through Empirically Based Reference Class Forecasting and Cost-Benefit Analysis Theory",
                    "url": "https://consensus.app/papers/details/w:109d85db-5377-4e8e-a26e-8c6d0daa8d96/?utm_source=claude_desktop",
                    "authors": "Katrine Galsgaard Villumsen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What best describes how those teams decided?": [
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
    "What can a shared prototype help bridge?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-194",
            "claim": "Prototypes act as boundary objects that bridge knowledge gaps between developers, designers, users, managers and external parties.",
            "grade": "moderate",
            "boundary": "One distributed agile project observed over 46 meetings [Huber], one new product development case with action research [Bogers], and five software startups that used MVPs to bridge gaps with investors and customers [Nguyen Duc].",
            "role": "key",
            "sources": [
                {
                    "n": 279,
                    "title": "The use of prototypes to bridge knowledge boundaries in agile software development",
                    "url": "https://consensus.app/papers/details/w:ed8e7349-b899-4f20-8149-ea39592857a5/?utm_source=claude_desktop",
                    "authors": "Thomas Huber et al.",
                    "year": 2019
                },
                {
                    "n": 280,
                    "title": "Collaborative Prototyping: Cross‐Fertilization of Knowledge in Prototype‐Driven Problem Solving",
                    "url": "https://consensus.app/papers/details/w:0c93dc16-005e-4143-8b3c-ff1d8ae245f1/?utm_source=claude_desktop",
                    "authors": "Marcel L. A. M. Bogers et al.",
                    "year": 2013
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What can external auditing create with the team?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-85",
            "claim": "External auditing of IT project status can create a self-reinforcing cycle of distrust between the project team and the auditors.",
            "grade": "moderate",
            "boundary": "Grounded theory from 118 interviews on nine IT projects in one US state's government agencies, all under an IT oversight board.",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "The Dynamics of IT Project Status Reporting: A Self-Reinforcing Cycle of Distrust",
                    "url": "https://consensus.app/papers/details/w:cba488ab-d3ee-47c4-bf7e-44adca3a1f17/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What can heavy modification do to later upgrades?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-155",
            "claim": "The more an ERP system is customized, the more support and maintenance effort it needs after go-live, and heavy modification can make later upgrades too costly to do.",
            "grade": "moderate",
            "boundary": "One quantitative study of support calls at one ERP provider [Koch and Mitteregger 2014]. Case studies in Poland [Domagala et al. 2021] and the UK [Light 2001]. One simulation built on a case [Fryling 2010]. Only the first measures the effect statistically.",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Linking customisation of ERP systems to support effort: an empirical study",
                    "url": "https://consensus.app/papers/details/w:96c64b77-ce6c-4865-a0c4-7606170f3df4/?utm_source=claude_desktop",
                    "authors": "Koch and Mitteregger",
                    "year": 2014
                },
                {
                    "n": 198,
                    "title": "Post-Implementation ERP Software Development: Upgrade or Reimplementation",
                    "url": "https://consensus.app/papers/details/w:c923602f-eda9-49ec-83a1-583666931594/?utm_source=claude_desktop",
                    "authors": "Domagała et al.",
                    "year": 2021
                },
                {
                    "n": 199,
                    "title": "The maintenance implications of the customization of ERP software",
                    "url": "https://consensus.app/papers/details/w:31100033-ca55-4c16-9748-5c1cb83a41c7/?utm_source=claude_desktop",
                    "authors": "Light",
                    "year": 2001
                },
                {
                    "n": 200,
                    "title": "Estimating the impact of enterprise resource planning project management decisions on post-implementation maintenance costs: a case study using simulation modelling",
                    "url": "https://consensus.app/papers/details/w:ac55d587-fd29-40b4-9799-a901ef6216d0/?utm_source=claude_desktop",
                    "authors": "Fryling",
                    "year": 2010
                }
            ]
        }
    ],
    "What can the review of 24 studies support?": [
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
    "What comments does a polished mockup mostly draw?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-184",
            "claim": "Low-fidelity prototypes draw more new ideas and more kinds of feedback, while high-fidelity prototypes draw comments on surface details and refinements of the current design.",
            "grade": "moderate",
            "boundary": "Small samples: 12 testers of a booking app, a multi-touch tabletop interface, and children who tested toys. Derboven warns that high-level interactions seen on a low-fidelity prototype do not always carry over to the real system.",
            "role": "key",
            "sources": [
                {
                    "n": 258,
                    "title": "Exploring the influence of prototyping fidelity on feedback for an app with multi-sided interaction model",
                    "url": "https://consensus.app/papers/details/w:3860a7a1-3a5d-4b29-9f71-14f3732ec50e/?utm_source=claude_desktop",
                    "authors": "Sanobar",
                    "year": 2023
                },
                {
                    "n": 259,
                    "title": "Comparing user interaction with low and high fidelity prototypes of tabletop surfaces",
                    "url": "https://consensus.app/papers/details/w:e872cf55-f0a7-47be-afca-871366b0927a/?utm_source=claude_desktop",
                    "authors": "Jan Derboven et al.",
                    "year": 2010
                },
                {
                    "n": 260,
                    "title": "Designing toy prototypes: an exploration of how fidelity affects children’s feedback on prototypes",
                    "url": "https://consensus.app/papers/details/w:b8493399-fb7f-41f9-9a71-493a4d1a964a/?utm_source=claude_desktop",
                    "authors": "Andria Carolynn Codner et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What defect severity did late design changes relate to?": [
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
    "What did 171 projects show about that hundredfold law?": [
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
    "What did 42,330 projects show participation to be?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-142",
            "claim": "User participation in information systems development is minimally to moderately beneficial, with stronger effects on attitudes and behavior than on productivity",
            "grade": "strong",
            "boundary": "[He 2008]: meta-analysis of 82 studies. [Schermann 2018]: meta-analytic SEM on 226 studies and 42,330 projects, where participation was necessary but not sufficient",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He et al.",
                    "year": 2008
                },
                {
                    "n": 183,
                    "title": "User Participation in Information Systems Projects: Necessary But Not Sufficient",
                    "url": "https://consensus.app/papers/details/w:0fdd6b64-b8e3-489c-b712-c08d81ece2d5/?utm_source=claude_desktop",
                    "authors": "Michael Schermann et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did a field trial find about hourly freelancer cost?": [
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
    "What did a survey of 307 developers link this to?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-125",
            "claim": "Among software developers, emotional attachment drives development beyond customer needs, and an intuitive thinking style favors the inclusion of extra features in the product scope",
            "grade": "moderate",
            "boundary": "Survey of 307 software developers. Self-reported traits and behavior",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Developing software beyond customer needs and plans: an exploratory study of its forms and individual-level drivers",
                    "url": "https://consensus.app/papers/details/w:859e93c7-a7a0-4a03-8d13-d90f31cc135d/?utm_source=claude_desktop",
                    "authors": "Mattia Bianchi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did adaptation do to the fit effect?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-157",
            "claim": "ERP implementation success depends significantly on the organizational fit between the package and the adopting organization.",
            "grade": "strong",
            "boundary": "A field survey of 34 organizations in Korea [Hong and Kim 2002], a survey of top 500 Taiwanese enterprises [Chen et al. 2009], and over 400 misalignments at three sites [Sia and Soh 2007]. Chen et al. found that adaptation did not moderate the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "The critical success factors for ERP implementation: an organizational fit perspective",
                    "url": "https://consensus.app/papers/details/w:11204ad3-778a-4ed7-ad83-5a8824933fbc/?utm_source=claude_desktop",
                    "authors": "Hong and Kim",
                    "year": 2002
                },
                {
                    "n": 204,
                    "title": "A Study of Successful ERP,  From the Organization Fit Perspective",
                    "url": "https://consensus.app/papers/details/w:1913cfa0-6b36-4f7f-8c83-5e6dba4dcfe0/?utm_source=claude_desktop",
                    "authors": "Chen et al.",
                    "year": 2009
                },
                {
                    "n": 205,
                    "title": "An assessment of package, organisation misalignment: institutional and ontological structures",
                    "url": "https://consensus.app/papers/details/w:089d6294-b838-4455-a97c-9afa94dc5662/?utm_source=claude_desktop",
                    "authors": "Sia and Soh",
                    "year": 2007
                }
            ]
        }
    ],
    "What did client change requests correlate with?": [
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
    "What did experiments find about specifying a feature?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-124",
            "claim": "Developers who specify a nice-to-have feature come to value it more than before, and this emotional involvement (IKEA and endowment effects) contributes to over-requirement, also called gold plating",
            "grade": "moderate",
            "boundary": "Experiments with more than 200 participants, mostly undergraduate students, from one research group",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Explaining over-requirement in software development projects: An experimental investigation of behavioral effects",
                    "url": "https://consensus.app/papers/details/w:fc656722-2516-445b-99f5-ee8b4b5346fe/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2014
                },
                {
                    "n": 160,
                    "title": "OVER-REQUIREMENT IN SOFTWARE DEVELOPMENT: AN EMPIRICAL INVESTIGATION OF THE 'IKEA' EFFECT",
                    "url": "https://consensus.app/papers/details/w:d9c52def-789a-4214-9d63-67f06d3aa82e/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did experiments show drives developer over-requirement?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-124",
            "claim": "Developers who specify a nice-to-have feature come to value it more than before, and this emotional involvement (IKEA and endowment effects) contributes to over-requirement, also called gold plating",
            "grade": "moderate",
            "boundary": "Experiments with more than 200 participants, mostly undergraduate students, from one research group",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Explaining over-requirement in software development projects: An experimental investigation of behavioral effects",
                    "url": "https://consensus.app/papers/details/w:fc656722-2516-445b-99f5-ee8b4b5346fe/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2014
                },
                {
                    "n": 160,
                    "title": "OVER-REQUIREMENT IN SOFTWARE DEVELOPMENT: AN EMPIRICAL INVESTIGATION OF THE 'IKEA' EFFECT",
                    "url": "https://consensus.app/papers/details/w:d9c52def-789a-4214-9d63-67f06d3aa82e/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2012
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-150",
            "claim": "Gold plating, which adds features that the customer did not ask for, raises customer satisfaction",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 192,
                    "title": "Goldplating Software: Another Step To Customer Gratitude",
                    "url": "https://consensus.app/papers/details/w:e0231cdf-b12d-4dd9-b296-f942ef587131/?utm_source=claude_desktop",
                    "authors": "Unknown authors",
                    "year": 2009
                },
                {
                    "n": 193,
                    "title": "Excessive software development: Practices and penalties",
                    "url": "https://consensus.app/papers/details/w:d1f8034c-0916-443d-b6df-a927abcdb687/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2016
                },
                {
                    "n": 194,
                    "title": "On the nature, origins and outcomes of Over Featuring in the new product development process",
                    "url": "https://consensus.app/papers/details/w:b636408d-650f-451b-9352-85ea66350c10/?utm_source=claude_desktop",
                    "authors": "Giacomo Marzi",
                    "year": 2022
                }
            ]
        }
    ],
    "What did fidelity comparisons find about problems uncovered?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-183",
            "claim": "Low-fidelity and high-fidelity prototypes uncover substantially the same usability problems in user tests.",
            "grade": "strong",
            "boundary": "Lab usability tests of a CD-ROM book, a voice response system, web sites, a library search system, a floor scrubber and a clinical IT tool. Error counts differed a little in some studies. The problem types did not.",
            "role": "key",
            "sources": [
                {
                    "n": 253,
                    "title": "Usability problem identification using both low- and high-fidelity prototypes",
                    "url": "https://consensus.app/papers/details/w:520073e1-9ce5-4cf7-b6f0-9d35186f1a59/?utm_source=claude_desktop",
                    "authors": "Robert A. Virzi et al.",
                    "year": 1996
                },
                {
                    "n": 254,
                    "title": "High-Fidelity or Low-Fidelity, Paper or Computer? Choosing Attributes when Testing Web Prototypes",
                    "url": "https://consensus.app/papers/details/w:4b169dd9-63c2-4f3b-9e6a-f5c807b97cff/?utm_source=claude_desktop",
                    "authors": "Miriam Walker et al.",
                    "year": 2002
                },
                {
                    "n": 255,
                    "title": "Usability Evaluation and Prototype Fidelity: Users and Usability Professionals",
                    "url": "https://consensus.app/papers/details/w:3eef4116-1efb-485e-880f-af94f66bc734/?utm_source=claude_desktop",
                    "authors": "Michael Catani et al.",
                    "year": 1998
                },
                {
                    "n": 256,
                    "title": "The influence of user expertise and prototype fidelity in usability tests",
                    "url": "https://consensus.app/papers/details/w:f1dd7b95-0448-425b-8c9c-6f18425e196c/?utm_source=claude_desktop",
                    "authors": "Jürgen Sauer et al.",
                    "year": 2009
                },
                {
                    "n": 257,
                    "title": "Usability Evaluation Ecological Validity: Is More Always Better?",
                    "url": "https://consensus.app/papers/details/w:779774c3-2a12-4bc7-a606-b0974a9bf198/?utm_source=claude_desktop",
                    "authors": "Romaric Marcilly et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-205",
            "claim": "A prototype must look and behave like the final product to give valid user feedback.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 253,
                    "title": "Usability problem identification using both low- and high-fidelity prototypes",
                    "url": "https://consensus.app/papers/details/w:520073e1-9ce5-4cf7-b6f0-9d35186f1a59/?utm_source=claude_desktop",
                    "authors": "Robert A. Virzi et al.",
                    "year": 1996
                },
                {
                    "n": 254,
                    "title": "High-Fidelity or Low-Fidelity, Paper or Computer? Choosing Attributes when Testing Web Prototypes",
                    "url": "https://consensus.app/papers/details/w:4b169dd9-63c2-4f3b-9e6a-f5c807b97cff/?utm_source=claude_desktop",
                    "authors": "Miriam Walker et al.",
                    "year": 2002
                },
                {
                    "n": 255,
                    "title": "Usability Evaluation and Prototype Fidelity: Users and Usability Professionals",
                    "url": "https://consensus.app/papers/details/w:3eef4116-1efb-485e-880f-af94f66bc734/?utm_source=claude_desktop",
                    "authors": "Michael Catani et al.",
                    "year": 1998
                },
                {
                    "n": 257,
                    "title": "Usability Evaluation Ecological Validity: Is More Always Better?",
                    "url": "https://consensus.app/papers/details/w:779774c3-2a12-4bc7-a606-b0974a9bf198/?utm_source=claude_desktop",
                    "authors": "Romaric Marcilly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did field data show about these two decisions?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-165",
            "claim": "Firms decide whether to build or buy software and whether to do the work in-house or outsource it together, because the two decisions interact.",
            "grade": "moderate",
            "boundary": "Field data on actual business decisions, analysed with multinomial logit [Nelson et al. 1998, Nelson et al. 1996]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 219,
                    "title": "Software Acquisition: The Custom/Package and lnsource/Outsource Dimensions",
                    "url": "https://consensus.app/papers/details/w:6add5e1a-1853-4908-a1c0-0b058d6dde84/?utm_source=claude_desktop",
                    "authors": "Nelson et al.",
                    "year": 1998
                },
                {
                    "n": 220,
                    "title": "Two dimensions of software acquisition",
                    "url": "https://consensus.app/papers/details/w:a0d3b06f-1caa-473d-99de-63fb941232cc/?utm_source=claude_desktop",
                    "authors": "Nelson et al.",
                    "year": 1996
                }
            ]
        }
    ],
    "What did flexibility clauses go with in renegotiations?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-101",
            "claim": "In IT outsourcing contracts, flexibility provisions, termination-for-convenience rights and vendor rights to reuse know-how are associated with renegotiations that improve value for both parties.",
            "grade": "moderate",
            "boundary": "141 IT outsourcing contracts. Results held after checks for endogeneity and adverse selection.",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Contractual Flexibility, Rent Seeking, and Renegotiation Design: An Empirical Analysis of Information Technology Outsourcing Contracts",
                    "url": "https://consensus.app/papers/details/w:7dbf7a21-9fdd-420f-876d-ac419c7064a1/?utm_source=claude_desktop",
                    "authors": "Anjana Susarla",
                    "year": 2012
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-121",
            "claim": "A renegotiation of an IT outsourcing contract is a sign that the vendor is acting opportunistically.",
            "grade": "folklore",
            "boundary": "IT outsourcing contracts and EU public contracts. Renegotiation can be opportunistic, but it is often value-improving.",
            "role": "distractor",
            "sources": [
                {
                    "n": 127,
                    "title": "Contractual Flexibility, Rent Seeking, and Renegotiation Design: An Empirical Analysis of Information Technology Outsourcing Contracts",
                    "url": "https://consensus.app/papers/details/w:7dbf7a21-9fdd-420f-876d-ac419c7064a1/?utm_source=claude_desktop",
                    "authors": "Anjana Susarla",
                    "year": 2012
                },
                {
                    "n": 155,
                    "title": "The interplay of discretion and complexity in public contracting and renegotiations",
                    "url": "https://consensus.app/papers/details/w:0d7cd59c-8eb8-4c48-b3a5-be0f14c53176/?utm_source=claude_desktop",
                    "authors": "Fernando Deodato Domingos et al.",
                    "year": 2025
                },
                {
                    "n": 35,
                    "title": "The Winner's Curse in IT Outsourcing: Strategies for Avoiding Relational Trauma",
                    "url": "https://consensus.app/papers/details/w:b40604ff-b5ee-4158-bdd9-1d9825b2d667/?utm_source=claude_desktop",
                    "authors": "Thomas Kern",
                    "year": 2002
                }
            ]
        }
    ],
    "What did hypothesis-trained entrepreneurs do more often?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-198",
            "claim": "In randomized trials, entrepreneurs trained to state their ideas as hypotheses and test them before committing dropped more ideas and made a few strategic pivots instead of none or many.",
            "grade": "moderate",
            "boundary": "Four randomized trials with 759 early-stage firms in one replication [Camuffo]. A trial with Tanzanian entrepreneurs found higher economic performance [Agarwal]. 152 I-Corps teams showed that hypothesis formulation, probing and idea convergence link up [Leatherbee].",
            "role": "key",
            "sources": [
                {
                    "n": 292,
                    "title": "A scientific approach to entrepreneurial decision‐making: Large‐scale replication and extension",
                    "url": "https://consensus.app/papers/details/w:0cc44dd6-e0c5-464e-b7a9-067273c6be15/?utm_source=claude_desktop",
                    "authors": "Arnaldo Camuffo et al.",
                    "year": 2024
                },
                {
                    "n": 293,
                    "title": "Does a Theory-of-Value Add Value? Evidence from a Randomized Control Trial with Tanzanian Entrepreneurs",
                    "url": "https://consensus.app/papers/details/w:4d970830-7fd4-400c-82ed-de72b6905771/?utm_source=claude_desktop",
                    "authors": "Rajshree Agarwal et al.",
                    "year": 2025
                },
                {
                    "n": 294,
                    "title": "The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas",
                    "url": "https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop",
                    "authors": "Michael Leatherbee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did industrial studies link systematic reuse to?": [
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
    "What did it find for schedule targets?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-60",
            "claim": "Longer IT projects carry more cost risk: each extra year of duration added about 4.2 percentage points of average cost risk in public IT projects, and shorter projects met their budget targets more often.",
            "grade": "moderate",
            "boundary": "[Budzier 2013]: public-sector IT projects, preprint. [El Emam 2008]: IT departments, with equivocal evidence for schedule targets.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                },
                {
                    "n": 17,
                    "title": "A Replicated Survey of IT Software Project Failures",
                    "url": "https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam and A. Güneş Koru",
                    "year": 2008
                }
            ]
        }
    ],
    "What did IT's tail parameter imply for the mean?": [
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
    "What did lab experiments show about this reasoning?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-64",
            "claim": "Decision makers are more willing to keep funding a failing IT project when more money has already been spent on it and when the project is closer to completion.",
            "grade": "strong",
            "boundary": "Role-playing laboratory experiments with students and managers, repeated across cultures (Finland, the Netherlands, Singapore). The presence of an alternative course of action moderated the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The effects of sunk cost and project completion on information technology project escalation",
                    "url": "https://consensus.app/papers/details/w:0814b932-b694-468c-80c5-778e7959237a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1995
                },
                {
                    "n": 79,
                    "title": "A Cross-Cultural Study on Escalation of Commitment Behavior in Software Projects1",
                    "url": "https://consensus.app/papers/details/w:6e867359-9d56-47c8-8a1d-e1b606b2d622/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 80,
                    "title": "Understanding Runaway Information Technology Projects: Results from an International Research Program Based on Escalation Theory",
                    "url": "https://consensus.app/papers/details/w:e3a85d40-49ff-4d0b-a47d-7eeaf78d5715/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1994
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-89",
            "claim": "Money already spent on a troubled IT project is a sound reason to keep funding it.",
            "grade": "folklore",
            "boundary": "[Keil 1995]: subjects justified continuation mostly by the sunk cost. The new escalation rows correct it: escalated projects had worse outcomes [Keil 2000 escalation survey].",
            "role": "distractor",
            "sources": [
                {
                    "n": 78,
                    "title": "The effects of sunk cost and project completion on information technology project escalation",
                    "url": "https://consensus.app/papers/details/w:0814b932-b694-468c-80c5-778e7959237a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1995
                },
                {
                    "n": 76,
                    "title": "Why Software Projects Escalate: An Empirical Analysis and Test of Four Theoretical Models1, 2",
                    "url": "https://consensus.app/papers/details/w:781f877d-9262-4bda-9456-fc24d8a7af5e/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                }
            ]
        }
    ],
    "What did MVP development depend on most?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-189",
            "claim": "MVP development in software startups depends most on the founders' experience and technical skills.",
            "grade": "moderate",
            "boundary": "13 Finnish startups and five support organizations [Tripathi], and interviews with founders who named lack of development experience and choice of technology as their main MVP difficulties [Matturro].",
            "role": "key",
            "sources": [
                {
                    "n": 271,
                    "title": "Startup ecosystem effect on minimum viable product development in software startups",
                    "url": "https://consensus.app/papers/details/w:b7f72c58-ebcc-45e2-9d02-716a0d86c0ab/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2019
                },
                {
                    "n": 272,
                    "title": "Minimum Viable Product Creation and Validation in Software Startups",
                    "url": "https://consensus.app/papers/details/w:aa34999b-98f2-45b2-ba40-50cff375aade/?utm_source=claude_desktop",
                    "authors": "Gerardo Matturro et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did national culture change in those experiments?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-68",
            "claim": "Whether people report bad news about a troubled software project depends on the organizational climate, that is, whether reporting is rewarded or punished, and on whether the bad news can stay hidden.",
            "grade": "strong",
            "boundary": "Role-playing experiments in the United States and Singapore [Tan 2003], with the climate of silence tested in [Park 2009] and agency constructs in [Keil 2004]. National culture changed the size of each effect.",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Reporting bad news about software projects: impact of organizational climate and information asymmetry in an individualistic and a collectivistic culture",
                    "url": "https://consensus.app/papers/details/w:a0098479-2927-4c67-964d-8c98ff040a8d/?utm_source=claude_desktop",
                    "authors": "Bernard C. Y. Tan et al.",
                    "year": 2003
                },
                {
                    "n": 87,
                    "title": "Organizational Silence and Whistle‐Blowing on IT Projects: An Integrated Model*",
                    "url": "https://consensus.app/papers/details/w:d9ce2990-7877-4e7a-a4a3-a95cbb6778d6/?utm_source=claude_desktop",
                    "authors": "ChongWoo Park et al.",
                    "year": 2009
                },
                {
                    "n": 88,
                    "title": "'Why didn't somebody tell me?': climate, information asymmetry, and bad news about troubled projects",
                    "url": "https://consensus.app/papers/details/w:18c45a14-761f-4972-a729-1fb4f7fe33b2/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "What did new-requirement change requests increase?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-126",
            "claim": "In waterfall projects, change requests for new requirements increased both effort and injected defects, change requests for incorrect requirements increased defects and led to more new requirements, and change requests for incomplete requirements had no measurable effect",
            "grade": "moderate",
            "boundary": "49 waterfall projects at one CMMI level 5 organization. Narrows -04 by separating change requests by cause",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Impact of incorrect and new requirements on waterfall software project outcomes",
                    "url": "https://consensus.app/papers/details/w:33fa1254-36ad-478d-8f15-3ea742702188/?utm_source=claude_desktop",
                    "authors": "Kaushal Chari et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did overscoping do under agile practices?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-134",
            "claim": "Overscoping still occurred under agile requirements practices, but continuous scope prioritization with gradual requirements detailing and close cross-functional cooperation made the overload more manageable and less wasteful",
            "grade": "moderate",
            "boundary": "Same single case company as the row above. Perceived waste, not measured waste",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Are you biting off more than you can chew? A case study on causes and effects of overscoping in large-scale software engineering",
                    "url": "https://consensus.app/papers/details/w:c8b2ee44-2a68-498d-a93b-09690fe41272/?utm_source=claude_desktop",
                    "authors": "Elizabeth Bjarnason et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did overscoping lead to there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-133",
            "claim": "Overscoping in a large market-driven software company was mainly caused by a fast, continuous inflow of requirements, weak awareness of overall goals and low developer involvement in early phases, and it led to quality issues, delays and unmet customer expectations",
            "grade": "moderate",
            "boundary": "Nine interviews at one large market-driven company, validated by six other practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Are you biting off more than you can chew? A case study on causes and effects of overscoping in large-scale software engineering",
                    "url": "https://consensus.app/papers/details/w:c8b2ee44-2a68-498d-a93b-09690fe41272/?utm_source=claude_desktop",
                    "authors": "Elizabeth Bjarnason et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did parallel prototyping produce besides better designs?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-185",
            "claim": "Building several prototypes in parallel before feedback produced better designs and more exploration than refining one prototype in series.",
            "grade": "moderate",
            "boundary": "Novice designers who made web advertisements, and first-year engineering students in design competitions. A second Dow study, a simple mechanical task, found no performance difference.",
            "role": "key",
            "sources": [
                {
                    "n": 261,
                    "title": "Parallel prototyping leads to better design results, more divergence, and increased self-efficacy",
                    "url": "https://consensus.app/papers/details/w:17207089-a5e4-4514-b52e-6b1a0f3a5b1b/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2010
                },
                {
                    "n": 262,
                    "title": "Comparing parallel and iterative prototyping strategies during engineering design",
                    "url": "https://consensus.app/papers/details/w:b95ee109-ae64-4da2-af96-750f52641c1c/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2022
                },
                {
                    "n": 263,
                    "title": "Student Perceptions of an Iterative or Parallel Prototyping Strategy During a Design Competition",
                    "url": "https://consensus.app/papers/details/w:26e6c2db-f289-41e8-aff8-4c86b3457580/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2024
                },
                {
                    "n": 264,
                    "title": "The Effect of Parallel Prototyping on Design Performance, Learning, and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/w:1e814a1b-8386-41dc-8240-39a5409aa14a/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did post-release analyses show those links do?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-141",
            "claim": "Dependencies between requirements strongly affect which requirements can be selected for a release and the resulting project plan",
            "grade": "moderate",
            "boundary": "[Li 2010]: simulations on real-life data. [Karlsson 2006]: two industrial case studies of post-release analysis",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "An integrated approach for requirement selection and scheduling in software release planning",
                    "url": "https://consensus.app/papers/details/w:9f92a0cb-55ca-4637-a8ec-06f2f5861e0f/?utm_source=claude_desktop",
                    "authors": "Chen Li et al.",
                    "year": 2010
                },
                {
                    "n": 181,
                    "title": "CASE STUDIES IN PROCESS IMPROVEMENT THROUGH RETROSPECTIVE ANALYSIS OF RELEASE PLANNING DECISIONS",
                    "url": "https://consensus.app/papers/details/w:3161d8a3-65df-4d77-99a0-77cfee8b2a23/?utm_source=claude_desktop",
                    "authors": "Lena Karlsson et al.",
                    "year": 2006
                }
            ]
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
    "What did simulations find for that schedule?": [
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
        }
    ],
    "What did simulations predict for that schedule?": [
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
    "What did stable requirements improve in outsourced projects?": [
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
    "What did tendering give compared with direct negotiation?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-113",
            "claim": "For IT support and maintenance contracts, competitive tendering did not give lower prices than direct negotiation but went with better performance, and first-term contracts cost more than repeat contracts.",
            "grade": "moderate",
            "boundary": "48 IT support and maintenance contracts, public and private sectors. A small sample.",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Modelling the Price, Performance and Contract Characteristics of it Outsourcing",
                    "url": "https://consensus.app/papers/details/w:f94ab9b0-9b12-4bcf-bb9c-e64395ebdbd1/?utm_source=claude_desktop",
                    "authors": "Simon Domberger et al.",
                    "year": 2000
                }
            ]
        }
    ],
    "What did that reference data do to scope overload?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-135",
            "claim": "When people choose which features to include in a fixed-duration software project, they include more features than fit (scope overload), and reference information about past completion times reduces this but does not remove it",
            "grade": "moderate",
            "boundary": "Randomized experiment with four groups. The study also measured time underestimation, which belongs to agile under ADR 0003. Key only the scope decision",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Can the outside‐view approach improve planning decisions in software development projects?",
                    "url": "https://consensus.app/papers/details/w:4c9215e8-549c-4a0d-ba1a-0ac01817b698/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the partnership pairing strengthen?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-96",
            "claim": "Among outsourcing contract types, only a partnership contract held alongside a fixed-price or time-and-materials contract strengthened the effect of relationship quality on strategic innovation.",
            "grade": "moderate",
            "boundary": "Pan-European survey of 248 large client firms of IT and business process outsourcing. Fixed-price and time-and-materials contracts alone showed no such effect.",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Strategic innovation through outsourcing: The role of relational and contractual governance",
                    "url": "https://consensus.app/papers/details/w:17516ea3-bf61-4119-ac9a-85a8e74a7c15/?utm_source=claude_desktop",
                    "authors": "Ilan Oshri et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the prototypes help those groups do?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-194",
            "claim": "Prototypes act as boundary objects that bridge knowledge gaps between developers, designers, users, managers and external parties.",
            "grade": "moderate",
            "boundary": "One distributed agile project observed over 46 meetings [Huber], one new product development case with action research [Bogers], and five software startups that used MVPs to bridge gaps with investors and customers [Nguyen Duc].",
            "role": "key",
            "sources": [
                {
                    "n": 279,
                    "title": "The use of prototypes to bridge knowledge boundaries in agile software development",
                    "url": "https://consensus.app/papers/details/w:ed8e7349-b899-4f20-8149-ea39592857a5/?utm_source=claude_desktop",
                    "authors": "Thomas Huber et al.",
                    "year": 2019
                },
                {
                    "n": 280,
                    "title": "Collaborative Prototyping: Cross‐Fertilization of Knowledge in Prototype‐Driven Problem Solving",
                    "url": "https://consensus.app/papers/details/w:0c93dc16-005e-4143-8b3c-ff1d8ae245f1/?utm_source=claude_desktop",
                    "authors": "Marcel L. A. M. Bogers et al.",
                    "year": 2013
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did those two startups' MVPs reveal?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-186",
            "claim": "Practitioners mostly treat a minimum viable product as a first product version that delivers customer value, not as an experiment that tests a hypothesis.",
            "grade": "moderate",
            "boundary": "A qualitative survey of practitioners [Melegati], five early-stage startups [Nguyen Duc], and two startups where some hypotheses were never tested by an MVP and some MVPs tested no hypothesis [Khanna].",
            "role": "key",
            "sources": [
                {
                    "n": 265,
                    "title": "MVP and experimentation in software startups: a qualitative survey",
                    "url": "https://consensus.app/papers/details/w:53d5d78e-ebaa-4cff-8eb4-fe416887c52e/?utm_source=claude_desktop",
                    "authors": "Jorge Melegati et al.",
                    "year": 2020
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 267,
                    "title": "From MVPs to Pivots: A Hypothesis-Driven Journey of Two Software Startups",
                    "url": "https://consensus.app/papers/details/w:9c6b10b3-8e19-4ee8-a512-0480137aaab3/?utm_source=claude_desktop",
                    "authors": "Dron Khanna et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What differed between the two fidelity levels?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-183",
            "claim": "Low-fidelity and high-fidelity prototypes uncover substantially the same usability problems in user tests.",
            "grade": "strong",
            "boundary": "Lab usability tests of a CD-ROM book, a voice response system, web sites, a library search system, a floor scrubber and a clinical IT tool. Error counts differed a little in some studies. The problem types did not.",
            "role": "key",
            "sources": [
                {
                    "n": 253,
                    "title": "Usability problem identification using both low- and high-fidelity prototypes",
                    "url": "https://consensus.app/papers/details/w:520073e1-9ce5-4cf7-b6f0-9d35186f1a59/?utm_source=claude_desktop",
                    "authors": "Robert A. Virzi et al.",
                    "year": 1996
                },
                {
                    "n": 254,
                    "title": "High-Fidelity or Low-Fidelity, Paper or Computer? Choosing Attributes when Testing Web Prototypes",
                    "url": "https://consensus.app/papers/details/w:4b169dd9-63c2-4f3b-9e6a-f5c807b97cff/?utm_source=claude_desktop",
                    "authors": "Miriam Walker et al.",
                    "year": 2002
                },
                {
                    "n": 255,
                    "title": "Usability Evaluation and Prototype Fidelity: Users and Usability Professionals",
                    "url": "https://consensus.app/papers/details/w:3eef4116-1efb-485e-880f-af94f66bc734/?utm_source=claude_desktop",
                    "authors": "Michael Catani et al.",
                    "year": 1998
                },
                {
                    "n": 256,
                    "title": "The influence of user expertise and prototype fidelity in usability tests",
                    "url": "https://consensus.app/papers/details/w:f1dd7b95-0448-425b-8c9c-6f18425e196c/?utm_source=claude_desktop",
                    "authors": "Jürgen Sauer et al.",
                    "year": 2009
                },
                {
                    "n": 257,
                    "title": "Usability Evaluation Ecological Validity: Is More Always Better?",
                    "url": "https://consensus.app/papers/details/w:779774c3-2a12-4bc7-a606-b0974a9bf198/?utm_source=claude_desktop",
                    "authors": "Romaric Marcilly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What differs across fields in the Kano comparison?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-131",
            "claim": "The dynamic trajectories that the Kano model predicts for quality attributes over time are only partially confirmed when published Kano studies are compared",
            "grade": "moderate",
            "boundary": "Statistical comparison of Kano studies from many industrial fields, not software alone. Fields change at different paces",
            "role": "key",
            "sources": [
                {
                    "n": 168,
                    "title": "Verifying dynamic Kano’s model to support new product/service development",
                    "url": "https://consensus.app/papers/details/w:be14d9f5-6ffd-47ca-acf4-372430a7bcd5/?utm_source=claude_desktop",
                    "authors": "Yuri Borgianni",
                    "year": 2018
                }
            ]
        }
    ],
    "What do cloud migrations commonly underestimate?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-164",
            "claim": "Organizations that move systems to the cloud commonly underestimate the costs beyond the subscription or usage price, such as dependency management, re-architecting, compliance and change management.",
            "grade": "moderate",
            "boundary": "Ten international corporate banks [Kaya et al. 2020], and expert interviews on the vendor, customer and consultancy sides with one validating case [Makhlouf 2020].",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Kaya et al.",
                    "year": 2020
                },
                {
                    "n": 218,
                    "title": "Cloudy transaction costs: a dive into cloud computing economics",
                    "url": "https://consensus.app/papers/details/w:c2c5def0-e54d-45c2-ae52-fda9b70ad11f/?utm_source=claude_desktop",
                    "authors": "Makhlouf",
                    "year": 2020
                }
            ]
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
    "What do download counts tell you about defect density?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-172",
            "claim": "How widely a library is used or downloaded does not indicate its code quality or defect density.",
            "grade": "moderate",
            "boundary": "2,406 Maven components and their usage across 55,191 Java projects, with static-analysis defect density [Sajnani et al. 2014]. 44 SourceForge projects and downloads [Rahmani and Khazanchi 2010].",
            "role": "key",
            "sources": [
                {
                    "n": 234,
                    "title": "Is Popularity a Measure of Quality? An Analysis of Maven Components",
                    "url": "https://consensus.app/papers/details/w:5a1b8725-7b18-400d-a5ce-7ef2835634b7/?utm_source=claude_desktop",
                    "authors": "Sajnani et al.",
                    "year": 2014
                },
                {
                    "n": 235,
                    "title": "A Study on Defect Density of Open Source Software",
                    "url": "https://consensus.app/papers/details/w:90854e72-eb83-4a89-8e59-5c8ebcb6c998/?utm_source=claude_desktop",
                    "authors": "Rahmani and Khazanchi",
                    "year": 2010
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-181",
            "claim": "A widely used library has fewer defects, because many users look at its code.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 234,
                    "title": "Is Popularity a Measure of Quality? An Analysis of Maven Components",
                    "url": "https://consensus.app/papers/details/w:5a1b8725-7b18-400d-a5ce-7ef2835634b7/?utm_source=claude_desktop",
                    "authors": "Sajnani et al.",
                    "year": 2014
                },
                {
                    "n": 235,
                    "title": "A Study on Defect Density of Open Source Software",
                    "url": "https://consensus.app/papers/details/w:90854e72-eb83-4a89-8e59-5c8ebcb6c998/?utm_source=claude_desktop",
                    "authors": "Rahmani and Khazanchi",
                    "year": 2010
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
    "What do IT executives see as its biggest opportunity?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-160",
            "claim": "IT executives see cost advantages as the strongest opportunity of software as a service, and security threats as its dominant risk.",
            "grade": "moderate",
            "boundary": "349 IT executives at German adopter and non-adopter firms [Benlian and Hess 2011]. The ranking study [Safari et al. 2015] puts security and privacy in its top five factors.",
            "role": "key",
            "sources": [
                {
                    "n": 210,
                    "title": "Opportunities and risks of software-as-a-service: Findings from a survey of IT executives",
                    "url": "https://consensus.app/papers/details/w:7c1fe767-871e-47d2-9796-67e3a45b0e3b/?utm_source=claude_desktop",
                    "authors": "Benlian and Hess",
                    "year": 2011
                },
                {
                    "n": 209,
                    "title": "The adoption of software-as-a-service (SaaS): ranking the determinants",
                    "url": "https://consensus.app/papers/details/w:2660267f-cce9-4928-808e-2715d43a7bf6/?utm_source=claude_desktop",
                    "authors": "Safari et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do literature reviews say most such techniques lack?": [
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
    "What do ML deployment case reports actually show?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-201",
            "claim": "Machine learning projects meet deployment problems at every stage of the workflow, and a model built apart from the production environment, for example one that cannot connect to legacy systems, is a recurring cause of abandonment.",
            "grade": "moderate",
            "boundary": "A survey of published deployment case reports [Paleyes]. The second source is a narrative review that relies on Paleyes, so it does not add independent evidence.",
            "role": "key",
            "sources": [
                {
                    "n": 297,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes et al.",
                    "year": 2022
                },
                {
                    "n": 298,
                    "title": "WHY ML MODELS FAIL TO REACH PRODUCTION",
                    "url": "https://consensus.app/papers/details/w:b9539d6c-4d0e-40d1-a834-85c07af848ba/?utm_source=claude_desktop",
                    "authors": "Otávio Otávio Luís Pinheiro Oliveira",
                    "year": 2026
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-203",
            "claim": "Research shows that about 80 to 95 percent of enterprise AI projects fail to reach production.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 300,
                    "title": "PARA: A Production Agentic Readiness Assessment Framework for Closing the Enterprise AI Deployment Gap",
                    "url": "https://consensus.app/papers/details/w:7a345e03-3eea-4e76-9e24-c8d406cd4490/?utm_source=claude_desktop",
                    "authors": "Saurabh Yergattikar",
                    "year": 2026
                },
                {
                    "n": 301,
                    "title": "Insights into Predictive Analytics Deployment and Operations",
                    "url": "https://consensus.app/papers/details/w:ab7f422b-2643-4d22-95cd-5403f4eb4c38/?utm_source=claude_desktop",
                    "authors": "M. Kilpinen et al.",
                    "year": 2025
                },
                {
                    "n": 302,
                    "title": "The Deployment Wall: A Diagnostic Framework and Instrument for Enterprise AI in the Deployment Era",
                    "url": "https://consensus.app/papers/details/w:12a180bb-f2c9-4935-99e7-74c88a80f886/?utm_source=claude_desktop",
                    "authors": "Fabricio F. Costa",
                    "year": 2026
                },
                {
                    "n": 303,
                    "title": "Why Enterprise Agent Deployments Fail: A Field Taxonomy",
                    "url": "https://consensus.app/papers/details/w:ae8c1d3e-e832-4f80-a280-94290dbe7d13/?utm_source=claude_desktop",
                    "authors": "Karan Nisar",
                    "year": 2025
                }
            ]
        }
    ],
    "What do most industrial sourcing decisions rest on?": [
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
    "What do most studies find for mild pressure?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-69",
            "claim": "Small to moderate time pressure increases software development efficiency in most empirical studies, although most cost and process simulation models assume that a compressed schedule needs more total hours.",
            "grade": "strong",
            "boundary": "[Kuutila 2020]: systematic review of 102 papers, nine studies for and two against higher efficiency. [Mantyla 2014]: crossover experiment, 54 subjects, well-structured tasks.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-90",
            "claim": "Any schedule pressure lowers developer productivity, so a compressed schedule always needs more total effort.",
            "grade": "folklore",
            "boundary": "[Kuutila 2020] records the assumption in most cost estimation and process simulation models, and finds that nine of eleven quantitative studies report higher efficiency under small to medium pressure.",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do organizations mainly use that analysis for?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-80",
            "claim": "Organizations mainly use the cost-benefit analysis in an IT business case to get the project approved, and seldom use it to manage or evaluate benefits later.",
            "grade": "moderate",
            "boundary": "[Berg 2023]: 23 public IT projects. [Schwabe 2008]: interviews in 31 large Swiss financial companies. [Holgeid 2021]: the review reports that pre-project justification focuses on approval.",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Successful IT projects,  A multiple case study of benefits management practices",
                    "url": "https://consensus.app/papers/details/w:25c5b8e3-b118-41c2-9218-60618de70893/?utm_source=claude_desktop",
                    "authors": "Helene Berg et al.",
                    "year": 2023
                },
                {
                    "n": 107,
                    "title": "IT-Benefits-Management in the Swiss Financial Sector",
                    "url": "https://consensus.app/papers/details/w:8fe1a4d8-362d-4221-ae19-16ea5a106c38/?utm_source=claude_desktop",
                    "authors": "Gerhard Schwabe et al.",
                    "year": 2008
                },
                {
                    "n": 103,
                    "title": "Benefits management in software development: A systematic review of empirical studies",
                    "url": "https://consensus.app/papers/details/w:ca80b6ec-b2bd-4c17-af22-653ca41099c2/?utm_source=claude_desktop",
                    "authors": "Knut Kjetil Holgeid et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do people tend to do in that choice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-135",
            "claim": "When people choose which features to include in a fixed-duration software project, they include more features than fit (scope overload), and reference information about past completion times reduces this but does not remove it",
            "grade": "moderate",
            "boundary": "Randomized experiment with four groups. The study also measured time underestimation, which belongs to agile under ADR 0003. Key only the scope decision",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Can the outside‐view approach improve planning decisions in software development projects?",
                    "url": "https://consensus.app/papers/details/w:4c9215e8-549c-4a0d-ba1a-0ac01817b698/?utm_source=claude_desktop",
                    "authors": "Ofira Shmueli et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do practitioners rank above technical factors?": [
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
    "What do project surveys show about bought-component quality impact?": [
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
    "What do proof of concept reports rarely describe?": [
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
    "What do reviews name as these techniques' main limit?": [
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
    "What do reviews of MLOps platforms report on coverage?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-173",
            "claim": "No single MLOps tool or platform covers the whole machine learning lifecycle, so organizations combine several tools.",
            "grade": "moderate",
            "boundary": "A systematic review of MLOps tool literature, which also cites a review of 13 platforms with the same result [Micallef et al. 2026]. A tool survey that is a preprint [Hewage and Meedeniya 2022].",
            "role": "key",
            "sources": [
                {
                    "n": 236,
                    "title": "A Systematic Review of MLOps Tools: Tool Adoption, Lifecycle Coverage, and Critical Insights",
                    "url": "https://consensus.app/papers/details/w:db73ffee-6a50-4941-9079-7176fc6e1098/?utm_source=claude_desktop",
                    "authors": "Micallef et al.",
                    "year": 2026
                },
                {
                    "n": 237,
                    "title": "Machine Learning Operations: A Survey on MLOps Tool Support",
                    "url": "https://consensus.app/papers/details/w:0b5022b5-aacd-4e88-af5c-b65260df428e/?utm_source=claude_desktop",
                    "authors": "Hewage and Meedeniya",
                    "year": 2022
                }
            ]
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
    "What do some ERP customizations answer?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-156",
            "claim": "Part of the customization done in ERP projects rebuilds functions that the standard package already has, or answers misfits that are perceived rather than real.",
            "grade": "moderate",
            "boundary": "Qualitative data from ERP adoption projects and consultants [Rothenberger and Srite 2009]. Four small and medium-sized enterprises [van Beijsterveld and Van Groenendaal 2015].",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "An Investigation of Customization in ERP System Implementations",
                    "url": "https://consensus.app/papers/details/w:cf7f9673-0d72-436d-92e9-e513f804d819/?utm_source=claude_desktop",
                    "authors": "Rothenberger and Srite",
                    "year": 2009
                },
                {
                    "n": 202,
                    "title": "Solving misfits in ERP implementations by SMEs",
                    "url": "https://consensus.app/papers/details/w:0867c66a-8eaf-4341-859f-70b648838369/?utm_source=claude_desktop",
                    "authors": "van Beijsterveld and Van Groenendaal",
                    "year": 2015
                }
            ]
        }
    ],
    "What do switching costs average against yearly services spend?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-163",
            "claim": "The cost of switching an IT service vendor is large: on average about one third of a year of professional services spending, and higher for firms that stay with their vendor.",
            "grade": "moderate",
            "boundary": "Accounting data of 1,318 US credit unions over 11 years [Peukert 2018]. Switchers faced switching costs about 50 percent lower than stayers. The lock-in effect was about 70 percent of annual professional services spending.",
            "role": "key",
            "sources": [
                {
                    "n": 216,
                    "title": "Determinants and heterogeneity of switching costs in IT outsourcing: estimates from firm-level data",
                    "url": "https://consensus.app/papers/details/w:5aaec3e3-2b81-4018-8e5e-bcf1a29155b2/?utm_source=claude_desktop",
                    "authors": "Peukert",
                    "year": 2018
                }
            ]
        }
    ],
    "What do the authors say about later-phase fix costs?": [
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
        }
    ],
    "What do those clauses go with in renegotiations?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-101",
            "claim": "In IT outsourcing contracts, flexibility provisions, termination-for-convenience rights and vendor rights to reuse know-how are associated with renegotiations that improve value for both parties.",
            "grade": "moderate",
            "boundary": "141 IT outsourcing contracts. Results held after checks for endogeneity and adverse selection.",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Contractual Flexibility, Rent Seeking, and Renegotiation Design: An Empirical Analysis of Information Technology Outsourcing Contracts",
                    "url": "https://consensus.app/papers/details/w:7dbf7a21-9fdd-420f-876d-ac419c7064a1/?utm_source=claude_desktop",
                    "authors": "Anjana Susarla",
                    "year": 2012
                }
            ]
        }
    ],
    "What do well-structured SLAs do to client trust?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-94",
            "claim": "Well-structured service level agreements raise trust and commitment in IT outsourcing relationships, but the change provisions of an SLA can dampen trust and commitment.",
            "grade": "moderate",
            "boundary": "Surveys of IT executives, mainly South Korean. The dampening effect concerns the change characteristics only.",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                },
                {
                    "n": 121,
                    "title": "Facilitating relational governance through service level agreements in IT outsourcing: An application of the commitment, trust theory",
                    "url": "https://consensus.app/papers/details/w:fee03735-5eb1-4e7b-b70f-8471f8268d93/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What does a spike reveal in a user story?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-193",
            "claim": "Agile practitioners report that the main role of a spike is risk management, through an investigation that reveals the uncertainty in a user story.",
            "grade": "moderate",
            "boundary": "One research group, mixed methods with expert interviews and surveys. Efficiency and effectiveness are self-reported.",
            "role": "key",
            "sources": [
                {
                    "n": 277,
                    "title": "Spikes in Agile Software Development: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:77f4157b-c0d3-4ffe-aef8-876e523d674d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                },
                {
                    "n": 278,
                    "title": "An Empirical Investigation of Spikes in Agile Software Development",
                    "url": "https://consensus.app/papers/details/w:4f631791-aa82-4b74-bc92-f5441f37f04d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does ERP success depend on significantly?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-157",
            "claim": "ERP implementation success depends significantly on the organizational fit between the package and the adopting organization.",
            "grade": "strong",
            "boundary": "A field survey of 34 organizations in Korea [Hong and Kim 2002], a survey of top 500 Taiwanese enterprises [Chen et al. 2009], and over 400 misalignments at three sites [Sia and Soh 2007]. Chen et al. found that adaptation did not moderate the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "The critical success factors for ERP implementation: an organizational fit perspective",
                    "url": "https://consensus.app/papers/details/w:11204ad3-778a-4ed7-ad83-5a8824933fbc/?utm_source=claude_desktop",
                    "authors": "Hong and Kim",
                    "year": 2002
                },
                {
                    "n": 204,
                    "title": "A Study of Successful ERP,  From the Organization Fit Perspective",
                    "url": "https://consensus.app/papers/details/w:1913cfa0-6b36-4f7f-8c83-5e6dba4dcfe0/?utm_source=claude_desktop",
                    "authors": "Chen et al.",
                    "year": 2009
                },
                {
                    "n": 205,
                    "title": "An assessment of package, organisation misalignment: institutional and ontological structures",
                    "url": "https://consensus.app/papers/details/w:089d6294-b838-4455-a97c-9afa94dc5662/?utm_source=claude_desktop",
                    "authors": "Sia and Soh",
                    "year": 2007
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-178",
            "claim": "A packaged system built on industry best practice fits the buying organization, so a detailed fit-gap analysis is not needed.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 246,
                    "title": "Understanding Organization, Enterprise System Fit: A Path to Theorizing the Information Technology Artifact1",
                    "url": "https://consensus.app/papers/details/w:7ed45e03-4685-496b-b912-47e93b71d049/?utm_source=claude_desktop",
                    "authors": "Strong and Volkoff",
                    "year": 2010
                },
                {
                    "n": 247,
                    "title": "ERP and Organizational Misfits: An ERP Customization Journey",
                    "url": "https://consensus.app/papers/details/w:fd6d8a56-2588-473b-833c-36c31f4108d0/?utm_source=claude_desktop",
                    "authors": "Hustad et al.",
                    "year": 2016
                },
                {
                    "n": 248,
                    "title": "Enterprise Resource Planning Modification: A Literature Review",
                    "url": "https://consensus.app/papers/details/w:c1199be6-e0d2-4693-8bb0-daedaf96a7da/?utm_source=claude_desktop",
                    "authors": "Wijaya et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does extreme budget pressure do to cycle time?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-70",
            "claim": "Budget pressure has a U-shaped relation with software development cycle time and effort: moderate pressure shortens them and extreme pressure lengthens them again.",
            "grade": "moderate",
            "boundary": "[Nan 2009]: projects at one large technology firm, where schedule pressure did not show the U shape. [Nan 2003]: U-shaped relation between time pressure and cycle time, with no effect on quality.",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Impact of Budget and Schedule Pressure on Software Development Cycle Time and Effort",
                    "url": "https://consensus.app/papers/details/w:ecdfac82-bfb4-4fa1-817e-bfe2e8af9557/?utm_source=claude_desktop",
                    "authors": "Ning Nan et al.",
                    "year": 2009
                },
                {
                    "n": 92,
                    "title": "THE IMPACT OF SCHEDULE PRESSURE ON SOFTWARE DEVELOPMENT: A BEHAVIORAL PERSPECTIVE",
                    "url": "https://consensus.app/papers/details/w:451a4765-b3d6-48ed-a286-c726f936f217/?utm_source=claude_desktop",
                    "authors": "Ning Nan et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "What does project evidence say about bought components and quality?": [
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
    "What does release planning behave like in practice?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-140",
            "claim": "Release planning in practice behaves like a wicked problem, and optimization-based release planning models are seldom validated in full-scale industry use",
            "grade": "moderate",
            "boundary": "[Carlshamre 2002]: a provotype tool study, where the value-estimate-dependency model proved overly simplistic. [Svahnberg 2009]: review of 24 strategic release planning models",
            "role": "key",
            "sources": [
                {
                    "n": 178,
                    "title": "Release Planning in Market-Driven Software Product Development: Provoking an Understanding",
                    "url": "https://consensus.app/papers/details/w:60caa70b-f922-4c81-afdd-d3d1428c3866/?utm_source=claude_desktop",
                    "authors": "Pär Carlshamre",
                    "year": 2002
                },
                {
                    "n": 179,
                    "title": "A systematic review on strategic release planning models",
                    "url": "https://consensus.app/papers/details/w:494089e7-4976-4e54-98a3-c3deca1d69b7/?utm_source=claude_desktop",
                    "authors": "Mikael Svahnberg et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What does shipping prototype code to production risk?": [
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
    "What does small time pressure usually do to efficiency?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-69",
            "claim": "Small to moderate time pressure increases software development efficiency in most empirical studies, although most cost and process simulation models assume that a compressed schedule needs more total hours.",
            "grade": "strong",
            "boundary": "[Kuutila 2020]: systematic review of 102 papers, nine studies for and two against higher efficiency. [Mantyla 2014]: crossover experiment, 54 subjects, well-structured tasks.",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-90",
            "claim": "Any schedule pressure lowers developer productivity, so a compressed schedule always needs more total effort.",
            "grade": "folklore",
            "boundary": "[Kuutila 2020] records the assumption in most cost estimation and process simulation models, and finds that nine of eleven quantitative studies report higher efficiency under small to medium pressure.",
            "role": "distractor",
            "sources": [
                {
                    "n": 89,
                    "title": "Time pressure in software engineering: A systematic review",
                    "url": "https://consensus.app/papers/details/w:19e4210c-e59d-4fc6-870a-d48acdfa4fe9/?utm_source=claude_desktop",
                    "authors": "Miikka Kuutila et al.",
                    "year": 2020
                },
                {
                    "n": 90,
                    "title": "Time pressure: a controlled experiment of test case development and requirements review",
                    "url": "https://consensus.app/papers/details/w:ad421ee9-ca05-4acd-b9a5-83579e530a27/?utm_source=claude_desktop",
                    "authors": "Mika V. Mäntylä et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does that do to big-overrun probability?": [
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
    "What does the download gap say about code quality?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-172",
            "claim": "How widely a library is used or downloaded does not indicate its code quality or defect density.",
            "grade": "moderate",
            "boundary": "2,406 Maven components and their usage across 55,191 Java projects, with static-analysis defect density [Sajnani et al. 2014]. 44 SourceForge projects and downloads [Rahmani and Khazanchi 2010].",
            "role": "key",
            "sources": [
                {
                    "n": 234,
                    "title": "Is Popularity a Measure of Quality? An Analysis of Maven Components",
                    "url": "https://consensus.app/papers/details/w:5a1b8725-7b18-400d-a5ce-7ef2835634b7/?utm_source=claude_desktop",
                    "authors": "Sajnani et al.",
                    "year": 2014
                },
                {
                    "n": 235,
                    "title": "A Study on Defect Density of Open Source Software",
                    "url": "https://consensus.app/papers/details/w:90854e72-eb83-4a89-8e59-5c8ebcb6c998/?utm_source=claude_desktop",
                    "authors": "Rahmani and Khazanchi",
                    "year": 2010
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
    "What does the fat tail mean for that plan?": [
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
    "What does the MoSCoW simulation treat flexible scope as?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-148",
            "claim": "Under MoSCoW rules, a team can deliver all Must Have features with very high probability even when effort is underestimated by up to 100 percent",
            "grade": "moderate",
            "boundary": "Monte Carlo simulation only, not observation of real projects. It assumes the effort shares that the MoSCoW rules set. It is about flexible scope as a contingency, not about how the estimate is made",
            "role": "key",
            "sources": [
                {
                    "n": 190,
                    "title": "Moscow Rules: A Quantitative Exposé",
                    "url": "https://consensus.app/papers/details/w:2b2a3a0d-f5e2-4a26-aeb4-9f01f9bc9232/?utm_source=claude_desktop",
                    "authors": "Eduardo Miranda",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the not-invented-here bias lower?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-170",
            "claim": "The not-invented-here bias lowers developers' intention to adopt existing components and the degree of external reuse in projects.",
            "grade": "moderate",
            "boundary": "142 software developers [Stefi 2015], and software projects in Germany [Stefi and Hess 2015]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 230,
                    "title": "Do Developers Make Unbiased Decisions? - The Effect of Mindfulness and Not-Invented-Here Bias on the Adoption of Software Components",
                    "url": "https://consensus.app/papers/details/w:4e093aa1-a15d-489e-9108-d73fa3e6d11b/?utm_source=claude_desktop",
                    "authors": "Stefi",
                    "year": 2015
                },
                {
                    "n": 231,
                    "title": "To Develop or to Reuse? Two Perspectives on External Reuse in Software Projects",
                    "url": "https://consensus.app/papers/details/w:2d9af3b9-8529-4054-821e-9e378fe41263/?utm_source=claude_desktop",
                    "authors": "Stefi and Hess",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the outcome of outsourcing depend on?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-166",
            "claim": "Neither outsourcing nor doing the work in-house gives better performance by itself, and the outcome depends on how well the choice fits the transaction and the firm's situation.",
            "grade": "moderate",
            "boundary": "Semiconductor firms and technological performance [Leiblein et al. 2002]. Outsourcing of peripheral and near-core tasks across firms [Gilley and Rasheed 2000]. Neither study is about software sourcing alone.",
            "role": "key",
            "sources": [
                {
                    "n": 221,
                    "title": "Do make or buy decisions matter? The influence of organizational governance on technological performance",
                    "url": "https://consensus.app/papers/details/w:2d167d68-918a-48ec-a4fb-1a6350e65002/?utm_source=claude_desktop",
                    "authors": "Leiblein et al.",
                    "year": 2002
                },
                {
                    "n": 222,
                    "title": "Making More by Doing Less: An Analysis of Outsourcing and its Effects on Firm Performance",
                    "url": "https://consensus.app/papers/details/w:8d389421-2d48-4699-9aaf-eddc601a02ac/?utm_source=claude_desktop",
                    "authors": "Gilley and Rasheed",
                    "year": 2000
                }
            ]
        }
    ],
    "What does the outsourcing evidence actually support?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-166",
            "claim": "Neither outsourcing nor doing the work in-house gives better performance by itself, and the outcome depends on how well the choice fits the transaction and the firm's situation.",
            "grade": "moderate",
            "boundary": "Semiconductor firms and technological performance [Leiblein et al. 2002]. Outsourcing of peripheral and near-core tasks across firms [Gilley and Rasheed 2000]. Neither study is about software sourcing alone.",
            "role": "key",
            "sources": [
                {
                    "n": 221,
                    "title": "Do make or buy decisions matter? The influence of organizational governance on technological performance",
                    "url": "https://consensus.app/papers/details/w:2d167d68-918a-48ec-a4fb-1a6350e65002/?utm_source=claude_desktop",
                    "authors": "Leiblein et al.",
                    "year": 2002
                },
                {
                    "n": 222,
                    "title": "Making More by Doing Less: An Analysis of Outsourcing and its Effects on Firm Performance",
                    "url": "https://consensus.app/papers/details/w:8d389421-2d48-4699-9aaf-eddc601a02ac/?utm_source=claude_desktop",
                    "authors": "Gilley and Rasheed",
                    "year": 2000
                }
            ]
        }
    ],
    "What does the research on component origin offer?": [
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
    "What does this bias do to external reuse?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-170",
            "claim": "The not-invented-here bias lowers developers' intention to adopt existing components and the degree of external reuse in projects.",
            "grade": "moderate",
            "boundary": "142 software developers [Stefi 2015], and software projects in Germany [Stefi and Hess 2015]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 230,
                    "title": "Do Developers Make Unbiased Decisions? - The Effect of Mindfulness and Not-Invented-Here Bias on the Adoption of Software Components",
                    "url": "https://consensus.app/papers/details/w:4e093aa1-a15d-489e-9108-d73fa3e6d11b/?utm_source=claude_desktop",
                    "authors": "Stefi",
                    "year": 2015
                },
                {
                    "n": 231,
                    "title": "To Develop or to Reuse? Two Perspectives on External Reuse in Software Projects",
                    "url": "https://consensus.app/papers/details/w:2d9af3b9-8529-4054-821e-9e378fe41263/?utm_source=claude_desktop",
                    "authors": "Stefi and Hess",
                    "year": 2015
                }
            ]
        }
    ],
    "What effect did requests for incomplete requirements show?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-126",
            "claim": "In waterfall projects, change requests for new requirements increased both effort and injected defects, change requests for incorrect requirements increased defects and led to more new requirements, and change requests for incomplete requirements had no measurable effect",
            "grade": "moderate",
            "boundary": "49 waterfall projects at one CMMI level 5 organization. Narrows -04 by separating change requests by cause",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "Impact of incorrect and new requirements on waterfall software project outcomes",
                    "url": "https://consensus.app/papers/details/w:33fa1254-36ad-478d-8f15-3ea742702188/?utm_source=claude_desktop",
                    "authors": "Kaushal Chari et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What else changed escalation directly there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-66",
            "claim": "Very difficult and very specific initial budget and schedule goals limit software project escalation.",
            "grade": "moderate",
            "boundary": "Laboratory experiment with 349 IT professionals. Commitment to the goal also changed escalation directly.",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The Effect of an Initial Budget and Schedule Goal on Software Project Escalation",
                    "url": "https://consensus.app/papers/details/w:0d989cec-09ca-4856-a438-265f42ffdb46/?utm_source=claude_desktop",
                    "authors": "Jong Seok Lee et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What else did a review credit for the contract difference?": [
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
    "What evidence base produced the change request defect link?": [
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
    "What explains much of that size effect?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-57",
            "claim": "Studies that measure project size by actual cost find that percent cost overrun rises with size, while studies that measure size by estimated cost find that it falls or stays flat, so the observed size effect is partly a statistical artifact.",
            "grade": "moderate",
            "boundary": "A methodological re-analysis of observational project studies by one research group. It says that the evidence for a size-related bias is unreliable. It does not measure a size effect of its own.",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "How does project size affect cost estimation error? Statistical artifacts and methodological challenges",
                    "url": "https://consensus.app/papers/details/w:1d1a50aa-64fd-48ee-9139-93ab69ec8190/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What explains outcomes better than the contract type?": [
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
    "What feedback does a rough sketch tend to draw?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-184",
            "claim": "Low-fidelity prototypes draw more new ideas and more kinds of feedback, while high-fidelity prototypes draw comments on surface details and refinements of the current design.",
            "grade": "moderate",
            "boundary": "Small samples: 12 testers of a booking app, a multi-touch tabletop interface, and children who tested toys. Derboven warns that high-level interactions seen on a low-fidelity prototype do not always carry over to the real system.",
            "role": "key",
            "sources": [
                {
                    "n": 258,
                    "title": "Exploring the influence of prototyping fidelity on feedback for an app with multi-sided interaction model",
                    "url": "https://consensus.app/papers/details/w:3860a7a1-3a5d-4b29-9f71-14f3732ec50e/?utm_source=claude_desktop",
                    "authors": "Sanobar",
                    "year": 2023
                },
                {
                    "n": 259,
                    "title": "Comparing user interaction with low and high fidelity prototypes of tabletop surfaces",
                    "url": "https://consensus.app/papers/details/w:e872cf55-f0a7-47be-afca-871366b0927a/?utm_source=claude_desktop",
                    "authors": "Jan Derboven et al.",
                    "year": 2010
                },
                {
                    "n": 260,
                    "title": "Designing toy prototypes: an exploration of how fidelity affects children’s feedback on prototypes",
                    "url": "https://consensus.app/papers/details/w:b8493399-fb7f-41f9-9a71-493a4d1a964a/?utm_source=claude_desktop",
                    "authors": "Andria Carolynn Codner et al.",
                    "year": 2024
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
    "What happened to debt as startup teams grew?": [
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
    "What happened to full bids after an early rough price?": [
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
    "What happened to startups that adopted A/B testing?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-199",
            "claim": "Startups that adopt A/B testing improve their performance on average, but the gain weakens or reverses when the customer base is small or unstable, the product is not modular, or customers differ widely.",
            "grade": "moderate",
            "boundary": "Koning: adopters improved performance by 30 to 100 percent after a year, but few startups adopted. Howell is a conference abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 295,
                    "title": "Experimentation and Start-up Performance: Evidence from A/B Testing",
                    "url": "https://consensus.app/papers/details/w:d12a60ed-4e53-4500-88e3-ccd9bb15db92/?utm_source=claude_desktop",
                    "authors": "Rembrand Michael Koning et al.",
                    "year": 2022
                },
                {
                    "n": 296,
                    "title": "Controlled Experiments in Uncontrolled Environments: The Limits of A/B Testing in Startups",
                    "url": "https://consensus.app/papers/details/w:7027bf69-7102-4017-9569-f9682a8d6b6a/?utm_source=claude_desktop",
                    "authors": "Travis Howell et al.",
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
    "What happens to A/B testing gains there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-199",
            "claim": "Startups that adopt A/B testing improve their performance on average, but the gain weakens or reverses when the customer base is small or unstable, the product is not modular, or customers differ widely.",
            "grade": "moderate",
            "boundary": "Koning: adopters improved performance by 30 to 100 percent after a year, but few startups adopted. Howell is a conference abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 295,
                    "title": "Experimentation and Start-up Performance: Evidence from A/B Testing",
                    "url": "https://consensus.app/papers/details/w:d12a60ed-4e53-4500-88e3-ccd9bb15db92/?utm_source=claude_desktop",
                    "authors": "Rembrand Michael Koning et al.",
                    "year": 2022
                },
                {
                    "n": 296,
                    "title": "Controlled Experiments in Uncontrolled Environments: The Limits of A/B Testing in Startups",
                    "url": "https://consensus.app/papers/details/w:7027bf69-7102-4017-9569-f9682a8d6b6a/?utm_source=claude_desktop",
                    "authors": "Travis Howell et al.",
                    "year": 2026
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
    "What happens to ERP support effort after go-live?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-155",
            "claim": "The more an ERP system is customized, the more support and maintenance effort it needs after go-live, and heavy modification can make later upgrades too costly to do.",
            "grade": "moderate",
            "boundary": "One quantitative study of support calls at one ERP provider [Koch and Mitteregger 2014]. Case studies in Poland [Domagala et al. 2021] and the UK [Light 2001]. One simulation built on a case [Fryling 2010]. Only the first measures the effect statistically.",
            "role": "key",
            "sources": [
                {
                    "n": 197,
                    "title": "Linking customisation of ERP systems to support effort: an empirical study",
                    "url": "https://consensus.app/papers/details/w:96c64b77-ce6c-4865-a0c4-7606170f3df4/?utm_source=claude_desktop",
                    "authors": "Koch and Mitteregger",
                    "year": 2014
                },
                {
                    "n": 198,
                    "title": "Post-Implementation ERP Software Development: Upgrade or Reimplementation",
                    "url": "https://consensus.app/papers/details/w:c923602f-eda9-49ec-83a1-583666931594/?utm_source=claude_desktop",
                    "authors": "Domagała et al.",
                    "year": 2021
                },
                {
                    "n": 199,
                    "title": "The maintenance implications of the customization of ERP software",
                    "url": "https://consensus.app/papers/details/w:31100033-ca55-4c16-9748-5c1cb83a41c7/?utm_source=claude_desktop",
                    "authors": "Light",
                    "year": 2001
                },
                {
                    "n": 200,
                    "title": "Estimating the impact of enterprise resource planning project management decisions on post-implementation maintenance costs: a case study using simulation modelling",
                    "url": "https://consensus.app/papers/details/w:ac55d587-fd29-40b4-9799-a901ef6216d0/?utm_source=claude_desktop",
                    "authors": "Fryling",
                    "year": 2010
                }
            ]
        }
    ],
    "What happens to failure frequency with the cheaper bid?": [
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
    "What happens to project cost with added staff?": [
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
    "What happens to that optimism during execution?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-84",
            "claim": "Over-optimism about project outcomes persists from the planning phase into the execution phase.",
            "grade": "moderate",
            "boundary": "Project management simulation, quasi-experiment, qualitative and quantitative data.",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Performers, trackers, lemmings and the lost: Sustained false optimism in forecasting project outcomes,  Evidence from a quasi-experiment",
                    "url": "https://consensus.app/papers/details/w:e0891737-b77f-4504-9a0c-96c9ad4c72f7/?utm_source=claude_desktop",
                    "authors": "Elmar Kutsch et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What happens to the chance of project success?": [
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
    "What happens to the client's extra coordination costs?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-72",
            "claim": "Offshored software projects create extra costs for the client in specification, knowledge transfer, control and coordination, and these costs are much higher when the work needs client-specific knowledge.",
            "grade": "moderate",
            "boundary": "Six projects offshored to Indian vendors by one large German financial institution. Vendor experience with the client reduced the extra costs but did not offset them.",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Explaining Variations in Client Extra Costs between Software Projects Offshored to India",
                    "url": "https://consensus.app/papers/details/w:668c0578-e577-492f-adc6-73da2d15e09e/?utm_source=claude_desktop",
                    "authors": "Jens Dibbern et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What happens to the criteria that decide its fate?": [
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
    "What happens to the delivery date and budget?": [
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
    "What happens when contracts and relational norms combine?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-93",
            "claim": "Formal contracts and relational governance work as complements: contracts relate positively to trust and relational norms, and together they raise relationship performance and lower opportunism.",
            "grade": "strong",
            "boundary": "A meta-analysis of 33,051 interorganizational relationships in 149 studies, not only IT. The link is moderated by the institutional environment, the relationship type and length, and how the contract is measured. IT evidence comes from information services exchanges and Korean IT outsourcing.",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Revisiting the interplay between contractual and relational governance: A qualitative and meta‐analytic investigation",
                    "url": "https://consensus.app/papers/details/w:4eb6b7aa-f59a-4625-8830-9cb80a6ad08f/?utm_source=claude_desktop",
                    "authors": "Zhi Jie Cao et al.",
                    "year": 2014
                },
                {
                    "n": 119,
                    "title": "Do formal contracts and relational governance function as substitutes or complements?",
                    "url": "https://consensus.app/papers/details/w:6c7ca670-6e72-45ab-ac73-c496930e03aa/?utm_source=claude_desktop",
                    "authors": "Laura Poppo et al.",
                    "year": 2002
                },
                {
                    "n": 120,
                    "title": "The Role of Service Level Agreements in Relational Management of Information Technology Outsourcing: An Empirical Study1",
                    "url": "https://consensus.app/papers/details/w:0b908826-782a-411b-b5f4-b828297ea285/?utm_source=claude_desktop",
                    "authors": "Jahyun Goo et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What holds back organizations that have not adopted cloud?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-161",
            "claim": "Status quo bias, such as inertia and loss aversion, holds back organizations that have not yet adopted cloud systems.",
            "grade": "moderate",
            "boundary": "157 cloud-adopting and 24 non-adopting organizations [Shuraida and Titah 2023]. Leading Taiwanese manufacturing firms and cloud ERP [Fan et al. 2015]. Inertia affected non-adopters but not previous adopters.",
            "role": "key",
            "sources": [
                {
                    "n": 211,
                    "title": "An examination of cloud computing adoption decisions: Rational choice or cognitive bias?",
                    "url": "https://consensus.app/papers/details/w:0b199500-bce1-4fd1-a272-7dd740b2e719/?utm_source=claude_desktop",
                    "authors": "Shuraida and Titah",
                    "year": 2023
                },
                {
                    "n": 212,
                    "title": "The Effect of Status Quo Bias on Cloud System Adoption",
                    "url": "https://consensus.app/papers/details/w:2a7cdc0a-4e3e-4a95-a51c-b8650d9cbdd6/?utm_source=claude_desktop",
                    "authors": "Fan et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is a main reason developers rewrite library code?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-171",
            "claim": "A main reason that developers write code a library could supply is that they do not know the library exists.",
            "grade": "moderate",
            "boundary": "Library reuse and re-implementation instances in F-Droid and GitHub with developer surveys [Xu et al. 2019]. A survey of 128 developers that ranks awareness among the two greatest impediments to reuse [Agresti 2011].",
            "role": "key",
            "sources": [
                {
                    "n": 232,
                    "title": "Why reinventing the wheels? An empirical study on library reuse and re-implementation",
                    "url": "https://consensus.app/papers/details/w:218ce4f5-21a6-4d46-b1a5-a4b6ad2b5729/?utm_source=claude_desktop",
                    "authors": "Xu et al.",
                    "year": 2019
                },
                {
                    "n": 233,
                    "title": "Software Reuse: Developers’ Experiences and Perceptions",
                    "url": "https://consensus.app/papers/details/w:1c08f47d-d1d6-49da-9ae6-e0f57d0331e5/?utm_source=claude_desktop",
                    "authors": "Agresti",
                    "year": 2011
                }
            ]
        }
    ],
    "What is the most cited cause of technical debt?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-197",
            "claim": "Time pressure and deadlines are the most cited cause of technical debt, and much of that debt is taken on intentionally to meet a deadline.",
            "grade": "strong",
            "boundary": "653 practitioners in six countries [Ramač], a review of 38 agile studies [Behutiye], and two Finnish company cases [Yli-Huumo, Lenarduzzi]. Lenarduzzi found that some deadline debt had no major impact later.",
            "role": "key",
            "sources": [
                {
                    "n": 288,
                    "title": "Prevalence, common causes and effects of technical debt: Results from a family of surveys with the IT industry",
                    "url": "https://consensus.app/papers/details/w:be3322b0-3a66-46a9-b463-e71150c75e0e/?utm_source=claude_desktop",
                    "authors": "Robert Ramač et al.",
                    "year": 2021
                },
                {
                    "n": 289,
                    "title": "Analyzing the concept of technical debt in the context of agile software development: A systematic literature review",
                    "url": "https://consensus.app/papers/details/w:3dd7f4d9-1d39-4cba-b371-900ce08a4f30/?utm_source=claude_desktop",
                    "authors": "Woubshet Behutiye et al.",
                    "year": 2016
                },
                {
                    "n": 290,
                    "title": "The Sources and Approaches to Management of Technical Debt: A Case Study of Two Product Lines in a Middle-Size Finnish Software Company",
                    "url": "https://consensus.app/papers/details/w:78107c1d-3236-4bb8-a18c-c2a891ebc6cd/?utm_source=claude_desktop",
                    "authors": "Jesse Yli-Huumo et al.",
                    "year": 2014
                },
                {
                    "n": 291,
                    "title": "An Empirical Study on Technical Debt in a Finnish SME",
                    "url": "https://consensus.app/papers/details/w:1e879f87-42b4-4de4-9122-55925f2f00e2/?utm_source=claude_desktop",
                    "authors": "Valentina Lenarduzzi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the realistic place for that change?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-176",
            "claim": "With cloud and multi-tenant enterprise software, customers can no longer modify the vendor's code, so customization moves to configuration, interfaces and integration.",
            "grade": "moderate",
            "boundary": "A systematic review of 137 customization definitions from 26 papers [Abendroth et al. 2024], and an architecture paper on multi-tenant SaaS [Song et al. 2018].",
            "role": "key",
            "sources": [
                {
                    "n": 241,
                    "title": "The Evolution of Original ERP Customization: A Systematic Literature Review of Technical Possibilities",
                    "url": "https://consensus.app/papers/details/w:0a0e6a4b-db53-40e2-a41b-0fa50b40362b/?utm_source=claude_desktop",
                    "authors": "Abendroth et al.",
                    "year": 2024
                },
                {
                    "n": 242,
                    "title": "Deep customization of multi-tenant SaaS using intrusive microservices",
                    "url": "https://consensus.app/papers/details/w:49e846c7-c664-4b01-907d-b6908e310b9d/?utm_source=claude_desktop",
                    "authors": "Song et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is true of many transitive dependencies?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-169",
            "claim": "Many of the dependencies that projects carry, most of all transitive ones, are not needed to build or run the application, and they stay and still consume update work.",
            "grade": "strong",
            "boundary": "9,639 Maven artifacts: 2.7 percent of direct, 15.4 percent of inherited and 57 percent of transitive dependencies were bloated [Soto-Valero et al. 2021a]. 435 Java projects: 89.2 percent of bloated direct dependencies stayed bloated, and 22 percent of dependency updates were on bloated ones [Soto-Valero et al. 2021b]. Unused dependencies in 52 percent of 417 Java projects [Suwanachote et al. 2025]. npm projects accrue dependencies because removal is perceived as riskier [Weeraddana et al. 2024].",
            "role": "key",
            "sources": [
                {
                    "n": 226,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 227,
                    "title": "A longitudinal analysis of bloated Java dependencies",
                    "url": "https://consensus.app/papers/details/w:9cd18e5a-5d11-47b3-8522-d85464f2f15c/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 228,
                    "title": "On the Evolution of Unused Dependencies in Java Project Releases: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:c7f511a5-91fb-48a9-9a85-85a2738a27b8/?utm_source=claude_desktop",
                    "authors": "Suwanachote et al.",
                    "year": 2025
                },
                {
                    "n": 229,
                    "title": "Dependency-Induced Waste in Continuous Integration: An Empirical Study of Unused Dependencies in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:c13ea025-e4d6-4ffb-bbf2-9bad337520f7/?utm_source=claude_desktop",
                    "authors": "Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is your first move before customizing?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-156",
            "claim": "Part of the customization done in ERP projects rebuilds functions that the standard package already has, or answers misfits that are perceived rather than real.",
            "grade": "moderate",
            "boundary": "Qualitative data from ERP adoption projects and consultants [Rothenberger and Srite 2009]. Four small and medium-sized enterprises [van Beijsterveld and Van Groenendaal 2015].",
            "role": "key",
            "sources": [
                {
                    "n": 201,
                    "title": "An Investigation of Customization in ERP System Implementations",
                    "url": "https://consensus.app/papers/details/w:cf7f9673-0d72-436d-92e9-e513f804d819/?utm_source=claude_desktop",
                    "authors": "Rothenberger and Srite",
                    "year": 2009
                },
                {
                    "n": 202,
                    "title": "Solving misfits in ERP implementations by SMEs",
                    "url": "https://consensus.app/papers/details/w:0867c66a-8eaf-4341-859f-70b648838369/?utm_source=claude_desktop",
                    "authors": "van Beijsterveld and Van Groenendaal",
                    "year": 2015
                }
            ]
        }
    ],
    "What is your next move for the usability test?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-183",
            "claim": "Low-fidelity and high-fidelity prototypes uncover substantially the same usability problems in user tests.",
            "grade": "strong",
            "boundary": "Lab usability tests of a CD-ROM book, a voice response system, web sites, a library search system, a floor scrubber and a clinical IT tool. Error counts differed a little in some studies. The problem types did not.",
            "role": "key",
            "sources": [
                {
                    "n": 253,
                    "title": "Usability problem identification using both low- and high-fidelity prototypes",
                    "url": "https://consensus.app/papers/details/w:520073e1-9ce5-4cf7-b6f0-9d35186f1a59/?utm_source=claude_desktop",
                    "authors": "Robert A. Virzi et al.",
                    "year": 1996
                },
                {
                    "n": 254,
                    "title": "High-Fidelity or Low-Fidelity, Paper or Computer? Choosing Attributes when Testing Web Prototypes",
                    "url": "https://consensus.app/papers/details/w:4b169dd9-63c2-4f3b-9e6a-f5c807b97cff/?utm_source=claude_desktop",
                    "authors": "Miriam Walker et al.",
                    "year": 2002
                },
                {
                    "n": 255,
                    "title": "Usability Evaluation and Prototype Fidelity: Users and Usability Professionals",
                    "url": "https://consensus.app/papers/details/w:3eef4116-1efb-485e-880f-af94f66bc734/?utm_source=claude_desktop",
                    "authors": "Michael Catani et al.",
                    "year": 1998
                },
                {
                    "n": 256,
                    "title": "The influence of user expertise and prototype fidelity in usability tests",
                    "url": "https://consensus.app/papers/details/w:f1dd7b95-0448-425b-8c9c-6f18425e196c/?utm_source=claude_desktop",
                    "authors": "Jürgen Sauer et al.",
                    "year": 2009
                },
                {
                    "n": 257,
                    "title": "Usability Evaluation Ecological Validity: Is More Always Better?",
                    "url": "https://consensus.app/papers/details/w:779774c3-2a12-4bc7-a606-b0974a9bf198/?utm_source=claude_desktop",
                    "authors": "Romaric Marcilly et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-205",
            "claim": "A prototype must look and behave like the final product to give valid user feedback.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 253,
                    "title": "Usability problem identification using both low- and high-fidelity prototypes",
                    "url": "https://consensus.app/papers/details/w:520073e1-9ce5-4cf7-b6f0-9d35186f1a59/?utm_source=claude_desktop",
                    "authors": "Robert A. Virzi et al.",
                    "year": 1996
                },
                {
                    "n": 254,
                    "title": "High-Fidelity or Low-Fidelity, Paper or Computer? Choosing Attributes when Testing Web Prototypes",
                    "url": "https://consensus.app/papers/details/w:4b169dd9-63c2-4f3b-9e6a-f5c807b97cff/?utm_source=claude_desktop",
                    "authors": "Miriam Walker et al.",
                    "year": 2002
                },
                {
                    "n": 255,
                    "title": "Usability Evaluation and Prototype Fidelity: Users and Usability Professionals",
                    "url": "https://consensus.app/papers/details/w:3eef4116-1efb-485e-880f-af94f66bc734/?utm_source=claude_desktop",
                    "authors": "Michael Catani et al.",
                    "year": 1998
                },
                {
                    "n": 257,
                    "title": "Usability Evaluation Ecological Validity: Is More Always Better?",
                    "url": "https://consensus.app/papers/details/w:779774c3-2a12-4bc7-a606-b0974a9bf198/?utm_source=claude_desktop",
                    "authors": "Romaric Marcilly et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of evidence is that ranking?": [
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
    "What kind of scaling barrier is missing ownership?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-196",
            "claim": "A digital pilot that succeeds in one setting often fails to scale, and the cause is mainly organizational, such as unclear ownership, missing governance, unstandardized processes and poor integration, not technical immaturity.",
            "grade": "moderate",
            "boundary": "Manufacturing, pharmaceutical and construction firms: a review of 30 articles, an action research case, 26 interviews at one firm, and a thesis on the Yet Another Pilot pattern. No software-project sample.",
            "role": "key",
            "sources": [
                {
                    "n": 284,
                    "title": "SCALING SMART MANUFACTURING FROM INDUSTRY 4.0 PILOTS TO INDUSTRY 5.0 SYSTEMS: A STRUCTURED CRITICAL REVIEW",
                    "url": "https://consensus.app/papers/details/w:5284e4e6-d944-4e9f-9524-80275f7f4e69/?utm_source=claude_desktop",
                    "authors": "Adriana Aldea et al.",
                    "year": 2026
                },
                {
                    "n": 285,
                    "title": "Why Autonomous Mobile Robots Fail to Scale? A Diagnostic Socio-Technical Framework for Organisational and Technical Complexity in Industrial Environments",
                    "url": "https://consensus.app/papers/details/w:61ecda08-6a1d-40f1-93d4-5175fde71bb5/?utm_source=claude_desktop",
                    "authors": "Atair Alves Camargo Junior",
                    "year": 2026
                },
                {
                    "n": 286,
                    "title": "Scalability of Digital Transformation in a Highly Regulated Environment: Lessons From Roche's Global Operations",
                    "url": "https://consensus.app/papers/details/w:fa97ebcf-a44e-44d6-bc87-223443a2fe9e/?utm_source=claude_desktop",
                    "authors": "Nisreen Ameen et al.",
                    "year": 2026
                },
                {
                    "n": 287,
                    "title": "Beyond Pilots : Digital-Enabled Transformation in Large Construction Contractors",
                    "url": "https://consensus.app/papers/details/w:9b280dd2-01a9-4e7a-a643-26a1e69ce26a/?utm_source=claude_desktop",
                    "authors": "Kefa Kafuluma",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of study supports the volatility overrun link?": [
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
    "What kind of waste reduction did that study report?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-134",
            "claim": "Overscoping still occurred under agile requirements practices, but continuous scope prioritization with gradual requirements detailing and close cross-functional cooperation made the overload more manageable and less wasteful",
            "grade": "moderate",
            "boundary": "Same single case company as the row above. Perceived waste, not measured waste",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Are you biting off more than you can chew? A case study on causes and effects of overscoping in large-scale software engineering",
                    "url": "https://consensus.app/papers/details/w:c8b2ee44-2a68-498d-a93b-09690fe41272/?utm_source=claude_desktop",
                    "authors": "Elizabeth Bjarnason et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What later impact did some deadline debt have?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-197",
            "claim": "Time pressure and deadlines are the most cited cause of technical debt, and much of that debt is taken on intentionally to meet a deadline.",
            "grade": "strong",
            "boundary": "653 practitioners in six countries [Ramač], a review of 38 agile studies [Behutiye], and two Finnish company cases [Yli-Huumo, Lenarduzzi]. Lenarduzzi found that some deadline debt had no major impact later.",
            "role": "key",
            "sources": [
                {
                    "n": 288,
                    "title": "Prevalence, common causes and effects of technical debt: Results from a family of surveys with the IT industry",
                    "url": "https://consensus.app/papers/details/w:be3322b0-3a66-46a9-b463-e71150c75e0e/?utm_source=claude_desktop",
                    "authors": "Robert Ramač et al.",
                    "year": 2021
                },
                {
                    "n": 289,
                    "title": "Analyzing the concept of technical debt in the context of agile software development: A systematic literature review",
                    "url": "https://consensus.app/papers/details/w:3dd7f4d9-1d39-4cba-b371-900ce08a4f30/?utm_source=claude_desktop",
                    "authors": "Woubshet Behutiye et al.",
                    "year": 2016
                },
                {
                    "n": 290,
                    "title": "The Sources and Approaches to Management of Technical Debt: A Case Study of Two Product Lines in a Middle-Size Finnish Software Company",
                    "url": "https://consensus.app/papers/details/w:78107c1d-3236-4bb8-a18c-c2a891ebc6cd/?utm_source=claude_desktop",
                    "authors": "Jesse Yli-Huumo et al.",
                    "year": 2014
                },
                {
                    "n": 291,
                    "title": "An Empirical Study on Technical Debt in a Finnish SME",
                    "url": "https://consensus.app/papers/details/w:1e879f87-42b4-4de4-9122-55925f2f00e2/?utm_source=claude_desktop",
                    "authors": "Valentina Lenarduzzi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What limits applying those prototyping studies today?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-195",
            "claim": "Evolutionary prototyping projects are harder to control than projects that follow a fixed specification, and practitioners who avoid prototyping cite control and the robustness and maintainability of the result.",
            "grade": "moderate",
            "boundary": "Action research [Baskerville], UK commercial information systems projects from 1995 to 1998 [Tudhope], and a survey of practitioners in large organizations [Cerpa]. All three predate agile methods.",
            "role": "key",
            "sources": [
                {
                    "n": 281,
                    "title": "Controlling Prototype Development Through Risk Analysis*",
                    "url": "https://consensus.app/papers/details/w:2155078a-9060-4da2-b45a-8feb0d3d78e4/?utm_source=claude_desktop",
                    "authors": "Richard L. Baskerville et al.",
                    "year": 1996
                },
                {
                    "n": 282,
                    "title": "Prototyping Praxis: Constructing Computer Systems and Building Belief",
                    "url": "https://consensus.app/papers/details/w:48c8540a-6164-45a6-8fc0-c0ae35a53e6b/?utm_source=claude_desktop",
                    "authors": "Douglas Tudhope et al.",
                    "year": 2000
                },
                {
                    "n": 283,
                    "title": "Prototyping: some new results",
                    "url": "https://consensus.app/papers/details/w:55729c93-1cfd-49a2-91c9-827499d5dca8/?utm_source=claude_desktop",
                    "authors": "Narciso Cerpa et al.",
                    "year": 1996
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
    "What main role did practitioners give spikes?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-193",
            "claim": "Agile practitioners report that the main role of a spike is risk management, through an investigation that reveals the uncertainty in a user story.",
            "grade": "moderate",
            "boundary": "One research group, mixed methods with expert interviews and surveys. Efficiency and effectiveness are self-reported.",
            "role": "key",
            "sources": [
                {
                    "n": 277,
                    "title": "Spikes in Agile Software Development: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:77f4157b-c0d3-4ffe-aef8-876e523d674d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                },
                {
                    "n": 278,
                    "title": "An Empirical Investigation of Spikes in Agile Software Development",
                    "url": "https://consensus.app/papers/details/w:4f631791-aa82-4b74-bc92-f5441f37f04d/?utm_source=claude_desktop",
                    "authors": "Hussein Al Hashimi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What main update problem do cloud ERP clients report?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-175",
            "claim": "In cloud ERP the vendor imposes updates, and clients report the size and timing of updates, poor communication and removed functions as the main problems.",
            "grade": "moderate",
            "boundary": "A multiple case study of 10 Norwegian client organizations and one cloud ERP vendor [Bjelland and Haddara 2018]. The clients also saw an advantage: all users always have the same version.",
            "role": "key",
            "sources": [
                {
                    "n": 240,
                    "title": "Evolution of ERP Systems in the Cloud: A Study on System Updates",
                    "url": "https://consensus.app/papers/details/w:8b30ee90-ad99-469c-b98f-1d0a33fcbc84/?utm_source=claude_desktop",
                    "authors": "Bjelland and Haddara",
                    "year": 2018
                }
            ]
        }
    ],
    "What mainly stops successful pilots from scaling?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-196",
            "claim": "A digital pilot that succeeds in one setting often fails to scale, and the cause is mainly organizational, such as unclear ownership, missing governance, unstandardized processes and poor integration, not technical immaturity.",
            "grade": "moderate",
            "boundary": "Manufacturing, pharmaceutical and construction firms: a review of 30 articles, an action research case, 26 interviews at one firm, and a thesis on the Yet Another Pilot pattern. No software-project sample.",
            "role": "key",
            "sources": [
                {
                    "n": 284,
                    "title": "SCALING SMART MANUFACTURING FROM INDUSTRY 4.0 PILOTS TO INDUSTRY 5.0 SYSTEMS: A STRUCTURED CRITICAL REVIEW",
                    "url": "https://consensus.app/papers/details/w:5284e4e6-d944-4e9f-9524-80275f7f4e69/?utm_source=claude_desktop",
                    "authors": "Adriana Aldea et al.",
                    "year": 2026
                },
                {
                    "n": 285,
                    "title": "Why Autonomous Mobile Robots Fail to Scale? A Diagnostic Socio-Technical Framework for Organisational and Technical Complexity in Industrial Environments",
                    "url": "https://consensus.app/papers/details/w:61ecda08-6a1d-40f1-93d4-5175fde71bb5/?utm_source=claude_desktop",
                    "authors": "Atair Alves Camargo Junior",
                    "year": 2026
                },
                {
                    "n": 286,
                    "title": "Scalability of Digital Transformation in a Highly Regulated Environment: Lessons From Roche's Global Operations",
                    "url": "https://consensus.app/papers/details/w:fa97ebcf-a44e-44d6-bc87-223443a2fe9e/?utm_source=claude_desktop",
                    "authors": "Nisreen Ameen et al.",
                    "year": 2026
                },
                {
                    "n": 287,
                    "title": "Beyond Pilots : Digital-Enabled Transformation in Large Construction Contractors",
                    "url": "https://consensus.app/papers/details/w:9b280dd2-01a9-4e7a-a643-26a1e69ce26a/?utm_source=claude_desktop",
                    "authors": "Kefa Kafuluma",
                    "year": 2026
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-204",
            "claim": "If a pilot or proof of concept works, scaling it to production is mainly a technical step.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 285,
                    "title": "Why Autonomous Mobile Robots Fail to Scale? A Diagnostic Socio-Technical Framework for Organisational and Technical Complexity in Industrial Environments",
                    "url": "https://consensus.app/papers/details/w:61ecda08-6a1d-40f1-93d4-5175fde71bb5/?utm_source=claude_desktop",
                    "authors": "Atair Alves Camargo Junior",
                    "year": 2026
                },
                {
                    "n": 286,
                    "title": "Scalability of Digital Transformation in a Highly Regulated Environment: Lessons From Roche's Global Operations",
                    "url": "https://consensus.app/papers/details/w:fa97ebcf-a44e-44d6-bc87-223443a2fe9e/?utm_source=claude_desktop",
                    "authors": "Nisreen Ameen et al.",
                    "year": 2026
                },
                {
                    "n": 284,
                    "title": "SCALING SMART MANUFACTURING FROM INDUSTRY 4.0 PILOTS TO INDUSTRY 5.0 SYSTEMS: A STRUCTURED CRITICAL REVIEW",
                    "url": "https://consensus.app/papers/details/w:5284e4e6-d944-4e9f-9524-80275f7f4e69/?utm_source=claude_desktop",
                    "authors": "Adriana Aldea et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What moderated the sunk cost effect there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-64",
            "claim": "Decision makers are more willing to keep funding a failing IT project when more money has already been spent on it and when the project is closer to completion.",
            "grade": "strong",
            "boundary": "Role-playing laboratory experiments with students and managers, repeated across cultures (Finland, the Netherlands, Singapore). The presence of an alternative course of action moderated the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The effects of sunk cost and project completion on information technology project escalation",
                    "url": "https://consensus.app/papers/details/w:0814b932-b694-468c-80c5-778e7959237a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1995
                },
                {
                    "n": 79,
                    "title": "A Cross-Cultural Study on Escalation of Commitment Behavior in Software Projects1",
                    "url": "https://consensus.app/papers/details/w:6e867359-9d56-47c8-8a1d-e1b606b2d622/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 80,
                    "title": "Understanding Runaway Information Technology Projects: Results from an International Research Program Based on Escalation Theory",
                    "url": "https://consensus.app/papers/details/w:e3a85d40-49ff-4d0b-a47d-7eeaf78d5715/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1994
                }
            ]
        }
    ],
    "What most often breaks the team's commitment?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-65",
            "claim": "Commitment to a troubled software project is most often reduced by people outside the project team, such as senior managers, internal auditors or external consultants, and by external scrutiny or a change of leadership.",
            "grade": "moderate",
            "boundary": "[Keil 1999]: interviews with 42 IS auditors. [Berente 2022]: qualitative meta-analysis of 15 published cases of large IS projects.",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Turning around Troubled Software Projects: An Exploratory Study of the Deescalation of Commitment to Failing Courses of Action",
                    "url": "https://consensus.app/papers/details/w:a62684ba-6919-4287-a357-6061ae8ec514/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1999
                },
                {
                    "n": 82,
                    "title": "Rethinking Project Escalation: An Institutional Perspective on the Persistence of Failing Large-Scale Information System Projects",
                    "url": "https://consensus.app/papers/details/w:1c7cffe7-005e-46b5-a8b5-18a3486baef3/?utm_source=claude_desktop",
                    "authors": "Nicholas Berente et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most often reduced commitment there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-65",
            "claim": "Commitment to a troubled software project is most often reduced by people outside the project team, such as senior managers, internal auditors or external consultants, and by external scrutiny or a change of leadership.",
            "grade": "moderate",
            "boundary": "[Keil 1999]: interviews with 42 IS auditors. [Berente 2022]: qualitative meta-analysis of 15 published cases of large IS projects.",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Turning around Troubled Software Projects: An Exploratory Study of the Deescalation of Commitment to Failing Courses of Action",
                    "url": "https://consensus.app/papers/details/w:a62684ba-6919-4287-a357-6061ae8ec514/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1999
                },
                {
                    "n": 82,
                    "title": "Rethinking Project Escalation: An Institutional Perspective on the Persistence of Failing Large-Scale Information System Projects",
                    "url": "https://consensus.app/papers/details/w:1c7cffe7-005e-46b5-a8b5-18a3486baef3/?utm_source=claude_desktop",
                    "authors": "Nicholas Berente et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most shapes whether bad news gets reported?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-68",
            "claim": "Whether people report bad news about a troubled software project depends on the organizational climate, that is, whether reporting is rewarded or punished, and on whether the bad news can stay hidden.",
            "grade": "strong",
            "boundary": "Role-playing experiments in the United States and Singapore [Tan 2003], with the climate of silence tested in [Park 2009] and agency constructs in [Keil 2004]. National culture changed the size of each effect.",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Reporting bad news about software projects: impact of organizational climate and information asymmetry in an individualistic and a collectivistic culture",
                    "url": "https://consensus.app/papers/details/w:a0098479-2927-4c67-964d-8c98ff040a8d/?utm_source=claude_desktop",
                    "authors": "Bernard C. Y. Tan et al.",
                    "year": 2003
                },
                {
                    "n": 87,
                    "title": "Organizational Silence and Whistle‐Blowing on IT Projects: An Integrated Model*",
                    "url": "https://consensus.app/papers/details/w:d9ce2990-7877-4e7a-a4a3-a95cbb6778d6/?utm_source=claude_desktop",
                    "authors": "ChongWoo Park et al.",
                    "year": 2009
                },
                {
                    "n": 88,
                    "title": "'Why didn't somebody tell me?': climate, information asymmetry, and bad news about troubled projects",
                    "url": "https://consensus.app/papers/details/w:18c45a14-761f-4972-a729-1fb4f7fe33b2/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "What must the organization commit for the tool to continue?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-192",
            "claim": "A corporate hackathon project continues after the event only when the organization commits resources to it, the team skills fit, and the project fits into company operations.",
            "grade": "moderate",
            "boundary": "Case studies at one multinational with presence in several African countries and in one corporate hackathon series. Prior commitments of the unit that had to take over the project were a barrier.",
            "role": "key",
            "sources": [
                {
                    "n": 275,
                    "title": "Factors influencing post-hackathon project continuation in an African corporate setting",
                    "url": "https://consensus.app/papers/details/w:49f6a80c-a5d4-479d-af30-7969d653b1c3/?utm_source=claude_desktop",
                    "authors": "Zanele Ratsoga et al.",
                    "year": 2023
                },
                {
                    "n": 276,
                    "title": "Utilizing Hackathons to Foster Sustainable Product Innovation - The Case of a Corporate Hackathon Series",
                    "url": "https://consensus.app/papers/details/w:a6992780-6e7f-447b-9acd-017877cfbca7/?utm_source=claude_desktop",
                    "authors": "Alar Leemet et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What orientation guided that choice in eight companies?": [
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
    "What other MVP value did startup case studies find?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-187",
            "claim": "In software startups, MVPs also serve product design, communication with investors, developers and customers, and cost saving, beyond validated learning.",
            "grade": "moderate",
            "boundary": "Case studies of five software startups and of digital startups. The entrepreneurs were not fully aware of these roles.",
            "role": "key",
            "sources": [
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 268,
                    "title": "Assessing the Role of Minimum Viable Products in Digital Startups",
                    "url": "https://consensus.app/papers/details/w:74b2813a-15d2-4cad-8526-d3a3bf92b2bf/?utm_source=claude_desktop",
                    "authors": "Javaria Umbreen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What other role did startup MVPs serve?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-187",
            "claim": "In software startups, MVPs also serve product design, communication with investors, developers and customers, and cost saving, beyond validated learning.",
            "grade": "moderate",
            "boundary": "Case studies of five software startups and of digital startups. The entrepreneurs were not fully aware of these roles.",
            "role": "key",
            "sources": [
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 268,
                    "title": "Assessing the Role of Minimum Viable Products in Digital Startups",
                    "url": "https://consensus.app/papers/details/w:74b2813a-15d2-4cad-8526-d3a3bf92b2bf/?utm_source=claude_desktop",
                    "authors": "Javaria Umbreen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What overran in the typical public IT project?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-58",
            "claim": "In 1,355 large public-sector IT projects, the typical project had no cost overrun but took about 24 percent longer than planned, and 18 percent of projects overran cost by more than 25 percent.",
            "grade": "moderate",
            "boundary": "Public-sector IT projects with an average actual spend of 130 million dollars and an average duration of 35 months. Preprint, not peer reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What partly drives software as a service adoption?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-159",
            "claim": "Organizations adopt software as a service partly because peers and competitors adopt it, not only because of its technical merits.",
            "grade": "strong",
            "boundary": "1,062,128 small and medium firm observations over nine years [Shapouri et al. 2023], 297 German firms [Benlian et al. 2009], and 30 IT professionals in 15 adopting enterprises [Safari et al. 2015].",
            "role": "key",
            "sources": [
                {
                    "n": 207,
                    "title": "Determinants of Software as a Service (SaaS) Adoption",
                    "url": "https://consensus.app/papers/details/w:532eafcc-3971-4402-b02e-9803cf57356f/?utm_source=claude_desktop",
                    "authors": "Shapouri et al.",
                    "year": 2023
                },
                {
                    "n": 208,
                    "title": "Drivers of SaaS-Adoption,  An Empirical Study of Different Application Types",
                    "url": "https://consensus.app/papers/details/w:475d91d5-42a2-483f-8d27-2ac734e5dda8/?utm_source=claude_desktop",
                    "authors": "Benlian et al.",
                    "year": 2009
                },
                {
                    "n": 209,
                    "title": "The adoption of software-as-a-service (SaaS): ranking the determinants",
                    "url": "https://consensus.app/papers/details/w:2660267f-cce9-4928-808e-2715d43a7bf6/?utm_source=claude_desktop",
                    "authors": "Safari et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What pattern did hypothesis training show across those trials?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-198",
            "claim": "In randomized trials, entrepreneurs trained to state their ideas as hypotheses and test them before committing dropped more ideas and made a few strategic pivots instead of none or many.",
            "grade": "moderate",
            "boundary": "Four randomized trials with 759 early-stage firms in one replication [Camuffo]. A trial with Tanzanian entrepreneurs found higher economic performance [Agarwal]. 152 I-Corps teams showed that hypothesis formulation, probing and idea convergence link up [Leatherbee].",
            "role": "key",
            "sources": [
                {
                    "n": 292,
                    "title": "A scientific approach to entrepreneurial decision‐making: Large‐scale replication and extension",
                    "url": "https://consensus.app/papers/details/w:0cc44dd6-e0c5-464e-b7a9-067273c6be15/?utm_source=claude_desktop",
                    "authors": "Arnaldo Camuffo et al.",
                    "year": 2024
                },
                {
                    "n": 293,
                    "title": "Does a Theory-of-Value Add Value? Evidence from a Randomized Control Trial with Tanzanian Entrepreneurs",
                    "url": "https://consensus.app/papers/details/w:4d970830-7fd4-400c-82ed-de72b6905771/?utm_source=claude_desktop",
                    "authors": "Rajshree Agarwal et al.",
                    "year": 2025
                },
                {
                    "n": 294,
                    "title": "The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas",
                    "url": "https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop",
                    "authors": "Michael Leatherbee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What performance difference did the mechanical task show?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-185",
            "claim": "Building several prototypes in parallel before feedback produced better designs and more exploration than refining one prototype in series.",
            "grade": "moderate",
            "boundary": "Novice designers who made web advertisements, and first-year engineering students in design competitions. A second Dow study, a simple mechanical task, found no performance difference.",
            "role": "key",
            "sources": [
                {
                    "n": 261,
                    "title": "Parallel prototyping leads to better design results, more divergence, and increased self-efficacy",
                    "url": "https://consensus.app/papers/details/w:17207089-a5e4-4514-b52e-6b1a0f3a5b1b/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2010
                },
                {
                    "n": 262,
                    "title": "Comparing parallel and iterative prototyping strategies during engineering design",
                    "url": "https://consensus.app/papers/details/w:b95ee109-ae64-4da2-af96-750f52641c1c/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2022
                },
                {
                    "n": 263,
                    "title": "Student Perceptions of an Iterative or Parallel Prototyping Strategy During a Design Competition",
                    "url": "https://consensus.app/papers/details/w:26e6c2db-f289-41e8-aff8-4c86b3457580/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2024
                },
                {
                    "n": 264,
                    "title": "The Effect of Parallel Prototyping on Design Performance, Learning, and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/w:1e814a1b-8386-41dc-8240-39a5409aa14a/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What predicted ERP success in the survey studies?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-157",
            "claim": "ERP implementation success depends significantly on the organizational fit between the package and the adopting organization.",
            "grade": "strong",
            "boundary": "A field survey of 34 organizations in Korea [Hong and Kim 2002], a survey of top 500 Taiwanese enterprises [Chen et al. 2009], and over 400 misalignments at three sites [Sia and Soh 2007]. Chen et al. found that adaptation did not moderate the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 203,
                    "title": "The critical success factors for ERP implementation: an organizational fit perspective",
                    "url": "https://consensus.app/papers/details/w:11204ad3-778a-4ed7-ad83-5a8824933fbc/?utm_source=claude_desktop",
                    "authors": "Hong and Kim",
                    "year": 2002
                },
                {
                    "n": 204,
                    "title": "A Study of Successful ERP,  From the Organization Fit Perspective",
                    "url": "https://consensus.app/papers/details/w:1913cfa0-6b36-4f7f-8c83-5e6dba4dcfe0/?utm_source=claude_desktop",
                    "authors": "Chen et al.",
                    "year": 2009
                },
                {
                    "n": 205,
                    "title": "An assessment of package, organisation misalignment: institutional and ontological structures",
                    "url": "https://consensus.app/papers/details/w:089d6294-b838-4455-a97c-9afa94dc5662/?utm_source=claude_desktop",
                    "authors": "Sia and Soh",
                    "year": 2007
                }
            ]
        }
    ],
    "What pricing does an offshore vendor favor for long projects?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-21",
            "claim": "An offshore vendor prefers fixed price for larger and longer projects with larger teams, and time-and-materials when the risk of staff attrition is high",
            "grade": "moderate",
            "boundary": "93 projects at one Indian vendor",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Research Note —On Vendor Preferences for Contract Types in Offshore Software Projects: The Case of Fixed Price vs. Time and Materials Contracts",
                    "url": "https://consensus.app/papers/details/w:5cce1e2c-3887-4eec-aeb8-86102f9c8375/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Konduru Sivaramakrishnan",
                    "year": 2008
                }
            ]
        }
    ],
    "What problem did interviewees say this caused?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-133",
            "claim": "Overscoping in a large market-driven software company was mainly caused by a fast, continuous inflow of requirements, weak awareness of overall goals and low developer involvement in early phases, and it led to quality issues, delays and unmet customer expectations",
            "grade": "moderate",
            "boundary": "Nine interviews at one large market-driven company, validated by six other practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 170,
                    "title": "Are you biting off more than you can chew? A case study on causes and effects of overscoping in large-scale software engineering",
                    "url": "https://consensus.app/papers/details/w:c8b2ee44-2a68-498d-a93b-09690fe41272/?utm_source=claude_desktop",
                    "authors": "Elizabeth Bjarnason et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What provider skill do price-focused clients end up choosing?": [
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
    "What quality level did startups aim for early on?": [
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
    "What raised the odds of reaching expected savings?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-111",
            "claim": "Organizations that invited both internal and external bids achieved their expected IT outsourcing cost savings more often than organizations that only compared external bids with current IT costs.",
            "grade": "moderate",
            "boundary": "61 IT sourcing decisions in 40 US and UK organizations, 1991 to 1995, with 145 interviewees. Success means expected cost savings achieved.",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Investigation of Information Technology Sourcing Practices: Lessons from Experience1",
                    "url": "https://consensus.app/papers/details/w:7b727027-1ac3-4c7e-a351-face67288d17/?utm_source=claude_desktop",
                    "authors": "Mary Cecelia Lacity et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "What raises willingness to fund failing projects?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-64",
            "claim": "Decision makers are more willing to keep funding a failing IT project when more money has already been spent on it and when the project is closer to completion.",
            "grade": "strong",
            "boundary": "Role-playing laboratory experiments with students and managers, repeated across cultures (Finland, the Netherlands, Singapore). The presence of an alternative course of action moderated the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The effects of sunk cost and project completion on information technology project escalation",
                    "url": "https://consensus.app/papers/details/w:0814b932-b694-468c-80c5-778e7959237a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1995
                },
                {
                    "n": 79,
                    "title": "A Cross-Cultural Study on Escalation of Commitment Behavior in Software Projects1",
                    "url": "https://consensus.app/papers/details/w:6e867359-9d56-47c8-8a1d-e1b606b2d622/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 80,
                    "title": "Understanding Runaway Information Technology Projects: Results from an International Research Program Based on Escalation Theory",
                    "url": "https://consensus.app/papers/details/w:e3a85d40-49ff-4d0b-a47d-7eeaf78d5715/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1994
                }
            ]
        }
    ],
    "What range did that combined share fall in?": [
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
        }
    ],
    "What ranks among top reasons for abandonment?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-76",
            "claim": "Lack of top management involvement and other organizational factors rank among the most reported reasons that IT projects are abandoned or fail, ahead of technical reasons.",
            "grade": "strong",
            "boundary": "[Ewusi-Mensah 1991]: organizational and political factors dominated abandonment decisions. [Oz 2000]: lack of corporate leadership was a major factor for CIOs. [Whittaker 1999]: survey of leading Canadian institutions. [El Emam 2008]: senior management not involved was a top reason in 18 cancelled projects.",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "On Information Systems Project Abandonment: An Exploratory Study of Organizational Practices",
                    "url": "https://consensus.app/papers/details/w:880fbff9-c988-47b0-b86f-9d04e34f0d61/?utm_source=claude_desktop",
                    "authors": "Kweku Ewusi-Mensah et al.",
                    "year": 1991
                },
                {
                    "n": 100,
                    "title": "Why Information Systems Projects are Abandoned: A Leadership and Communication Theory and Exploratory Study",
                    "url": "https://consensus.app/papers/details/w:63aa6838-009d-4f6f-b341-6337977b3e51/?utm_source=claude_desktop",
                    "authors": "Effy Oz et al.",
                    "year": 2000
                },
                {
                    "n": 101,
                    "title": "What went wrong? Unsuccessful information technology projects",
                    "url": "https://consensus.app/papers/details/w:7637968b-28ff-40a9-8a38-54f30192be26/?utm_source=claude_desktop",
                    "authors": "Brenda Whittaker",
                    "year": 1999
                },
                {
                    "n": 17,
                    "title": "A Replicated Survey of IT Software Project Failures",
                    "url": "https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop",
                    "authors": "Khaled El Emam and A. Güneş Koru",
                    "year": 2008
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-91",
            "claim": "Most failed IT projects fail because of programming or other technical problems.",
            "grade": "folklore",
            "boundary": "[Lauesen 2020] calls it surprising that only one of 37 root causes was programming-related. [Verner 2008] found poor project management in all 70 failed projects. -13 records that non-technical factors are 94 percent of success factors.",
            "role": "distractor",
            "sources": [
                {
                    "n": 98,
                    "title": "IT Project Failures, Causes and Cures",
                    "url": "https://consensus.app/papers/details/w:1db67566-3407-492c-8344-922f6e68790a/?utm_source=claude_desktop",
                    "authors": "Søren Lauesen",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "What factors lead to software project failure?",
                    "url": "https://consensus.app/papers/details/w:5a480d34-217c-4c99-8a20-9cd0bad7152a/?utm_source=claude_desktop",
                    "authors": "June M. Verner et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What reasons did those prototyping avoiders cite?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-195",
            "claim": "Evolutionary prototyping projects are harder to control than projects that follow a fixed specification, and practitioners who avoid prototyping cite control and the robustness and maintainability of the result.",
            "grade": "moderate",
            "boundary": "Action research [Baskerville], UK commercial information systems projects from 1995 to 1998 [Tudhope], and a survey of practitioners in large organizations [Cerpa]. All three predate agile methods.",
            "role": "key",
            "sources": [
                {
                    "n": 281,
                    "title": "Controlling Prototype Development Through Risk Analysis*",
                    "url": "https://consensus.app/papers/details/w:2155078a-9060-4da2-b45a-8feb0d3d78e4/?utm_source=claude_desktop",
                    "authors": "Richard L. Baskerville et al.",
                    "year": 1996
                },
                {
                    "n": 282,
                    "title": "Prototyping Praxis: Constructing Computer Systems and Building Belief",
                    "url": "https://consensus.app/papers/details/w:48c8540a-6164-45a6-8fc0-c0ae35a53e6b/?utm_source=claude_desktop",
                    "authors": "Douglas Tudhope et al.",
                    "year": 2000
                },
                {
                    "n": 283,
                    "title": "Prototyping: some new results",
                    "url": "https://consensus.app/papers/details/w:55729c93-1cfd-49a2-91c9-827499d5dca8/?utm_source=claude_desktop",
                    "authors": "Narciso Cerpa et al.",
                    "year": 1996
                }
            ]
        }
    ],
    "What replacement figure do the critiques offer?": [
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
    "What risk did a 2006 case study attach to that?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-149",
            "claim": "In industrial case studies, requirements volatility was highest around the completion and review of the specification and fell toward the end of the project, and its main causes were changing customer or market needs, developers' growing understanding of the product and changes in organization policy",
            "grade": "moderate",
            "boundary": "Change request data from case studies in one multi-site organization, one research group. The 2006 study adds that new requirements added late carry high budget and schedule risk",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Analysis of requirements volatility during software development life cycle",
                    "url": "https://consensus.app/papers/details/w:86a8bdd2-21e8-4845-8975-96c7932fd393/?utm_source=claude_desktop",
                    "authors": "Nurie Nurmuliani et al.",
                    "year": 2004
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
    "What role did trust play for specified expectations?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-95",
            "claim": "In 335 business process outsourcing ventures, relational factors explained more of client satisfaction than contractual factors, and trust substituted for contractually specified activity and goal expectations.",
            "grade": "moderate",
            "boundary": "Business process outsourcing, client view, one dataset. It shows substitution for satisfaction, which differs from the average complementarity in the meta-analysis.",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Hybrid Relational-Contractual Governance for Business Process Outsourcing",
                    "url": "https://consensus.app/papers/details/w:7c719dc8-a8f9-4358-8fe5-2165c7bfc4e1/?utm_source=claude_desktop",
                    "authors": "Arun Rai et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What role does cost often play in such procurement?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-174",
            "claim": "Organizations that procure open source software calculate its total cost of ownership inconsistently or not at all, and cost often serves as an argument rather than as the deciding factor.",
            "grade": "moderate",
            "boundary": "Qualitative interviews with public sector agencies and system integrators in Europe, Brazil and the USA, and with private companies [Shaikh and Cornford 2011, 2012]. One research group.",
            "role": "key",
            "sources": [
                {
                    "n": 238,
                    "title": "Framing the Conundrum of Total Cost of Ownership of Open Source Software",
                    "url": "https://consensus.app/papers/details/w:0d683cea-1406-4ff4-a62f-b6f39d96dc87/?utm_source=claude_desktop",
                    "authors": "Shaikh and Cornford",
                    "year": 2011
                },
                {
                    "n": 239,
                    "title": "STRATEGIC DRIVERS OF OPEN SOURCE SOFTWARE ADOPTION IN THE PUBLIC SECTOR: CHALLENGES AND OPPORTUNITIES",
                    "url": "https://consensus.app/papers/details/w:d7b23fbc-95fd-4a8f-8da1-ab99862772c5/?utm_source=claude_desktop",
                    "authors": "Shaikh and Cornford",
                    "year": 2012
                }
            ]
        }
    ],
    "What sample do those pilot scaling studies lack?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-196",
            "claim": "A digital pilot that succeeds in one setting often fails to scale, and the cause is mainly organizational, such as unclear ownership, missing governance, unstandardized processes and poor integration, not technical immaturity.",
            "grade": "moderate",
            "boundary": "Manufacturing, pharmaceutical and construction firms: a review of 30 articles, an action research case, 26 interviews at one firm, and a thesis on the Yet Another Pilot pattern. No software-project sample.",
            "role": "key",
            "sources": [
                {
                    "n": 284,
                    "title": "SCALING SMART MANUFACTURING FROM INDUSTRY 4.0 PILOTS TO INDUSTRY 5.0 SYSTEMS: A STRUCTURED CRITICAL REVIEW",
                    "url": "https://consensus.app/papers/details/w:5284e4e6-d944-4e9f-9524-80275f7f4e69/?utm_source=claude_desktop",
                    "authors": "Adriana Aldea et al.",
                    "year": 2026
                },
                {
                    "n": 285,
                    "title": "Why Autonomous Mobile Robots Fail to Scale? A Diagnostic Socio-Technical Framework for Organisational and Technical Complexity in Industrial Environments",
                    "url": "https://consensus.app/papers/details/w:61ecda08-6a1d-40f1-93d4-5175fde71bb5/?utm_source=claude_desktop",
                    "authors": "Atair Alves Camargo Junior",
                    "year": 2026
                },
                {
                    "n": 286,
                    "title": "Scalability of Digital Transformation in a Highly Regulated Environment: Lessons From Roche's Global Operations",
                    "url": "https://consensus.app/papers/details/w:fa97ebcf-a44e-44d6-bc87-223443a2fe9e/?utm_source=claude_desktop",
                    "authors": "Nisreen Ameen et al.",
                    "year": 2026
                },
                {
                    "n": 287,
                    "title": "Beyond Pilots : Digital-Enabled Transformation in Large Construction Contractors",
                    "url": "https://consensus.app/papers/details/w:9b280dd2-01a9-4e7a-a643-26a1e69ce26a/?utm_source=claude_desktop",
                    "authors": "Kefa Kafuluma",
                    "year": 2026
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
    "What share of abandoned popular projects survived?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-167",
            "claim": "Abandonment is common even among popular open-source projects and widely used packages.",
            "grade": "strong",
            "boundary": "16 percent of 1,932 popular GitHub projects were abandoned, and 41 percent of those survived through new core developers [Avelino et al. 2019]. All widely used npm packages [Miller et al. 2025]. About one in four Maven libraries did not survive beyond their creation year [Hasan et al. 2025].",
            "role": "key",
            "sources": [
                {
                    "n": 223,
                    "title": "On the abandonment and survival of open source projects: An empirical investigation",
                    "url": "https://consensus.app/papers/details/w:bc076ed3-e517-42ce-893b-dd2dbc421517/?utm_source=claude_desktop",
                    "authors": "Avelino et al.",
                    "year": 2019
                },
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                },
                {
                    "n": 225,
                    "title": "Understanding Abandonment and Slowdown Dynamics in the Maven Ecosystem",
                    "url": "https://consensus.app/papers/details/w:2d4e95bd-4d2d-4dcd-8e48-7918c324878e/?utm_source=claude_desktop",
                    "authors": "Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of bloated direct dependencies stayed bloated?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-169",
            "claim": "Many of the dependencies that projects carry, most of all transitive ones, are not needed to build or run the application, and they stay and still consume update work.",
            "grade": "strong",
            "boundary": "9,639 Maven artifacts: 2.7 percent of direct, 15.4 percent of inherited and 57 percent of transitive dependencies were bloated [Soto-Valero et al. 2021a]. 435 Java projects: 89.2 percent of bloated direct dependencies stayed bloated, and 22 percent of dependency updates were on bloated ones [Soto-Valero et al. 2021b]. Unused dependencies in 52 percent of 417 Java projects [Suwanachote et al. 2025]. npm projects accrue dependencies because removal is perceived as riskier [Weeraddana et al. 2024].",
            "role": "key",
            "sources": [
                {
                    "n": 226,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 227,
                    "title": "A longitudinal analysis of bloated Java dependencies",
                    "url": "https://consensus.app/papers/details/w:9cd18e5a-5d11-47b3-8522-d85464f2f15c/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 228,
                    "title": "On the Evolution of Unused Dependencies in Java Project Releases: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:c7f511a5-91fb-48a9-9a85-85a2738a27b8/?utm_source=claude_desktop",
                    "authors": "Suwanachote et al.",
                    "year": 2025
                },
                {
                    "n": 229,
                    "title": "Dependency-Induced Waste in Continuous Integration: An Empirical Study of Unused Dependencies in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:c13ea025-e4d6-4ffb-bbf2-9bad337520f7/?utm_source=claude_desktop",
                    "authors": "Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of hackathon commits fell in the first week?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-190",
            "claim": "Only about 7 percent of hackathon projects showed any repository activity six months after the event.",
            "grade": "moderate",
            "boundary": "11,889 US student hackathon projects from 2018 and 2019 that had GitHub repositories. About 77 percent of all commits fell in the first week.",
            "role": "key",
            "sources": [
                {
                    "n": 273,
                    "title": "Do Hackathon Projects Change the World? An Empirical Analysis of GitHub Repositories",
                    "url": "https://consensus.app/papers/details/w:b6bc827d-6d55-4b79-ae10-f4223434d447/?utm_source=claude_desktop",
                    "authors": "Lukas McIntosh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of IS projects showed escalation?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-63",
            "claim": "Between 30 and 40 percent of IS projects show some escalation of commitment, and escalated projects have significantly worse budget, schedule and implementation outcomes than projects that do not escalate.",
            "grade": "moderate",
            "boundary": "Survey of IS audit and control professionals, with outcomes as perceived by the respondents. [Robey 2001] restates the figure in a commentary.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Why Software Projects Escalate: An Empirical Analysis and Test of Four Theoretical Models1, 2",
                    "url": "https://consensus.app/papers/details/w:781f877d-9262-4bda-9456-fc24d8a7af5e/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 77,
                    "title": "Blowing the whistle on troubled software projects",
                    "url": "https://consensus.app/papers/details/w:11e14a7e-4b03-4076-826c-0b0f4a3252f7/?utm_source=claude_desktop",
                    "authors": "Daniel Robey",
                    "year": 2001
                }
            ]
        }
    ],
    "What share of Java projects removed a library?": [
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
    "What share of the winning bid were adaptation costs?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-115",
            "claim": "Bidders who expect a contract to be renegotiated skew their itemized bids, with higher markups on items likely to change and lower markups on the rest.",
            "grade": "strong",
            "boundary": "US public road construction and highway paving auctions. Not software. One study estimates adaptation costs at about ten percent of the winning bid.",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "STRATEGIC BIDDING AND CONTRACT RENEGOTIATION",
                    "url": "https://consensus.app/papers/details/w:29598800-9eb0-4557-b3af-10424e287671/?utm_source=claude_desktop",
                    "authors": "Hojin Jung et al.",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Bidding for Contracts under Uncertain Demand: Skewed Bidding and Risk Sharing",
                    "url": "https://consensus.app/papers/details/w:5ed15ed2-4936-4061-b9d0-640a5e993352/?utm_source=claude_desktop",
                    "authors": "Yao Luo et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bidding for Incomplete Contracts: An Empirical Analysis",
                    "url": "https://consensus.app/papers/details/w:0622f02d-8c1c-4a77-aa73-4470b2052046/?utm_source=claude_desktop",
                    "authors": "Patrick Bajari et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What share of those factors were non-technical?": [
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
    "What share overran cost by over 25 percent?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-58",
            "claim": "In 1,355 large public-sector IT projects, the typical project had no cost overrun but took about 24 percent longer than planned, and 18 percent of projects overran cost by more than 25 percent.",
            "grade": "moderate",
            "boundary": "Public-sector IT projects with an average actual spend of 130 million dollars and an average duration of 35 months. Preprint, not peer reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What share ran over budget with the uplift?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-62",
            "claim": "Because realized costs of public IT projects are heavy-tailed, a budget with an 80 percent chance of holding needed an uplift of about 38 percent on the base estimate, and a 90 percent chance needed about 110 percent.",
            "grade": "moderate",
            "boundary": "A reference class of 140 completed public IT projects, applied in retrospect to 69 Danish state IT projects. With the P80 uplift, the share over budget fell from 59.4 to 11.5 percent. Conference paper, one study.",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Mitigate Public IT Cost Overruns Through Empirically Based Reference Class Forecasting and Cost-Benefit Analysis Theory",
                    "url": "https://consensus.app/papers/details/w:109d85db-5377-4e8e-a26e-8c6d0daa8d96/?utm_source=claude_desktop",
                    "authors": "Katrine Galsgaard Villumsen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share stayed active after six months?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-190",
            "claim": "Only about 7 percent of hackathon projects showed any repository activity six months after the event.",
            "grade": "moderate",
            "boundary": "11,889 US student hackathon projects from 2018 and 2019 that had GitHub repositories. About 77 percent of all commits fell in the first week.",
            "role": "key",
            "sources": [
                {
                    "n": 273,
                    "title": "Do Hackathon Projects Change the World? An Empirical Analysis of GitHub Repositories",
                    "url": "https://consensus.app/papers/details/w:b6bc827d-6d55-4b79-ae10-f4223434d447/?utm_source=claude_desktop",
                    "authors": "Lukas McIntosh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What sign links scope creep factors to project success?": [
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
    "What tends to happen to requirements stability then?": [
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
    "What uplift did a public IT study suggest?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-62",
            "claim": "Because realized costs of public IT projects are heavy-tailed, a budget with an 80 percent chance of holding needed an uplift of about 38 percent on the base estimate, and a 90 percent chance needed about 110 percent.",
            "grade": "moderate",
            "boundary": "A reference class of 140 completed public IT projects, applied in retrospect to 69 Danish state IT projects. With the P80 uplift, the share over budget fell from 59.4 to 11.5 percent. Conference paper, one study.",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Mitigate Public IT Cost Overruns Through Empirically Based Reference Class Forecasting and Cost-Benefit Analysis Theory",
                    "url": "https://consensus.app/papers/details/w:109d85db-5377-4e8e-a26e-8c6d0daa8d96/?utm_source=claude_desktop",
                    "authors": "Katrine Galsgaard Villumsen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What view can a convincing prototype give stakeholders?": [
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
    "What was the typical project's cost overrun?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-58",
            "claim": "In 1,355 large public-sector IT projects, the typical project had no cost overrun but took about 24 percent longer than planned, and 18 percent of projects overran cost by more than 25 percent.",
            "grade": "moderate",
            "boundary": "Public-sector IT projects with an average actual spend of 130 million dollars and an average duration of 35 months. Preprint, not peer reviewed.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What weakens that high evidence rating?": [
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
    "When did industrial case studies see the most volatility?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-149",
            "claim": "In industrial case studies, requirements volatility was highest around the completion and review of the specification and fell toward the end of the project, and its main causes were changing customer or market needs, developers' growing understanding of the product and changes in organization policy",
            "grade": "moderate",
            "boundary": "Change request data from case studies in one multi-site organization, one research group. The 2006 study adds that new requirements added late carry high budget and schedule risk",
            "role": "key",
            "sources": [
                {
                    "n": 191,
                    "title": "Analysis of requirements volatility during software development life cycle",
                    "url": "https://consensus.app/papers/details/w:86a8bdd2-21e8-4845-8975-96c7932fd393/?utm_source=claude_desktop",
                    "authors": "Nurie Nurmuliani et al.",
                    "year": 2004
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
    "When do dependents drop abandoned packages faster?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-168",
            "claim": "Projects that depend on an abandoned package often do not respond, and they remove it significantly faster when its end-of-life status is stated explicitly.",
            "grade": "moderate",
            "boundary": "A large-scale quantitative analysis of all widely used npm packages [Miller et al. 2025]. One ecosystem.",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When was the overconfidence effect stronger?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-67",
            "claim": "IT project managers who are more confident in their own project management ability underestimate the risk of a troubled project and commit more to continuing it.",
            "grade": "moderate",
            "boundary": "[Jani 2010]: simulated IT project experiment on self-efficacy. [Lee 2020]: three experiments with 351 IT project managers on a growth mindset about project management ability. The effect was stronger with unfamiliar technology.",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Escalation of commitment in troubled IT projects: Influence of project risk factors and self-efficacy on the perception of risk and the commitment to a failing project",
                    "url": "https://consensus.app/papers/details/w:58a690ba-b364-439e-a672-82f23423697f/?utm_source=claude_desktop",
                    "authors": "Arpan Jani",
                    "year": 2010
                },
                {
                    "n": 85,
                    "title": "When a growth mindset can backfire and cause escalation of commitment to a troubled information technology project",
                    "url": "https://consensus.app/papers/details/w:9f617c4c-b019-478b-a408-4edf40588464/?utm_source=claude_desktop",
                    "authors": "Jong Seok Lee et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Where are participation effects strongest in meta-analyses?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-142",
            "claim": "User participation in information systems development is minimally to moderately beneficial, with stronger effects on attitudes and behavior than on productivity",
            "grade": "strong",
            "boundary": "[He 2008]: meta-analysis of 82 studies. [Schermann 2018]: meta-analytic SEM on 226 studies and 42,330 projects, where participation was necessary but not sufficient",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis",
                    "url": "https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop",
                    "authors": "Jun He et al.",
                    "year": 2008
                },
                {
                    "n": 183,
                    "title": "User Participation in Information Systems Projects: Necessary But Not Sufficient",
                    "url": "https://consensus.app/papers/details/w:0fdd6b64-b8e3-489c-b712-c08d81ece2d5/?utm_source=claude_desktop",
                    "authors": "Michael Schermann et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Where did 86 startups carry the most debt?": [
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
    "Where did higher quality fail to lift vendor margins?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-100",
            "claim": "At one offshore vendor, higher delivered quality went with higher profit margins for the vendor only on fixed-price projects, not on time-and-materials projects.",
            "grade": "moderate",
            "boundary": "100 software projects at one Indian vendor. Same source as solution_scoping-18, but a different finding.",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing",
                    "url": "https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Balaji R. Koka",
                    "year": 2010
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
    "Where did such cancellations often begin?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-77",
            "claim": "In contract-based software projects, the cause of a later cancellation often comes from a mistake made before the project started, in the tendering or negotiation phase.",
            "grade": "moderate",
            "boundary": "Document-based post-mortems of five cancelled projects. The pre-start cause was found in four cases, all delivered to an external customer.",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Software engineering projects may fail before they are started: Post-mortem analysis of five cancelled projects",
                    "url": "https://consensus.app/papers/details/w:825d9642-4884-4a10-8019-59fc5006723b/?utm_source=claude_desktop",
                    "authors": "Jarmo J. Ahonen et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Where does customization move in multi-tenant software?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-176",
            "claim": "With cloud and multi-tenant enterprise software, customers can no longer modify the vendor's code, so customization moves to configuration, interfaces and integration.",
            "grade": "moderate",
            "boundary": "A systematic review of 137 customization definitions from 26 papers [Abendroth et al. 2024], and an architecture paper on multi-tenant SaaS [Song et al. 2018].",
            "role": "key",
            "sources": [
                {
                    "n": 241,
                    "title": "The Evolution of Original ERP Customization: A Systematic Literature Review of Technical Possibilities",
                    "url": "https://consensus.app/papers/details/w:0a0e6a4b-db53-40e2-a41b-0fa50b40362b/?utm_source=claude_desktop",
                    "authors": "Abendroth et al.",
                    "year": 2024
                },
                {
                    "n": 242,
                    "title": "Deep customization of multi-tenant SaaS using intrusive microservices",
                    "url": "https://consensus.app/papers/details/w:49e846c7-c664-4b01-907d-b6908e310b9d/?utm_source=claude_desktop",
                    "authors": "Song et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Where does that 8 in 10 figure come from?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-61",
            "claim": "About 8 in 10 ICT projects end more than 10 percent away from their initial cost estimate.",
            "grade": "moderate",
            "boundary": "One research group. The figure is restated from its earlier research in a paper that analyzes 1,471 ICT projects worth 241 billion dollars. Both returned versions are the same paper.",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Double Whammy,  How ICT Projects are Fooled by Randomness and Screwed by Political Intent",
                    "url": "https://consensus.app/papers/details/w:36d3a4c6-406e-46b3-9ef2-ee4474666376/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2011
                },
                {
                    "n": 74,
                    "title": "Double Whammy - How ICT Projects are Fooled by Randomness and Screwed by Political Intent",
                    "url": "https://consensus.app/papers/details/w:05e116cb-ecef-4dca-aeff-411de5b207cf/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Where in the workflow did ML deployment problems appear?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-201",
            "claim": "Machine learning projects meet deployment problems at every stage of the workflow, and a model built apart from the production environment, for example one that cannot connect to legacy systems, is a recurring cause of abandonment.",
            "grade": "moderate",
            "boundary": "A survey of published deployment case reports [Paleyes]. The second source is a narrative review that relies on Paleyes, so it does not add independent evidence.",
            "role": "key",
            "sources": [
                {
                    "n": 297,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes et al.",
                    "year": 2022
                },
                {
                    "n": 298,
                    "title": "WHY ML MODELS FAIL TO REACH PRODUCTION",
                    "url": "https://consensus.app/papers/details/w:b9539d6c-4d0e-40d1-a834-85c07af848ba/?utm_source=claude_desktop",
                    "authors": "Otávio Otávio Luís Pinheiro Oliveira",
                    "year": 2026
                }
            ]
        }
    ],
    "Which approach produced better designs in prototyping studies?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-185",
            "claim": "Building several prototypes in parallel before feedback produced better designs and more exploration than refining one prototype in series.",
            "grade": "moderate",
            "boundary": "Novice designers who made web advertisements, and first-year engineering students in design competitions. A second Dow study, a simple mechanical task, found no performance difference.",
            "role": "key",
            "sources": [
                {
                    "n": 261,
                    "title": "Parallel prototyping leads to better design results, more divergence, and increased self-efficacy",
                    "url": "https://consensus.app/papers/details/w:17207089-a5e4-4514-b52e-6b1a0f3a5b1b/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2010
                },
                {
                    "n": 262,
                    "title": "Comparing parallel and iterative prototyping strategies during engineering design",
                    "url": "https://consensus.app/papers/details/w:b95ee109-ae64-4da2-af96-750f52641c1c/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2022
                },
                {
                    "n": 263,
                    "title": "Student Perceptions of an Iterative or Parallel Prototyping Strategy During a Design Competition",
                    "url": "https://consensus.app/papers/details/w:26e6c2db-f289-41e8-aff8-4c86b3457580/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2024
                },
                {
                    "n": 264,
                    "title": "The Effect of Parallel Prototyping on Design Performance, Learning, and Self-Efficacy",
                    "url": "https://consensus.app/papers/details/w:1e814a1b-8386-41dc-8240-39a5409aa14a/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-206",
            "claim": "Refining one prototype step by step is the best prototyping strategy.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 304,
                    "title": "Evaluation of self-directed usage of parallel and iterative prototyping strategies by first-year engineering students",
                    "url": "https://consensus.app/papers/details/w:0c6abbd5-6bd2-4a1b-ab60-096c4212c43c/?utm_source=claude_desktop",
                    "authors": "Kristoffer Sjolund et al.",
                    "year": 2025
                },
                {
                    "n": 263,
                    "title": "Student Perceptions of an Iterative or Parallel Prototyping Strategy During a Design Competition",
                    "url": "https://consensus.app/papers/details/w:26e6c2db-f289-41e8-aff8-4c86b3457580/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2024
                },
                {
                    "n": 261,
                    "title": "Parallel prototyping leads to better design results, more divergence, and increased self-efficacy",
                    "url": "https://consensus.app/papers/details/w:17207089-a5e4-4514-b52e-6b1a0f3a5b1b/?utm_source=claude_desktop",
                    "authors": "Steven P. Dow et al.",
                    "year": 2010
                },
                {
                    "n": 262,
                    "title": "Comparing parallel and iterative prototyping strategies during engineering design",
                    "url": "https://consensus.app/papers/details/w:b95ee109-ae64-4da2-af96-750f52641c1c/?utm_source=claude_desktop",
                    "authors": "Alexander R. Murphy et al.",
                    "year": 2022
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
    "Which attribute do practitioners rank most important?": [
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
    "Which auction design choice went with better relationships?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-107",
            "claim": "The relational effect of a reverse auction depends on its design and management: more bidders, higher stakes, less price visibility and procedural fairness go with a better buyer-supplier relationship.",
            "grade": "moderate",
            "boundary": "25 quasi-experiments with 125 suppliers, a field study of 179 procurement professionals, and a survey of 89 buyers and 54 suppliers. Industrial procurement.",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The Impact of Online Reverse Auction Design on Buyer, Supplier Relationships",
                    "url": "https://consensus.app/papers/details/w:04b87a2d-dae1-4e31-8c4f-8644238796f1/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2007
                },
                {
                    "n": 136,
                    "title": "The Use of Procedural Fairness in Electronic Reverse Auctions to Enhance Relationship Quality",
                    "url": "https://consensus.app/papers/details/w:d1403665-b2ef-4a58-af76-b9be648758a7/?utm_source=claude_desktop",
                    "authors": "Steve Muylle et al.",
                    "year": 2016
                },
                {
                    "n": 137,
                    "title": "E‐Reverse Auctions Revisited: An Analysis of Context, Buyer, Supplier Relations and Information Behavior",
                    "url": "https://consensus.app/papers/details/w:ada82aeb-2763-4639-80aa-43e60ac1cb55/?utm_source=claude_desktop",
                    "authors": "Andrea Lösch et al.",
                    "year": 2007
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-120",
            "claim": "A reverse auction always damages the buyer-supplier relationship.",
            "grade": "folklore",
            "boundary": "Industrial procurement. The error is the word always: auctions can raise opportunism suspicions, but design and management decide the effect.",
            "role": "distractor",
            "sources": [
                {
                    "n": 137,
                    "title": "E‐Reverse Auctions Revisited: An Analysis of Context, Buyer, Supplier Relations and Information Behavior",
                    "url": "https://consensus.app/papers/details/w:ada82aeb-2763-4639-80aa-43e60ac1cb55/?utm_source=claude_desktop",
                    "authors": "Andrea Lösch et al.",
                    "year": 2007
                },
                {
                    "n": 154,
                    "title": "Online reverse auctions and their role in buyer, supplier relationships",
                    "url": "https://consensus.app/papers/details/w:28a664c3-f5c3-4bfa-b96e-8b70f0cd375e/?utm_source=claude_desktop",
                    "authors": "Alan Smart et al.",
                    "year": 2003
                }
            ]
        }
    ],
    "Which auction format raised supplier suspicion most?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-106",
            "claim": "Online reverse auctions raise supplier suspicions that the buyer acts opportunistically, most in open-bid formats and after large price drops, and aggressive bidding sours the supplier's view of the relationship.",
            "grade": "moderate",
            "boundary": "Industrial sourcing: quasi-experiments with real auctions, a laboratory experiment and longitudinal surveys. Not software services specifically.",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "An Exploratory Study of the Introduction of Online Reverse Auctions",
                    "url": "https://consensus.app/papers/details/w:302a243b-0fc9-4a8f-afaa-4e9c1d5974e3/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2003
                },
                {
                    "n": 133,
                    "title": "The Impact of Online Reverse Auction Design on Buyer, Supplier Relationships",
                    "url": "https://consensus.app/papers/details/w:04b87a2d-dae1-4e31-8c4f-8644238796f1/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2007
                },
                {
                    "n": 134,
                    "title": "Electronic reverse auction configuration and its impact on buyer price and supplier perceptions of opportunism: A laboratory experiment",
                    "url": "https://consensus.app/papers/details/w:be859bbf-9c19-4d85-a9d8-e8f9e056b095/?utm_source=claude_desktop",
                    "authors": "Craig R. Carter et al.",
                    "year": 2006
                },
                {
                    "n": 135,
                    "title": "Interorganizational Relationships and Bidding Behavior in Industrial Online Reverse Auctions",
                    "url": "https://consensus.app/papers/details/w:9f7c6bd1-5e44-4305-bf9c-6c0a6945f192/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Which award method do inexperienced buyers tend to choose?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-108",
            "claim": "On an online IT services marketplace, buyers with repeat interaction and satisfaction with a vendor chose bilateral negotiation for the next project, while inexperienced or dissatisfied buyers chose an auction.",
            "grade": "moderate",
            "boundary": "Longitudinal dataset of 2,081 IT projects by 91 repeat buyers over eight years. The paper is a working-paper preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Choosing between Auctions and Negotiations in Online B2B Markets for IT Services: The Effect of Prior Relationships and Performance",
                    "url": "https://consensus.app/papers/details/w:f8b1fc7b-edb4-4cf5-87c2-f7a97c7d596e/?utm_source=claude_desktop",
                    "authors": "Uladzimir Radkevitch et al.",
                    "year": 2008
                },
                {
                    "n": 139,
                    "title": "Online Reverse Auctions for Procurement of Services",
                    "url": "https://consensus.app/papers/details/w:ffb2ff09-0cfc-4fa2-9bc7-f8ab44247172/?utm_source=claude_desktop",
                    "authors": "Uladzimir Radkevitch",
                    "year": 2001
                }
            ]
        }
    ],
    "Which benefits are realized more often?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-82",
            "claim": "Internal benefits of public IT projects are realized more often than societal benefits or benefits that depend on beneficiaries outside the organization.",
            "grade": "moderate",
            "boundary": "[Holgeid 2022]: 10 Norwegian public IT projects. [Aaen 2026]: 252 target benefits in 51 Danish government IT projects, where financial explicitness did not protect benefits that depended on external beneficiaries.",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Realising benefits in public IT projects: A multiple case study",
                    "url": "https://consensus.app/papers/details/w:46f64d7b-8ca9-41ab-9afa-6ab3ce660543/?utm_source=claude_desktop",
                    "authors": "Knut Kjetil Holgeid et al.",
                    "year": 2022
                },
                {
                    "n": 109,
                    "title": "Benefit shortfalls in information technology projects: A configurational view of explicitness, organizational change, beneficiaries, and project size",
                    "url": "https://consensus.app/papers/details/w:99c5a6a4-3a90-4d07-8ac6-b035f77b9a59/?utm_source=claude_desktop",
                    "authors": "Jon Aaen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which bid items get the higher markups?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-115",
            "claim": "Bidders who expect a contract to be renegotiated skew their itemized bids, with higher markups on items likely to change and lower markups on the rest.",
            "grade": "strong",
            "boundary": "US public road construction and highway paving auctions. Not software. One study estimates adaptation costs at about ten percent of the winning bid.",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "STRATEGIC BIDDING AND CONTRACT RENEGOTIATION",
                    "url": "https://consensus.app/papers/details/w:29598800-9eb0-4557-b3af-10424e287671/?utm_source=claude_desktop",
                    "authors": "Hojin Jung et al.",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Bidding for Contracts under Uncertain Demand: Skewed Bidding and Risk Sharing",
                    "url": "https://consensus.app/papers/details/w:5ed15ed2-4936-4061-b9d0-640a5e993352/?utm_source=claude_desktop",
                    "authors": "Yao Luo et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bidding for Incomplete Contracts: An Empirical Analysis",
                    "url": "https://consensus.app/papers/details/w:0622f02d-8c1c-4a77-aa73-4470b2052046/?utm_source=claude_desktop",
                    "authors": "Patrick Bajari et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "Which client factor did a Norwegian study link to outcomes?": [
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
    "Which concern is common in cloud ERP adoption decisions?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-162",
            "claim": "Fear of vendor lock-in is one of the most common factors in the decision to adopt cloud ERP and other cloud services.",
            "grade": "moderate",
            "boundary": "A systematic review of cloud ERP adoption studies [Christiansen et al. 2022], a survey analysis of cloud ERP intention [Ahn and Ahn 2020], and a survey of 114 participants on cloud migration [Opara-Martins et al. 2016].",
            "role": "key",
            "sources": [
                {
                    "n": 213,
                    "title": "Factors Affecting Cloud ERP Adoption Decisions in Organizations",
                    "url": "https://consensus.app/papers/details/w:7df243c1-6d05-45e7-aafb-ad71c322a7e9/?utm_source=claude_desktop",
                    "authors": "Christiansen et al.",
                    "year": 2022
                },
                {
                    "n": 214,
                    "title": "Factors Affecting Intention to Adopt Cloud-Based ERP from a Comprehensive Approach",
                    "url": "https://consensus.app/papers/details/w:d0d3e27c-0002-4cdb-bb6b-22ac01b73aa5/?utm_source=claude_desktop",
                    "authors": "Ahn and Ahn",
                    "year": 2020
                },
                {
                    "n": 215,
                    "title": "Critical analysis of vendor lock-in and its impact on cloud computing migration: a business perspective",
                    "url": "https://consensus.app/papers/details/w:29a3398c-3240-4d21-a911-a324c3a6e3fb/?utm_source=claude_desktop",
                    "authors": "Opara-Martins et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which contract length met expected savings more often?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-112",
            "claim": "Short-term IT outsourcing contracts and detailed fee-for-service contracts achieved expected cost savings more often than long-term contracts and less detailed fee-for-service contracts.",
            "grade": "moderate",
            "boundary": "61 IT sourcing decisions in 40 US and UK organizations, 1991 to 1995. Same source as the row above.",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "An Empirical Investigation of Information Technology Sourcing Practices: Lessons from Experience1",
                    "url": "https://consensus.app/papers/details/w:7b727027-1ac3-4c7e-a351-face67288d17/?utm_source=claude_desktop",
                    "authors": "Mary Cecelia Lacity et al.",
                    "year": 1998
                }
            ]
        }
    ],
    "Which contract term went with higher public-sector success?": [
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
    "Which contract type did the offshore vendor prefer then?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-21",
            "claim": "An offshore vendor prefers fixed price for larger and longer projects with larger teams, and time-and-materials when the risk of staff attrition is high",
            "grade": "moderate",
            "boundary": "93 projects at one Indian vendor",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Research Note —On Vendor Preferences for Contract Types in Offshore Software Projects: The Case of Fixed Price vs. Time and Materials Contracts",
                    "url": "https://consensus.app/papers/details/w:5cce1e2c-3887-4eec-aeb8-86102f9c8375/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Konduru Sivaramakrishnan",
                    "year": 2008
                }
            ]
        }
    ],
    "Which contract type do clients choose more often here?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-20",
            "claim": "Clients choose fixed-price contracts more often when knowledge specificity is low and task scope is large, and project size affects the choice through how detailed the project is",
            "grade": "moderate",
            "boundary": "[12]: 1,035 contract choices at 223 clients. [14]: one European bank's contract portfolio",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A Knowledge-Based Perspective on Contract Choice in Application Outsourcing",
                    "url": "https://consensus.app/papers/details/w:296a7270-d256-43f1-9318-bba467d8aa67/?utm_source=claude_desktop",
                    "authors": "Oliver Krancher and Matthias Stuermer",
                    "year": 2018
                },
                {
                    "n": 14,
                    "title": "Why project size matters for contract choice in software development outsourcing",
                    "url": "https://consensus.app/papers/details/w:2729195b-70c1-44b6-8ad6-7f7d44fc622d/?utm_source=claude_desktop",
                    "authors": "Lior Fink and Yossi Lichtenstein",
                    "year": 2014
                }
            ]
        }
    ],
    "Which contract type do IT services firms prefer then?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-98",
            "claim": "IT services firms prefer time-and-materials contracts when costs are hard to estimate in advance, when quality is costly to measure after delivery, and when the parties have a site-specific prior relationship.",
            "grade": "moderate",
            "boundary": "394 contracts from the IT services industry. This describes contract choice, not outcome.",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Relationships and Hybrid Contracts: An Analysis of Contract Choice in Information Technology",
                    "url": "https://consensus.app/papers/details/w:0b0652b2-8def-4d21-8ff1-6696d901abbc/?utm_source=claude_desktop",
                    "authors": "Arturs T. Kalnins",
                    "year": 2004
                }
            ]
        }
    ],
    "Which contract type do these two conditions favor?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-98",
            "claim": "IT services firms prefer time-and-materials contracts when costs are hard to estimate in advance, when quality is costly to measure after delivery, and when the parties have a site-specific prior relationship.",
            "grade": "moderate",
            "boundary": "394 contracts from the IT services industry. This describes contract choice, not outcome.",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Relationships and Hybrid Contracts: An Analysis of Contract Choice in Information Technology",
                    "url": "https://consensus.app/papers/details/w:0b0652b2-8def-4d21-8ff1-6696d901abbc/?utm_source=claude_desktop",
                    "authors": "Arturs T. Kalnins",
                    "year": 2004
                }
            ]
        }
    ],
    "Which contract type fits uncertain requirements?": [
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
    "Which contract type scored higher on client validation?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-18",
            "claim": "An offshore vendor staffed fixed-price projects with better-trained people and delivered higher quality on them than on time-and-materials projects",
            "grade": "moderate",
            "boundary": "The quality advantage holds for technical measures, not for every measure of quality. A longitudinal study of one large vendor and one major client found that fixed-price contracts gave the best design verification quality, cost and schedule performance, but time-and-materials and hybrid contracts gave higher client validation quality. Source: Are Software Contracts Effective? The Impacts of Contract Type and Repeated Contracting on Software Development Outsourcing Outcomes (2012, unknown journal), https://consensus.app/papers/details/w:3ec9ff82-a2d9-434f-8a17-f6c30fe3150a/?utm_source=claude_desktop",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing",
                    "url": "https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Balaji R. Koka",
                    "year": 2010
                }
            ]
        }
    ],
    "Which contract type showed higher design verification quality?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-18",
            "claim": "An offshore vendor staffed fixed-price projects with better-trained people and delivered higher quality on them than on time-and-materials projects",
            "grade": "moderate",
            "boundary": "The quality advantage holds for technical measures, not for every measure of quality. A longitudinal study of one large vendor and one major client found that fixed-price contracts gave the best design verification quality, cost and schedule performance, but time-and-materials and hybrid contracts gave higher client validation quality. Source: Are Software Contracts Effective? The Impacts of Contract Type and Repeated Contracting on Software Development Outsourcing Outcomes (2012, unknown journal), https://consensus.app/papers/details/w:3ec9ff82-a2d9-434f-8a17-f6c30fe3150a/?utm_source=claude_desktop",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing",
                    "url": "https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Balaji R. Koka",
                    "year": 2010
                }
            ]
        }
    ],
    "Which contract type usually goes with client monitoring?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-97",
            "claim": "In short-term software development outsourcing, contracts where the client monitors the developer staff are time-and-materials, and contracts where the vendor monitors the staff are fixed price.",
            "grade": "moderate",
            "boundary": "468 contract records for short-term software development outsourcing. This describes contract choice, not outcome.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The contract-type choice for short-term software development outsourcing: The role of behaviour-based formal control",
                    "url": "https://consensus.app/papers/details/w:16b97964-cd39-4687-936a-c2a11ef98537/?utm_source=claude_desktop",
                    "authors": "Cornelia Gaebert et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which contract type usually goes with vendor monitoring?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-97",
            "claim": "In short-term software development outsourcing, contracts where the client monitors the developer staff are time-and-materials, and contracts where the vendor monitors the staff are fixed price.",
            "grade": "moderate",
            "boundary": "468 contract records for short-term software development outsourcing. This describes contract choice, not outcome.",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "The contract-type choice for short-term software development outsourcing: The role of behaviour-based formal control",
                    "url": "https://consensus.app/papers/details/w:16b97964-cd39-4687-936a-c2a11ef98537/?utm_source=claude_desktop",
                    "authors": "Cornelia Gaebert et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which controls raised satisfaction and vendor profitability together?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-114",
            "claim": "In strategic outsourcing contracts, activity controls and capability controls relate positively to both client satisfaction and vendor profitability, while output controls trade one outcome against the other.",
            "grade": "moderate",
            "boundary": "Field data on 390 strategic outsourcing contracts.",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Impact of Formal Controls on Client Satisfaction and Profitability in Strategic Outsourcing Contracts",
                    "url": "https://consensus.app/papers/details/w:34836319-3d0e-4298-b391-4f5ba53bf6c0/?utm_source=claude_desktop",
                    "authors": "Nishtha Langer et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which cost does the case most likely miss?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-164",
            "claim": "Organizations that move systems to the cloud commonly underestimate the costs beyond the subscription or usage price, such as dependency management, re-architecting, compliance and change management.",
            "grade": "moderate",
            "boundary": "Ten international corporate banks [Kaya et al. 2020], and expert interviews on the vendor, customer and consultancy sides with one validating case [Makhlouf 2020].",
            "role": "key",
            "sources": [
                {
                    "n": 217,
                    "title": "The Banking Industry Underestimates Costs of Cloud Migrations",
                    "url": "https://consensus.app/papers/details/w:bb45d9d8-eaa4-41d0-a265-d4f8d28137e1/?utm_source=claude_desktop",
                    "authors": "Kaya et al.",
                    "year": 2020
                },
                {
                    "n": 218,
                    "title": "Cloudy transaction costs: a dive into cloud computing economics",
                    "url": "https://consensus.app/papers/details/w:c2c5def0-e54d-45c2-ae52-fda9b70ad11f/?utm_source=claude_desktop",
                    "authors": "Makhlouf",
                    "year": 2020
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-182",
            "claim": "After a package is bought and implemented, the vendor carries its maintenance, so most of the buyer's lifetime cost is the purchase and the implementation.",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 200,
                    "title": "Estimating the impact of enterprise resource planning project management decisions on post-implementation maintenance costs: a case study using simulation modelling",
                    "url": "https://consensus.app/papers/details/w:ac55d587-fd29-40b4-9799-a901ef6216d0/?utm_source=claude_desktop",
                    "authors": "Fryling",
                    "year": 2010
                },
                {
                    "n": 252,
                    "title": "Maintaining ERP Packaged Software,  a Revelatory Case Study",
                    "url": "https://consensus.app/papers/details/w:47475e40-85b3-49de-9198-f9248e36ba1b/?utm_source=claude_desktop",
                    "authors": "Ng and Gable",
                    "year": 2010
                }
            ]
        }
    ],
    "Which criteria weighed most for practitioners in release decisions?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-138",
            "claim": "When practitioners decide whether a requirement goes into a project or release, business-oriented and management-oriented criteria weigh more than technical concerns such as architecture, impact analysis, requirement dependencies and evolution",
            "grade": "moderate",
            "boundary": "[Wohlin 2005]: survey of decision criteria. [Barney 2008]: three case studies, where the client and market base was the most influential group",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "What is important when deciding to include a software requirement in a project or release?",
                    "url": "https://consensus.app/papers/details/w:281f3e5a-be70-4674-b309-0926634cb5cb/?utm_source=claude_desktop",
                    "authors": "Claes Wohlin et al.",
                    "year": 2005
                },
                {
                    "n": 176,
                    "title": "A product management challenge: Creating software product value through requirements selection",
                    "url": "https://consensus.app/papers/details/w:fcf35be3-ebf6-4968-8840-ec02175885ad/?utm_source=claude_desktop",
                    "authors": "Sebastian Barney et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Which data showed potential to estimate perceived value?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-137",
            "claim": "Feature usage metrics have significant potential to estimate the value that customers perceive in a feature",
            "grade": "moderate",
            "boundary": "Two exploratory case studies in one startup by one research group",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Exploring How Feature Usage Relates to Customer Perceived Value: A Case Study in a Startup Company",
                    "url": "https://consensus.app/papers/details/w:065fab33-0a6c-45fa-9667-0c8e7b25618c/?utm_source=claude_desktop",
                    "authors": "Šarūnas Marciuška et al.",
                    "year": 2013
                },
                {
                    "n": 174,
                    "title": "Feature Usage as a Value Indicator for Decision Making",
                    "url": "https://consensus.app/papers/details/w:3044f1ea-87c2-430e-9c9f-957781994a1c/?utm_source=claude_desktop",
                    "authors": "Šarūnas Marciuška et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which dependency type is most often bloated?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-169",
            "claim": "Many of the dependencies that projects carry, most of all transitive ones, are not needed to build or run the application, and they stay and still consume update work.",
            "grade": "strong",
            "boundary": "9,639 Maven artifacts: 2.7 percent of direct, 15.4 percent of inherited and 57 percent of transitive dependencies were bloated [Soto-Valero et al. 2021a]. 435 Java projects: 89.2 percent of bloated direct dependencies stayed bloated, and 22 percent of dependency updates were on bloated ones [Soto-Valero et al. 2021b]. Unused dependencies in 52 percent of 417 Java projects [Suwanachote et al. 2025]. npm projects accrue dependencies because removal is perceived as riskier [Weeraddana et al. 2024].",
            "role": "key",
            "sources": [
                {
                    "n": 226,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 227,
                    "title": "A longitudinal analysis of bloated Java dependencies",
                    "url": "https://consensus.app/papers/details/w:9cd18e5a-5d11-47b3-8522-d85464f2f15c/?utm_source=claude_desktop",
                    "authors": "Soto-Valero et al.",
                    "year": 2021
                },
                {
                    "n": 228,
                    "title": "On the Evolution of Unused Dependencies in Java Project Releases: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:c7f511a5-91fb-48a9-9a85-85a2738a27b8/?utm_source=claude_desktop",
                    "authors": "Suwanachote et al.",
                    "year": 2025
                },
                {
                    "n": 229,
                    "title": "Dependency-Induced Waste in Continuous Integration: An Empirical Study of Unused Dependencies in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:c13ea025-e4d6-4ffb-bbf2-9bad337520f7/?utm_source=claude_desktop",
                    "authors": "Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which do market-driven selections usually favor?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-139",
            "claim": "In market-driven requirements selection, commercial requirements are preferred over innovations and internal quality work, because the value of innovations and quality work is more uncertain and seen as a higher business risk",
            "grade": "moderate",
            "boundary": "One academic experiment and one industrial case study, reported in a doctoral thesis",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Understanding and supporting requirements engineering decisions in market-driven software product development",
                    "url": "https://consensus.app/papers/details/w:c33d0736-2482-4218-a85f-b6528f6d5237/?utm_source=claude_desktop",
                    "authors": "Nina Dzamashvili Fogelström",
                    "year": 2010
                }
            ]
        }
    ],
    "Which fact about the client tells you most about its chance of such a gain?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-199",
            "claim": "Startups that adopt A/B testing improve their performance on average, but the gain weakens or reverses when the customer base is small or unstable, the product is not modular, or customers differ widely.",
            "grade": "moderate",
            "boundary": "Koning: adopters improved performance by 30 to 100 percent after a year, but few startups adopted. Howell is a conference abstract.",
            "role": "key",
            "sources": [
                {
                    "n": 295,
                    "title": "Experimentation and Start-up Performance: Evidence from A/B Testing",
                    "url": "https://consensus.app/papers/details/w:d12a60ed-4e53-4500-88e3-ccd9bb15db92/?utm_source=claude_desktop",
                    "authors": "Rembrand Michael Koning et al.",
                    "year": 2022
                },
                {
                    "n": 296,
                    "title": "Controlled Experiments in Uncontrolled Environments: The Limits of A/B Testing in Startups",
                    "url": "https://consensus.app/papers/details/w:7027bf69-7102-4017-9569-f9682a8d6b6a/?utm_source=claude_desktop",
                    "authors": "Travis Howell et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor do mobile practitioners rank most influential?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-130",
            "claim": "Mobile practitioners name business value, implementation cost and technical risk as the most influential factors when they prioritize feature requests from app reviews",
            "grade": "moderate",
            "boundary": "Survey of 169 practitioners and 12 interviews, agile mobile development. Perceived factors, not measured effects",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "Prioritizing Feature Requests From App Reviews in Agile Mobile Software Development: A Mixed-Methods Empirical Study of Practitioners’ Perspectives",
                    "url": "https://consensus.app/papers/details/w:283f06f4-c3a6-4b95-80c6-ae2eeae9479e/?utm_source=claude_desktop",
                    "authors": "Albidah Mansour et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor helped explain schedule deviations there?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-83",
            "claim": "In large-scale agile delivery at one bank, project size, the number of dependencies, historical delivery performance and team familiarity explained a large share of schedule deviations.",
            "grade": "moderate",
            "boundary": "Mixed-methods case study at ING with repository data from 185 teams. Practitioners perceived requirements refinement, task dependencies and organizational politics as the biggest influences.",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Factors Affecting On-Time Delivery in Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/w:20b407c9-07ca-49f4-93dd-5ce87745dc93/?utm_source=claude_desktop",
                    "authors": "Elvan Kula et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which factors did corporate hackathon case studies name?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-192",
            "claim": "A corporate hackathon project continues after the event only when the organization commits resources to it, the team skills fit, and the project fits into company operations.",
            "grade": "moderate",
            "boundary": "Case studies at one multinational with presence in several African countries and in one corporate hackathon series. Prior commitments of the unit that had to take over the project were a barrier.",
            "role": "key",
            "sources": [
                {
                    "n": 275,
                    "title": "Factors influencing post-hackathon project continuation in an African corporate setting",
                    "url": "https://consensus.app/papers/details/w:49f6a80c-a5d4-479d-af30-7969d653b1c3/?utm_source=claude_desktop",
                    "authors": "Zanele Ratsoga et al.",
                    "year": 2023
                },
                {
                    "n": 276,
                    "title": "Utilizing Hackathons to Foster Sustainable Product Innovation - The Case of a Corporate Hackathon Series",
                    "url": "https://consensus.app/papers/details/w:a6992780-6e7f-447b-9acd-017877cfbca7/?utm_source=claude_desktop",
                    "authors": "Alar Leemet et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which factors explained more of that client satisfaction?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-95",
            "claim": "In 335 business process outsourcing ventures, relational factors explained more of client satisfaction than contractual factors, and trust substituted for contractually specified activity and goal expectations.",
            "grade": "moderate",
            "boundary": "Business process outsourcing, client view, one dataset. It shows substitution for satisfaction, which differs from the average complementarity in the meta-analysis.",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Hybrid Relational-Contractual Governance for Business Process Outsourcing",
                    "url": "https://consensus.app/papers/details/w:7c719dc8-a8f9-4358-8fe5-2165c7bfc4e1/?utm_source=claude_desktop",
                    "authors": "Arun Rai et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which first scope request produced the cheaper winners?": [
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
    "Which fix targets the main cause of such rewrites?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-171",
            "claim": "A main reason that developers write code a library could supply is that they do not know the library exists.",
            "grade": "moderate",
            "boundary": "Library reuse and re-implementation instances in F-Droid and GitHub with developer surveys [Xu et al. 2019]. A survey of 128 developers that ranks awareness among the two greatest impediments to reuse [Agresti 2011].",
            "role": "key",
            "sources": [
                {
                    "n": 232,
                    "title": "Why reinventing the wheels? An empirical study on library reuse and re-implementation",
                    "url": "https://consensus.app/papers/details/w:218ce4f5-21a6-4d46-b1a5-a4b6ad2b5729/?utm_source=claude_desktop",
                    "authors": "Xu et al.",
                    "year": 2019
                },
                {
                    "n": 233,
                    "title": "Software Reuse: Developers’ Experiences and Perceptions",
                    "url": "https://consensus.app/papers/details/w:1c08f47d-d1d6-49da-9ae6-e0f57d0331e5/?utm_source=claude_desktop",
                    "authors": "Agresti",
                    "year": 2011
                }
            ]
        }
    ],
    "Which function did the MVP serve in those meetings?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-194",
            "claim": "Prototypes act as boundary objects that bridge knowledge gaps between developers, designers, users, managers and external parties.",
            "grade": "moderate",
            "boundary": "One distributed agile project observed over 46 meetings [Huber], one new product development case with action research [Bogers], and five software startups that used MVPs to bridge gaps with investors and customers [Nguyen Duc].",
            "role": "key",
            "sources": [
                {
                    "n": 279,
                    "title": "The use of prototypes to bridge knowledge boundaries in agile software development",
                    "url": "https://consensus.app/papers/details/w:ed8e7349-b899-4f20-8149-ea39592857a5/?utm_source=claude_desktop",
                    "authors": "Thomas Huber et al.",
                    "year": 2019
                },
                {
                    "n": 280,
                    "title": "Collaborative Prototyping: Cross‐Fertilization of Knowledge in Prototype‐Driven Problem Solving",
                    "url": "https://consensus.app/papers/details/w:0c93dc16-005e-4143-8b3c-ff1d8ae245f1/?utm_source=claude_desktop",
                    "authors": "Marcel L. A. M. Bogers et al.",
                    "year": 2013
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which goals limit escalation in the experiment?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-66",
            "claim": "Very difficult and very specific initial budget and schedule goals limit software project escalation.",
            "grade": "moderate",
            "boundary": "Laboratory experiment with 349 IT professionals. Commitment to the goal also changed escalation directly.",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The Effect of an Initial Budget and Schedule Goal on Software Project Escalation",
                    "url": "https://consensus.app/papers/details/w:0d989cec-09ca-4856-a438-265f42ffdb46/?utm_source=claude_desktop",
                    "authors": "Jong Seok Lee et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which group influenced requirements selection most?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-138",
            "claim": "When practitioners decide whether a requirement goes into a project or release, business-oriented and management-oriented criteria weigh more than technical concerns such as architecture, impact analysis, requirement dependencies and evolution",
            "grade": "moderate",
            "boundary": "[Wohlin 2005]: survey of decision criteria. [Barney 2008]: three case studies, where the client and market base was the most influential group",
            "role": "key",
            "sources": [
                {
                    "n": 175,
                    "title": "What is important when deciding to include a software requirement in a project or release?",
                    "url": "https://consensus.app/papers/details/w:281f3e5a-be70-4674-b309-0926634cb5cb/?utm_source=claude_desktop",
                    "authors": "Claes Wohlin et al.",
                    "year": 2005
                },
                {
                    "n": 176,
                    "title": "A product management challenge: Creating software product value through requirements selection",
                    "url": "https://consensus.app/papers/details/w:fcf35be3-ebf6-4968-8840-ec02175885ad/?utm_source=claude_desktop",
                    "authors": "Sebastian Barney et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Which hackathon team's code was likelier to be reused?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-191",
            "claim": "About a third of the code created at a hackathon is later reused in other projects, and reuse is more likely when the project has more participants and uses more technologies.",
            "grade": "moderate",
            "boundary": "22,183 Devpost projects tracked through World of Code, with surveys of participants. Code created during the event was only about 9 percent of the code in hackathon repositories.",
            "role": "key",
            "sources": [
                {
                    "n": 274,
                    "title": "One-off events? An empirical study of hackathon code creation and reuse",
                    "url": "https://consensus.app/papers/details/w:112279be-c94e-48fd-9176-8533bccf9243/?utm_source=claude_desktop",
                    "authors": "Ahmed Samir Imam Mahmoud et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which initiative type delivers more forecast value?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-81",
            "claim": "IT cost-reduction initiatives deliver more of their forecast business value than revenue-generating initiatives, and forecasts for extending existing revenue are more accurate than forecasts for new revenue streams.",
            "grade": "moderate",
            "boundary": "486 post-investment reviews from one large international organization. Both papers use the same dataset. The 2022 version is a preprint.",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Improving the Predictability of IT Investment Business Value",
                    "url": "https://consensus.app/papers/details/w:169e8640-be13-4b96-b1b1-2155dba0d7f7/?utm_source=claude_desktop",
                    "authors": "Mark van der Pas et al.",
                    "year": 2015
                },
                {
                    "n": 104,
                    "title": "Improving the Predictability of it Business Value Using Reference Classes: Insights from Post Project Investment Reviews",
                    "url": "https://consensus.app/papers/details/w:a3270b98-235f-4201-bde2-cd159a70acbb/?utm_source=claude_desktop",
                    "authors": "Mark van der Pas et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which item do clients rank as a key selection factor?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-105",
            "claim": "Clients rank cost saving, skilled people, infrastructure, product and service quality, relationship management and a track record of successful projects as the key factors when they select an offshore software vendor.",
            "grade": "moderate",
            "boundary": "Systematic literature review over 20 years of offshore software outsourcing studies. Infrastructure, cost saving and skilled people were common across Asia, North America and Europe.",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Factors influencing clients in the selection of offshore software outsourcing vendors: An exploratory study using a systematic literature review",
                    "url": "https://consensus.app/papers/details/w:2088495e-9129-4125-a47a-cbabe1b0f515/?utm_source=claude_desktop",
                    "authors": "Siffat Ullah Khan et al.",
                    "year": 2010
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
    "Which library type sees the most migration?": [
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
    "Which logic did startups link to MVPs and debt?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-202",
            "claim": "Software startups associate MVPs and technical debt with effectual logic, which acts on the means at hand, and associate testing with causal, plan-driven logic.",
            "grade": "moderate",
            "boundary": "Interviews with 40 software startups, coded into 621 events.",
            "role": "key",
            "sources": [
                {
                    "n": 299,
                    "title": "The entrepreneurial logic of startup software development: A study of 40 software startups",
                    "url": "https://consensus.app/papers/details/w:8bab421e-4e97-43ed-af76-d68cdab06f6b/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen-Duc et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which logic did startups link to testing?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-202",
            "claim": "Software startups associate MVPs and technical debt with effectual logic, which acts on the means at hand, and associate testing with causal, plan-driven logic.",
            "grade": "moderate",
            "boundary": "Interviews with 40 software startups, coded into 621 events.",
            "role": "key",
            "sources": [
                {
                    "n": 299,
                    "title": "The entrepreneurial logic of startup software development: A study of 40 software startups",
                    "url": "https://consensus.app/papers/details/w:8bab421e-4e97-43ed-af76-d68cdab06f6b/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen-Duc et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which made following requirement changes harder?": [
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
    "Which method suits Kano classification at design stage?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-132",
            "claim": "The Kano questionnaire and direct classification are the only common methods that can classify Kano attributes at the design stage, and the importance grid is not recommended for Kano classification",
            "grade": "moderate",
            "boundary": "Critical review of five classification approaches with illustrative examples. Service and product quality, not software alone",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "A critical review of techniques for classifying quality attributes in the Kano model",
                    "url": "https://consensus.app/papers/details/w:891370cf-6348-4593-8e68-466a76a1a700/?utm_source=claude_desktop",
                    "authors": "Josip Mikulić et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which MVP difficulty did founders name most?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-189",
            "claim": "MVP development in software startups depends most on the founders' experience and technical skills.",
            "grade": "moderate",
            "boundary": "13 Finnish startups and five support organizations [Tripathi], and interviews with founders who named lack of development experience and choice of technology as their main MVP difficulties [Matturro].",
            "role": "key",
            "sources": [
                {
                    "n": 271,
                    "title": "Startup ecosystem effect on minimum viable product development in software startups",
                    "url": "https://consensus.app/papers/details/w:b7f72c58-ebcc-45e2-9d02-716a0d86c0ab/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2019
                },
                {
                    "n": 272,
                    "title": "Minimum Viable Product Creation and Validation in Software Startups",
                    "url": "https://consensus.app/papers/details/w:aa34999b-98f2-45b2-ba40-50cff375aade/?utm_source=claude_desktop",
                    "authors": "Gerardo Matturro et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which MVP stages did that research concentrate on?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-188",
            "claim": "Research on MVPs concentrates on ideation and end-user evaluation, such as usability tests, A/B tests and usage data, and gives little evidence on how to assess the technical feasibility of an MVP.",
            "grade": "moderate",
            "boundary": "A mapping study of 33 papers from 2013 to 2020, with two focus groups of 12 practitioners. One research group. Many included studies lacked scientific rigor.",
            "role": "key",
            "sources": [
                {
                    "n": 269,
                    "title": "A Systematic Mapping Study on the Use of Software Engineering Practices to Develop MVPs",
                    "url": "https://consensus.app/papers/details/w:217f7789-6c35-4c7c-8c11-66042dc89620/?utm_source=claude_desktop",
                    "authors": "Silvio Alonso et al.",
                    "year": 2021
                },
                {
                    "n": 270,
                    "title": "A systematic mapping study and practitioner insights on the use of software engineering practices to develop MVPs",
                    "url": "https://consensus.app/papers/details/w:6c0e568e-20f3-472b-aa17-4c2cf1b3ab13/?utm_source=claude_desktop",
                    "authors": "Silvio Alonso et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which MVP view did practitioner surveys find most common?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-186",
            "claim": "Practitioners mostly treat a minimum viable product as a first product version that delivers customer value, not as an experiment that tests a hypothesis.",
            "grade": "moderate",
            "boundary": "A qualitative survey of practitioners [Melegati], five early-stage startups [Nguyen Duc], and two startups where some hypotheses were never tested by an MVP and some MVPs tested no hypothesis [Khanna].",
            "role": "key",
            "sources": [
                {
                    "n": 265,
                    "title": "MVP and experimentation in software startups: a qualitative survey",
                    "url": "https://consensus.app/papers/details/w:53d5d78e-ebaa-4cff-8eb4-fe416887c52e/?utm_source=claude_desktop",
                    "authors": "Jorge Melegati et al.",
                    "year": 2020
                },
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 267,
                    "title": "From MVPs to Pivots: A Hypothesis-Driven Journey of Two Software Startups",
                    "url": "https://consensus.app/papers/details/w:9c6b10b3-8e19-4ee8-a512-0480137aaab3/?utm_source=claude_desktop",
                    "authors": "Dron Khanna et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which one gets more funding in experiments?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-64",
            "claim": "Decision makers are more willing to keep funding a failing IT project when more money has already been spent on it and when the project is closer to completion.",
            "grade": "strong",
            "boundary": "Role-playing laboratory experiments with students and managers, repeated across cultures (Finland, the Netherlands, Singapore). The presence of an alternative course of action moderated the effect.",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "The effects of sunk cost and project completion on information technology project escalation",
                    "url": "https://consensus.app/papers/details/w:0814b932-b694-468c-80c5-778e7959237a/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1995
                },
                {
                    "n": 79,
                    "title": "A Cross-Cultural Study on Escalation of Commitment Behavior in Software Projects1",
                    "url": "https://consensus.app/papers/details/w:6e867359-9d56-47c8-8a1d-e1b606b2d622/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 2000
                },
                {
                    "n": 80,
                    "title": "Understanding Runaway Information Technology Projects: Results from an International Research Program Based on Escalation Theory",
                    "url": "https://consensus.app/papers/details/w:e3a85d40-49ff-4d0b-a47d-7eeaf78d5715/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1994
                }
            ]
        }
    ],
    "Which one is more cost aware in component selection?": [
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
    "Which other factor went with better supplier relations?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-107",
            "claim": "The relational effect of a reverse auction depends on its design and management: more bidders, higher stakes, less price visibility and procedural fairness go with a better buyer-supplier relationship.",
            "grade": "moderate",
            "boundary": "25 quasi-experiments with 125 suppliers, a field study of 179 procurement professionals, and a survey of 89 buyers and 54 suppliers. Industrial procurement.",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The Impact of Online Reverse Auction Design on Buyer, Supplier Relationships",
                    "url": "https://consensus.app/papers/details/w:04b87a2d-dae1-4e31-8c4f-8644238796f1/?utm_source=claude_desktop",
                    "authors": "Sandy D. Jap",
                    "year": 2007
                },
                {
                    "n": 136,
                    "title": "The Use of Procedural Fairness in Electronic Reverse Auctions to Enhance Relationship Quality",
                    "url": "https://consensus.app/papers/details/w:d1403665-b2ef-4a58-af76-b9be648758a7/?utm_source=claude_desktop",
                    "authors": "Steve Muylle et al.",
                    "year": 2016
                },
                {
                    "n": 137,
                    "title": "E‐Reverse Auctions Revisited: An Analysis of Context, Buyer, Supplier Relations and Information Behavior",
                    "url": "https://consensus.app/papers/details/w:ada82aeb-2763-4639-80aa-43e60ac1cb55/?utm_source=claude_desktop",
                    "authors": "Andrea Lösch et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Which other MVP difficulty did those founders name?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-189",
            "claim": "MVP development in software startups depends most on the founders' experience and technical skills.",
            "grade": "moderate",
            "boundary": "13 Finnish startups and five support organizations [Tripathi], and interviews with founders who named lack of development experience and choice of technology as their main MVP difficulties [Matturro].",
            "role": "key",
            "sources": [
                {
                    "n": 271,
                    "title": "Startup ecosystem effect on minimum viable product development in software startups",
                    "url": "https://consensus.app/papers/details/w:b7f72c58-ebcc-45e2-9d02-716a0d86c0ab/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2019
                },
                {
                    "n": 272,
                    "title": "Minimum Viable Product Creation and Validation in Software Startups",
                    "url": "https://consensus.app/papers/details/w:aa34999b-98f2-45b2-ba40-50cff375aade/?utm_source=claude_desktop",
                    "authors": "Gerardo Matturro et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which pair rose with more design flexibility?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-110",
            "claim": "In software development contracts, more design flexibility went with less control and with more coordination, more trust, a longer duration and a higher price.",
            "grade": "moderate",
            "boundary": "270 software development contracts of one international bank over three years. Duration and price are contract estimates, not actual outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Aligning flexibility with uncertainty in software development arrangements through a contractual typology",
                    "url": "https://consensus.app/papers/details/w:8f50db0f-7269-4d1a-818f-d6b7ef72dfe0/?utm_source=claude_desktop",
                    "authors": "Lior Fink et al.",
                    "year": 2017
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
    "Which plan do experienced purchasers tend to prefer?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-117",
            "claim": "Experienced purchasing professionals prefer flat-rate price plans for business services even when the flat rate costs more than a pay-per-use plan.",
            "grade": "moderate",
            "boundary": "Four experiments with purchasing professionals across several business services. Not software development contracts specifically.",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Purchasing professionals and the flat-rate bias: Effects of price premiums, past usage, and relational ties on price plan choice",
                    "url": "https://consensus.app/papers/details/w:6da59f78-0cc0-42d9-a88e-4450fed996c1/?utm_source=claude_desktop",
                    "authors": "Mario Kienzler et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which practice relates to better benefit realization?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-79",
            "claim": "Benefits management practices, such as planning benefit realization, managing benefits during execution and naming a person responsible for each benefit, relate to better benefit realization in software projects.",
            "grade": "moderate",
            "boundary": "[Holgeid 2021]: systematic review of 47 studies. [Holgeid 2022]: 10 Norwegian public IT projects. [Berg 2023]: 23 public IT projects, where clear responsibility and authority was among the most mentioned features.",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Benefits management in software development: A systematic review of empirical studies",
                    "url": "https://consensus.app/papers/details/w:ca80b6ec-b2bd-4c17-af22-653ca41099c2/?utm_source=claude_desktop",
                    "authors": "Knut Kjetil Holgeid et al.",
                    "year": 2021
                },
                {
                    "n": 105,
                    "title": "Realising benefits in public IT projects: A multiple case study",
                    "url": "https://consensus.app/papers/details/w:46f64d7b-8ca9-41ab-9afa-6ab3ce660543/?utm_source=claude_desktop",
                    "authors": "Knut Kjetil Holgeid et al.",
                    "year": 2022
                },
                {
                    "n": 106,
                    "title": "Successful IT projects,  A multiple case study of benefits management practices",
                    "url": "https://consensus.app/papers/details/w:25c5b8e3-b118-41c2-9218-60618de70893/?utm_source=claude_desktop",
                    "authors": "Helene Berg et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which practice went with more stable requirements?": [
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
    "Which prioritization level did that study actually cover?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-129",
            "claim": "In eight agile organizations, three assumptions of the agile literature did not hold in all contexts: that the client drives value creation, that business value is the main prioritization criterion, and that prioritization drives goal achievement",
            "grade": "moderate",
            "boundary": "Exploratory cross-case study of eight organizations. Release and inter-iteration prioritization, not the sprint-level story selection that agile-111 owns",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Do We Know Enough about Requirements Prioritization in Agile Projects: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/w:f01f4a34-e207-491f-a612-338c64847b7b/?utm_source=claude_desktop",
                    "authors": "Zornitza Racheva et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which project size succeeds more often?": [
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
    "Which projects did the vendor staff with better-trained people?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-18",
            "claim": "An offshore vendor staffed fixed-price projects with better-trained people and delivered higher quality on them than on time-and-materials projects",
            "grade": "moderate",
            "boundary": "The quality advantage holds for technical measures, not for every measure of quality. A longitudinal study of one large vendor and one major client found that fixed-price contracts gave the best design verification quality, cost and schedule performance, but time-and-materials and hybrid contracts gave higher client validation quality. Source: Are Software Contracts Effective? The Impacts of Contract Type and Repeated Contracting on Software Development Outsourcing Outcomes (2012, unknown journal), https://consensus.app/papers/details/w:3ec9ff82-a2d9-434f-8a17-f6c30fe3150a/?utm_source=claude_desktop",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing",
                    "url": "https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop",
                    "authors": "Anandasivam Gopal and Balaji R. Koka",
                    "year": 2010
                }
            ]
        }
    ],
    "Which projects struggled more to estimate selection effort?": [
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
    "Which provider does low-bid selection tend to pick?": [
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
    "Which quality did consumers weigh more after use?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-146",
            "claim": "Consumers give more weight to capability before use and more weight to usability after use, so they choose products with too many features that do not maximize their satisfaction in use (feature fatigue)",
            "grade": "moderate",
            "boundary": "Three consumer studies and an analytical model. Consumer products, not contracted software",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Feature Fatigue: When Product Capabilities Become Too Much of a Good Thing",
                    "url": "https://consensus.app/papers/details/w:e77c4799-90a4-4ed4-b12d-3b95b14c4234/?utm_source=claude_desktop",
                    "authors": "Debora Viana Thompson et al.",
                    "year": 2005
                }
            ]
        },
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-153",
            "claim": "The more features a product has, the more satisfied its users are",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": [
                {
                    "n": 189,
                    "title": "Feature Fatigue: When Product Capabilities Become Too Much of a Good Thing",
                    "url": "https://consensus.app/papers/details/w:e77c4799-90a4-4ed4-b12d-3b95b14c4234/?utm_source=claude_desktop",
                    "authors": "Debora Viana Thompson et al.",
                    "year": 2005
                },
                {
                    "n": 195,
                    "title": "Defeating feature fatigue.",
                    "url": "https://consensus.app/papers/details/w:c8a4a131-af90-4c5d-acf7-9be2e8da748c/?utm_source=claude_desktop",
                    "authors": "Roland T Rust et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "Which quality did the prototyped products score higher on?": [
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
    "Which recurring abandonment cause does this setup risk?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-201",
            "claim": "Machine learning projects meet deployment problems at every stage of the workflow, and a model built apart from the production environment, for example one that cannot connect to legacy systems, is a recurring cause of abandonment.",
            "grade": "moderate",
            "boundary": "A survey of published deployment case reports [Paleyes]. The second source is a narrative review that relies on Paleyes, so it does not add independent evidence.",
            "role": "key",
            "sources": [
                {
                    "n": 297,
                    "title": "Challenges in Deploying Machine Learning: A Survey of Case Studies",
                    "url": "https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop",
                    "authors": "Andrei Paleyes et al.",
                    "year": 2022
                },
                {
                    "n": 298,
                    "title": "WHY ML MODELS FAIL TO REACH PRODUCTION",
                    "url": "https://consensus.app/papers/details/w:b9539d6c-4d0e-40d1-a834-85c07af848ba/?utm_source=claude_desktop",
                    "authors": "Otávio Otávio Luís Pinheiro Oliveira",
                    "year": 2026
                }
            ]
        }
    ],
    "Which request order gave lower winning prices?": [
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
    "Which risk did agile contract adopters report more of?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-109",
            "claim": "Organizations that used alternative contracting approaches for agile software projects reported higher client satisfaction and lower contractor risk, but also more risk of scope creep and extra effort.",
            "grade": "moderate",
            "boundary": "Systematic review of 38 peer-reviewed empirical studies of real-life experience in private and public sectors. Reported experience, not measured outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "An overview of the use of alternative funding and contracting approaches relevant for agile software development: A systematic review of real-life experiences",
                    "url": "https://consensus.app/papers/details/w:73fd60c2-f812-4a5e-b5ce-8b539439e688/?utm_source=claude_desktop",
                    "authors": "Bertha Joseph Ngereja et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which risk do executives rank as dominant?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-160",
            "claim": "IT executives see cost advantages as the strongest opportunity of software as a service, and security threats as its dominant risk.",
            "grade": "moderate",
            "boundary": "349 IT executives at German adopter and non-adopter firms [Benlian and Hess 2011]. The ranking study [Safari et al. 2015] puts security and privacy in its top five factors.",
            "role": "key",
            "sources": [
                {
                    "n": 210,
                    "title": "Opportunities and risks of software-as-a-service: Findings from a survey of IT executives",
                    "url": "https://consensus.app/papers/details/w:7c1fe767-871e-47d2-9796-67e3a45b0e3b/?utm_source=claude_desktop",
                    "authors": "Benlian and Hess",
                    "year": 2011
                },
                {
                    "n": 209,
                    "title": "The adoption of software-as-a-service (SaaS): ranking the determinants",
                    "url": "https://consensus.app/papers/details/w:2660267f-cce9-4928-808e-2715d43a7bf6/?utm_source=claude_desktop",
                    "authors": "Safari et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which risk does evolving the demo code carry?": [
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
    "Which roles did the five startups' MVPs serve?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-187",
            "claim": "In software startups, MVPs also serve product design, communication with investors, developers and customers, and cost saving, beyond validated learning.",
            "grade": "moderate",
            "boundary": "Case studies of five software startups and of digital startups. The entrepreneurs were not fully aware of these roles.",
            "role": "key",
            "sources": [
                {
                    "n": 266,
                    "title": "Minimum Viable Product or Multiple Facet Product? The Role of MVP in Software Startups",
                    "url": "https://consensus.app/papers/details/w:086ec7bf-7f6a-403b-ba74-26a34170020c/?utm_source=claude_desktop",
                    "authors": "Anh Nguyen Duc et al.",
                    "year": 2016
                },
                {
                    "n": 268,
                    "title": "Assessing the Role of Minimum Viable Products in Digital Startups",
                    "url": "https://consensus.app/papers/details/w:74b2813a-15d2-4cad-8526-d3a3bf92b2bf/?utm_source=claude_desktop",
                    "authors": "Javaria Umbreen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which selection factors were common to all three regions?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-105",
            "claim": "Clients rank cost saving, skilled people, infrastructure, product and service quality, relationship management and a track record of successful projects as the key factors when they select an offshore software vendor.",
            "grade": "moderate",
            "boundary": "Systematic literature review over 20 years of offshore software outsourcing studies. Infrastructure, cost saving and skilled people were common across Asia, North America and Europe.",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Factors influencing clients in the selection of offshore software outsourcing vendors: An exploratory study using a systematic literature review",
                    "url": "https://consensus.app/papers/details/w:2088495e-9129-4125-a47a-cbabe1b0f515/?utm_source=claude_desktop",
                    "authors": "Siffat Ullah Khan et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which size measure showed overrun rising with size?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-57",
            "claim": "Studies that measure project size by actual cost find that percent cost overrun rises with size, while studies that measure size by estimated cost find that it falls or stays flat, so the observed size effect is partly a statistical artifact.",
            "grade": "moderate",
            "boundary": "A methodological re-analysis of observational project studies by one research group. It says that the evidence for a size-related bias is unreliable. It does not measure a size effect of its own.",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "How does project size affect cost estimation error? Statistical artifacts and methodological challenges",
                    "url": "https://consensus.app/papers/details/w:1d1a50aa-64fd-48ee-9139-93ab69ec8190/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which starting scope cut winning prices by about 40%?": [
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
    "Which startup team size accumulated more debt?": [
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
    "Which step speeds removal of the package by dependents?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-168",
            "claim": "Projects that depend on an abandoned package often do not respond, and they remove it significantly faster when its end-of-life status is stated explicitly.",
            "grade": "moderate",
            "boundary": "A large-scale quantitative analysis of all widely used npm packages [Miller et al. 2025]. One ecosystem.",
            "role": "key",
            "sources": [
                {
                    "n": 224,
                    "title": "Understanding the Response to Open-Source Dependency Abandonment in the npm Ecosystem",
                    "url": "https://consensus.app/papers/details/w:0d858601-2760-4a2d-8db7-bdae839e0be0/?utm_source=claude_desktop",
                    "authors": "Miller et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which target do IT projects miss most often?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-59",
            "claim": "In delivered IT projects, schedule targets are missed more often than budget targets.",
            "grade": "moderate",
            "boundary": "[El Emam 2008]: web survey of IT departments in 2005 and 2007, where meeting schedule targets was consistently the hardest outcome. [Budzier 2013]: 1,355 public-sector projects, typical cost overrun zero and typical schedule overrun 24 percent.",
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
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which target needs the larger buffer?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-59",
            "claim": "In delivered IT projects, schedule targets are missed more often than budget targets.",
            "grade": "moderate",
            "boundary": "[El Emam 2008]: web survey of IT departments in 2005 and 2007, where meeting schedule targets was consistently the hardest outcome. [Budzier 2013]: 1,355 public-sector projects, typical cost overrun zero and typical schedule overrun 24 percent.",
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
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which target was consistently hardest to meet?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-59",
            "claim": "In delivered IT projects, schedule targets are missed more often than budget targets.",
            "grade": "moderate",
            "boundary": "[El Emam 2008]: web survey of IT departments in 2005 and 2007, where meeting schedule targets was consistently the hardest outcome. [Budzier 2013]: 1,355 public-sector projects, typical cost overrun zero and typical schedule overrun 24 percent.",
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
                    "n": 72,
                    "title": "Overspend? Late? Failure? What the Data Say About IT Project Risk in the Public Sector",
                    "url": "https://consensus.app/papers/details/w:f1157e94-43c7-4dd0-8b8a-fd59e196c3d0/?utm_source=claude_desktop",
                    "authors": "Alexander Budzier et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which thinking style favored adding extra features?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-125",
            "claim": "Among software developers, emotional attachment drives development beyond customer needs, and an intuitive thinking style favors the inclusion of extra features in the product scope",
            "grade": "moderate",
            "boundary": "Survey of 307 software developers. Self-reported traits and behavior",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "Developing software beyond customer needs and plans: an exploratory study of its forms and individual-level drivers",
                    "url": "https://consensus.app/papers/details/w:859e93c7-a7a0-4a03-8d13-d90f31cc135d/?utm_source=claude_desktop",
                    "authors": "Mattia Bianchi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which way do most Java library migrations run?": [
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
    "Who chose the experiment format in the eight companies?": [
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
    "Who most often reduces commitment to such projects?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-65",
            "claim": "Commitment to a troubled software project is most often reduced by people outside the project team, such as senior managers, internal auditors or external consultants, and by external scrutiny or a change of leadership.",
            "grade": "moderate",
            "boundary": "[Keil 1999]: interviews with 42 IS auditors. [Berente 2022]: qualitative meta-analysis of 15 published cases of large IS projects.",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Turning around Troubled Software Projects: An Exploratory Study of the Deescalation of Commitment to Failing Courses of Action",
                    "url": "https://consensus.app/papers/details/w:a62684ba-6919-4287-a357-6061ae8ec514/?utm_source=claude_desktop",
                    "authors": "Mark Keil et al.",
                    "year": 1999
                },
                {
                    "n": 82,
                    "title": "Rethinking Project Escalation: An Institutional Perspective on the Persistence of Failing Large-Scale Information System Projects",
                    "url": "https://consensus.app/papers/details/w:1c7cffe7-005e-46b5-a8b5-18a3486baef3/?utm_source=claude_desktop",
                    "authors": "Nicholas Berente et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Whom did inertia affect in the study?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-161",
            "claim": "Status quo bias, such as inertia and loss aversion, holds back organizations that have not yet adopted cloud systems.",
            "grade": "moderate",
            "boundary": "157 cloud-adopting and 24 non-adopting organizations [Shuraida and Titah 2023]. Leading Taiwanese manufacturing firms and cloud ERP [Fan et al. 2015]. Inertia affected non-adopters but not previous adopters.",
            "role": "key",
            "sources": [
                {
                    "n": 211,
                    "title": "An examination of cloud computing adoption decisions: Rational choice or cognitive bias?",
                    "url": "https://consensus.app/papers/details/w:0b199500-bce1-4fd1-a272-7dd740b2e719/?utm_source=claude_desktop",
                    "authors": "Shuraida and Titah",
                    "year": 2023
                },
                {
                    "n": 212,
                    "title": "The Effect of Status Quo Bias on Cloud System Adoption",
                    "url": "https://consensus.app/papers/details/w:2a7cdc0a-4e3e-4a95-a51c-b8650d9cbdd6/?utm_source=claude_desktop",
                    "authors": "Fan et al.",
                    "year": 2015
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
    "Why do proof of concept meanings vary so much?": [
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
    "Why do their size effects on overrun disagree?": [
        {
            "area": "solution_scoping",
            "claimId": "solution_scoping-57",
            "claim": "Studies that measure project size by actual cost find that percent cost overrun rises with size, while studies that measure size by estimated cost find that it falls or stays flat, so the observed size effect is partly a statistical artifact.",
            "grade": "moderate",
            "boundary": "A methodological re-analysis of observational project studies by one research group. It says that the evidence for a size-related bias is unreliable. It does not measure a size effect of its own.",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "How does project size affect cost estimation error? Statistical artifacts and methodological challenges",
                    "url": "https://consensus.app/papers/details/w:1d1a50aa-64fd-48ee-9139-93ab69ec8190/?utm_source=claude_desktop",
                    "authors": "Magne Jørgensen et al.",
                    "year": 2012
                }
            ]
        }
    ],
};
