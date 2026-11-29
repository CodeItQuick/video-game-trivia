// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: agile

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "By how much?": [
        {
            "area": "agile",
            "claimId": "agile-68",
            "claim": "Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does",
            "grade": "moderate",
            "boundary": "One well-designed industry study (N=217, 38 teams, 5 organisations) reporting norm clarity as a 30% and 71% stronger predictor [105]; no contradiction returned, but not replicated either. Moved from `devops-15` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Psychological Safety and Norm Clarity in Software Engineering Teams",
                    "url": "https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop",
                    "authors": "Per Lenberg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Can the literature give one?": [
        {
            "area": "agile",
            "claimId": "agile-34",
            "claim": "Kanban research is largely descriptive, making the true value of Kanban in software engineering difficult to determine",
            "grade": "strong",
            "boundary": "Covers literature to 2016 [38] and 2015 [39]. Later quantitative work exists [36], [66] but remains sparse",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Kanban in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/d382177c1ff858c4aaceb3b0313faef3/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2018
                },
                {
                    "n": 39,
                    "title": "The kanban approach, between agility and leanness: a systematic review",
                    "url": "https://consensus.app/papers/details/bc2f141127b55cea867356ce639eed3a/?utm_source=claude_desktop",
                    "authors": "Osama Al-Baik et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Can the two coexist?": [
        {
            "area": "agile",
            "claimId": "agile-91",
            "claim": "In a longitudinal large-scale case, agile and plan-driven practices were mutually enabling rather than exclusive, self-managing and hierarchical teams coexisted, and the method did not scale by linear composition",
            "grade": "moderate",
            "boundary": "One case study yielding nine propositions, not measured effects",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Acrobats and Safety Nets: Problematizing Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/218bfe2e575757f4b6d7346bb8a9ed1f/?utm_source=claude_desktop",
                    "authors": "Knut H. Rolland et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Do open-source projects mirror?": [
        {
            "area": "agile",
            "claimId": "agile-46",
            "claim": "Open-source projects largely do not obey Conway's Law, owing to the scale-free structure of both the module network and the developer network",
            "grade": "moderate",
            "boundary": "Open-source contribution patterns differ structurally from employed teams; the finding may not transfer to organisations with assigned module ownership",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "How to Verify Conway’s Law for Open Source Projects",
                    "url": "https://consensus.app/papers/details/ab7b64ce3c8c5d29a7d23a6609e4f48f/?utm_source=claude_desktop",
                    "authors": "M. Kamola",
                    "year": 2019
                }
            ]
        }
    ],
    "Do the two move together?": [
        {
            "area": "agile",
            "claimId": "agile-80",
            "claim": "Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency",
            "grade": "moderate",
            "boundary": "332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "Do they replicate?": [
        {
            "area": "agile",
            "claimId": "agile-03",
            "claim": "Customer factors and agile process factors predict process efficiency, product quality and stakeholder satisfaction more strongly than other factor groups",
            "grade": "moderate",
            "boundary": "The factor rankings do not replicate: [92] failed to confirm an earlier success model, disconfirming individual factors and questioning the scheme as a whole. [91] argues any factor's effect is contingent on project characteristics rather than fixed",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Factors Affecting Agile Software Project Success",
                    "url": "https://consensus.app/papers/details/d507dd099b6f5dd6b83679b97cc145da/?utm_source=claude_desktop",
                    "authors": "Burcu Binboga et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does poker beat the expert?": [
        {
            "area": "agile",
            "claimId": "agile-61",
            "claim": "Planning poker does not outperform individual expert estimation of the same tasks",
            "grade": "moderate",
            "boundary": "This is a different comparison from agile-60: individual experts estimating control tasks in the same project reached accuracy similar to the planning-poker group [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Using planning poker for combining expert estimates in software projects",
                    "url": "https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Does size change it?": [
        {
            "area": "agile",
            "claimId": "agile-04",
            "claim": "Adopting more agile practices in combination correlates with better project outcomes than adopting few",
            "grade": "moderate",
            "boundary": "Holds within the range studied. [93] finds the appropriate method depends on project size, and that large organisation size and a traditional culture are detrimental however many practices are adopted",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Impact of Agile Development Practices on Project Outcomes",
                    "url": "https://consensus.app/papers/details/a94c21825f995257b8090751a2e3ccfa/?utm_source=claude_desktop",
                    "authors": "Dipendra Ghimire et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Does that study exist?": [
        {
            "area": "agile",
            "claimId": "agile-27",
            "claim": "Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote",
            "grade": "strong",
            "boundary": "Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams",
                    "url": "https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop",
                    "authors": "Alessandra Maciel Paz Milani et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Experience vs Data: A Case for More Data-informed Retrospective Activities",
                    "url": "https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop",
                    "authors": "Christoph Matthies et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Does the joke anchor?": [
        {
            "area": "agile",
            "claimId": "agile-102",
            "claim": "Numerical anchors have a large effect on professionals' effort estimates, and neither lower numerical precision nor a low-credibility source reduces it",
            "grade": "strong",
            "boundary": "Three experiments with 381 software professionals; even implausible anchors from low-credibility sources anchored",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Numerical anchors and their strong effects on software development effort estimates",
                    "url": "https://consensus.app/papers/details/433d5e4f05125d1c8c381a7dc0661bd0/?utm_source=claude_desktop",
                    "authors": "E. Løhre et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How big is that effect?": [
        {
            "area": "agile",
            "claimId": "agile-64",
            "claim": "Agile project management has medium-to-large effects on performance and innovative behaviour, a medium effect on psychological empowerment, and only small effects on job satisfaction, strain and organisational commitment",
            "grade": "strong",
            "boundary": "From a pre-registered meta-analysis of 41 independent studies and 73,825 participants [88]. Effect sizes are stronger outside software than within it, and stronger in published than unpublished records, so the software-specific figure is the lower bound of the two",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The affective, behavioural and cognitive outcomes of agile project management: A preliminary meta‐analysis",
                    "url": "https://consensus.app/papers/details/e591079f08075c80b57e8a63da3de9b0/?utm_source=claude_desktop",
                    "authors": "Jan Koch et al.",
                    "year": 2023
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
    "How common is that mix?": [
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
    "How common is the side effect?": [
        {
            "area": "agile",
            "claimId": "agile-137",
            "claim": "Most commonly reported agile practices have both positive and negative reported effects on the conditions for project success, and only a few have a solely positive effect",
            "grade": "moderate",
            "boundary": "Two literature reviews; twelve practices against six success conditions",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Agile Practices and Impacts on Project Success",
                    "url": "https://consensus.app/papers/details/77df34aecdd0506ab13d54fb44821072/?utm_source=claude_desktop",
                    "authors": "Rebecca Sandstø et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did hybrid compare?": [
        {
            "area": "agile",
            "claimId": "agile-133",
            "claim": "Across 477 cross-industry projects, agile and hybrid approaches raised stakeholder success over traditional ones while achieving the same budget, time, scope and quality outcomes, and hybrid matched agile; 52 percent of projects were hybrid",
            "grade": "strong",
            "boundary": "International survey, regression with R-squared from 0.21 to 0.41; self-reported outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Agile, Traditional, and Hybrid Approaches to Project Success: Is Hybrid a Poor Second Choice?",
                    "url": "https://consensus.app/papers/details/37cdf0f9f1795d598f92f2bd7f2792af/?utm_source=claude_desktop",
                    "authors": "Andrew C. Gemino et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did lean projects do?": [
        {
            "area": "agile",
            "claimId": "agile-62",
            "claim": "Lean practices applied to software development outperform non-lean approaches on most performance outcomes",
            "grade": "moderate",
            "boundary": "Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                },
                {
                    "n": 68,
                    "title": "Lean principles, learning, and knowledge work: Evidence from a software services provider",
                    "url": "https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop",
                    "authors": "Bradley R. Staats et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "How do gates and sprints interact?": [
        {
            "area": "agile",
            "claimId": "agile-113",
            "claim": "The use of sprints relates positively to product quality and to on-time and on-budget completion, while early and frequent user feedback appears to lengthen time-to-market; stage-gate principles relate negatively to speed and cost",
            "grade": "moderate",
            "boundary": "Survey of 181 software developers; exploratory, self-reported performance",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Agile, Stage-Gate and their combination: Exploring how they relate to performance in software development",
                    "url": "https://consensus.app/papers/details/aa1d4a7bcdf454818aea93e3a926142a/?utm_source=claude_desktop",
                    "authors": "M. Bianchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do most change efforts end?": [
        {
            "area": "agile",
            "claimId": "agile-42",
            "claim": "About two-thirds of organisational change efforts are judged unsuccessful regardless of the change method used, and agile is unlikely to deliver the expected results for most organisations",
            "grade": "moderate",
            "boundary": "Drawn from the general organisational-change literature rather than software-specific measurement",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Is agile the latest management fad? A review of success factors of agile transformations",
                    "url": "https://consensus.app/papers/details/84a9be21509b518c895e5fe57d93af5a/?utm_source=claude_desktop",
                    "authors": "Dag Näslund et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do practitioners rank them?": [
        {
            "area": "agile",
            "claimId": "agile-124",
            "claim": "Practitioners rank task-switching as the most important waste and extra features as the least, and very few organisations identify or eliminate waste beyond local project initiatives",
            "grade": "moderate",
            "boundary": "23 practitioners in 14 embedded-software organisations, interviews",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "An exploratory study of waste in software development organizations using agile or lean approaches: A multiple case study at 14 organizations",
                    "url": "https://consensus.app/papers/details/44963de0df3a5819b21138330e3f2d28/?utm_source=claude_desktop",
                    "authors": "H. Alahyari et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do practitioners rate interruption?": [
        {
            "area": "agile",
            "claimId": "agile-124",
            "claim": "Practitioners rank task-switching as the most important waste and extra features as the least, and very few organisations identify or eliminate waste beyond local project initiatives",
            "grade": "moderate",
            "boundary": "23 practitioners in 14 embedded-software organisations, interviews",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "An exploratory study of waste in software development organizations using agile or lean approaches: A multiple case study at 14 organizations",
                    "url": "https://consensus.app/papers/details/44963de0df3a5819b21138330e3f2d28/?utm_source=claude_desktop",
                    "authors": "H. Alahyari et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do their contributions differ?": [
        {
            "area": "agile",
            "claimId": "agile-46",
            "claim": "Open-source projects largely do not obey Conway's Law, owing to the scale-free structure of both the module network and the developer network",
            "grade": "moderate",
            "boundary": "Open-source contribution patterns differ structurally from employed teams; the finding may not transfer to organisations with assigned module ownership",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "How to Verify Conway’s Law for Open Source Projects",
                    "url": "https://consensus.app/papers/details/ab7b64ce3c8c5d29a7d23a6609e4f48f/?utm_source=claude_desktop",
                    "authors": "M. Kamola",
                    "year": 2019
                }
            ]
        }
    ],
    "How far does the tension reach?": [
        {
            "area": "agile",
            "claimId": "agile-11",
            "claim": "Scaling agile produces managerial tensions and unintended side effects at the organisational, top-management, middle-management and team levels",
            "grade": "moderate",
            "boundary": "Corroborated from three directions: managerial tensions [47], SAFe cost and rigidity [64], and measured autonomy losses [62]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Challenges of scaling agile in large enterprises and implications for project management",
                    "url": "https://consensus.app/papers/details/aa2a5687b27f52eaa717484e65e5fa0a/?utm_source=claude_desktop",
                    "authors": "Ewa Sońta-Drączkowska et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How firm is it?": [
        {
            "area": "agile",
            "claimId": "agile-06",
            "claim": "Intentional large-scale agile adoption correlates with knowledge sharing, project visibility and coordination effectiveness, and shows no correlation with increased pressure and stress",
            "grade": "moderate",
            "boundary": "Two projects at one company. The absence of a stress effect is the half most needing replication, since [88] measures affective strain across 41 studies and finds a small effect rather than none",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Impact of Agile Principles and Practices on Large-Scale Software Development Projects: A Multiple-Case Study of Two Projects at Ericsson",
                    "url": "https://consensus.app/papers/details/404a365daa0a5ae4ad0c47af54f3dd41/?utm_source=claude_desktop",
                    "authors": "L. Lagerberg et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How known is that tension?": [
        {
            "area": "agile",
            "claimId": "agile-11",
            "claim": "Scaling agile produces managerial tensions and unintended side effects at the organisational, top-management, middle-management and team levels",
            "grade": "moderate",
            "boundary": "Corroborated from three directions: managerial tensions [47], SAFe cost and rigidity [64], and measured autonomy losses [62]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Challenges of scaling agile in large enterprises and implications for project management",
                    "url": "https://consensus.app/papers/details/aa2a5687b27f52eaa717484e65e5fa0a/?utm_source=claude_desktop",
                    "authors": "Ewa Sońta-Drączkowska et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How known is that?": [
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
    "How large is that effect?": [
        {
            "area": "agile",
            "claimId": "agile-106",
            "claim": "The same professional estimating the same task on two occasions differs by a mean of 71 percent, with a correlation of 0.7 between the pairs",
            "grade": "moderate",
            "boundary": "Seven experienced professionals, sixty tasks over three months, six estimated twice",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Inconsistency of expert judgment-based estimates of software development effort",
                    "url": "https://consensus.app/papers/details/c44021db2ccc5be3afb922f0fa8d2b5b/?utm_source=claude_desktop",
                    "authors": "Stein Grimstad et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "How large is the bias?": [
        {
            "area": "agile",
            "claimId": "agile-104",
            "claim": "Obsolete requirements shown alongside real ones trigger overestimation of roughly twice the percentage of obsolete requirements included",
            "grade": "moderate",
            "boundary": "Six experiments, 461 students and practitioners, Bayesian analysis; the effect was smaller in the field than with students",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Is it possible to disregard obsolete requirements? a family of experiments in software effort estimation",
                    "url": "https://consensus.app/papers/details/864f7c4f451756f89fcb69aac8a23368/?utm_source=claude_desktop",
                    "authors": "Lucas Gren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many are necessary?": [
        {
            "area": "agile",
            "claimId": "agile-51",
            "claim": "Management support drives sustained agile usage, mediated serially by agile training, agile mindset and team resilience, and all four are necessary for sustained adoption",
            "grade": "moderate",
            "boundary": "Management support is independently corroborated by [41], [42] and [15]",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Does management support drive sustained agile usage? a serial mediation model and cIPMA perspective",
                    "url": "https://consensus.app/papers/details/5762fcde31ef50b0958e4e08f56d9641/?utm_source=claude_desktop",
                    "authors": "U. Wijesinghe et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many are risks?": [
        {
            "area": "agile",
            "claimId": "agile-130",
            "claim": "Dependencies between user stories affect about ten percent of stories, and those few have considerable effects on releases and on coordination across teams",
            "grade": "moderate",
            "boundary": "Tool data from more than 70 teams over five years at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mining Dependencies in Large-Scale Agile Software Development Projects: A Quantitative Industry Study",
                    "url": "https://consensus.app/papers/details/91ac337264c353fc9783a2efa83ac34c/?utm_source=claude_desktop",
                    "authors": "Katarzyna Biesialska et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many exist?": [
        {
            "area": "agile",
            "claimId": "agile-34",
            "claim": "Kanban research is largely descriptive, making the true value of Kanban in software engineering difficult to determine",
            "grade": "strong",
            "boundary": "Covers literature to 2016 [38] and 2015 [39]. Later quantitative work exists [36], [66] but remains sparse",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Kanban in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/d382177c1ff858c4aaceb3b0313faef3/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2018
                },
                {
                    "n": 39,
                    "title": "The kanban approach, between agility and leanness: a systematic review",
                    "url": "https://consensus.app/papers/details/bc2f141127b55cea867356ce639eed3a/?utm_source=claude_desktop",
                    "authors": "Osama Al-Baik et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How many factors?": [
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
    "How many hold at two years?": [
        {
            "area": "agile",
            "claimId": "agile-115",
            "claim": "About half of successful process-improvement projects backslide within a year and a third within two, and the root cause is leaders withdrawing support rather than a missing culture",
            "grade": "moderate",
            "boundary": "Longitudinal study of 204 improvement projects across Lean, Six Sigma and agile; a working paper, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Making Process Improvements Stick",
                    "url": "https://consensus.app/papers/details/beda38d6f69b525a8e3b8a9227045616/?utm_source=claude_desktop",
                    "authors": "M. Holweg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How many measures exist?": [
        {
            "area": "agile",
            "claimId": "agile-120",
            "claim": "Scrum team effectiveness can be measured with objective work-system data, such as retrospective items solved by the next sprint and sprint goals met, rather than Likert self-reports",
            "grade": "moderate",
            "boundary": "Design science: 29 measures derived from literature, focus groups and an expert panel, not yet validated against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Measuring Team Effectiveness in Scrum",
                    "url": "https://consensus.app/papers/details/e47022a71a2f5e63910dea80d703a3d4/?utm_source=claude_desktop",
                    "authors": "K. Beek et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many organisations tested that?": [
        {
            "area": "agile",
            "claimId": "agile-05",
            "claim": "Agile practices improve either a team's response effectiveness or its response efficiency, but not both",
            "grade": "moderate",
            "boundary": "One organisation's field study; no replication returned across three passes",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Agile Practices Impact Customer Responsiveness and Development Success: A Field Study",
                    "url": "https://consensus.app/papers/details/c771b0ba30ad5dc396dde29920112ffa/?utm_source=claude_desktop",
                    "authors": "Jan Recker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many software wastes?": [
        {
            "area": "agile",
            "claimId": "agile-123",
            "claim": "Software development manifests nine wastes: the wrong feature, a mismanaged backlog, rework, unnecessarily complex solutions, extraneous cognitive load, psychological distress, waiting and multitasking, knowledge loss, and ineffective communication",
            "grade": "moderate",
            "boundary": "Grounded theory from two years and five months of participant observation at one consultancy; not statistically generalisable",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/f6ad1edc7fda5ae085c96fef7714ae5e/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many stay mid-transformation?": [
        {
            "area": "agile",
            "claimId": "agile-41",
            "claim": "Focusing on initial adoption rather than on normalisation — embedding and sustaining the method — is a main reason large-scale agile transformations fail",
            "grade": "moderate",
            "boundary": "Corroborated by [83], where 80% used SAFe yet were still mid-transformation years later",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "From transformation to normalisation: An exploratory study of a large-scale agile transformation",
                    "url": "https://consensus.app/papers/details/5c18b686672f5c0783fa28d32a2f5f91/?utm_source=claude_desktop",
                    "authors": "N. Carroll et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many stories have dependencies?": [
        {
            "area": "agile",
            "claimId": "agile-130",
            "claim": "Dependencies between user stories affect about ten percent of stories, and those few have considerable effects on releases and on coordination across teams",
            "grade": "moderate",
            "boundary": "Tool data from more than 70 teams over five years at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mining Dependencies in Large-Scale Agile Software Development Projects: A Quantitative Industry Study",
                    "url": "https://consensus.app/papers/details/91ac337264c353fc9783a2efa83ac34c/?utm_source=claude_desktop",
                    "authors": "Katarzyna Biesialska et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How many studies?": [
        {
            "area": "agile",
            "claimId": "agile-15",
            "claim": "The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 studies",
            "grade": "moderate",
            "boundary": "A claim about the state of the evidence rather than about Scrum; the thinness it reports is corroborated by [38] and [81]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "SCRUM and Productivity in Software Projects: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/2030c35311f95cf39c4b4a9140264b92/?utm_source=claude_desktop",
                    "authors": "Elisa S. F. Cardozo et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How many, of nearly two thousand?": [
        {
            "area": "agile",
            "claimId": "agile-101",
            "claim": "The scientifically confirmed evidence for agile's benefits is far smaller than its adoption suggests",
            "grade": "moderate",
            "boundary": "A 2024 SLR with no citations yet, consistent with [1] from 2008",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Empirical Evidence on Benefits of Agile Methods: How Much We Really Know?",
                    "url": "https://consensus.app/papers/details/2f7936e9316854e694ad1ece137cc4b8/?utm_source=claude_desktop",
                    "authors": "Jussi Rytkönen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much does the quote matter?": [
        {
            "area": "agile",
            "claimId": "agile-102",
            "claim": "Numerical anchors have a large effect on professionals' effort estimates, and neither lower numerical precision nor a low-credibility source reduces it",
            "grade": "strong",
            "boundary": "Three experiments with 381 software professionals; even implausible anchors from low-credibility sources anchored",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Numerical anchors and their strong effects on software development effort estimates",
                    "url": "https://consensus.app/papers/details/433d5e4f05125d1c8c381a7dc0661bd0/?utm_source=claude_desktop",
                    "authors": "E. Løhre et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How much is like that?": [
        {
            "area": "agile",
            "claimId": "agile-38",
            "claim": "Almost 90% of the published large-scale agile transformation literature consists of experience reports rather than academic studies",
            "grade": "strong",
            "boundary": "Independently corroborated by [81], which found 47 of 52 SAFe adoption cases came from grey literature",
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
    "How normal is the argument?": [
        {
            "area": "agile",
            "claimId": "agile-36",
            "claim": "Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and is a named challenge when scaling it across sites",
            "grade": "strong",
            "boundary": "[71] shows why the limit is hard to set: flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit alone, so a single correct number does not exist to be found",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Scaling Kanban for Software Development in a Multisite Organization: Challenges and Potential Solutions",
                    "url": "https://consensus.app/papers/details/cb6a0cdc236c5e819713095e2932a635/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How often is the retro cut?": [
        {
            "area": "agile",
            "claimId": "agile-24",
            "claim": "The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure",
            "grade": "moderate",
            "boundary": "Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78]",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How rare was it?": [
        {
            "area": "agile",
            "claimId": "agile-30",
            "claim": "Only 13% of statements in student retrospectives provided justification for a strategy to be stopped, continued or started",
            "grade": "moderate",
            "boundary": "Undergraduate sample; industry comparison not established",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "An Empirical Study of the Content and Quality of Sprint Retrospectives in Undergraduate Team Software Projects",
                    "url": "https://consensus.app/papers/details/3d6e05765f0657a7ac47d2d8af3e8c0f/?utm_source=claude_desktop",
                    "authors": "C. Hundhausen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How reliable is the input?": [
        {
            "area": "agile",
            "claimId": "agile-72",
            "claim": "Human-estimated story points correlate strongly with development time in only 7% of projects, moderately in 58% and weakly in 35%, and the estimator misestimates in 78% of cases",
            "grade": "moderate",
            "boundary": "Open-source projects only, with development time approximated where it was not recorded; no industrial replication returned",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "On the Relationship Between Story Points and Development Effort in Agile Open-Source Software",
                    "url": "https://consensus.app/papers/details/13ebee47c5e85783bbf1b793ebda7609/?utm_source=claude_desktop",
                    "authors": "Vali Tawosi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How replicated is it?": [
        {
            "area": "agile",
            "claimId": "agile-19",
            "claim": "Planning poker improved a team's estimation performance in most cases but increased estimation error in the extreme cases",
            "grade": "moderate",
            "boundary": "101 estimates from a single XP team; the degradation in extreme cases has not been replicated",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An empirical study of using planning poker for user story estimation",
                    "url": "https://consensus.app/papers/details/efe6dece117e5568920213715acf6bb3/?utm_source=claude_desktop",
                    "authors": "Nils Christian Haugen",
                    "year": 2006
                }
            ]
        }
    ],
    "How settled is that link?": [
        {
            "area": "agile",
            "claimId": "agile-67",
            "claim": "In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance",
            "grade": "moderate",
            "boundary": "Two halves with different standing. The psychological-safety-to-performance link is strong and general — see agile-70. The autonomy antecedent is contested against [103]. Moved from `devops-14` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences",
                    "url": "https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop",
                    "authors": "M. Buvik et al.",
                    "year": 2021
                },
                {
                    "n": 109,
                    "title": "Psychological safety in software workplaces: A systematic literature review",
                    "url": "https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop",
                    "authors": "Beatriz Santana et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How solid is the evidence?": [
        {
            "area": "agile",
            "claimId": "agile-15",
            "claim": "The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 studies",
            "grade": "moderate",
            "boundary": "A claim about the state of the evidence rather than about Scrum; the thinness it reports is corroborated by [38] and [81]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "SCRUM and Productivity in Software Projects: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/2030c35311f95cf39c4b4a9140264b92/?utm_source=claude_desktop",
                    "authors": "Elisa S. F. Cardozo et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How tested is that?": [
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
    "How typical is that?": [
        {
            "area": "agile",
            "claimId": "agile-27",
            "claim": "Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote",
            "grade": "strong",
            "boundary": "Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams",
                    "url": "https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop",
                    "authors": "Alessandra Maciel Paz Milani et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Experience vs Data: A Case for More Data-informed Retrospective Activities",
                    "url": "https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop",
                    "authors": "Christoph Matthies et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How unusual is it?": [
        {
            "area": "agile",
            "claimId": "agile-87",
            "claim": "Nearly all reported method transitions run from Scrum to Kanban or to a hybrid, and the stated reasons are problems experienced with Scrum",
            "grade": "moderate",
            "boundary": "SLR of 38 studies; nearly all hybrid teams use flow rather than sprints",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Scrum, Kanban or a Mix of Both? A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1871d29aadbb52aabda62e809a5c0570/?utm_source=claude_desktop",
                    "authors": "N. Ozkan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How well do points track time?": [
        {
            "area": "agile",
            "claimId": "agile-72",
            "claim": "Human-estimated story points correlate strongly with development time in only 7% of projects, moderately in 58% and weakly in 35%, and the estimator misestimates in 78% of cases",
            "grade": "moderate",
            "boundary": "Open-source projects only, with development time approximated where it was not recorded; no industrial replication returned",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "On the Relationship Between Story Points and Development Effort in Agile Open-Source Software",
                    "url": "https://consensus.app/papers/details/13ebee47c5e85783bbf1b793ebda7609/?utm_source=claude_desktop",
                    "authors": "Vali Tawosi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How were they found?": [
        {
            "area": "agile",
            "claimId": "agile-120",
            "claim": "Scrum team effectiveness can be measured with objective work-system data, such as retrospective items solved by the next sprint and sprint goals met, rather than Likert self-reports",
            "grade": "moderate",
            "boundary": "Design science: 29 measures derived from literature, focus groups and an expert panel, not yet validated against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Measuring Team Effectiveness in Scrum",
                    "url": "https://consensus.app/papers/details/e47022a71a2f5e63910dea80d703a3d4/?utm_source=claude_desktop",
                    "authors": "K. Beek et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How would research describe it?": [
        {
            "area": "agile",
            "claimId": "agile-15",
            "claim": "The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 studies",
            "grade": "moderate",
            "boundary": "A claim about the state of the evidence rather than about Scrum; the thinness it reports is corroborated by [38] and [81]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "SCRUM and Productivity in Software Projects: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/2030c35311f95cf39c4b4a9140264b92/?utm_source=claude_desktop",
                    "authors": "Elisa S. F. Cardozo et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Is it on the list?": [
        {
            "area": "agile",
            "claimId": "agile-123",
            "claim": "Software development manifests nine wastes: the wrong feature, a mismanaged backlog, rework, unnecessarily complex solutions, extraneous cognitive load, psychological distress, waiting and multitasking, knowledge loss, and ineffective communication",
            "grade": "moderate",
            "boundary": "Grounded theory from two years and five months of participant observation at one consultancy; not statistically generalisable",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/f6ad1edc7fda5ae085c96fef7714ae5e/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Is nobody right?": [
        {
            "area": "agile",
            "claimId": "agile-27",
            "claim": "Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote",
            "grade": "strong",
            "boundary": "Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams",
                    "url": "https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop",
                    "authors": "Alessandra Maciel Paz Milani et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Experience vs Data: A Case for More Data-informed Retrospective Activities",
                    "url": "https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop",
                    "authors": "Christoph Matthies et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Is that a known condition?": [
        {
            "area": "agile",
            "claimId": "agile-114",
            "claim": "Scrum helps teams reach quality through collaboration, psychological safety, accountability and transparency plus iterative development and inspection, and fails to when the implementation is inconsistent, culture constrains it, the team is in tension, or end-users are inaccessible",
            "grade": "moderate",
            "boundary": "39 interviews and two case studies; qualitative, and project complexity aggravates every failure condition",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "How Scrum adds value to achieving software quality?",
                    "url": "https://consensus.app/papers/details/e39afafd1cfe563ebb79fa7120785227/?utm_source=claude_desktop",
                    "authors": "A. Alami et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Is that the typical report?": [
        {
            "area": "agile",
            "claimId": "agile-134",
            "claim": "Scrum professionals reported no demonstrable benefit on cost control, schedule or scope handling from adopting Scrum, and only modest gains in quality, benefits realisation and stakeholder connection",
            "grade": "moderate",
            "boundary": "88 IT professionals surveyed, self-report, no citations yet",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Is Agile Scrum Improving IT Project Outcomes?",
                    "url": "https://consensus.app/papers/details/45352973341e5851b0db26d1ddace8ce/?utm_source=claude_desktop",
                    "authors": "George Mihailides et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Is the law settled for software?": [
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
    "Is the mix transitional?": [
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
    "Is there a right limit?": [
        {
            "area": "agile",
            "claimId": "agile-36",
            "claim": "Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and is a named challenge when scaling it across sites",
            "grade": "strong",
            "boundary": "[71] shows why the limit is hard to set: flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit alone, so a single correct number does not exist to be found",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Scaling Kanban for Software Development in a Multisite Organization: Challenges and Potential Solutions",
                    "url": "https://consensus.app/papers/details/cb6a0cdc236c5e819713095e2932a635/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "On how many did it lead?": [
        {
            "area": "agile",
            "claimId": "agile-65",
            "claim": "Agile outperforms traditional project management on two of five success dimensions — impact on the team, and preparing for the future — rather than across the board",
            "grade": "moderate",
            "boundary": "227 project professionals classified by cluster analysis into agile, hybrid and traditional profiles [90]; the dimensions where agile did not lead are not reported as reversed, only as undifferentiated",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How project management approach impact project success? From traditional to agile",
                    "url": "https://consensus.app/papers/details/2f455417240051df9aa5d09e129abbeb/?utm_source=claude_desktop",
                    "authors": "D. Ćirić Lalić et al.",
                    "year": 2022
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
    "What are most of them?": [
        {
            "area": "agile",
            "claimId": "agile-38",
            "claim": "Almost 90% of the published large-scale agile transformation literature consists of experience reports rather than academic studies",
            "grade": "strong",
            "boundary": "Independently corroborated by [81], which found 47 of 52 SAFe adoption cases came from grey literature",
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
    "What are they doing?": [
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
    "What are they?": [
        {
            "area": "agile",
            "claimId": "agile-121",
            "claim": "Across 74 studies, reflexivity, shared leadership and empowering behaviour are the processes through which agile teams reach effectiveness, and team orientation, psychological safety, shared mental models and transactive memory are the key emergent states",
            "grade": "strong",
            "boundary": "Systematic review across sectors, not software only",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Understanding how agile teams reach effectiveness: A systematic literature review to take stock and look forward",
                    "url": "https://consensus.app/papers/details/6b348ea4ee3e5ff9ad8a2f387c5451e7/?utm_source=claude_desktop",
                    "authors": "R. Steegh et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What are those?": [
        {
            "area": "agile",
            "claimId": "agile-128",
            "claim": "Inter-team coordination in large-scale agile ran on 27 mechanisms in three kinds, coordination meetings, coordination roles, and tools and artefacts, each combining technical, organisational, physical and social characteristics",
            "grade": "moderate",
            "boundary": "One firm over 1.5 years, 31 interviews and 113 hours of observation",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "A Taxonomy of Inter-Team Coordination Mechanisms in Large-Scale Agile",
                    "url": "https://consensus.app/papers/details/5f29ab72ecef5114a3b65a08b175eb3b/?utm_source=claude_desktop",
                    "authors": "M. Berntzen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What backs it?": [
        {
            "area": "agile",
            "claimId": "agile-70",
            "claim": "Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect",
            "grade": "strong",
            "boundary": "The foundational study [107] plus a meta-analysis over 136 samples and ~22,000 individuals [108]. General to work teams, not software-specific — the software-specific extensions are agile-67 and agile-69. Moved from `devops-19` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Psychological Safety and Learning Behavior in Work Teams",
                    "url": "https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop",
                    "authors": "A. Edmondson",
                    "year": 1999
                },
                {
                    "n": 108,
                    "title": "Psychological Safety: A Meta‐Analytic Review and Extension",
                    "url": "https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop",
                    "authors": "J. Nightingale et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What blunts the anchor?": [
        {
            "area": "agile",
            "claimId": "agile-103",
            "claim": "A workshop raising awareness of judgement biases reduced the anchoring effect on professionals from a large effect to a medium one and cut estimate variance threefold, without removing it",
            "grade": "moderate",
            "boundary": "410 developers in company settings; the reduction was mainly on the high anchor",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "An experimental evaluation of a de-biasing intervention for professional software developers",
                    "url": "https://consensus.app/papers/details/e2ab18643e555dd0a23daed828c1c746/?utm_source=claude_desktop",
                    "authors": "M. Shepperd et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What breaks coordination?": [
        {
            "area": "agile",
            "claimId": "agile-129",
            "claim": "Hybrids of traditional planning across teams and agile development inside them fail to coordinate because dependency awareness is lost when specification, prioritisation, estimation and allocation are misaligned between the two levels",
            "grade": "moderate",
            "boundary": "One unit of 13 teams at one enterprise software company, grounded theory",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Coordination Challenges in Large-Scale Software Development: A Case Study of Planning Misalignment in Hybrid Settings",
                    "url": "https://consensus.app/papers/details/a6b3810572d05a559e448902eabe41fc/?utm_source=claude_desktop",
                    "authors": "S. Bick et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What can be measured instead?": [
        {
            "area": "agile",
            "claimId": "agile-120",
            "claim": "Scrum team effectiveness can be measured with objective work-system data, such as retrospective items solved by the next sprint and sprint goals met, rather than Likert self-reports",
            "grade": "moderate",
            "boundary": "Design science: 29 measures derived from literature, focus groups and an expert panel, not yet validated against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Measuring Team Effectiveness in Scrum",
                    "url": "https://consensus.app/papers/details/e47022a71a2f5e63910dea80d703a3d4/?utm_source=claude_desktop",
                    "authors": "K. Beek et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can it open?": [
        {
            "area": "agile",
            "claimId": "agile-112",
            "claim": "Retrospectives that inspect estimation statistics, such as the correlation between story points and actual effort and the consistency of relative estimates, improved teams' estimation capability",
            "grade": "moderate",
            "boundary": "One organisation's experience over several retrospectives; no control",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "More effective sprint retrospective with statistical analysis",
                    "url": "https://consensus.app/papers/details/eb30ae84ef285bd282f21a208f2c9160/?utm_source=claude_desktop",
                    "authors": "Onur Erdoğan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What carries the effect?": [
        {
            "area": "agile",
            "claimId": "agile-70",
            "claim": "Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect",
            "grade": "strong",
            "boundary": "The foundational study [107] plus a meta-analysis over 136 samples and ~22,000 individuals [108]. General to work teams, not software-specific — the software-specific extensions are agile-67 and agile-69. Moved from `devops-19` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Psychological Safety and Learning Behavior in Work Teams",
                    "url": "https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop",
                    "authors": "A. Edmondson",
                    "year": 1999
                },
                {
                    "n": 108,
                    "title": "Psychological Safety: A Meta‐Analytic Review and Extension",
                    "url": "https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop",
                    "authors": "J. Nightingale et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What comes first?": [
        {
            "area": "agile",
            "claimId": "agile-67",
            "claim": "In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance",
            "grade": "moderate",
            "boundary": "Two halves with different standing. The psychological-safety-to-performance link is strong and general — see agile-70. The autonomy antecedent is contested against [103]. Moved from `devops-14` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences",
                    "url": "https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop",
                    "authors": "M. Buvik et al.",
                    "year": 2021
                },
                {
                    "n": 109,
                    "title": "Psychological safety in software workplaces: A systematic literature review",
                    "url": "https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop",
                    "authors": "Beatriz Santana et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What comes next?": [
        {
            "area": "agile",
            "claimId": "agile-110",
            "claim": "A fall in user story quality is followed by more bugs within one to thirteen weeks, more rework and more delayed issues, with the lag depending on project length",
            "grade": "moderate",
            "boundary": "Six agile open-source projects, automated quality scoring, time-lagged cross-correlation",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Study of User Story Quality and Its Impact on Open Source Project Performance",
                    "url": "https://consensus.app/papers/details/73d212083103534eacf700bc4025d462/?utm_source=claude_desktop",
                    "authors": "E. Scott et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What comes with the pattern?": [
        {
            "area": "agile",
            "claimId": "agile-47",
            "claim": "Among agile teams one organisational structure pattern recurs in over 37% of cases, is characteristic of communities under twelve months old, and carries the highest number of reported architecture smells",
            "grade": "moderate",
            "boundary": "Thirty teams. The pattern is characteristic of communities under twelve months old and disappears in established ones, so this is a claim about young teams specifically",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Relationship Between Organizational Structure Patterns and Architecture in Agile Teams",
                    "url": "https://consensus.app/papers/details/9127e732b852507892c2bacf8b2cd1f9/?utm_source=claude_desktop",
                    "authors": "D. Tamburri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What correlated with it?": [
        {
            "area": "agile",
            "claimId": "agile-06",
            "claim": "Intentional large-scale agile adoption correlates with knowledge sharing, project visibility and coordination effectiveness, and shows no correlation with increased pressure and stress",
            "grade": "moderate",
            "boundary": "Two projects at one company. The absence of a stress effect is the half most needing replication, since [88] measures affective strain across 41 studies and finds a small effect rather than none",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Impact of Agile Principles and Practices on Large-Scale Software Development Projects: A Multiple-Case Study of Two Projects at Ericsson",
                    "url": "https://consensus.app/papers/details/404a365daa0a5ae4ad0c47af54f3dd41/?utm_source=claude_desktop",
                    "authors": "L. Lagerberg et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did 1.5 years find?": [
        {
            "area": "agile",
            "claimId": "agile-128",
            "claim": "Inter-team coordination in large-scale agile ran on 27 mechanisms in three kinds, coordination meetings, coordination roles, and tools and artefacts, each combining technical, organisational, physical and social characteristics",
            "grade": "moderate",
            "boundary": "One firm over 1.5 years, 31 interviews and 113 hours of observation",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "A Taxonomy of Inter-Team Coordination Mechanisms in Large-Scale Agile",
                    "url": "https://consensus.app/papers/details/5f29ab72ecef5114a3b65a08b175eb3b/?utm_source=claude_desktop",
                    "authors": "M. Berntzen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 181 developers report?": [
        {
            "area": "agile",
            "claimId": "agile-113",
            "claim": "The use of sprints relates positively to product quality and to on-time and on-budget completion, while early and frequent user feedback appears to lengthen time-to-market; stage-gate principles relate negatively to speed and cost",
            "grade": "moderate",
            "boundary": "Survey of 181 software developers; exploratory, self-reported performance",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Agile, Stage-Gate and their combination: Exploring how they relate to performance in software development",
                    "url": "https://consensus.app/papers/details/aa1d4a7bcdf454818aea93e3a926142a/?utm_source=claude_desktop",
                    "authors": "M. Bianchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did 4,013 teams show?": [
        {
            "area": "agile",
            "claimId": "agile-63",
            "claim": "The choice of agile scaling approach — SAFe, LeSS, Scrum of Scrums, a custom method, or none — does not markedly influence agile team effectiveness",
            "grade": "strong",
            "boundary": "Differences were statistically detectable but their effect sizes were judged too small to carry practical significance, across 15,078 team members in 4,013 teams with stakeholder satisfaction data from 529 of them, controlling for team experience and organisation size [89]",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Do Agile scaling approaches make a difference? an empirical comparison of team effectiveness across popular scaling approaches",
                    "url": "https://consensus.app/papers/details/3bc0aadcf1005578bfac2ea3884af9e5/?utm_source=claude_desktop",
                    "authors": "Christiaan Verwijs et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 477 projects show?": [
        {
            "area": "agile",
            "claimId": "agile-133",
            "claim": "Across 477 cross-industry projects, agile and hybrid approaches raised stakeholder success over traditional ones while achieving the same budget, time, scope and quality outcomes, and hybrid matched agile; 52 percent of projects were hybrid",
            "grade": "strong",
            "boundary": "International survey, regression with R-squared from 0.21 to 0.41; self-reported outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Agile, Traditional, and Hybrid Approaches to Project Success: Is Hybrid a Poor Second Choice?",
                    "url": "https://consensus.app/papers/details/37cdf0f9f1795d598f92f2bd7f2792af/?utm_source=claude_desktop",
                    "authors": "Andrew C. Gemino et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did coaching change?": [
        {
            "area": "agile",
            "claimId": "agile-125",
            "claim": "Lean-agile retraining cut cycle time 81 percent against 23 percent in a control group, and monthly coaching cut it 52 percent against 15, with development costs down about six percent in each",
            "grade": "moderate",
            "boundary": "Two experiments with treatment and control groups; an SSRN working paper, unreviewed",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Investments in Lean Agile Software Development Training: The Impact on Productivity and Financial Performance",
                    "url": "https://consensus.app/papers/details/756b56e17ff454e8969085255f66b457/?utm_source=claude_desktop",
                    "authors": "T. Stone et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did coaching do to cycle time?": [
        {
            "area": "agile",
            "claimId": "agile-125",
            "claim": "Lean-agile retraining cut cycle time 81 percent against 23 percent in a control group, and monthly coaching cut it 52 percent against 15, with development costs down about six percent in each",
            "grade": "moderate",
            "boundary": "Two experiments with treatment and control groups; an SSRN working paper, unreviewed",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Investments in Lean Agile Software Development Training: The Impact on Productivity and Financial Performance",
                    "url": "https://consensus.app/papers/details/756b56e17ff454e8969085255f66b457/?utm_source=claude_desktop",
                    "authors": "T. Stone et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did consistency do?": [
        {
            "area": "agile",
            "claimId": "agile-122",
            "claim": "Over twelve months of lean management, one team's lead time improved 37 percent, delivery consistency rose 47 percent and customer-reported defects fell 24 percent",
            "grade": "moderate",
            "boundary": "A single nine-person team at BBC Worldwide, with direct observation and statistical analysis",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did cycle time do?": [
        {
            "area": "agile",
            "claimId": "agile-125",
            "claim": "Lean-agile retraining cut cycle time 81 percent against 23 percent in a control group, and monthly coaching cut it 52 percent against 15, with development costs down about six percent in each",
            "grade": "moderate",
            "boundary": "Two experiments with treatment and control groups; an SSRN working paper, unreviewed",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Investments in Lean Agile Software Development Training: The Impact on Productivity and Financial Performance",
                    "url": "https://consensus.app/papers/details/756b56e17ff454e8969085255f66b457/?utm_source=claude_desktop",
                    "authors": "T. Stone et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did experience change?": [
        {
            "area": "agile",
            "claimId": "agile-74",
            "claim": "In an experiment with 102 professional developers, relative estimates in story points were less accurate and took longer to produce than absolute estimates in hours, and relative effort was far from developer-independent",
            "grade": "moderate",
            "boundary": "Two experiments, five programming tasks in the second; extensive prior story-point experience did not change the result",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Relative estimates of software development effort: Are they more accurate or less time-consuming to produce than absolute estimates, and to what extent are they person-independent?",
                    "url": "https://consensus.app/papers/details/e0b5dbfce82f54b69f5e76b72d81eb3c/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did five projects show?": [
        {
            "area": "agile",
            "claimId": "agile-118",
            "claim": "An iterative improvement process run inside agile teams produced positive effects across five consecutive projects, and developers were willing to take part because the changes were rapid and visible",
            "grade": "moderate",
            "boundary": "Multiple case study of five projects in one setting",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "An iterative improvement process for agile software development",
                    "url": "https://consensus.app/papers/details/f7fe99ec29245d8d980521058f6f4e79/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What did five years of data say?": [
        {
            "area": "agile",
            "claimId": "agile-130",
            "claim": "Dependencies between user stories affect about ten percent of stories, and those few have considerable effects on releases and on coordination across teams",
            "grade": "moderate",
            "boundary": "Tool data from more than 70 teams over five years at one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Mining Dependencies in Large-Scale Agile Software Development Projects: A Quantitative Industry Study",
                    "url": "https://consensus.app/papers/details/91ac337264c353fc9783a2efa83ac34c/?utm_source=claude_desktop",
                    "authors": "Katarzyna Biesialska et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did it cover?": [
        {
            "area": "agile",
            "claimId": "agile-01",
            "claim": "Agile use has a positive effect on both dimensions of project success — efficiency and overall stakeholder satisfaction — across 1,002 projects in multiple industries",
            "grade": "strong",
            "boundary": "Bounded by the meta-analysis [88]: effects on performance and innovative behaviour are medium to large, but effects on job satisfaction, strain and commitment are only small, and effect sizes are stronger outside software than within it. [90] narrows it further, finding agile ahead of traditional on only two of five success dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Does Agile work? - A quantitative analysis of agile project success",
                    "url": "https://consensus.app/papers/details/c9fe02e67dd9531c867d34c0746d6318/?utm_source=claude_desktop",
                    "authors": "Pedro Serrador et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did Microsoft find?": [
        {
            "area": "agile",
            "claimId": "agile-100",
            "claim": "Over six years and 1,969 practitioners at one large company, agile adoption grew more slowly than expected, no individual practice showed strong growth, and agile and non-agile practitioners agreed on the benefits and the problem areas",
            "grade": "moderate",
            "boundary": "One company, self-declared agility; the ability to scale to large teams concerned all respondents",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Have Agile Techniques been the Silver Bullet for Software Development at Microsoft?",
                    "url": "https://consensus.app/papers/details/33a026b5f4eb51f289f7de4d3ca096b4/?utm_source=claude_desktop",
                    "authors": "Brendan Murphy et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did Microsoft measure?": [
        {
            "area": "agile",
            "claimId": "agile-100",
            "claim": "Over six years and 1,969 practitioners at one large company, agile adoption grew more slowly than expected, no individual practice showed strong growth, and agile and non-agile practitioners agreed on the benefits and the problem areas",
            "grade": "moderate",
            "boundary": "One company, self-declared agility; the ability to scale to large teams concerned all respondents",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Have Agile Techniques been the Silver Bullet for Software Development at Microsoft?",
                    "url": "https://consensus.app/papers/details/33a026b5f4eb51f289f7de4d3ca096b4/?utm_source=claude_desktop",
                    "authors": "Brendan Murphy et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did more retros do?": [
        {
            "area": "agile",
            "claimId": "agile-82",
            "claim": "Retrospectives raise team reflexivity and information elaboration; elaboration reduces the conflict that subgroups cause, while the added reflexivity makes the subgroup effect on conflict and satisfaction worse",
            "grade": "moderate",
            "boundary": "One survey of agile teams; the reflexivity effect was unexpected by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Influence of Agile Practices on Performance in Software Engineering Teams: A Subgroup Perspective",
                    "url": "https://consensus.app/papers/details/80aa30a31e445674af6be593305040ba/?utm_source=claude_desktop",
                    "authors": "Leonard Przybilla et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did one firm find?": [
        {
            "area": "agile",
            "claimId": "agile-05",
            "claim": "Agile practices improve either a team's response effectiveness or its response efficiency, but not both",
            "grade": "moderate",
            "boundary": "One organisation's field study; no replication returned across three passes",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Agile Practices Impact Customer Responsiveness and Development Success: A Field Study",
                    "url": "https://consensus.app/papers/details/c771b0ba30ad5dc396dde29920112ffa/?utm_source=claude_desktop",
                    "authors": "Jan Recker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did practitioners adopt?": [
        {
            "area": "agile",
            "claimId": "agile-127",
            "claim": "Flow measures derived from cumulative flow diagrams were found useful by practitioners, led to improvements in line with lean principles and became part of the studied company's improvement work",
            "grade": "moderate",
            "boundary": "One industrial case study; usefulness judged by practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Measuring the flow in lean software development",
                    "url": "https://consensus.app/papers/details/0033a9cc3e2d5c91a4273e982c3d06f4/?utm_source=claude_desktop",
                    "authors": "K. Petersen et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did practitioners find useful?": [
        {
            "area": "agile",
            "claimId": "agile-127",
            "claim": "Flow measures derived from cumulative flow diagrams were found useful by practitioners, led to improvements in line with lean principles and became part of the studied company's improvement work",
            "grade": "moderate",
            "boundary": "One industrial case study; usefulness judged by practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Measuring the flow in lean software development",
                    "url": "https://consensus.app/papers/details/0033a9cc3e2d5c91a4273e982c3d06f4/?utm_source=claude_desktop",
                    "authors": "K. Petersen et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did practitioners report?": [
        {
            "area": "agile",
            "claimId": "agile-134",
            "claim": "Scrum professionals reported no demonstrable benefit on cost control, schedule or scope handling from adopting Scrum, and only modest gains in quality, benefits realisation and stakeholder connection",
            "grade": "moderate",
            "boundary": "88 IT professionals surveyed, self-report, no citations yet",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Is Agile Scrum Improving IT Project Outcomes?",
                    "url": "https://consensus.app/papers/details/45352973341e5851b0db26d1ddace8ce/?utm_source=claude_desktop",
                    "authors": "George Mihailides et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did simplicity show?": [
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
    "What did six teams try?": [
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
    "What did teams prioritise on?": [
        {
            "area": "agile",
            "claimId": "agile-111",
            "claim": "Urgency, sprint-goal alignment and business value are the top criteria teams use to pick stories into a sprint, and a model tuned to a team's own history produced plans with more value and less delay risk",
            "grade": "moderate",
            "boundary": "One bank, 4,841 sprints; the improvement is against the team's own historical plans",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Context-Aware Automated Sprint Plan Generation for Agile Software Development",
                    "url": "https://consensus.app/papers/details/62e104422b415987ac72fa9aa7a0b538/?utm_source=claude_desktop",
                    "authors": "E. Kula et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did teams there use?": [
        {
            "area": "agile",
            "claimId": "agile-111",
            "claim": "Urgency, sprint-goal alignment and business value are the top criteria teams use to pick stories into a sprint, and a model tuned to a team's own history produced plans with more value and less delay risk",
            "grade": "moderate",
            "boundary": "One bank, 4,841 sprints; the improvement is against the team's own historical plans",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Context-Aware Automated Sprint Plan Generation for Agile Software Development",
                    "url": "https://consensus.app/papers/details/62e104422b415987ac72fa9aa7a0b538/?utm_source=claude_desktop",
                    "authors": "E. Kula et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the 1,002 measure?": [
        {
            "area": "agile",
            "claimId": "agile-01",
            "claim": "Agile use has a positive effect on both dimensions of project success — efficiency and overall stakeholder satisfaction — across 1,002 projects in multiple industries",
            "grade": "strong",
            "boundary": "Bounded by the meta-analysis [88]: effects on performance and innovative behaviour are medium to large, but effects on job satisfaction, strain and commitment are only small, and effect sizes are stronger outside software than within it. [90] narrows it further, finding agile ahead of traditional on only two of five success dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Does Agile work? - A quantitative analysis of agile project success",
                    "url": "https://consensus.app/papers/details/c9fe02e67dd9531c867d34c0746d6318/?utm_source=claude_desktop",
                    "authors": "Pedro Serrador et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the BBC team gain?": [
        {
            "area": "agile",
            "claimId": "agile-122",
            "claim": "Over twelve months of lean management, one team's lead time improved 37 percent, delivery consistency rose 47 percent and customer-reported defects fell 24 percent",
            "grade": "moderate",
            "boundary": "A single nine-person team at BBC Worldwide, with direct observation and statistical analysis",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did the case find?": [
        {
            "area": "agile",
            "claimId": "agile-119",
            "claim": "Improvements validated inside agile project teams are lost unless organisational-level process improvement changes to receive them",
            "grade": "moderate",
            "boundary": "One longitudinal case study; the finding is about the seam between project and organisation",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Integrating agile software development and software process improvement: a longitudinal case study",
                    "url": "https://consensus.app/papers/details/38f4ad4538895054847cd862ccabc1e5/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What did the comparison show?": [
        {
            "area": "agile",
            "claimId": "agile-62",
            "claim": "Lean practices applied to software development outperform non-lean approaches on most performance outcomes",
            "grade": "moderate",
            "boundary": "Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                },
                {
                    "n": 68,
                    "title": "Lean principles, learning, and knowledge work: Evidence from a software services provider",
                    "url": "https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop",
                    "authors": "Bradley R. Staats et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the control tasks show?": [
        {
            "area": "agile",
            "claimId": "agile-61",
            "claim": "Planning poker does not outperform individual expert estimation of the same tasks",
            "grade": "moderate",
            "boundary": "This is a different comparison from agile-60: individual experts estimating control tasks in the same project reached accuracy similar to the planning-poker group [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Using planning poker for combining expert estimates in software projects",
                    "url": "https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did the cost comparison show?": [
        {
            "area": "agile",
            "claimId": "agile-133",
            "claim": "Across 477 cross-industry projects, agile and hybrid approaches raised stakeholder success over traditional ones while achieving the same budget, time, scope and quality outcomes, and hybrid matched agile; 52 percent of projects were hybrid",
            "grade": "strong",
            "boundary": "International survey, regression with R-squared from 0.21 to 0.41; self-reported outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Agile, Traditional, and Hybrid Approaches to Project Success: Is Hybrid a Poor Second Choice?",
                    "url": "https://consensus.app/papers/details/37cdf0f9f1795d598f92f2bd7f2792af/?utm_source=claude_desktop",
                    "authors": "Andrew C. Gemino et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the count do?": [
        {
            "area": "agile",
            "claimId": "agile-132",
            "claim": "Moving a ten-team programme from a first-generation to a second-generation large-scale agile method cut its coordination mechanisms from 27 to 14",
            "grade": "moderate",
            "boundary": "One longitudinal explanatory case; the reduction is a count of mechanisms, not a measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "A longitudinal explanatory case study of coordination in a very large development programme: the impact of transitioning from a first- to a second-generation large-scale agile development method",
                    "url": "https://consensus.app/papers/details/79a16255b123538b82e549cb405ab462/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the experiments find?": [
        {
            "area": "agile",
            "claimId": "agile-102",
            "claim": "Numerical anchors have a large effect on professionals' effort estimates, and neither lower numerical precision nor a low-credibility source reduces it",
            "grade": "strong",
            "boundary": "Three experiments with 381 software professionals; even implausible anchors from low-credibility sources anchored",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Numerical anchors and their strong effects on software development effort estimates",
                    "url": "https://consensus.app/papers/details/433d5e4f05125d1c8c381a7dc0661bd0/?utm_source=claude_desktop",
                    "authors": "E. Løhre et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the field show?": [
        {
            "area": "agile",
            "claimId": "agile-104",
            "claim": "Obsolete requirements shown alongside real ones trigger overestimation of roughly twice the percentage of obsolete requirements included",
            "grade": "moderate",
            "boundary": "Six experiments, 461 students and practitioners, Bayesian analysis; the effect was smaller in the field than with students",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Is it possible to disregard obsolete requirements? a family of experiments in software effort estimation",
                    "url": "https://consensus.app/papers/details/864f7c4f451756f89fcb69aac8a23368/?utm_source=claude_desktop",
                    "authors": "Lucas Gren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the field study find?": [
        {
            "area": "agile",
            "claimId": "agile-05",
            "claim": "Agile practices improve either a team's response effectiveness or its response efficiency, but not both",
            "grade": "moderate",
            "boundary": "One organisation's field study; no replication returned across three passes",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Agile Practices Impact Customer Responsiveness and Development Success: A Field Study",
                    "url": "https://consensus.app/papers/details/c771b0ba30ad5dc396dde29920112ffa/?utm_source=claude_desktop",
                    "authors": "Jan Recker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the five projects reward?": [
        {
            "area": "agile",
            "claimId": "agile-118",
            "claim": "An iterative improvement process run inside agile teams produced positive effects across five consecutive projects, and developers were willing to take part because the changes were rapid and visible",
            "grade": "moderate",
            "boundary": "Multiple case study of five projects in one setting",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "An iterative improvement process for agile software development",
                    "url": "https://consensus.app/papers/details/f7fe99ec29245d8d980521058f6f4e79/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What did the groups find?": [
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
    "What did the large study find?": [
        {
            "area": "agile",
            "claimId": "agile-72",
            "claim": "Human-estimated story points correlate strongly with development time in only 7% of projects, moderately in 58% and weakly in 35%, and the estimator misestimates in 78% of cases",
            "grade": "moderate",
            "boundary": "Open-source projects only, with development time approximated where it was not recorded; no industrial replication returned",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "On the Relationship Between Story Points and Development Effort in Agile Open-Source Software",
                    "url": "https://consensus.app/papers/details/13ebee47c5e85783bbf1b793ebda7609/?utm_source=claude_desktop",
                    "authors": "Vali Tawosi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the large study show?": [
        {
            "area": "agile",
            "claimId": "agile-01",
            "claim": "Agile use has a positive effect on both dimensions of project success — efficiency and overall stakeholder satisfaction — across 1,002 projects in multiple industries",
            "grade": "strong",
            "boundary": "Bounded by the meta-analysis [88]: effects on performance and innovative behaviour are medium to large, but effects on job satisfaction, strain and commitment are only small, and effect sizes are stronger outside software than within it. [90] narrows it further, finding agile ahead of traditional on only two of five success dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Does Agile work? - A quantitative analysis of agile project success",
                    "url": "https://consensus.app/papers/details/c9fe02e67dd9531c867d34c0746d6318/?utm_source=claude_desktop",
                    "authors": "Pedro Serrador et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the long case show?": [
        {
            "area": "agile",
            "claimId": "agile-91",
            "claim": "In a longitudinal large-scale case, agile and plan-driven practices were mutually enabling rather than exclusive, self-managing and hierarchical teams coexisted, and the method did not scale by linear composition",
            "grade": "moderate",
            "boundary": "One case study yielding nine propositions, not measured effects",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Acrobats and Safety Nets: Problematizing Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/218bfe2e575757f4b6d7346bb8a9ed1f/?utm_source=claude_desktop",
                    "authors": "Knut H. Rolland et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the model change?": [
        {
            "area": "agile",
            "claimId": "agile-111",
            "claim": "Urgency, sprint-goal alignment and business value are the top criteria teams use to pick stories into a sprint, and a model tuned to a team's own history produced plans with more value and less delay risk",
            "grade": "moderate",
            "boundary": "One bank, 4,841 sprints; the improvement is against the team's own historical plans",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Context-Aware Automated Sprint Plan Generation for Agile Software Development",
                    "url": "https://consensus.app/papers/details/62e104422b415987ac72fa9aa7a0b538/?utm_source=claude_desktop",
                    "authors": "E. Kula et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the one study need?": [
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
    "What did the profiles show?": [
        {
            "area": "agile",
            "claimId": "agile-136",
            "claim": "A traditional-leaning hybrid with high teamwork quality scored highest on project success, ahead of pure agile and agile-leaning hybrid profiles",
            "grade": "moderate",
            "boundary": "Cluster analysis of project managers; the authors advise sound traditional practice before adding agile",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "The relationship between traditional project management, agile project management and teamwork quality on project success",
                    "url": "https://consensus.app/papers/details/f77adbcd492959ffacfd4e07d0e73c06/?utm_source=claude_desktop",
                    "authors": "Adebayo Agbejule et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the review conclude?": [
        {
            "area": "agile",
            "claimId": "agile-77",
            "claim": "Velocity and effort estimates are the most influential metrics agile teams use in industrial studies, and metric use in agile teams resembles traditional development: sprint planning, progress tracking, quality and process problems",
            "grade": "strong",
            "boundary": "SLR of 30 primary studies to 2015; custom metrics beyond the agile literature were common",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Using metrics in Agile and Lean Software Development - A systematic literature review of industrial studies",
                    "url": "https://consensus.app/papers/details/2c952f0d3b2f5ca3abb02317298fd6c2/?utm_source=claude_desktop",
                    "authors": "Eetu Kupiainen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the review find?": [
        {
            "area": "agile",
            "claimId": "agile-107",
            "claim": "Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often when the model was not calibrated to the organisation, and combining judgement with a model matched the best single method",
            "grade": "strong",
            "boundary": "Review of sixteen studies to 2007; the combination result rests on four of them",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Forecasting of software development work effort: Evidence on expert judgement and formal models",
                    "url": "https://consensus.app/papers/details/9d39c3797bbd5e4e82adbfee945b7c48/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen",
                    "year": 2007
                }
            ]
        }
    ],
    "What did the reviews flag?": [
        {
            "area": "agile",
            "claimId": "agile-137",
            "claim": "Most commonly reported agile practices have both positive and negative reported effects on the conditions for project success, and only a few have a solely positive effect",
            "grade": "moderate",
            "boundary": "Two literature reviews; twelve practices against six success conditions",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Agile Practices and Impacts on Project Success",
                    "url": "https://consensus.app/papers/details/77df34aecdd0506ab13d54fb44821072/?utm_source=claude_desktop",
                    "authors": "Rebecca Sandstø et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the second experiment find?": [
        {
            "area": "agile",
            "claimId": "agile-74",
            "claim": "In an experiment with 102 professional developers, relative estimates in story points were less accurate and took longer to produce than absolute estimates in hours, and relative effort was far from developer-independent",
            "grade": "moderate",
            "boundary": "Two experiments, five programming tasks in the second; extensive prior story-point experience did not change the result",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Relative estimates of software development effort: Are they more accurate or less time-consuming to produce than absolute estimates, and to what extent are they person-independent?",
                    "url": "https://consensus.app/papers/details/e0b5dbfce82f54b69f5e76b72d81eb3c/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the study measure?": [
        {
            "area": "agile",
            "claimId": "agile-106",
            "claim": "The same professional estimating the same task on two occasions differs by a mean of 71 percent, with a correlation of 0.7 between the pairs",
            "grade": "moderate",
            "boundary": "Seven experienced professionals, sixty tasks over three months, six estimated twice",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Inconsistency of expert judgment-based estimates of software development effort",
                    "url": "https://consensus.app/papers/details/c44021db2ccc5be3afb922f0fa8d2b5b/?utm_source=claude_desktop",
                    "authors": "Stein Grimstad et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What did the study rank higher?": [
        {
            "area": "agile",
            "claimId": "agile-68",
            "claim": "Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does",
            "grade": "moderate",
            "boundary": "One well-designed industry study (N=217, 38 teams, 5 organisations) reporting norm clarity as a 30% and 71% stronger predictor [105]; no contradiction returned, but not replicated either. Moved from `devops-15` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Psychological Safety and Norm Clarity in Software Engineering Teams",
                    "url": "https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop",
                    "authors": "Per Lenberg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the study warn?": [
        {
            "area": "agile",
            "claimId": "agile-124",
            "claim": "Practitioners rank task-switching as the most important waste and extra features as the least, and very few organisations identify or eliminate waste beyond local project initiatives",
            "grade": "moderate",
            "boundary": "23 practitioners in 14 embedded-software organisations, interviews",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "An exploratory study of waste in software development organizations using agile or lean approaches: A multiple case study at 14 organizations",
                    "url": "https://consensus.app/papers/details/44963de0df3a5819b21138330e3f2d28/?utm_source=claude_desktop",
                    "authors": "H. Alahyari et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the survey find?": [
        {
            "area": "agile",
            "claimId": "agile-82",
            "claim": "Retrospectives raise team reflexivity and information elaboration; elaboration reduces the conflict that subgroups cause, while the added reflexivity makes the subgroup effect on conflict and satisfaction worse",
            "grade": "moderate",
            "boundary": "One survey of agile teams; the reflexivity effect was unexpected by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Influence of Agile Practices on Performance in Software Engineering Teams: A Subgroup Perspective",
                    "url": "https://consensus.app/papers/details/80aa30a31e445674af6be593305040ba/?utm_source=claude_desktop",
                    "authors": "Leonard Przybilla et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did they mostly raise?": [
        {
            "area": "agile",
            "claimId": "agile-117",
            "claim": "In a large-scale agile project, most retrospective issues and action items concerned team-level learning, with little reaching the cross-team level",
            "grade": "moderate",
            "boundary": "One longitudinal case, 109 issues and 36 action items from retrospective reports",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development",
                    "url": "https://consensus.app/papers/details/462e565b0119532e8602670fff9def11/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did two projects find?": [
        {
            "area": "agile",
            "claimId": "agile-06",
            "claim": "Intentional large-scale agile adoption correlates with knowledge sharing, project visibility and coordination effectiveness, and shows no correlation with increased pressure and stress",
            "grade": "moderate",
            "boundary": "Two projects at one company. The absence of a stress effect is the half most needing replication, since [88] measures affective strain across 41 studies and finds a small effect rather than none",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Impact of Agile Principles and Practices on Large-Scale Software Development Projects: A Multiple-Case Study of Two Projects at Ericsson",
                    "url": "https://consensus.app/papers/details/404a365daa0a5ae4ad0c47af54f3dd41/?utm_source=claude_desktop",
                    "authors": "L. Lagerberg et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did two projects show?": [
        {
            "area": "agile",
            "claimId": "agile-06",
            "claim": "Intentional large-scale agile adoption correlates with knowledge sharing, project visibility and coordination effectiveness, and shows no correlation with increased pressure and stress",
            "grade": "moderate",
            "boundary": "Two projects at one company. The absence of a stress effect is the half most needing replication, since [88] measures affective strain across 41 studies and finds a small effect rather than none",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Impact of Agile Principles and Practices on Large-Scale Software Development Projects: A Multiple-Case Study of Two Projects at Ericsson",
                    "url": "https://consensus.app/papers/details/404a365daa0a5ae4ad0c47af54f3dd41/?utm_source=claude_desktop",
                    "authors": "L. Lagerberg et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What differs?": [
        {
            "area": "agile",
            "claimId": "agile-88",
            "claim": "A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone",
            "grade": "moderate",
            "boundary": "Simulation scenarios, not a field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan",
                    "url": "https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop",
                    "authors": "Nadja Damij et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do adopters report?": [
        {
            "area": "agile",
            "claimId": "agile-86",
            "claim": "Kanban practitioners perceive it as easy to learn and useful, and the challenges they report are organisational support and culture, implementation difficulty, lack of training and misunderstanding of key concepts",
            "grade": "moderate",
            "boundary": "146 responses from a LeanKanban community survey, self-selected and experienced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Insights into the Perceived Benefits of Kanban in Software Companies: Practitioners' Views",
                    "url": "https://consensus.app/papers/details/306bc110e46d5978ad0cdc600af00fc0/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2016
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
    "What do both facts share?": [
        {
            "area": "agile",
            "claimId": "agile-86",
            "claim": "Kanban practitioners perceive it as easy to learn and useful, and the challenges they report are organisational support and culture, implementation difficulty, lack of training and misunderstanding of key concepts",
            "grade": "moderate",
            "boundary": "146 responses from a LeanKanban community survey, self-selected and experienced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Insights into the Perceived Benefits of Kanban in Software Companies: Practitioners' Views",
                    "url": "https://consensus.app/papers/details/306bc110e46d5978ad0cdc600af00fc0/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What do change efforts usually do?": [
        {
            "area": "agile",
            "claimId": "agile-42",
            "claim": "About two-thirds of organisational change efforts are judged unsuccessful regardless of the change method used, and agile is unlikely to deliver the expected results for most organisations",
            "grade": "moderate",
            "boundary": "Drawn from the general organisational-change literature rather than software-specific measurement",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Is agile the latest management fad? A review of success factors of agile transformations",
                    "url": "https://consensus.app/papers/details/84a9be21509b518c895e5fe57d93af5a/?utm_source=claude_desktop",
                    "authors": "Dag Näslund et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What do four studies find?": [
        {
            "area": "agile",
            "claimId": "agile-27",
            "claim": "Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote",
            "grade": "strong",
            "boundary": "Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams",
                    "url": "https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop",
                    "authors": "Alessandra Maciel Paz Milani et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Experience vs Data: A Case for More Data-informed Retrospective Activities",
                    "url": "https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop",
                    "authors": "Christoph Matthies et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do most teams use?": [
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
    "What do nearly all keep?": [
        {
            "area": "agile",
            "claimId": "agile-87",
            "claim": "Nearly all reported method transitions run from Scrum to Kanban or to a hybrid, and the stated reasons are problems experienced with Scrum",
            "grade": "moderate",
            "boundary": "SLR of 38 studies; nearly all hybrid teams use flow rather than sprints",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Scrum, Kanban or a Mix of Both? A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1871d29aadbb52aabda62e809a5c0570/?utm_source=claude_desktop",
                    "authors": "N. Ozkan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do obsolete items do?": [
        {
            "area": "agile",
            "claimId": "agile-104",
            "claim": "Obsolete requirements shown alongside real ones trigger overestimation of roughly twice the percentage of obsolete requirements included",
            "grade": "moderate",
            "boundary": "Six experiments, 461 students and practitioners, Bayesian analysis; the effect was smaller in the field than with students",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Is it possible to disregard obsolete requirements? a family of experiments in software effort estimation",
                    "url": "https://consensus.app/papers/details/864f7c4f451756f89fcb69aac8a23368/?utm_source=claude_desktop",
                    "authors": "Lucas Gren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do owner and sponsor buy?": [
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
    "What do retro games change?": [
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
    "What do reviews conclude?": [
        {
            "area": "agile",
            "claimId": "agile-101",
            "claim": "The scientifically confirmed evidence for agile's benefits is far smaller than its adoption suggests",
            "grade": "moderate",
            "boundary": "A 2024 SLR with no citations yet, consistent with [1] from 2008",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Empirical Evidence on Benefits of Agile Methods: How Much We Really Know?",
                    "url": "https://consensus.app/papers/details/2f7936e9316854e694ad1ece137cc4b8/?utm_source=claude_desktop",
                    "authors": "Jussi Rytkönen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do teams give up?": [
        {
            "area": "agile",
            "claimId": "agile-56",
            "claim": "Coordinating at scale requires teams to give up some autonomy; adopting SAFe brings both gains (better overview, better long-term decisions, giving and receiving help) and losses (limited feature choice, enforced refinement)",
            "grade": "moderate",
            "boundary": "Three organisations, all using SAFe. Whether the trade is inherent to coordination at scale or specific to SAFe's structure is untested",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Changes to team autonomy in large-scale software development: a multiple case study of Scaled Agile Framework (SAFe) implementations",
                    "url": "https://consensus.app/papers/details/791e811a9cb9530d83db5b9ef6442a09/?utm_source=claude_desktop",
                    "authors": "Tomas Gustavsson et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do the authors say?": [
        {
            "area": "agile",
            "claimId": "agile-123",
            "claim": "Software development manifests nine wastes: the wrong feature, a mismanaged backlog, rework, unnecessarily complex solutions, extraneous cognitive load, psychological distress, waiting and multitasking, knowledge loss, and ineffective communication",
            "grade": "moderate",
            "boundary": "Grounded theory from two years and five months of participant observation at one consultancy; not statistically generalisable",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/f6ad1edc7fda5ae085c96fef7714ae5e/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What do the reviews find?": [
        {
            "area": "agile",
            "claimId": "agile-137",
            "claim": "Most commonly reported agile practices have both positive and negative reported effects on the conditions for project success, and only a few have a solely positive effect",
            "grade": "moderate",
            "boundary": "Two literature reviews; twelve practices against six success conditions",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Agile Practices and Impacts on Project Success",
                    "url": "https://consensus.app/papers/details/77df34aecdd0506ab13d54fb44821072/?utm_source=claude_desktop",
                    "authors": "Rebecca Sandstø et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do they catch?": [
        {
            "area": "agile",
            "claimId": "agile-117",
            "claim": "In a large-scale agile project, most retrospective issues and action items concerned team-level learning, with little reaching the cross-team level",
            "grade": "moderate",
            "boundary": "One longitudinal case, 109 issues and 36 action items from retrospective reports",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development",
                    "url": "https://consensus.app/papers/details/462e565b0119532e8602670fff9def11/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do they concern?": [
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
    "What do they report?": [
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
    "What do those projects show?": [
        {
            "area": "agile",
            "claimId": "agile-46",
            "claim": "Open-source projects largely do not obey Conway's Law, owing to the scale-free structure of both the module network and the developer network",
            "grade": "moderate",
            "boundary": "Open-source contribution patterns differ structurally from employed teams; the finding may not transfer to organisations with assigned module ownership",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "How to Verify Conway’s Law for Open Source Projects",
                    "url": "https://consensus.app/papers/details/ab7b64ce3c8c5d29a7d23a6609e4f48f/?utm_source=claude_desktop",
                    "authors": "M. Kamola",
                    "year": 2019
                }
            ]
        }
    ],
    "What do those three predict?": [
        {
            "area": "agile",
            "claimId": "agile-135",
            "claim": "Team autonomy, team diversity and client collaboration relate positively to project agility, which relates positively to on-time and on-budget completion and to sponsor, client and team success ratings",
            "grade": "moderate",
            "boundary": "Cross-sectional survey of 292 agile projects; adaptive performance partially mediates",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "The impact of project team characteristics and client collaboration on project agility and project success: An empirical study",
                    "url": "https://consensus.app/papers/details/dc9a6bc6156c523ebc8c18afe00481b3/?utm_source=claude_desktop",
                    "authors": "Abirami Radhakrishnan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do transitions show?": [
        {
            "area": "agile",
            "claimId": "agile-87",
            "claim": "Nearly all reported method transitions run from Scrum to Kanban or to a hybrid, and the stated reasons are problems experienced with Scrum",
            "grade": "moderate",
            "boundary": "SLR of 38 studies; nearly all hybrid teams use flow rather than sprints",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Scrum, Kanban or a Mix of Both? A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1871d29aadbb52aabda62e809a5c0570/?utm_source=claude_desktop",
                    "authors": "N. Ozkan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do users of INVEST report?": [
        {
            "area": "agile",
            "claimId": "agile-109",
            "claim": "Practitioners agree that user stories, a story template and quality guidelines such as INVEST improve their productivity and the quality of their deliverables",
            "grade": "moderate",
            "boundary": "182 survey responses and 21 interviews; perceived effectiveness, and the authors note no prior scientific evidence of actual effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "The Use and Effectiveness of User Stories in Practice",
                    "url": "https://consensus.app/papers/details/0bc621fb67cb5fd3ba23585ce258268a/?utm_source=claude_desktop",
                    "authors": "G. Lucassen et al.",
                    "year": 2016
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
    "What does adoption prove?": [
        {
            "area": "agile",
            "claimId": "agile-101",
            "claim": "The scientifically confirmed evidence for agile's benefits is far smaller than its adoption suggests",
            "grade": "moderate",
            "boundary": "A 2024 SLR with no citations yet, consistent with [1] from 2008",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Empirical Evidence on Benefits of Agile Methods: How Much We Really Know?",
                    "url": "https://consensus.app/papers/details/2f7936e9316854e694ad1ece137cc4b8/?utm_source=claude_desktop",
                    "authors": "Jussi Rytkönen et al.",
                    "year": 2024
                }
            ]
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
    "What does attendance guarantee?": [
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
    "What does discussion add?": [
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
    "What does distance do to Scrum?": [
        {
            "area": "agile",
            "claimId": "agile-16",
            "claim": "Distributed Scrum has no impact, positive or negative, on overall project success",
            "grade": "moderate",
            "boundary": "A case meta-analysis rather than a primary study; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Distributed Scrum: A Case Meta-analysis",
                    "url": "https://consensus.app/papers/details/a9e8aa75e07656c5a09eefe3ddcf612e/?utm_source=claude_desktop",
                    "authors": "Ronnie de Souza Santos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does feedback seeking do?": [
        {
            "area": "agile",
            "claimId": "agile-95",
            "claim": "A mismatch between the agile practices a team enacts and the ones a developer needs lowers well-being in either direction, and frequent team feedback seeking amplifies the harm",
            "grade": "moderate",
            "boundary": "149 developers and 1,510 daily observations; well-being only, not performance",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Team-Enacted Use vs. Developer-Needed Use of Agile Practices: How Perceptual (In-)Congruence and Team Feedback-Seeking Shape Developer Well-Being",
                    "url": "https://consensus.app/papers/details/38f6370d16cf57b299c00e9fe2e586d1/?utm_source=claude_desktop",
                    "authors": "Alexander Benlian et al.",
                    "year": 2025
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
    "What does it predict?": [
        {
            "area": "agile",
            "claimId": "agile-70",
            "claim": "Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect",
            "grade": "strong",
            "boundary": "The foundational study [107] plus a meta-analysis over 136 samples and ~22,000 individuals [108]. General to work teams, not software-specific — the software-specific extensions are agile-67 and agile-69. Moved from `devops-19` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Psychological Safety and Learning Behavior in Work Teams",
                    "url": "https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop",
                    "authors": "A. Edmondson",
                    "year": 1999
                },
                {
                    "n": 108,
                    "title": "Psychological Safety: A Meta‐Analytic Review and Extension",
                    "url": "https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop",
                    "authors": "J. Nightingale et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does it show?": [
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
    "What does Kanban research lack?": [
        {
            "area": "agile",
            "claimId": "agile-35",
            "claim": "Negative results about Kanban are essentially absent from the published technical literature",
            "grade": "moderate",
            "boundary": "A methodological observation rather than a measured result; no contradiction returned",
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
    "What does poker do for novices?": [
        {
            "area": "agile",
            "claimId": "agile-18",
            "claim": "Planning poker increased over-optimism among inexperienced estimators, while expert groups using it produced estimates closer to actual effort than the statistical combination of their individual estimates",
            "grade": "moderate",
            "boundary": "Expertise is the boundary. The expert half is corroborated by [55], [56], [57] and [58]; the over-optimism half is a student sample",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "On using planning poker for estimating user stories",
                    "url": "https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop",
                    "authors": "V. Mahnic et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does praise reward?": [
        {
            "area": "agile",
            "claimId": "agile-108",
            "claim": "Technically expert estimators are more optimistic than less technical ones, and narrow prediction intervals or fine-grained estimates do not indicate higher accuracy",
            "grade": "moderate",
            "boundary": "A thesis analysing web-development project data and one experiment; the mechanism offered is bottom-up estimation leaving tasks out",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Expert Estimation of Web-development Effort : Individual Biases and Group Processes",
                    "url": "https://consensus.app/papers/details/54b57def6f83554c82a0dea62655f43e/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken",
                    "year": 2002
                }
            ]
        }
    ],
    "What does recurrence signal?": [
        {
            "area": "agile",
            "claimId": "agile-26",
            "claim": "Retrospective discussions can reflect participants' opinions rather than reality when unsupported by evidence, and some topics recur indefinitely because the team cannot control or resolve them",
            "grade": "moderate",
            "boundary": "Follow-through inconsistency independently corroborated by [78]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Recurring opinions or productive improvements—what agile teams actually discuss in retrospectives",
                    "url": "https://consensus.app/papers/details/e2b7f2f3907d59038f938a439bf69976/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does research link?": [
        {
            "area": "agile",
            "claimId": "agile-94",
            "claim": "Daily stand-ups relate positively to psychological safety, and through it to work satisfaction and perceived team performance",
            "grade": "moderate",
            "boundary": "A two-wave survey of 318 agile employees and a student intervention of 58 against 50; the outcomes are perceptions",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Relations between daily stand-up meetings, work satisfaction, and team performance perceptions: the role of psychological safety",
                    "url": "https://consensus.app/papers/details/9b3a7d41bbe05495860448fbf35fff15/?utm_source=claude_desktop",
                    "authors": "Sarah Rietze et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does research name?": [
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
    "What does research say?": [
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
    "What does SAFe need to work?": [
        {
            "area": "agile",
            "claimId": "agile-57",
            "claim": "SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially in training, coaching and time for the framework to be absorbed",
            "grade": "moderate",
            "boundary": "The evidence comes from organisations that completed an adoption; those that abandoned one are represented in none of the three sources",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Issues in the Adoption of the Scaled Agile Framework",
                    "url": "https://consensus.app/papers/details/c95f0b7ce1c05fe5ab740d726cf8f3f5/?utm_source=claude_desktop",
                    "authors": "P. Ciancarini et al.",
                    "year": 2022
                },
                {
                    "n": 84,
                    "title": "Adopting SAFe to Scale Agile in a Globally Distributed Organization",
                    "url": "https://consensus.app/papers/details/d9a4f80675e958c79d4bfb7f9b996a0d/?utm_source=claude_desktop",
                    "authors": "M. Paasivaara",
                    "year": 2017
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
    "What does SAFe require?": [
        {
            "area": "agile",
            "claimId": "agile-57",
            "claim": "SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially in training, coaching and time for the framework to be absorbed",
            "grade": "moderate",
            "boundary": "The evidence comes from organisations that completed an adoption; those that abandoned one are represented in none of the three sources",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Issues in the Adoption of the Scaled Agile Framework",
                    "url": "https://consensus.app/papers/details/c95f0b7ce1c05fe5ab740d726cf8f3f5/?utm_source=claude_desktop",
                    "authors": "P. Ciancarini et al.",
                    "year": 2022
                },
                {
                    "n": 84,
                    "title": "Adopting SAFe to Scale Agile in a Globally Distributed Organization",
                    "url": "https://consensus.app/papers/details/d9a4f80675e958c79d4bfb7f9b996a0d/?utm_source=claude_desktop",
                    "authors": "M. Paasivaara",
                    "year": 2017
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
    "What does safety buy?": [
        {
            "area": "agile",
            "claimId": "agile-69",
            "claim": "Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues",
            "grade": "moderate",
            "boundary": "One large mixed-methods study, 20 interviews plus N=423 survey [106]. Moved from `devops-16` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The role of psychological safety in promoting software quality in agile teams",
                    "url": "https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does safety predict?": [
        {
            "area": "agile",
            "claimId": "agile-70",
            "claim": "Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect",
            "grade": "strong",
            "boundary": "The foundational study [107] plus a meta-analysis over 136 samples and ~22,000 individuals [108]. General to work teams, not software-specific — the software-specific extensions are agile-67 and agile-69. Moved from `devops-19` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Psychological Safety and Learning Behavior in Work Teams",
                    "url": "https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop",
                    "authors": "A. Edmondson",
                    "year": 1999
                },
                {
                    "n": 108,
                    "title": "Psychological Safety: A Meta‐Analytic Review and Extension",
                    "url": "https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop",
                    "authors": "J. Nightingale et al.",
                    "year": 2017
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
    "What does success depend on?": [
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
    "What does that absence mean?": [
        {
            "area": "agile",
            "claimId": "agile-35",
            "claim": "Negative results about Kanban are essentially absent from the published technical literature",
            "grade": "moderate",
            "boundary": "A methodological observation rather than a measured result; no contradiction returned",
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
    "What does that create?": [
        {
            "area": "agile",
            "claimId": "agile-105",
            "claim": "A biased first impression of effort is stronger than later information pointing the other way, and instructing the estimator to forget the first information strengthens its effect",
            "grade": "moderate",
            "boundary": "Four experiments; the recency effect was noticeable but weaker",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "First impressions in software development effort estimation: Easy to create and difficult to neutralize",
                    "url": "https://consensus.app/papers/details/1f696f1782c3565f97aed3d41f10fb84/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does that neglect?": [
        {
            "area": "agile",
            "claimId": "agile-41",
            "claim": "Focusing on initial adoption rather than on normalisation — embedding and sustaining the method — is a main reason large-scale agile transformations fail",
            "grade": "moderate",
            "boundary": "Corroborated by [83], where 80% used SAFe yet were still mid-transformation years later",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "From transformation to normalisation: An exploratory study of a large-scale agile transformation",
                    "url": "https://consensus.app/papers/details/5c18b686672f5c0783fa28d32a2f5f91/?utm_source=claude_desktop",
                    "authors": "N. Carroll et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that number do?": [
        {
            "area": "agile",
            "claimId": "agile-102",
            "claim": "Numerical anchors have a large effect on professionals' effort estimates, and neither lower numerical precision nor a low-credibility source reduces it",
            "grade": "strong",
            "boundary": "Three experiments with 381 software professionals; even implausible anchors from low-credibility sources anchored",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Numerical anchors and their strong effects on software development effort estimates",
                    "url": "https://consensus.app/papers/details/433d5e4f05125d1c8c381a7dc0661bd0/?utm_source=claude_desktop",
                    "authors": "E. Løhre et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that violate?": [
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
    "What does the average lose?": [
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
    "What does the base rate say?": [
        {
            "area": "agile",
            "claimId": "agile-42",
            "claim": "About two-thirds of organisational change efforts are judged unsuccessful regardless of the change method used, and agile is unlikely to deliver the expected results for most organisations",
            "grade": "moderate",
            "boundary": "Drawn from the general organisational-change literature rather than software-specific measurement",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Is agile the latest management fad? A review of success factors of agile transformations",
                    "url": "https://consensus.app/papers/details/84a9be21509b518c895e5fe57d93af5a/?utm_source=claude_desktop",
                    "authors": "Dag Näslund et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the boundary say?": [
        {
            "area": "agile",
            "claimId": "agile-53",
            "claim": "SAFe is the most widely adopted agile scaling framework",
            "grade": "strong",
            "boundary": "Prevalence among organisations that adopted a named framework at all; [89] finds many organisations use custom approaches or no scaling framework",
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
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                },
                {
                    "n": 85,
                    "title": "Evolution of the Agile Scaling Frameworks",
                    "url": "https://consensus.app/papers/details/fcb0d174062d54a981e60b0e719bf430/?utm_source=claude_desktop",
                    "authors": "Ömer Uludağ et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the case claim?": [
        {
            "area": "agile",
            "claimId": "agile-132",
            "claim": "Moving a ten-team programme from a first-generation to a second-generation large-scale agile method cut its coordination mechanisms from 27 to 14",
            "grade": "moderate",
            "boundary": "One longitudinal explanatory case; the reduction is a count of mechanisms, not a measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "A longitudinal explanatory case study of coordination in a very large development programme: the impact of transitioning from a first- to a second-generation large-scale agile development method",
                    "url": "https://consensus.app/papers/details/79a16255b123538b82e549cb405ab462/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the case predict?": [
        {
            "area": "agile",
            "claimId": "agile-129",
            "claim": "Hybrids of traditional planning across teams and agile development inside them fail to coordinate because dependency awareness is lost when specification, prioritisation, estimation and allocation are misaligned between the two levels",
            "grade": "moderate",
            "boundary": "One unit of 13 teams at one enterprise software company, grounded theory",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Coordination Challenges in Large-Scale Software Development: A Case Study of Planning Misalignment in Hybrid Settings",
                    "url": "https://consensus.app/papers/details/a6b3810572d05a559e448902eabe41fc/?utm_source=claude_desktop",
                    "authors": "S. Bick et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the case say?": [
        {
            "area": "agile",
            "claimId": "agile-91",
            "claim": "In a longitudinal large-scale case, agile and plan-driven practices were mutually enabling rather than exclusive, self-managing and hierarchical teams coexisted, and the method did not scale by linear composition",
            "grade": "moderate",
            "boundary": "One case study yielding nine propositions, not measured effects",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Acrobats and Safety Nets: Problematizing Large-Scale Agile Software Development",
                    "url": "https://consensus.app/papers/details/218bfe2e575757f4b6d7346bb8a9ed1f/?utm_source=claude_desktop",
                    "authors": "Knut H. Rolland et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the choice buy?": [
        {
            "area": "agile",
            "claimId": "agile-63",
            "claim": "The choice of agile scaling approach — SAFe, LeSS, Scrum of Scrums, a custom method, or none — does not markedly influence agile team effectiveness",
            "grade": "strong",
            "boundary": "Differences were statistically detectable but their effect sizes were judged too small to carry practical significance, across 15,078 team members in 4,013 teams with stakeholder satisfaction data from 529 of them, controlling for team experience and organisation size [89]",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Do Agile scaling approaches make a difference? an empirical comparison of team effectiveness across popular scaling approaches",
                    "url": "https://consensus.app/papers/details/3bc0aadcf1005578bfac2ea3884af9e5/?utm_source=claude_desktop",
                    "authors": "Christiaan Verwijs et al.",
                    "year": 2023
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
    "What does the correlation allow?": [
        {
            "area": "agile",
            "claimId": "agile-72",
            "claim": "Human-estimated story points correlate strongly with development time in only 7% of projects, moderately in 58% and weakly in 35%, and the estimator misestimates in 78% of cases",
            "grade": "moderate",
            "boundary": "Open-source projects only, with development time approximated where it was not recorded; no industrial replication returned",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "On the Relationship Between Story Points and Development Effort in Agile Open-Source Software",
                    "url": "https://consensus.app/papers/details/13ebee47c5e85783bbf1b793ebda7609/?utm_source=claude_desktop",
                    "authors": "Vali Tawosi et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the data predict?": [
        {
            "area": "agile",
            "claimId": "agile-31",
            "claim": "Lower work-in-progress correlates with shorter lead time, consistent with the claim made in the Kanban literature",
            "grade": "strong",
            "boundary": "Supported by Little's law [69], an industrial case [67], simulation [70] and the measured correlation in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the data say happened?": [
        {
            "area": "agile",
            "claimId": "agile-31",
            "claim": "Lower work-in-progress correlates with shorter lead time, consistent with the claim made in the Kanban literature",
            "grade": "strong",
            "boundary": "Supported by Little's law [69], an industrial case [67], simulation [70] and the measured correlation in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the data say?": [
        {
            "area": "agile",
            "claimId": "agile-32",
            "claim": "Work-in-progress also correlates with productivity, which is inconsistent with the claim that lowering WIP above a threshold improves productivity; no published study establishes an optimal WIP limit",
            "grade": "moderate",
            "boundary": "No longer single-source: [66] independently measured a positive WIP-throughput correlation of 0.4 across teams",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the data suggest?": [
        {
            "area": "agile",
            "claimId": "agile-04",
            "claim": "Adopting more agile practices in combination correlates with better project outcomes than adopting few",
            "grade": "moderate",
            "boundary": "Holds within the range studied. [93] finds the appropriate method depends on project size, and that large organisation size and a traditional culture are detrimental however many practices are adopted",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Impact of Agile Development Practices on Project Outcomes",
                    "url": "https://consensus.app/papers/details/a94c21825f995257b8090751a2e3ccfa/?utm_source=claude_desktop",
                    "authors": "Dipendra Ghimire et al.",
                    "year": 2022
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
    "What does the finding suggest?": [
        {
            "area": "agile",
            "claimId": "agile-117",
            "claim": "In a large-scale agile project, most retrospective issues and action items concerned team-level learning, with little reaching the cross-team level",
            "grade": "moderate",
            "boundary": "One longitudinal case, 109 issues and 36 action items from retrospective reports",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development",
                    "url": "https://consensus.app/papers/details/462e565b0119532e8602670fff9def11/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the instruction do?": [
        {
            "area": "agile",
            "claimId": "agile-105",
            "claim": "A biased first impression of effort is stronger than later information pointing the other way, and instructing the estimator to forget the first information strengthens its effect",
            "grade": "moderate",
            "boundary": "Four experiments; the recency effect was noticeable but weaker",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "First impressions in software development effort estimation: Easy to create and difficult to neutralize",
                    "url": "https://consensus.app/papers/details/1f696f1782c3565f97aed3d41f10fb84/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2012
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
    "What does the literature emphasise?": [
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
    "What does the meta-analysis say?": [
        {
            "area": "agile",
            "claimId": "agile-81",
            "claim": "Team reflexivity improves team performance, the size of the benefit depends on team size and team tenure, and leaders who support participation raise reflexivity through psychological safety",
            "grade": "strong",
            "boundary": "Meta-analysis across work teams generally, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "A meta-analysis of team reflexivity: Antecedents, outcomes, and boundary conditions",
                    "url": "https://consensus.app/papers/details/3ae045a2b0eb52bf9195b60b70b155ca/?utm_source=claude_desktop",
                    "authors": "P. Leblanc et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the method add?": [
        {
            "area": "agile",
            "claimId": "agile-18",
            "claim": "Planning poker increased over-optimism among inexperienced estimators, while expert groups using it produced estimates closer to actual effort than the statistical combination of their individual estimates",
            "grade": "moderate",
            "boundary": "Expertise is the boundary. The expert half is corroborated by [55], [56], [57] and [58]; the over-optimism half is a student sample",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "On using planning poker for estimating user stories",
                    "url": "https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop",
                    "authors": "V. Mahnic et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does the mismatch cost?": [
        {
            "area": "agile",
            "claimId": "agile-95",
            "claim": "A mismatch between the agile practices a team enacts and the ones a developer needs lowers well-being in either direction, and frequent team feedback seeking amplifies the harm",
            "grade": "moderate",
            "boundary": "149 developers and 1,510 daily observations; well-being only, not performance",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Team-Enacted Use vs. Developer-Needed Use of Agile Practices: How Perceptual (In-)Congruence and Team Feedback-Seeking Shape Developer Well-Being",
                    "url": "https://consensus.app/papers/details/38f6370d16cf57b299c00e9fe2e586d1/?utm_source=claude_desktop",
                    "authors": "Alexander Benlian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the mismatch do?": [
        {
            "area": "agile",
            "claimId": "agile-95",
            "claim": "A mismatch between the agile practices a team enacts and the ones a developer needs lowers well-being in either direction, and frequent team feedback seeking amplifies the harm",
            "grade": "moderate",
            "boundary": "149 developers and 1,510 daily observations; well-being only, not performance",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Team-Enacted Use vs. Developer-Needed Use of Agile Practices: How Perceptual (In-)Congruence and Team Feedback-Seeking Shape Developer Well-Being",
                    "url": "https://consensus.app/papers/details/38f6370d16cf57b299c00e9fe2e586d1/?utm_source=claude_desktop",
                    "authors": "Alexander Benlian et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the note lack?": [
        {
            "area": "agile",
            "claimId": "agile-30",
            "claim": "Only 13% of statements in student retrospectives provided justification for a strategy to be stopped, continued or started",
            "grade": "moderate",
            "boundary": "Undergraduate sample; industry comparison not established",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "An Empirical Study of the Content and Quality of Sprint Retrospectives in Undergraduate Team Software Projects",
                    "url": "https://consensus.app/papers/details/3d6e05765f0657a7ac47d2d8af3e8c0f/?utm_source=claude_desktop",
                    "authors": "C. Hundhausen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the pack cost?": [
        {
            "area": "agile",
            "claimId": "agile-104",
            "claim": "Obsolete requirements shown alongside real ones trigger overestimation of roughly twice the percentage of obsolete requirements included",
            "grade": "moderate",
            "boundary": "Six experiments, 461 students and practitioners, Bayesian analysis; the effect was smaller in the field than with students",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Is it possible to disregard obsolete requirements? a family of experiments in software effort estimation",
                    "url": "https://consensus.app/papers/details/864f7c4f451756f89fcb69aac8a23368/?utm_source=claude_desktop",
                    "authors": "Lucas Gren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the panel tend toward?": [
        {
            "area": "agile",
            "claimId": "agile-108",
            "claim": "Technically expert estimators are more optimistic than less technical ones, and narrow prediction intervals or fine-grained estimates do not indicate higher accuracy",
            "grade": "moderate",
            "boundary": "A thesis analysing web-development project data and one experiment; the mechanism offered is bottom-up estimation leaving tasks out",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Expert Estimation of Web-development Effort : Individual Biases and Group Processes",
                    "url": "https://consensus.app/papers/details/54b57def6f83554c82a0dea62655f43e/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken",
                    "year": 2002
                }
            ]
        }
    ],
    "What does the record lack?": [
        {
            "area": "agile",
            "claimId": "agile-35",
            "claim": "Negative results about Kanban are essentially absent from the published technical literature",
            "grade": "moderate",
            "boundary": "A methodological observation rather than a measured result; no contradiction returned",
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
    "What does the record omit?": [
        {
            "area": "agile",
            "claimId": "agile-35",
            "claim": "Negative results about Kanban are essentially absent from the published technical literature",
            "grade": "moderate",
            "boundary": "A methodological observation rather than a measured result; no contradiction returned",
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
    "What does the rename buy?": [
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
    "What does the research list?": [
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
    "What does the research name?": [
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
    "What does the research route through?": [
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
    "What does the research say?": [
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
    "What does the review find?": [
        {
            "area": "agile",
            "claimId": "agile-107",
            "claim": "Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often when the model was not calibrated to the organisation, and combining judgement with a model matched the best single method",
            "grade": "strong",
            "boundary": "Review of sixteen studies to 2007; the combination result rests on four of them",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Forecasting of software development work effort: Evidence on expert judgement and formal models",
                    "url": "https://consensus.app/papers/details/9d39c3797bbd5e4e82adbfee945b7c48/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen",
                    "year": 2007
                }
            ]
        }
    ],
    "What does the roll-out risk?": [
        {
            "area": "agile",
            "claimId": "agile-39",
            "claim": "Company culture, prior agile and lean experience, management support and value unification are key scaling success factors, while resistance to change, aggressive roll-out timeframes, quality assurance concerns and integration with pre-existing non-agile processes are the critical challenges",
            "grade": "strong",
            "boundary": "Consistent across studies, but all are self-reported by participants in transformations they took part in; no counterfactual organisation is observed in any of them",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Scaling agile in large organizations: Practices, challenges, and success factors",
                    "url": "https://consensus.app/papers/details/21c6286584e555db9230b96dfb981b0d/?utm_source=claude_desktop",
                    "authors": "Martin Kalenda et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the room reflect?": [
        {
            "area": "agile",
            "claimId": "agile-26",
            "claim": "Retrospective discussions can reflect participants' opinions rather than reality when unsupported by evidence, and some topics recur indefinitely because the team cannot control or resolve them",
            "grade": "moderate",
            "boundary": "Follow-through inconsistency independently corroborated by [78]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Recurring opinions or productive improvements—what agile teams actually discuss in retrospectives",
                    "url": "https://consensus.app/papers/details/e2b7f2f3907d59038f938a439bf69976/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the scaffolding change?": [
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
    "What does the session change?": [
        {
            "area": "agile",
            "claimId": "agile-103",
            "claim": "A workshop raising awareness of judgement biases reduced the anchoring effect on professionals from a large effect to a medium one and cut estimate variance threefold, without removing it",
            "grade": "moderate",
            "boundary": "410 developers in company settings; the reduction was mainly on the high anchor",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "An experimental evaluation of a de-biasing intervention for professional software developers",
                    "url": "https://consensus.app/papers/details/e2ab18643e555dd0a23daed828c1c746/?utm_source=claude_desktop",
                    "authors": "M. Shepperd et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the study make of it?": [
        {
            "area": "agile",
            "claimId": "agile-131",
            "claim": "Large programmes move both from scheduled to unscheduled coordination meetings and back, initiated top-down and bottom-up, and enough scheduled meetings early are needed to build shared domain understanding",
            "grade": "moderate",
            "boundary": "Two large programmes, longitudinal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "To schedule or not to schedule? An investigation of meetings as an inter-team coordination mechanism in largescale agile software development",
                    "url": "https://consensus.app/papers/details/6965a89ab7d45f5e8b3d3e589af7cbe7/?utm_source=claude_desktop",
                    "authors": "N. Moe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the study predict?": [
        {
            "area": "agile",
            "claimId": "agile-61",
            "claim": "Planning poker does not outperform individual expert estimation of the same tasks",
            "grade": "moderate",
            "boundary": "This is a different comparison from agile-60: individual experts estimating control tasks in the same project reached accuracy similar to the planning-poker group [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Using planning poker for combining expert estimates in software projects",
                    "url": "https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What does the study say?": [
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
    "What does the survey link to speed?": [
        {
            "area": "agile",
            "claimId": "agile-113",
            "claim": "The use of sprints relates positively to product quality and to on-time and on-budget completion, while early and frequent user feedback appears to lengthen time-to-market; stage-gate principles relate negatively to speed and cost",
            "grade": "moderate",
            "boundary": "Survey of 181 software developers; exploratory, self-reported performance",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Agile, Stage-Gate and their combination: Exploring how they relate to performance in software development",
                    "url": "https://consensus.app/papers/details/aa1d4a7bcdf454818aea93e3a926142a/?utm_source=claude_desktop",
                    "authors": "M. Bianchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the synthesis find?": [
        {
            "area": "agile",
            "claimId": "agile-16",
            "claim": "Distributed Scrum has no impact, positive or negative, on overall project success",
            "grade": "moderate",
            "boundary": "A case meta-analysis rather than a primary study; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Distributed Scrum: A Case Meta-analysis",
                    "url": "https://consensus.app/papers/details/a9e8aa75e07656c5a09eefe3ddcf612e/?utm_source=claude_desktop",
                    "authors": "Ronnie de Souza Santos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the synthesis say?": [
        {
            "area": "agile",
            "claimId": "agile-16",
            "claim": "Distributed Scrum has no impact, positive or negative, on overall project success",
            "grade": "moderate",
            "boundary": "A case meta-analysis rather than a primary study; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Distributed Scrum: A Case Meta-analysis",
                    "url": "https://consensus.app/papers/details/a9e8aa75e07656c5a09eefe3ddcf612e/?utm_source=claude_desktop",
                    "authors": "Ronnie de Souza Santos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the tight range mean?": [
        {
            "area": "agile",
            "claimId": "agile-108",
            "claim": "Technically expert estimators are more optimistic than less technical ones, and narrow prediction intervals or fine-grained estimates do not indicate higher accuracy",
            "grade": "moderate",
            "boundary": "A thesis analysing web-development project data and one experiment; the mechanism offered is bottom-up estimation leaving tasks out",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Expert Estimation of Web-development Effort : Individual Biases and Group Processes",
                    "url": "https://consensus.app/papers/details/54b57def6f83554c82a0dea62655f43e/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken",
                    "year": 2002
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
    "What does turnover do?": [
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
    "What drives the move?": [
        {
            "area": "agile",
            "claimId": "agile-87",
            "claim": "Nearly all reported method transitions run from Scrum to Kanban or to a hybrid, and the stated reasons are problems experienced with Scrum",
            "grade": "moderate",
            "boundary": "SLR of 38 studies; nearly all hybrid teams use flow rather than sprints",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Scrum, Kanban or a Mix of Both? A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1871d29aadbb52aabda62e809a5c0570/?utm_source=claude_desktop",
                    "authors": "N. Ozkan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What drives the negative half?": [
        {
            "area": "agile",
            "claimId": "agile-93",
            "claim": "Attitudes to the daily stand-up are driven positively by information sharing and problem solving, and negatively by status reporting to a manager and by meetings that are too frequent or too long",
            "grade": "moderate",
            "boundary": "Grounded theory from 60 interviews and 79 observed meetings across 12 teams in four countries",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The daily stand-up meeting: A grounded theory study",
                    "url": "https://consensus.app/papers/details/ba175010b57a56a19a94539432b8ce41/?utm_source=claude_desktop",
                    "authors": "V. Stray et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What else does it raise?": [
        {
            "area": "agile",
            "claimId": "agile-94",
            "claim": "Daily stand-ups relate positively to psychological safety, and through it to work satisfaction and perceived team performance",
            "grade": "moderate",
            "boundary": "A two-wave survey of 318 agile employees and a student intervention of 58 against 50; the outcomes are perceptions",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Relations between daily stand-up meetings, work satisfaction, and team performance perceptions: the role of psychological safety",
                    "url": "https://consensus.app/papers/details/9b3a7d41bbe05495860448fbf35fff15/?utm_source=claude_desktop",
                    "authors": "Sarah Rietze et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What else governs flow?": [
        {
            "area": "agile",
            "claimId": "agile-88",
            "claim": "A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone",
            "grade": "moderate",
            "boundary": "Simulation scenarios, not a field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan",
                    "url": "https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop",
                    "authors": "Nadja Damij et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What else is linked?": [
        {
            "area": "agile",
            "claimId": "agile-94",
            "claim": "Daily stand-ups relate positively to psychological safety, and through it to work satisfaction and perceived team performance",
            "grade": "moderate",
            "boundary": "A two-wave survey of 318 agile employees and a student intervention of 58 against 50; the outcomes are perceptions",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Relations between daily stand-up meetings, work satisfaction, and team performance perceptions: the role of psychological safety",
                    "url": "https://consensus.app/papers/details/9b3a7d41bbe05495860448fbf35fff15/?utm_source=claude_desktop",
                    "authors": "Sarah Rietze et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What else is necessary?": [
        {
            "area": "agile",
            "claimId": "agile-51",
            "claim": "Management support drives sustained agile usage, mediated serially by agile training, agile mindset and team resilience, and all four are necessary for sustained adoption",
            "grade": "moderate",
            "boundary": "Management support is independently corroborated by [41], [42] and [15]",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Does management support drive sustained agile usage? a serial mediation model and cIPMA perspective",
                    "url": "https://consensus.app/papers/details/5762fcde31ef50b0958e4e08f56d9641/?utm_source=claude_desktop",
                    "authors": "U. Wijesinghe et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What else is on the list?": [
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
    "What else marks that shape?": [
        {
            "area": "agile",
            "claimId": "agile-47",
            "claim": "Among agile teams one organisational structure pattern recurs in over 37% of cases, is characteristic of communities under twelve months old, and carries the highest number of reported architecture smells",
            "grade": "moderate",
            "boundary": "Thirty teams. The pattern is characteristic of communities under twelve months old and disappears in established ones, so this is a claim about young teams specifically",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Relationship Between Organizational Structure Patterns and Architecture in Agile Teams",
                    "url": "https://consensus.app/papers/details/9127e732b852507892c2bacf8b2cd1f9/?utm_source=claude_desktop",
                    "authors": "D. Tamburri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What else must be set?": [
        {
            "area": "agile",
            "claimId": "agile-88",
            "claim": "A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone",
            "grade": "moderate",
            "boundary": "Simulation scenarios, not a field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan",
                    "url": "https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop",
                    "authors": "Nadja Damij et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What else was minimised?": [
        {
            "area": "agile",
            "claimId": "agile-88",
            "claim": "A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone",
            "grade": "moderate",
            "boundary": "Simulation scenarios, not a field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan",
                    "url": "https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop",
                    "authors": "Nadja Damij et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What exists?": [
        {
            "area": "agile",
            "claimId": "agile-109",
            "claim": "Practitioners agree that user stories, a story template and quality guidelines such as INVEST improve their productivity and the quality of their deliverables",
            "grade": "moderate",
            "boundary": "182 survey responses and 21 interviews; perceived effectiveness, and the authors note no prior scientific evidence of actual effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "The Use and Effectiveness of User Stories in Practice",
                    "url": "https://consensus.app/papers/details/0bc621fb67cb5fd3ba23585ce258268a/?utm_source=claude_desktop",
                    "authors": "G. Lucassen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What explained it?": [
        {
            "area": "agile",
            "claimId": "agile-99",
            "claim": "Agile projects outperformed plan-driven ones on innovative software development, and plan-driven projects outperformed agile on routine development",
            "grade": "moderate",
            "boundary": "The same 332-member survey as agile-80",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "What explains the gap?": [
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
    "What gets lost?": [
        {
            "area": "agile",
            "claimId": "agile-119",
            "claim": "Improvements validated inside agile project teams are lost unless organisational-level process improvement changes to receive them",
            "grade": "moderate",
            "boundary": "One longitudinal case study; the finding is about the seam between project and organisation",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Integrating agile software development and software process improvement: a longitudinal case study",
                    "url": "https://consensus.app/papers/details/38f4ad4538895054847cd862ccabc1e5/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What halves the time?": [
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
    "What happened to mechanisms?": [
        {
            "area": "agile",
            "claimId": "agile-132",
            "claim": "Moving a ten-team programme from a first-generation to a second-generation large-scale agile method cut its coordination mechanisms from 27 to 14",
            "grade": "moderate",
            "boundary": "One longitudinal explanatory case; the reduction is a count of mechanisms, not a measured outcome",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "A longitudinal explanatory case study of coordination in a very large development programme: the impact of transitioning from a first- to a second-generation large-scale agile development method",
                    "url": "https://consensus.app/papers/details/79a16255b123538b82e549cb405ab462/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened to the spread?": [
        {
            "area": "agile",
            "claimId": "agile-103",
            "claim": "A workshop raising awareness of judgement biases reduced the anchoring effect on professionals from a large effect to a medium one and cut estimate variance threefold, without removing it",
            "grade": "moderate",
            "boundary": "410 developers in company settings; the reduction was mainly on the high anchor",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "An experimental evaluation of a de-biasing intervention for professional software developers",
                    "url": "https://consensus.app/papers/details/e2ab18643e555dd0a23daed828c1c746/?utm_source=claude_desktop",
                    "authors": "M. Shepperd et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What helps instead?": [
        {
            "area": "agile",
            "claimId": "agile-82",
            "claim": "Retrospectives raise team reflexivity and information elaboration; elaboration reduces the conflict that subgroups cause, while the added reflexivity makes the subgroup effect on conflict and satisfaction worse",
            "grade": "moderate",
            "boundary": "One survey of agile teams; the reflexivity effect was unexpected by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Influence of Agile Practices on Performance in Software Engineering Teams: A Subgroup Perspective",
                    "url": "https://consensus.app/papers/details/80aa30a31e445674af6be593305040ba/?utm_source=claude_desktop",
                    "authors": "Leonard Przybilla et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is best supported?": [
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
    "What is broken in the chain?": [
        {
            "area": "agile",
            "claimId": "agile-51",
            "claim": "Management support drives sustained agile usage, mediated serially by agile training, agile mindset and team resilience, and all four are necessary for sustained adoption",
            "grade": "moderate",
            "boundary": "Management support is independently corroborated by [41], [42] and [15]",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Does management support drive sustained agile usage? a serial mediation model and cIPMA perspective",
                    "url": "https://consensus.app/papers/details/5762fcde31ef50b0958e4e08f56d9641/?utm_source=claude_desktop",
                    "authors": "U. Wijesinghe et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is dominant?": [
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
    "What is it built from?": [
        {
            "area": "agile",
            "claimId": "agile-38",
            "claim": "Almost 90% of the published large-scale agile transformation literature consists of experience reports rather than academic studies",
            "grade": "strong",
            "boundary": "Independently corroborated by [81], which found 47 of 52 SAFe adoption cases came from grey literature",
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
    "What is it?": [
        {
            "area": "agile",
            "claimId": "agile-26",
            "claim": "Retrospective discussions can reflect participants' opinions rather than reality when unsupported by evidence, and some topics recur indefinitely because the team cannot control or resolve them",
            "grade": "moderate",
            "boundary": "Follow-through inconsistency independently corroborated by [78]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Recurring opinions or productive improvements—what agile teams actually discuss in retrospectives",
                    "url": "https://consensus.app/papers/details/e2b7f2f3907d59038f938a439bf69976/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is known?": [
        {
            "area": "agile",
            "claimId": "agile-56",
            "claim": "Coordinating at scale requires teams to give up some autonomy; adopting SAFe brings both gains (better overview, better long-term decisions, giving and receiving help) and losses (limited feature choice, enforced refinement)",
            "grade": "moderate",
            "boundary": "Three organisations, all using SAFe. Whether the trade is inherent to coordination at scale or specific to SAFe's structure is untested",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Changes to team autonomy in large-scale software development: a multiple case study of Scaled Agile Framework (SAFe) implementations",
                    "url": "https://consensus.app/papers/details/791e811a9cb9530d83db5b9ef6442a09/?utm_source=claude_desktop",
                    "authors": "Tomas Gustavsson et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is needed?": [
        {
            "area": "agile",
            "claimId": "agile-119",
            "claim": "Improvements validated inside agile project teams are lost unless organisational-level process improvement changes to receive them",
            "grade": "moderate",
            "boundary": "One longitudinal case study; the finding is about the seam between project and organisation",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Integrating agile software development and software process improvement: a longitudinal case study",
                    "url": "https://consensus.app/papers/details/38f4ad4538895054847cd862ccabc1e5/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What is rebuilding the unwanted?": [
        {
            "area": "agile",
            "claimId": "agile-123",
            "claim": "Software development manifests nine wastes: the wrong feature, a mismanaged backlog, rework, unnecessarily complex solutions, extraneous cognitive load, psychological distress, waiting and multitasking, knowledge loss, and ineffective communication",
            "grade": "moderate",
            "boundary": "Grounded theory from two years and five months of participant observation at one consultancy; not statistically generalisable",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Software Development Waste",
                    "url": "https://consensus.app/papers/details/f6ad1edc7fda5ae085c96fef7714ae5e/?utm_source=claude_desktop",
                    "authors": "Todd Sedano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What is that a sign of?": [
        {
            "area": "agile",
            "claimId": "agile-26",
            "claim": "Retrospective discussions can reflect participants' opinions rather than reality when unsupported by evidence, and some topics recur indefinitely because the team cannot control or resolve them",
            "grade": "moderate",
            "boundary": "Follow-through inconsistency independently corroborated by [78]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Recurring opinions or productive improvements—what agile teams actually discuss in retrospectives",
                    "url": "https://consensus.app/papers/details/e2b7f2f3907d59038f938a439bf69976/?utm_source=claude_desktop",
                    "authors": "Timo O. A. Lehtinen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is that?": [
        {
            "area": "agile",
            "claimId": "agile-11",
            "claim": "Scaling agile produces managerial tensions and unintended side effects at the organisational, top-management, middle-management and team levels",
            "grade": "moderate",
            "boundary": "Corroborated from three directions: managerial tensions [47], SAFe cost and rigidity [64], and measured autonomy losses [62]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Challenges of scaling agile in large enterprises and implications for project management",
                    "url": "https://consensus.app/papers/details/aa2a5687b27f52eaa717484e65e5fa0a/?utm_source=claude_desktop",
                    "authors": "Ewa Sońta-Drączkowska et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the actual state?": [
        {
            "area": "agile",
            "claimId": "agile-109",
            "claim": "Practitioners agree that user stories, a story template and quality guidelines such as INVEST improve their productivity and the quality of their deliverables",
            "grade": "moderate",
            "boundary": "182 survey responses and 21 interviews; perceived effectiveness, and the authors note no prior scientific evidence of actual effectiveness",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "The Use and Effectiveness of User Stories in Practice",
                    "url": "https://consensus.app/papers/details/0bc621fb67cb5fd3ba23585ce258268a/?utm_source=claude_desktop",
                    "authors": "G. Lucassen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is the boundary?": [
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
    "What is the chain?": [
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
    "What is the complaint?": [
        {
            "area": "agile",
            "claimId": "agile-56",
            "claim": "Coordinating at scale requires teams to give up some autonomy; adopting SAFe brings both gains (better overview, better long-term decisions, giving and receiving help) and losses (limited feature choice, enforced refinement)",
            "grade": "moderate",
            "boundary": "Three organisations, all using SAFe. Whether the trade is inherent to coordination at scale or specific to SAFe's structure is untested",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Changes to team autonomy in large-scale software development: a multiple case study of Scaled Agile Framework (SAFe) implementations",
                    "url": "https://consensus.app/papers/details/791e811a9cb9530d83db5b9ef6442a09/?utm_source=claude_desktop",
                    "authors": "Tomas Gustavsson et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the flooding about?": [
        {
            "area": "agile",
            "claimId": "agile-88",
            "claim": "A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone",
            "grade": "moderate",
            "boundary": "Simulation scenarios, not a field measurement",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan",
                    "url": "https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop",
                    "authors": "Nadja Damij et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the likely effect?": [
        {
            "area": "agile",
            "claimId": "agile-80",
            "claim": "Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency",
            "grade": "moderate",
            "boundary": "332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "What is the mechanism?": [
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
    "What is the named fix?": [
        {
            "area": "agile",
            "claimId": "agile-36",
            "claim": "Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and is a named challenge when scaling it across sites",
            "grade": "strong",
            "boundary": "[71] shows why the limit is hard to set: flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit alone, so a single correct number does not exist to be found",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Scaling Kanban for Software Development in a Multisite Organization: Challenges and Potential Solutions",
                    "url": "https://consensus.app/papers/details/cb6a0cdc236c5e819713095e2932a635/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is the pattern?": [
        {
            "area": "agile",
            "claimId": "agile-24",
            "claim": "The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure",
            "grade": "moderate",
            "boundary": "Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78]",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the root cause?": [
        {
            "area": "agile",
            "claimId": "agile-115",
            "claim": "About half of successful process-improvement projects backslide within a year and a third within two, and the root cause is leaders withdrawing support rather than a missing culture",
            "grade": "moderate",
            "boundary": "Longitudinal study of 204 improvement projects across Lean, Six Sigma and agile; a working paper, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Making Process Improvements Stick",
                    "url": "https://consensus.app/papers/details/beda38d6f69b525a8e3b8a9227045616/?utm_source=claude_desktop",
                    "authors": "M. Holweg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the safe bet?": [
        {
            "area": "agile",
            "claimId": "agile-53",
            "claim": "SAFe is the most widely adopted agile scaling framework",
            "grade": "strong",
            "boundary": "Prevalence among organisations that adopted a named framework at all; [89] finds many organisations use custom approaches or no scaling framework",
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
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                },
                {
                    "n": 85,
                    "title": "Evolution of the Agile Scaling Frameworks",
                    "url": "https://consensus.app/papers/details/fcb0d174062d54a981e60b0e719bf430/?utm_source=claude_desktop",
                    "authors": "Ömer Uludağ et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the stronger lever?": [
        {
            "area": "agile",
            "claimId": "agile-68",
            "claim": "Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does",
            "grade": "moderate",
            "boundary": "One well-designed industry study (N=217, 38 teams, 5 organisations) reporting norm clarity as a 30% and 71% stronger predictor [105]; no contradiction returned, but not replicated either. Moved from `devops-15` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Psychological Safety and Norm Clarity in Software Engineering Teams",
                    "url": "https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop",
                    "authors": "Per Lenberg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the team not doing?": [
        {
            "area": "agile",
            "claimId": "agile-27",
            "claim": "Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote",
            "grade": "strong",
            "boundary": "Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams",
                    "url": "https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop",
                    "authors": "Alessandra Maciel Paz Milani et al.",
                    "year": 2025
                },
                {
                    "n": 32,
                    "title": "Experience vs Data: A Case for More Data-informed Retrospective Activities",
                    "url": "https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop",
                    "authors": "Christoph Matthies et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is traded?": [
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
    "What is uncontrolled?": [
        {
            "area": "agile",
            "claimId": "agile-62",
            "claim": "Lean practices applied to software development outperform non-lean approaches on most performance outcomes",
            "grade": "moderate",
            "boundary": "Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                },
                {
                    "n": 68,
                    "title": "Lean principles, learning, and knowledge work: Evidence from a software services provider",
                    "url": "https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop",
                    "authors": "Bradley R. Staats et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What is unsettled?": [
        {
            "area": "agile",
            "claimId": "agile-32",
            "claim": "Work-in-progress also correlates with productivity, which is inconsistent with the claim that lowering WIP above a threshold improves productivity; no published study establishes an optimal WIP limit",
            "grade": "moderate",
            "boundary": "No longer single-source: [66] independently measured a positive WIP-throughput correlation of 0.4 across teams",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What is wrong with the model?": [
        {
            "area": "agile",
            "claimId": "agile-46",
            "claim": "Open-source projects largely do not obey Conway's Law, owing to the scale-free structure of both the module network and the developer network",
            "grade": "moderate",
            "boundary": "Open-source contribution patterns differ structurally from employed teams; the finding may not transfer to organisations with assigned module ownership",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "How to Verify Conway’s Law for Open Source Projects",
                    "url": "https://consensus.app/papers/details/ab7b64ce3c8c5d29a7d23a6609e4f48f/?utm_source=claude_desktop",
                    "authors": "M. Kamola",
                    "year": 2019
                }
            ]
        }
    ],
    "What keeps Kanban in use?": [
        {
            "area": "agile",
            "claimId": "agile-86",
            "claim": "Kanban practitioners perceive it as easy to learn and useful, and the challenges they report are organisational support and culture, implementation difficulty, lack of training and misunderstanding of key concepts",
            "grade": "moderate",
            "boundary": "146 responses from a LeanKanban community survey, self-selected and experienced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Insights into the Perceived Benefits of Kanban in Software Companies: Practitioners' Views",
                    "url": "https://consensus.app/papers/details/306bc110e46d5978ad0cdc600af00fc0/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What keeps them coming?": [
        {
            "area": "agile",
            "claimId": "agile-118",
            "claim": "An iterative improvement process run inside agile teams produced positive effects across five consecutive projects, and developers were willing to take part because the changes were rapid and visible",
            "grade": "moderate",
            "boundary": "Multiple case study of five projects in one setting",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "An iterative improvement process for agile software development",
                    "url": "https://consensus.app/papers/details/f7fe99ec29245d8d980521058f6f4e79/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What kept others engaged?": [
        {
            "area": "agile",
            "claimId": "agile-118",
            "claim": "An iterative improvement process run inside agile teams produced positive effects across five consecutive projects, and developers were willing to take part because the changes were rapid and visible",
            "grade": "moderate",
            "boundary": "Multiple case study of five projects in one setting",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "An iterative improvement process for agile software development",
                    "url": "https://consensus.app/papers/details/f7fe99ec29245d8d980521058f6f4e79/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2006
                }
            ]
        }
    ],
    "What kind of proof is that?": [
        {
            "area": "agile",
            "claimId": "agile-34",
            "claim": "Kanban research is largely descriptive, making the true value of Kanban in software engineering difficult to determine",
            "grade": "strong",
            "boundary": "Covers literature to 2016 [38] and 2015 [39]. Later quantitative work exists [36], [66] but remains sparse",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Kanban in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/d382177c1ff858c4aaceb3b0313faef3/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2018
                },
                {
                    "n": 39,
                    "title": "The kanban approach, between agility and leanness: a systematic review",
                    "url": "https://consensus.app/papers/details/bc2f141127b55cea867356ce639eed3a/?utm_source=claude_desktop",
                    "authors": "Osama Al-Baik et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What kind of studies exist?": [
        {
            "area": "agile",
            "claimId": "agile-34",
            "claim": "Kanban research is largely descriptive, making the true value of Kanban in software engineering difficult to determine",
            "grade": "strong",
            "boundary": "Covers literature to 2016 [38] and 2015 [39]. Later quantitative work exists [36], [66] but remains sparse",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Kanban in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/d382177c1ff858c4aaceb3b0313faef3/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2018
                },
                {
                    "n": 39,
                    "title": "The kanban approach, between agility and leanness: a systematic review",
                    "url": "https://consensus.app/papers/details/bc2f141127b55cea867356ce639eed3a/?utm_source=claude_desktop",
                    "authors": "Osama Al-Baik et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What kinds were found?": [
        {
            "area": "agile",
            "claimId": "agile-128",
            "claim": "Inter-team coordination in large-scale agile ran on 27 mechanisms in three kinds, coordination meetings, coordination roles, and tools and artefacts, each combining technical, organisational, physical and social characteristics",
            "grade": "moderate",
            "boundary": "One firm over 1.5 years, 31 interviews and 113 hours of observation",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "A Taxonomy of Inter-Team Coordination Mechanisms in Large-Scale Agile",
                    "url": "https://consensus.app/papers/details/5f29ab72ecef5114a3b65a08b175eb3b/?utm_source=claude_desktop",
                    "authors": "M. Berntzen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What leads the bug count?": [
        {
            "area": "agile",
            "claimId": "agile-110",
            "claim": "A fall in user story quality is followed by more bugs within one to thirteen weeks, more rework and more delayed issues, with the lag depending on project length",
            "grade": "moderate",
            "boundary": "Six agile open-source projects, automated quality scoring, time-lagged cross-correlation",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Study of User Story Quality and Its Impact on Open Source Project Performance",
                    "url": "https://consensus.app/papers/details/73d212083103534eacf700bc4025d462/?utm_source=claude_desktop",
                    "authors": "E. Scott et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What led the list?": [
        {
            "area": "agile",
            "claimId": "agile-86",
            "claim": "Kanban practitioners perceive it as easy to learn and useful, and the challenges they report are organisational support and culture, implementation difficulty, lack of training and misunderstanding of key concepts",
            "grade": "moderate",
            "boundary": "146 responses from a LeanKanban community survey, self-selected and experienced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Insights into the Perceived Benefits of Kanban in Software Companies: Practitioners' Views",
                    "url": "https://consensus.app/papers/details/306bc110e46d5978ad0cdc600af00fc0/?utm_source=claude_desktop",
                    "authors": "M. Ahmad et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What lets bugs be admitted?": [
        {
            "area": "agile",
            "claimId": "agile-69",
            "claim": "Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues",
            "grade": "moderate",
            "boundary": "One large mixed-methods study, 20 interviews plus N=423 survey [106]. Moved from `devops-16` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The role of psychological safety in promoting software quality in agile teams",
                    "url": "https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What level are they at?": [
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
    "What level is that?": [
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
    "What limits the effect?": [
        {
            "area": "agile",
            "claimId": "agile-04",
            "claim": "Adopting more agile practices in combination correlates with better project outcomes than adopting few",
            "grade": "moderate",
            "boundary": "Holds within the range studied. [93] finds the appropriate method depends on project size, and that large organisation size and a traditional culture are detrimental however many practices are adopted",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Impact of Agile Development Practices on Project Outcomes",
                    "url": "https://consensus.app/papers/details/a94c21825f995257b8090751a2e3ccfa/?utm_source=claude_desktop",
                    "authors": "Dipendra Ghimire et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What links the two?": [
        {
            "area": "agile",
            "claimId": "agile-67",
            "claim": "In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance",
            "grade": "moderate",
            "boundary": "Two halves with different standing. The psychological-safety-to-performance link is strong and general — see agile-70. The autonomy antecedent is contested against [103]. Moved from `devops-14` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences",
                    "url": "https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop",
                    "authors": "M. Buvik et al.",
                    "year": 2021
                },
                {
                    "n": 109,
                    "title": "Psychological safety in software workplaces: A systematic literature review",
                    "url": "https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop",
                    "authors": "Beatriz Santana et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What makes the pile visible?": [
        {
            "area": "agile",
            "claimId": "agile-127",
            "claim": "Flow measures derived from cumulative flow diagrams were found useful by practitioners, led to improvements in line with lean principles and became part of the studied company's improvement work",
            "grade": "moderate",
            "boundary": "One industrial case study; usefulness judged by practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Measuring the flow in lean software development",
                    "url": "https://consensus.app/papers/details/0033a9cc3e2d5c91a4273e982c3d06f4/?utm_source=claude_desktop",
                    "authors": "K. Petersen et al.",
                    "year": 2011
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
    "What makes them step in?": [
        {
            "area": "agile",
            "claimId": "agile-69",
            "claim": "Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues",
            "grade": "moderate",
            "boundary": "One large mixed-methods study, 20 interviews plus N=423 survey [106]. Moved from `devops-16` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The role of psychological safety in promoting software quality in agile teams",
                    "url": "https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What mechanism was found?": [
        {
            "area": "agile",
            "claimId": "agile-62",
            "claim": "Lean practices applied to software development outperform non-lean approaches on most performance outcomes",
            "grade": "moderate",
            "boundary": "Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                },
                {
                    "n": 68,
                    "title": "Lean principles, learning, and knowledge work: Evidence from a software services provider",
                    "url": "https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop",
                    "authors": "Bradley R. Staats et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What might throughput do?": [
        {
            "area": "agile",
            "claimId": "agile-32",
            "claim": "Work-in-progress also correlates with productivity, which is inconsistent with the claim that lowering WIP above a threshold improves productivity; no published study establishes an optimal WIP limit",
            "grade": "moderate",
            "boundary": "No longer single-source: [66] independently measured a positive WIP-throughput correlation of 0.4 across teams",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What moderates the benefit?": [
        {
            "area": "agile",
            "claimId": "agile-81",
            "claim": "Team reflexivity improves team performance, the size of the benefit depends on team size and team tenure, and leaders who support participation raise reflexivity through psychological safety",
            "grade": "strong",
            "boundary": "Meta-analysis across work teams generally, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "A meta-analysis of team reflexivity: Antecedents, outcomes, and boundary conditions",
                    "url": "https://consensus.app/papers/details/3ae045a2b0eb52bf9195b60b70b155ca/?utm_source=claude_desktop",
                    "authors": "P. Leblanc et al.",
                    "year": 2024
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
    "What moved?": [
        {
            "area": "agile",
            "claimId": "agile-122",
            "claim": "Over twelve months of lean management, one team's lead time improved 37 percent, delivery consistency rose 47 percent and customer-reported defects fell 24 percent",
            "grade": "moderate",
            "boundary": "A single nine-person team at BBC Worldwide, with direct observation and statistical analysis",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What predicts better outcomes?": [
        {
            "area": "agile",
            "claimId": "agile-04",
            "claim": "Adopting more agile practices in combination correlates with better project outcomes than adopting few",
            "grade": "moderate",
            "boundary": "Holds within the range studied. [93] finds the appropriate method depends on project size, and that large organisation size and a traditional culture are detrimental however many practices are adopted",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "The Impact of Agile Development Practices on Project Outcomes",
                    "url": "https://consensus.app/papers/details/a94c21825f995257b8090751a2e3ccfa/?utm_source=claude_desktop",
                    "authors": "Dipendra Ghimire et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What predicts satisfaction more?": [
        {
            "area": "agile",
            "claimId": "agile-68",
            "claim": "Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does",
            "grade": "moderate",
            "boundary": "One well-designed industry study (N=217, 38 teams, 5 organisations) reporting norm clarity as a 30% and 71% stronger predictor [105]; no contradiction returned, but not replicated either. Moved from `devops-15` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Psychological Safety and Norm Clarity in Software Engineering Teams",
                    "url": "https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop",
                    "authors": "Per Lenberg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What predicts the break?": [
        {
            "area": "agile",
            "claimId": "agile-44",
            "claim": "Communication structure and software architecture are aligned in geographically distributed development, and integration is where that alignment breaks down first",
            "grade": "moderate",
            "boundary": "Strongest where distance is greatest. [98] found no significant difference between distributed and co-located agile teams on knowledge-management adoption, and low-distance distributed teams are reported to overcome the constraint",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Splitting the organization and integrating the code: Conway's law revisited",
                    "url": "https://consensus.app/papers/details/6727b172e142569bb27d25451df6d455/?utm_source=claude_desktop",
                    "authors": "J. Herbsleb et al.",
                    "year": 1999
                },
                {
                    "n": 51,
                    "title": "Empirical study of communication structures and barriers in geographically distributed teams",
                    "url": "https://consensus.app/papers/details/521bdec4a47c5718ba1fd9de6e29b8f1/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What raises agility?": [
        {
            "area": "agile",
            "claimId": "agile-135",
            "claim": "Team autonomy, team diversity and client collaboration relate positively to project agility, which relates positively to on-time and on-budget completion and to sponsor, client and team success ratings",
            "grade": "moderate",
            "boundary": "Cross-sectional survey of 292 agile projects; adaptive performance partially mediates",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "The impact of project team characteristics and client collaboration on project agility and project success: An empirical study",
                    "url": "https://consensus.app/papers/details/dc9a6bc6156c523ebc8c18afe00481b3/?utm_source=claude_desktop",
                    "authors": "Abirami Radhakrishnan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What raises reflexivity?": [
        {
            "area": "agile",
            "claimId": "agile-81",
            "claim": "Team reflexivity improves team performance, the size of the benefit depends on team size and team tenure, and leaders who support participation raise reflexivity through psychological safety",
            "grade": "strong",
            "boundary": "Meta-analysis across work teams generally, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "A meta-analysis of team reflexivity: Antecedents, outcomes, and boundary conditions",
                    "url": "https://consensus.app/papers/details/3ae045a2b0eb52bf9195b60b70b155ca/?utm_source=claude_desktop",
                    "authors": "P. Leblanc et al.",
                    "year": 2024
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
    "What role did the vision play?": [
        {
            "area": "agile",
            "claimId": "agile-01",
            "claim": "Agile use has a positive effect on both dimensions of project success — efficiency and overall stakeholder satisfaction — across 1,002 projects in multiple industries",
            "grade": "strong",
            "boundary": "Bounded by the meta-analysis [88]: effects on performance and innovative behaviour are medium to large, but effects on job satisfaction, strain and commitment are only small, and effect sizes are stronger outside software than within it. [90] narrows it further, finding agile ahead of traditional on only two of five success dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Does Agile work? - A quantitative analysis of agile project success",
                    "url": "https://consensus.app/papers/details/c9fe02e67dd9531c867d34c0746d6318/?utm_source=claude_desktop",
                    "authors": "Pedro Serrador et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What separates the two teams?": [
        {
            "area": "agile",
            "claimId": "agile-80",
            "claim": "Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency",
            "grade": "moderate",
            "boundary": "332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "What sets the divisions apart?": [
        {
            "area": "agile",
            "claimId": "agile-39",
            "claim": "Company culture, prior agile and lean experience, management support and value unification are key scaling success factors, while resistance to change, aggressive roll-out timeframes, quality assurance concerns and integration with pre-existing non-agile processes are the critical challenges",
            "grade": "strong",
            "boundary": "Consistent across studies, but all are self-reported by participants in transformations they took part in; no counterfactual organisation is observed in any of them",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Scaling agile in large organizations: Practices, challenges, and success factors",
                    "url": "https://consensus.app/papers/details/21c6286584e555db9230b96dfb981b0d/?utm_source=claude_desktop",
                    "authors": "Martin Kalenda et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What share has reasoning?": [
        {
            "area": "agile",
            "claimId": "agile-30",
            "claim": "Only 13% of statements in student retrospectives provided justification for a strategy to be stopped, continued or started",
            "grade": "moderate",
            "boundary": "Undergraduate sample; industry comparison not established",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "An Empirical Study of the Content and Quality of Sprint Retrospectives in Undergraduate Team Software Projects",
                    "url": "https://consensus.app/papers/details/3d6e05765f0657a7ac47d2d8af3e8c0f/?utm_source=claude_desktop",
                    "authors": "C. Hundhausen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share justified?": [
        {
            "area": "agile",
            "claimId": "agile-30",
            "claim": "Only 13% of statements in student retrospectives provided justification for a strategy to be stopped, continued or started",
            "grade": "moderate",
            "boundary": "Undergraduate sample; industry comparison not established",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "An Empirical Study of the Content and Quality of Sprint Retrospectives in Undergraduate Team Software Projects",
                    "url": "https://consensus.app/papers/details/3d6e05765f0657a7ac47d2d8af3e8c0f/?utm_source=claude_desktop",
                    "authors": "C. Hundhausen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share?": [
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
    "What shortens lead time?": [
        {
            "area": "agile",
            "claimId": "agile-31",
            "claim": "Lower work-in-progress correlates with shorter lead time, consistent with the claim made in the Kanban literature",
            "grade": "strong",
            "boundary": "Supported by Little's law [69], an industrial case [67], simulation [70] and the measured correlation in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What should the coach expect?": [
        {
            "area": "agile",
            "claimId": "agile-47",
            "claim": "Among agile teams one organisational structure pattern recurs in over 37% of cases, is characteristic of communities under twelve months old, and carries the highest number of reported architecture smells",
            "grade": "moderate",
            "boundary": "Thirty teams. The pattern is characteristic of communities under twelve months old and disappears in established ones, so this is a claim about young teams specifically",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "On the Relationship Between Organizational Structure Patterns and Architecture in Agile Teams",
                    "url": "https://consensus.app/papers/details/9127e732b852507892c2bacf8b2cd1f9/?utm_source=claude_desktop",
                    "authors": "D. Tamburri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What sticks?": [
        {
            "area": "agile",
            "claimId": "agile-105",
            "claim": "A biased first impression of effort is stronger than later information pointing the other way, and instructing the estimator to forget the first information strengthens its effect",
            "grade": "moderate",
            "boundary": "Four experiments; the recency effect was noticeable but weaker",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "First impressions in software development effort estimation: Easy to create and difficult to neutralize",
                    "url": "https://consensus.app/papers/details/1f696f1782c3565f97aed3d41f10fb84/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What supports the claim?": [
        {
            "area": "agile",
            "claimId": "agile-31",
            "claim": "Lower work-in-progress correlates with shorter lead time, consistent with the claim made in the Kanban literature",
            "grade": "strong",
            "boundary": "Supported by Little's law [69], an industrial case [67], simulation [70] and the measured correlation in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "What sustains usage?": [
        {
            "area": "agile",
            "claimId": "agile-51",
            "claim": "Management support drives sustained agile usage, mediated serially by agile training, agile mindset and team resilience, and all four are necessary for sustained adoption",
            "grade": "moderate",
            "boundary": "Management support is independently corroborated by [41], [42] and [15]",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Does management support drive sustained agile usage? a serial mediation model and cIPMA perspective",
                    "url": "https://consensus.app/papers/details/5762fcde31ef50b0958e4e08f56d9641/?utm_source=claude_desktop",
                    "authors": "U. Wijesinghe et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What tends to be missing?": [
        {
            "area": "agile",
            "claimId": "agile-114",
            "claim": "Scrum helps teams reach quality through collaboration, psychological safety, accountability and transparency plus iterative development and inspection, and fails to when the implementation is inconsistent, culture constrains it, the team is in tension, or end-users are inaccessible",
            "grade": "moderate",
            "boundary": "39 interviews and two case studies; qualitative, and project complexity aggravates every failure condition",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "How Scrum adds value to achieving software quality?",
                    "url": "https://consensus.app/papers/details/e39afafd1cfe563ebb79fa7120785227/?utm_source=claude_desktop",
                    "authors": "A. Alami et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What tends to differ?": [
        {
            "area": "agile",
            "claimId": "agile-114",
            "claim": "Scrum helps teams reach quality through collaboration, psychological safety, accountability and transparency plus iterative development and inspection, and fails to when the implementation is inconsistent, culture constrains it, the team is in tension, or end-users are inaccessible",
            "grade": "moderate",
            "boundary": "39 interviews and two case studies; qualitative, and project complexity aggravates every failure condition",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "How Scrum adds value to achieving software quality?",
                    "url": "https://consensus.app/papers/details/e39afafd1cfe563ebb79fa7120785227/?utm_source=claude_desktop",
                    "authors": "A. Alami et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What turns actions into change?": [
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
    "What was corroborated later?": [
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
    "What was in the measure?": [
        {
            "area": "agile",
            "claimId": "agile-135",
            "claim": "Team autonomy, team diversity and client collaboration relate positively to project agility, which relates positively to on-time and on-budget completion and to sponsor, client and team success ratings",
            "grade": "moderate",
            "boundary": "Cross-sectional survey of 292 agile projects; adaptive performance partially mediates",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "The impact of project team characteristics and client collaboration on project agility and project success: An empirical study",
                    "url": "https://consensus.app/papers/details/dc9a6bc6156c523ebc8c18afe00481b3/?utm_source=claude_desktop",
                    "authors": "Abirami Radhakrishnan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What was neglected?": [
        {
            "area": "agile",
            "claimId": "agile-41",
            "claim": "Focusing on initial adoption rather than on normalisation — embedding and sustaining the method — is a main reason large-scale agile transformations fail",
            "grade": "moderate",
            "boundary": "Corroborated by [83], where 80% used SAFe yet were still mid-transformation years later",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "From transformation to normalisation: An exploratory study of a large-scale agile transformation",
                    "url": "https://consensus.app/papers/details/5c18b686672f5c0783fa28d32a2f5f91/?utm_source=claude_desktop",
                    "authors": "N. Carroll et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What was reported?": [
        {
            "area": "agile",
            "claimId": "agile-125",
            "claim": "Lean-agile retraining cut cycle time 81 percent against 23 percent in a control group, and monthly coaching cut it 52 percent against 15, with development costs down about six percent in each",
            "grade": "moderate",
            "boundary": "Two experiments with treatment and control groups; an SSRN working paper, unreviewed",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Investments in Lean Agile Software Development Training: The Impact on Productivity and Financial Performance",
                    "url": "https://consensus.app/papers/details/756b56e17ff454e8969085255f66b457/?utm_source=claude_desktop",
                    "authors": "T. Stone et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What was the design?": [
        {
            "area": "agile",
            "claimId": "agile-69",
            "claim": "Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues",
            "grade": "moderate",
            "boundary": "One large mixed-methods study, 20 interviews plus N=423 survey [106]. Moved from `devops-16` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "The role of psychological safety in promoting software quality in agile teams",
                    "url": "https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What was the diagram used for?": [
        {
            "area": "agile",
            "claimId": "agile-127",
            "claim": "Flow measures derived from cumulative flow diagrams were found useful by practitioners, led to improvements in line with lean principles and became part of the studied company's improvement work",
            "grade": "moderate",
            "boundary": "One industrial case study; usefulness judged by practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "Measuring the flow in lean software development",
                    "url": "https://consensus.app/papers/details/0033a9cc3e2d5c91a4273e982c3d06f4/?utm_source=claude_desktop",
                    "authors": "K. Petersen et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What was the root cause?": [
        {
            "area": "agile",
            "claimId": "agile-115",
            "claim": "About half of successful process-improvement projects backslide within a year and a third within two, and the root cause is leaders withdrawing support rather than a missing culture",
            "grade": "moderate",
            "boundary": "Longitudinal study of 204 improvement projects across Lean, Six Sigma and agile; a working paper, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Making Process Improvements Stick",
                    "url": "https://consensus.app/papers/details/beda38d6f69b525a8e3b8a9227045616/?utm_source=claude_desktop",
                    "authors": "M. Holweg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What will not supply it?": [
        {
            "area": "agile",
            "claimId": "agile-117",
            "claim": "In a large-scale agile project, most retrospective issues and action items concerned team-level learning, with little reaching the cross-team level",
            "grade": "moderate",
            "boundary": "One longitudinal case, 109 issues and 36 action items from retrospective reports",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development",
                    "url": "https://consensus.app/papers/details/462e565b0119532e8602670fff9def11/?utm_source=claude_desktop",
                    "authors": "Torgeir Dingsøyr et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What will vary?": [
        {
            "area": "agile",
            "claimId": "agile-81",
            "claim": "Team reflexivity improves team performance, the size of the benefit depends on team size and team tenure, and leaders who support participation raise reflexivity through psychological safety",
            "grade": "strong",
            "boundary": "Meta-analysis across work teams generally, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "A meta-analysis of team reflexivity: Antecedents, outcomes, and boundary conditions",
                    "url": "https://consensus.app/papers/details/3ae045a2b0eb52bf9195b60b70b155ca/?utm_source=claude_desktop",
                    "authors": "P. Leblanc et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "When does reflection hurt?": [
        {
            "area": "agile",
            "claimId": "agile-80",
            "claim": "Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency",
            "grade": "moderate",
            "boundary": "332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "When does the bill arrive?": [
        {
            "area": "agile",
            "claimId": "agile-110",
            "claim": "A fall in user story quality is followed by more bugs within one to thirteen weeks, more rework and more delayed issues, with the lag depending on project length",
            "grade": "moderate",
            "boundary": "Six agile open-source projects, automated quality scoring, time-lagged cross-correlation",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Study of User Story Quality and Its Impact on Open Source Project Performance",
                    "url": "https://consensus.app/papers/details/73d212083103534eacf700bc4025d462/?utm_source=claude_desktop",
                    "authors": "E. Scott et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "When were they compared?": [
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
    "Where are they larger?": [
        {
            "area": "agile",
            "claimId": "agile-64",
            "claim": "Agile project management has medium-to-large effects on performance and innovative behaviour, a medium effect on psychological empowerment, and only small effects on job satisfaction, strain and organisational commitment",
            "grade": "strong",
            "boundary": "From a pre-registered meta-analysis of 41 independent studies and 73,825 participants [88]. Effect sizes are stronger outside software than within it, and stronger in published than unpublished records, so the software-specific figure is the lower bound of the two",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The affective, behavioural and cognitive outcomes of agile project management: A preliminary meta‐analysis",
                    "url": "https://consensus.app/papers/details/e591079f08075c80b57e8a63da3de9b0/?utm_source=claude_desktop",
                    "authors": "Jan Koch et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where can it check?": [
        {
            "area": "agile",
            "claimId": "agile-112",
            "claim": "Retrospectives that inspect estimation statistics, such as the correlation between story points and actual effort and the consistency of relative estimates, improved teams' estimation capability",
            "grade": "moderate",
            "boundary": "One organisation's experience over several retrospectives; no control",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "More effective sprint retrospective with statistical analysis",
                    "url": "https://consensus.app/papers/details/eb30ae84ef285bd282f21a208f2c9160/?utm_source=claude_desktop",
                    "authors": "Onur Erdoğan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Where does agile lead?": [
        {
            "area": "agile",
            "claimId": "agile-65",
            "claim": "Agile outperforms traditional project management on two of five success dimensions — impact on the team, and preparing for the future — rather than across the board",
            "grade": "moderate",
            "boundary": "227 project professionals classified by cluster analysis into agile, hybrid and traditional profiles [90]; the dimensions where agile did not lead are not reported as reversed, only as undifferentiated",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How project management approach impact project success? From traditional to agile",
                    "url": "https://consensus.app/papers/details/2f455417240051df9aa5d09e129abbeb/?utm_source=claude_desktop",
                    "authors": "D. Ćirić Lalić et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does agile win?": [
        {
            "area": "agile",
            "claimId": "agile-99",
            "claim": "Agile projects outperformed plan-driven ones on innovative software development, and plan-driven projects outperformed agile on routine development",
            "grade": "moderate",
            "boundary": "The same 332-member survey as agile-80",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "Where does alignment fail?": [
        {
            "area": "agile",
            "claimId": "agile-44",
            "claim": "Communication structure and software architecture are aligned in geographically distributed development, and integration is where that alignment breaks down first",
            "grade": "moderate",
            "boundary": "Strongest where distance is greatest. [98] found no significant difference between distributed and co-located agile teams on knowledge-management adoption, and low-distance distributed teams are reported to overcome the constraint",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Splitting the organization and integrating the code: Conway's law revisited",
                    "url": "https://consensus.app/papers/details/6727b172e142569bb27d25451df6d455/?utm_source=claude_desktop",
                    "authors": "J. Herbsleb et al.",
                    "year": 1999
                },
                {
                    "n": 51,
                    "title": "Empirical study of communication structures and barriers in geographically distributed teams",
                    "url": "https://consensus.app/papers/details/521bdec4a47c5718ba1fd9de6e29b8f1/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where does error rise?": [
        {
            "area": "agile",
            "claimId": "agile-19",
            "claim": "Planning poker improved a team's estimation performance in most cases but increased estimation error in the extreme cases",
            "grade": "moderate",
            "boundary": "101 estimates from a single XP team; the degradation in extreme cases has not been replicated",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An empirical study of using planning poker for user story estimation",
                    "url": "https://consensus.app/papers/details/efe6dece117e5568920213715acf6bb3/?utm_source=claude_desktop",
                    "authors": "Nils Christian Haugen",
                    "year": 2006
                }
            ]
        }
    ],
    "Where does mirroring break?": [
        {
            "area": "agile",
            "claimId": "agile-44",
            "claim": "Communication structure and software architecture are aligned in geographically distributed development, and integration is where that alignment breaks down first",
            "grade": "moderate",
            "boundary": "Strongest where distance is greatest. [98] found no significant difference between distributed and co-located agile teams on knowledge-management adoption, and low-distance distributed teams are reported to overcome the constraint",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Splitting the organization and integrating the code: Conway's law revisited",
                    "url": "https://consensus.app/papers/details/6727b172e142569bb27d25451df6d455/?utm_source=claude_desktop",
                    "authors": "J. Herbsleb et al.",
                    "year": 1999
                },
                {
                    "n": 51,
                    "title": "Empirical study of communication structures and barriers in geographically distributed teams",
                    "url": "https://consensus.app/papers/details/521bdec4a47c5718ba1fd9de6e29b8f1/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where does poker slip?": [
        {
            "area": "agile",
            "claimId": "agile-19",
            "claim": "Planning poker improved a team's estimation performance in most cases but increased estimation error in the extreme cases",
            "grade": "moderate",
            "boundary": "101 estimates from a single XP team; the degradation in extreme cases has not been replicated",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An empirical study of using planning poker for user story estimation",
                    "url": "https://consensus.app/papers/details/efe6dece117e5568920213715acf6bb3/?utm_source=claude_desktop",
                    "authors": "Nils Christian Haugen",
                    "year": 2006
                }
            ]
        }
    ],
    "Where does the knowledge go?": [
        {
            "area": "agile",
            "claimId": "agile-119",
            "claim": "Improvements validated inside agile project teams are lost unless organisational-level process improvement changes to receive them",
            "grade": "moderate",
            "boundary": "One longitudinal case study; the finding is about the seam between project and organisation",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Integrating agile software development and software process improvement: a longitudinal case study",
                    "url": "https://consensus.app/papers/details/38f4ad4538895054847cd862ccabc1e5/?utm_source=claude_desktop",
                    "authors": "O. Salo et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "Where is flow lost?": [
        {
            "area": "agile",
            "claimId": "agile-126",
            "claim": "Flow efficiency improved by cutting the idle time a finished feature waits before production, which is where the deployment pipeline's waste sat",
            "grade": "moderate",
            "boundary": "Single descriptive case from version control and production logs",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Continuous, Lean, and Wasteless: Minimizing Lead Time from Development Done to Production Use",
                    "url": "https://consensus.app/papers/details/16d7d2f4d98d510d816501d0299fa927/?utm_source=claude_desktop",
                    "authors": "Timo Lehtonen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where is poker weakest?": [
        {
            "area": "agile",
            "claimId": "agile-19",
            "claim": "Planning poker improved a team's estimation performance in most cases but increased estimation error in the extreme cases",
            "grade": "moderate",
            "boundary": "101 estimates from a single XP team; the degradation in extreme cases has not been replicated",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An empirical study of using planning poker for user story estimation",
                    "url": "https://consensus.app/papers/details/efe6dece117e5568920213715acf6bb3/?utm_source=claude_desktop",
                    "authors": "Nils Christian Haugen",
                    "year": 2006
                }
            ]
        }
    ],
    "Where is the effect largest?": [
        {
            "area": "agile",
            "claimId": "agile-64",
            "claim": "Agile project management has medium-to-large effects on performance and innovative behaviour, a medium effect on psychological empowerment, and only small effects on job satisfaction, strain and organisational commitment",
            "grade": "strong",
            "boundary": "From a pre-registered meta-analysis of 41 independent studies and 73,825 participants [88]. Effect sizes are stronger outside software than within it, and stronger in published than unpublished records, so the software-specific figure is the lower bound of the two",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "The affective, behavioural and cognitive outcomes of agile project management: A preliminary meta‐analysis",
                    "url": "https://consensus.app/papers/details/e591079f08075c80b57e8a63da3de9b0/?utm_source=claude_desktop",
                    "authors": "Jan Koch et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where is the waste?": [
        {
            "area": "agile",
            "claimId": "agile-126",
            "claim": "Flow efficiency improved by cutting the idle time a finished feature waits before production, which is where the deployment pipeline's waste sat",
            "grade": "moderate",
            "boundary": "Single descriptive case from version control and production logs",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Continuous, Lean, and Wasteless: Minimizing Lead Time from Development Done to Production Use",
                    "url": "https://consensus.app/papers/details/16d7d2f4d98d510d816501d0299fa927/?utm_source=claude_desktop",
                    "authors": "Timo Lehtonen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where was the time?": [
        {
            "area": "agile",
            "claimId": "agile-126",
            "claim": "Flow efficiency improved by cutting the idle time a finished feature waits before production, which is where the deployment pipeline's waste sat",
            "grade": "moderate",
            "boundary": "Single descriptive case from version control and production logs",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Continuous, Lean, and Wasteless: Minimizing Lead Time from Development Done to Production Use",
                    "url": "https://consensus.app/papers/details/16d7d2f4d98d510d816501d0299fa927/?utm_source=claude_desktop",
                    "authors": "Timo Lehtonen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where were the gains?": [
        {
            "area": "agile",
            "claimId": "agile-134",
            "claim": "Scrum professionals reported no demonstrable benefit on cost control, schedule or scope handling from adopting Scrum, and only modest gains in quality, benefits realisation and stakeholder connection",
            "grade": "moderate",
            "boundary": "88 IT professionals surveyed, self-report, no citations yet",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Is Agile Scrum Improving IT Project Outcomes?",
                    "url": "https://consensus.app/papers/details/45352973341e5851b0db26d1ddace8ce/?utm_source=claude_desktop",
                    "authors": "George Mihailides et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which beat which?": [
        {
            "area": "agile",
            "claimId": "agile-107",
            "claim": "Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often when the model was not calibrated to the organisation, and combining judgement with a model matched the best single method",
            "grade": "strong",
            "boundary": "Review of sixteen studies to 2007; the combination result rests on four of them",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Forecasting of software development work effort: Evidence on expert judgement and formal models",
                    "url": "https://consensus.app/papers/details/9d39c3797bbd5e4e82adbfee945b7c48/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen",
                    "year": 2007
                }
            ]
        }
    ],
    "Which benefit is best supported?": [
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
    "Which claim survived the test?": [
        {
            "area": "agile",
            "claimId": "agile-74",
            "claim": "In an experiment with 102 professional developers, relative estimates in story points were less accurate and took longer to produce than absolute estimates in hours, and relative effort was far from developer-independent",
            "grade": "moderate",
            "boundary": "Two experiments, five programming tasks in the second; extensive prior story-point experience did not change the result",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Relative estimates of software development effort: Are they more accurate or less time-consuming to produce than absolute estimates, and to what extent are they person-independent?",
                    "url": "https://consensus.app/papers/details/e0b5dbfce82f54b69f5e76b72d81eb3c/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which comparison did it run?": [
        {
            "area": "agile",
            "claimId": "agile-61",
            "claim": "Planning poker does not outperform individual expert estimation of the same tasks",
            "grade": "moderate",
            "boundary": "This is a different comparison from agile-60: individual experts estimating control tasks in the same project reached accuracy similar to the planning-poker group [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Using planning poker for combining expert estimates in software projects",
                    "url": "https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop",
                    "authors": "Kjetil Moløkken-Østvold et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Which did better?": [
        {
            "area": "agile",
            "claimId": "agile-62",
            "claim": "Lean practices applied to software development outperform non-lean approaches on most performance outcomes",
            "grade": "moderate",
            "boundary": "Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                },
                {
                    "n": 68,
                    "title": "Lean principles, learning, and knowledge work: Evidence from a software services provider",
                    "url": "https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop",
                    "authors": "Bradley R. Staats et al.",
                    "year": 2011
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
    "Which factor group wins?": [
        {
            "area": "agile",
            "claimId": "agile-03",
            "claim": "Customer factors and agile process factors predict process efficiency, product quality and stakeholder satisfaction more strongly than other factor groups",
            "grade": "moderate",
            "boundary": "The factor rankings do not replicate: [92] failed to confirm an earlier success model, disconfirming individual factors and questioning the scheme as a whole. [91] argues any factor's effect is contingent on project characteristics rather than fixed",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Factors Affecting Agile Software Project Success",
                    "url": "https://consensus.app/papers/details/d507dd099b6f5dd6b83679b97cc145da/?utm_source=claude_desktop",
                    "authors": "Burcu Binboga et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which factor is that?": [
        {
            "area": "agile",
            "claimId": "agile-93",
            "claim": "Attitudes to the daily stand-up are driven positively by information sharing and problem solving, and negatively by status reporting to a manager and by meetings that are too frequent or too long",
            "grade": "moderate",
            "boundary": "Grounded theory from 60 interviews and 79 observed meetings across 12 teams in four countries",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The daily stand-up meeting: A grounded theory study",
                    "url": "https://consensus.app/papers/details/ba175010b57a56a19a94539432b8ce41/?utm_source=claude_desktop",
                    "authors": "V. Stray et al.",
                    "year": 2016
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
    "Which four have confidence?": [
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
    "Which four led?": [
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
    "Which four?": [
        {
            "area": "agile",
            "claimId": "agile-129",
            "claim": "Hybrids of traditional planning across teams and agile development inside them fail to coordinate because dependency awareness is lost when specification, prioritisation, estimation and allocation are misaligned between the two levels",
            "grade": "moderate",
            "boundary": "One unit of 13 teams at one enterprise software company, grounded theory",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Coordination Challenges in Large-Scale Software Development: A Case Study of Planning Misalignment in Hybrid Settings",
                    "url": "https://consensus.app/papers/details/a6b3810572d05a559e448902eabe41fc/?utm_source=claude_desktop",
                    "authors": "S. Bick et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which framework wins?": [
        {
            "area": "agile",
            "claimId": "agile-63",
            "claim": "The choice of agile scaling approach — SAFe, LeSS, Scrum of Scrums, a custom method, or none — does not markedly influence agile team effectiveness",
            "grade": "strong",
            "boundary": "Differences were statistically detectable but their effect sizes were judged too small to carry practical significance, across 15,078 team members in 4,013 teams with stakeholder satisfaction data from 529 of them, controlling for team experience and organisation size [89]",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Do Agile scaling approaches make a difference? an empirical comparison of team effectiveness across popular scaling approaches",
                    "url": "https://consensus.app/papers/details/3bc0aadcf1005578bfac2ea3884af9e5/?utm_source=claude_desktop",
                    "authors": "Christiaan Verwijs et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which goes first, generally?": [
        {
            "area": "agile",
            "claimId": "agile-24",
            "claim": "The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure",
            "grade": "moderate",
            "boundary": "Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78]",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which half is measured?": [
        {
            "area": "agile",
            "claimId": "agile-32",
            "claim": "Work-in-progress also correlates with productivity, which is inconsistent with the claim that lowering WIP above a threshold improves productivity; no published study establishes an optimal WIP limit",
            "grade": "moderate",
            "boundary": "No longer single-source: [66] independently measured a positive WIP-throughput correlation of 0.4 across teams",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "An empirical study of WIP in kanban teams",
                    "url": "https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop",
                    "authors": "Dag I.K. Sjøberg",
                    "year": 2018
                }
            ]
        }
    ],
    "Which is a factor?": [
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
    "Which is most adopted?": [
        {
            "area": "agile",
            "claimId": "agile-53",
            "claim": "SAFe is the most widely adopted agile scaling framework",
            "grade": "strong",
            "boundary": "Prevalence among organisations that adopted a named framework at all; [89] finds many organisations use custom approaches or no scaling framework",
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
                    "n": 83,
                    "title": "SAFe Adoptions in Finland: A Survey Research",
                    "url": "https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop",
                    "authors": "M. Laanti et al.",
                    "year": 2019
                },
                {
                    "n": 85,
                    "title": "Evolution of the Agile Scaling Frameworks",
                    "url": "https://consensus.app/papers/details/fcb0d174062d54a981e60b0e719bf430/?utm_source=claude_desktop",
                    "authors": "Ömer Uludağ et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which is most common?": [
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
    "Which is one of the four?": [
        {
            "area": "agile",
            "claimId": "agile-115",
            "claim": "About half of successful process-improvement projects backslide within a year and a third within two, and the root cause is leaders withdrawing support rather than a missing culture",
            "grade": "moderate",
            "boundary": "Longitudinal study of 204 improvement projects across Lean, Six Sigma and agile; a working paper, not software-specific",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Making Process Improvements Stick",
                    "url": "https://consensus.app/papers/details/beda38d6f69b525a8e3b8a9227045616/?utm_source=claude_desktop",
                    "authors": "M. Holweg et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which measure is objective?": [
        {
            "area": "agile",
            "claimId": "agile-120",
            "claim": "Scrum team effectiveness can be measured with objective work-system data, such as retrospective items solved by the next sprint and sprint goals met, rather than Likert self-reports",
            "grade": "moderate",
            "boundary": "Design science: 29 measures derived from literature, focus groups and an expert panel, not yet validated against outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Measuring Team Effectiveness in Scrum",
                    "url": "https://consensus.app/papers/details/e47022a71a2f5e63910dea80d703a3d4/?utm_source=claude_desktop",
                    "authors": "K. Beek et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which meeting goes first?": [
        {
            "area": "agile",
            "claimId": "agile-24",
            "claim": "The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure",
            "grade": "moderate",
            "boundary": "Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78]",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which meetings come first?": [
        {
            "area": "agile",
            "claimId": "agile-131",
            "claim": "Large programmes move both from scheduled to unscheduled coordination meetings and back, initiated top-down and bottom-up, and enough scheduled meetings early are needed to build shared domain understanding",
            "grade": "moderate",
            "boundary": "Two large programmes, longitudinal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "To schedule or not to schedule? An investigation of meetings as an inter-team coordination mechanism in largescale agile software development",
                    "url": "https://consensus.app/papers/details/6965a89ab7d45f5e8b3d3e589af7cbe7/?utm_source=claude_desktop",
                    "authors": "N. Moe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which metric leads?": [
        {
            "area": "agile",
            "claimId": "agile-77",
            "claim": "Velocity and effort estimates are the most influential metrics agile teams use in industrial studies, and metric use in agile teams resembles traditional development: sprint planning, progress tracking, quality and process problems",
            "grade": "strong",
            "boundary": "SLR of 30 primary studies to 2015; custom metrics beyond the agile literature were common",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Using metrics in Agile and Lean Software Development - A systematic literature review of industrial studies",
                    "url": "https://consensus.app/papers/details/2c952f0d3b2f5ca3abb02317298fd6c2/?utm_source=claude_desktop",
                    "authors": "Eetu Kupiainen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which metrics matter most?": [
        {
            "area": "agile",
            "claimId": "agile-77",
            "claim": "Velocity and effort estimates are the most influential metrics agile teams use in industrial studies, and metric use in agile teams resembles traditional development: sprint planning, progress tracking, quality and process problems",
            "grade": "strong",
            "boundary": "SLR of 30 primary studies to 2015; custom metrics beyond the agile literature were common",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Using metrics in Agile and Lean Software Development - A systematic literature review of industrial studies",
                    "url": "https://consensus.app/papers/details/2c952f0d3b2f5ca3abb02317298fd6c2/?utm_source=claude_desktop",
                    "authors": "Eetu Kupiainen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which one?": [
        {
            "area": "agile",
            "claimId": "agile-24",
            "claim": "The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure",
            "grade": "moderate",
            "boundary": "Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78]",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Game-based Sprint retrospectives: multiple action research",
                    "url": "https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop",
                    "authors": "Adam Przybyłek et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which part of it helps?": [
        {
            "area": "agile",
            "claimId": "agile-82",
            "claim": "Retrospectives raise team reflexivity and information elaboration; elaboration reduces the conflict that subgroups cause, while the added reflexivity makes the subgroup effect on conflict and satisfaction worse",
            "grade": "moderate",
            "boundary": "One survey of agile teams; the reflexivity effect was unexpected by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Influence of Agile Practices on Performance in Software Engineering Teams: A Subgroup Perspective",
                    "url": "https://consensus.app/papers/details/80aa30a31e445674af6be593305040ba/?utm_source=claude_desktop",
                    "authors": "Leonard Przybilla et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which practice comes first?": [
        {
            "area": "agile",
            "claimId": "agile-136",
            "claim": "A traditional-leaning hybrid with high teamwork quality scored highest on project success, ahead of pure agile and agile-leaning hybrid profiles",
            "grade": "moderate",
            "boundary": "Cluster analysis of project managers; the authors advise sound traditional practice before adding agile",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "The relationship between traditional project management, agile project management and teamwork quality on project success",
                    "url": "https://consensus.app/papers/details/f77adbcd492959ffacfd4e07d0e73c06/?utm_source=claude_desktop",
                    "authors": "Adebayo Agbejule et al.",
                    "year": 2022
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
    "Which practices grew strongly?": [
        {
            "area": "agile",
            "claimId": "agile-100",
            "claim": "Over six years and 1,969 practitioners at one large company, agile adoption grew more slowly than expected, no individual practice showed strong growth, and agile and non-agile practitioners agreed on the benefits and the problem areas",
            "grade": "moderate",
            "boundary": "One company, self-declared agility; the ability to scale to large teams concerned all respondents",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Have Agile Techniques been the Silver Bullet for Software Development at Microsoft?",
                    "url": "https://consensus.app/papers/details/33a026b5f4eb51f289f7de4d3ca096b4/?utm_source=claude_desktop",
                    "authors": "Brendan Murphy et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which predicted most?": [
        {
            "area": "agile",
            "claimId": "agile-03",
            "claim": "Customer factors and agile process factors predict process efficiency, product quality and stakeholder satisfaction more strongly than other factor groups",
            "grade": "moderate",
            "boundary": "The factor rankings do not replicate: [92] failed to confirm an earlier success model, disconfirming individual factors and questioning the scheme as a whole. [91] argues any factor's effect is contingent on project characteristics rather than fixed",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Factors Affecting Agile Software Project Success",
                    "url": "https://consensus.app/papers/details/d507dd099b6f5dd6b83679b97cc145da/?utm_source=claude_desktop",
                    "authors": "Burcu Binboga et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which processes matter?": [
        {
            "area": "agile",
            "claimId": "agile-121",
            "claim": "Across 74 studies, reflexivity, shared leadership and empowering behaviour are the processes through which agile teams reach effectiveness, and team orientation, psychological safety, shared mental models and transactive memory are the key emergent states",
            "grade": "strong",
            "boundary": "Systematic review across sectors, not software only",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Understanding how agile teams reach effectiveness: A systematic literature review to take stock and look forward",
                    "url": "https://consensus.app/papers/details/6b348ea4ee3e5ff9ad8a2f387c5451e7/?utm_source=claude_desktop",
                    "authors": "R. Steegh et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which ranked first?": [
        {
            "area": "agile",
            "claimId": "agile-124",
            "claim": "Practitioners rank task-switching as the most important waste and extra features as the least, and very few organisations identify or eliminate waste beyond local project initiatives",
            "grade": "moderate",
            "boundary": "23 practitioners in 14 embedded-software organisations, interviews",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "An exploratory study of waste in software development organizations using agile or lean approaches: A multiple case study at 14 organizations",
                    "url": "https://consensus.app/papers/details/44963de0df3a5819b21138330e3f2d28/?utm_source=claude_desktop",
                    "authors": "H. Alahyari et al.",
                    "year": 2019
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
    "Which scored higher on both?": [
        {
            "area": "agile",
            "claimId": "agile-80",
            "claim": "Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency",
            "grade": "moderate",
            "boundary": "332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "Which scored highest?": [
        {
            "area": "agile",
            "claimId": "agile-136",
            "claim": "A traditional-leaning hybrid with high teamwork quality scored highest on project success, ahead of pure agile and agile-leaning hybrid profiles",
            "grade": "moderate",
            "boundary": "Cluster analysis of project managers; the authors advise sound traditional practice before adding agile",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "The relationship between traditional project management, agile project management and teamwork quality on project success",
                    "url": "https://consensus.app/papers/details/f77adbcd492959ffacfd4e07d0e73c06/?utm_source=claude_desktop",
                    "authors": "Adebayo Agbejule et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which states matter?": [
        {
            "area": "agile",
            "claimId": "agile-121",
            "claim": "Across 74 studies, reflexivity, shared leadership and empowering behaviour are the processes through which agile teams reach effectiveness, and team orientation, psychological safety, shared mental models and transactive memory are the key emergent states",
            "grade": "strong",
            "boundary": "Systematic review across sectors, not software only",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Understanding how agile teams reach effectiveness: A systematic literature review to take stock and look forward",
                    "url": "https://consensus.app/papers/details/6b348ea4ee3e5ff9ad8a2f387c5451e7/?utm_source=claude_desktop",
                    "authors": "R. Steegh et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which statistic helps?": [
        {
            "area": "agile",
            "claimId": "agile-112",
            "claim": "Retrospectives that inspect estimation statistics, such as the correlation between story points and actual effort and the consistency of relative estimates, improved teams' estimation capability",
            "grade": "moderate",
            "boundary": "One organisation's experience over several retrospectives; no control",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "More effective sprint retrospective with statistical analysis",
                    "url": "https://consensus.app/papers/details/eb30ae84ef285bd282f21a208f2c9160/?utm_source=claude_desktop",
                    "authors": "Onur Erdoğan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which statistics helped?": [
        {
            "area": "agile",
            "claimId": "agile-112",
            "claim": "Retrospectives that inspect estimation statistics, such as the correlation between story points and actual effort and the consistency of relative estimates, improved teams' estimation capability",
            "grade": "moderate",
            "boundary": "One organisation's experience over several retrospectives; no control",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "More effective sprint retrospective with statistical analysis",
                    "url": "https://consensus.app/papers/details/eb30ae84ef285bd282f21a208f2c9160/?utm_source=claude_desktop",
                    "authors": "Onur Erdoğan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which success factor is missing?": [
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
    "Which success factor is thin?": [
        {
            "area": "agile",
            "claimId": "agile-39",
            "claim": "Company culture, prior agile and lean experience, management support and value unification are key scaling success factors, while resistance to change, aggressive roll-out timeframes, quality assurance concerns and integration with pre-existing non-agile processes are the critical challenges",
            "grade": "strong",
            "boundary": "Consistent across studies, but all are self-reported by participants in transformations they took part in; no counterfactual organisation is observed in any of them",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Scaling agile in large organizations: Practices, challenges, and success factors",
                    "url": "https://consensus.app/papers/details/21c6286584e555db9230b96dfb981b0d/?utm_source=claude_desktop",
                    "authors": "Martin Kalenda et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which two are missing?": [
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
    "Which two factors sour it?": [
        {
            "area": "agile",
            "claimId": "agile-93",
            "claim": "Attitudes to the daily stand-up are driven positively by information sharing and problem solving, and negatively by status reporting to a manager and by meetings that are too frequent or too long",
            "grade": "moderate",
            "boundary": "Grounded theory from 60 interviews and 79 observed meetings across 12 teams in four countries",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The daily stand-up meeting: A grounded theory study",
                    "url": "https://consensus.app/papers/details/ba175010b57a56a19a94539432b8ce41/?utm_source=claude_desktop",
                    "authors": "V. Stray et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which two led?": [
        {
            "area": "agile",
            "claimId": "agile-65",
            "claim": "Agile outperforms traditional project management on two of five success dimensions — impact on the team, and preparing for the future — rather than across the board",
            "grade": "moderate",
            "boundary": "227 project professionals classified by cluster analysis into agile, hybrid and traditional profiles [90]; the dimensions where agile did not lead are not reported as reversed, only as undifferentiated",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "How project management approach impact project success? From traditional to agile",
                    "url": "https://consensus.app/papers/details/2f455417240051df9aa5d09e129abbeb/?utm_source=claude_desktop",
                    "authors": "D. Ćirić Lalić et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which two resist it?": [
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
    "Which two?": [
        {
            "area": "agile",
            "claimId": "agile-67",
            "claim": "In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance",
            "grade": "moderate",
            "boundary": "Two halves with different standing. The psychological-safety-to-performance link is strong and general — see agile-70. The autonomy antecedent is contested against [103]. Moved from `devops-14` on 2026-09-10 by QUIZ-232 under ADR 0003",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences",
                    "url": "https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop",
                    "authors": "M. Buvik et al.",
                    "year": 2021
                },
                {
                    "n": 109,
                    "title": "Psychological safety in software workplaces: A systematic literature review",
                    "url": "https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop",
                    "authors": "Beatriz Santana et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which was not significant?": [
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
    "Which were named?": [
        {
            "area": "agile",
            "claimId": "agile-122",
            "claim": "Over twelve months of lean management, one team's lead time improved 37 percent, delivery consistency rose 47 percent and customer-reported defects fell 24 percent",
            "grade": "moderate",
            "boundary": "A single nine-person team at BBC Worldwide, with direct observation and statistical analysis",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Lean Software Management: BBC Worldwide Case Study",
                    "url": "https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop",
                    "authors": "Peter J. Middleton et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which work suits agile less?": [
        {
            "area": "agile",
            "claimId": "agile-99",
            "claim": "Agile projects outperformed plan-driven ones on innovative software development, and plan-driven projects outperformed agile on routine development",
            "grade": "moderate",
            "boundary": "The same 332-member survey as agile-80",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Do Reflexive Software Development Teams Perform Better?",
                    "url": "https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop",
                    "authors": "Adarsh Kumar Kakar",
                    "year": 2017
                }
            ]
        }
    ],
    "Who did, in the two programmes?": [
        {
            "area": "agile",
            "claimId": "agile-131",
            "claim": "Large programmes move both from scheduled to unscheduled coordination meetings and back, initiated top-down and bottom-up, and enough scheduled meetings early are needed to build shared domain understanding",
            "grade": "moderate",
            "boundary": "Two large programmes, longitudinal",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "To schedule or not to schedule? An investigation of meetings as an inter-team coordination mechanism in largescale agile software development",
                    "url": "https://consensus.app/papers/details/6965a89ab7d45f5e8b3d3e589af7cbe7/?utm_source=claude_desktop",
                    "authors": "N. Moe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Who does poker help?": [
        {
            "area": "agile",
            "claimId": "agile-18",
            "claim": "Planning poker increased over-optimism among inexperienced estimators, while expert groups using it produced estimates closer to actual effort than the statistical combination of their individual estimates",
            "grade": "moderate",
            "boundary": "Expertise is the boundary. The expert half is corroborated by [55], [56], [57] and [58]; the over-optimism half is a student sample",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "On using planning poker for estimating user stories",
                    "url": "https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop",
                    "authors": "V. Mahnic et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Who gains?": [
        {
            "area": "agile",
            "claimId": "agile-126",
            "claim": "Flow efficiency improved by cutting the idle time a finished feature waits before production, which is where the deployment pipeline's waste sat",
            "grade": "moderate",
            "boundary": "Single descriptive case from version control and production logs",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Continuous, Lean, and Wasteless: Minimizing Lead Time from Development Done to Production Use",
                    "url": "https://consensus.app/papers/details/16d7d2f4d98d510d816501d0299fa927/?utm_source=claude_desktop",
                    "authors": "Timo Lehtonen et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Who is missing from the data?": [
        {
            "area": "agile",
            "claimId": "agile-57",
            "claim": "SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially in training, coaching and time for the framework to be absorbed",
            "grade": "moderate",
            "boundary": "The evidence comes from organisations that completed an adoption; those that abandoned one are represented in none of the three sources",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Issues in the Adoption of the Scaled Agile Framework",
                    "url": "https://consensus.app/papers/details/c95f0b7ce1c05fe5ab740d726cf8f3f5/?utm_source=claude_desktop",
                    "authors": "P. Ciancarini et al.",
                    "year": 2022
                },
                {
                    "n": 84,
                    "title": "Adopting SAFe to Scale Agile in a Globally Distributed Organization",
                    "url": "https://consensus.app/papers/details/d9a4f80675e958c79d4bfb7f9b996a0d/?utm_source=claude_desktop",
                    "authors": "M. Paasivaara",
                    "year": 2017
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
    "Why does it work for them?": [
        {
            "area": "agile",
            "claimId": "agile-18",
            "claim": "Planning poker increased over-optimism among inexperienced estimators, while expert groups using it produced estimates closer to actual effort than the statistical combination of their individual estimates",
            "grade": "moderate",
            "boundary": "Expertise is the boundary. The expert half is corroborated by [55], [56], [57] and [58]; the over-optimism half is a student sample",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "On using planning poker for estimating user stories",
                    "url": "https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop",
                    "authors": "V. Mahnic et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Why does that make sense?": [
        {
            "area": "agile",
            "claimId": "agile-106",
            "claim": "The same professional estimating the same task on two occasions differs by a mean of 71 percent, with a correlation of 0.7 between the pairs",
            "grade": "moderate",
            "boundary": "Seven experienced professionals, sixty tasks over three months, six estimated twice",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Inconsistency of expert judgment-based estimates of software development effort",
                    "url": "https://consensus.app/papers/details/c44021db2ccc5be3afb922f0fa8d2b5b/?utm_source=claude_desktop",
                    "authors": "Stein Grimstad et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Why does the ranking not work?": [
        {
            "area": "agile",
            "claimId": "agile-74",
            "claim": "In an experiment with 102 professional developers, relative estimates in story points were less accurate and took longer to produce than absolute estimates in hours, and relative effort was far from developer-independent",
            "grade": "moderate",
            "boundary": "Two experiments, five programming tasks in the second; extensive prior story-point experience did not change the result",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Relative estimates of software development effort: Are they more accurate or less time-consuming to produce than absolute estimates, and to what extent are they person-independent?",
                    "url": "https://consensus.app/papers/details/e0b5dbfce82f54b69f5e76b72d81eb3c/?utm_source=claude_desktop",
                    "authors": "M. Jørgensen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why is that plausible?": [
        {
            "area": "agile",
            "claimId": "agile-44",
            "claim": "Communication structure and software architecture are aligned in geographically distributed development, and integration is where that alignment breaks down first",
            "grade": "moderate",
            "boundary": "Strongest where distance is greatest. [98] found no significant difference between distributed and co-located agile teams on knowledge-management adoption, and low-distance distributed teams are reported to overcome the constraint",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Splitting the organization and integrating the code: Conway's law revisited",
                    "url": "https://consensus.app/papers/details/6727b172e142569bb27d25451df6d455/?utm_source=claude_desktop",
                    "authors": "J. Herbsleb et al.",
                    "year": 1999
                },
                {
                    "n": 51,
                    "title": "Empirical study of communication structures and barriers in geographically distributed teams",
                    "url": "https://consensus.app/papers/details/521bdec4a47c5718ba1fd9de6e29b8f1/?utm_source=claude_desktop",
                    "authors": "Muneera Bano et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Why is there no number?": [
        {
            "area": "agile",
            "claimId": "agile-36",
            "claim": "Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and is a named challenge when scaling it across sites",
            "grade": "strong",
            "boundary": "[71] shows why the limit is hard to set: flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit alone, so a single correct number does not exist to be found",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Scaling Kanban for Software Development in a Multisite Organization: Challenges and Potential Solutions",
                    "url": "https://consensus.app/papers/details/cb6a0cdc236c5e819713095e2932a635/?utm_source=claude_desktop",
                    "authors": "Nirnaya Tripathi et al.",
                    "year": 2015
                }
            ]
        }
    ],
};
