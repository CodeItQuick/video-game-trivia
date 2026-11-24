// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: frontend

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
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
};
