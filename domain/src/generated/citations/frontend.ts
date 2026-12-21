// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: frontend

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How closely did the lab and field values agree?": [
        {
            "area": "frontend",
            "claimId": "frontend-49",
            "claim": "Default Lighthouse lab loading metrics agree poorly with real-user field data: across 7,403 sites lab LCP correlated weakly with field LCP (rho 0.26), 85.6% of sites rated worse in the lab, and classification agreement did not exceed chance.",
            "grade": "moderate",
            "boundary": "One method-comparison study [64] of Turkish sites, published as a Zenodo report and not peer reviewed. Only CLS reached moderate agreement (kappa 0.33). It covers throttled default Lighthouse settings. It is a different finding from frontend-08 and frontend-29, which compare metrics with perception rather than lab with field.",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Lab or Field? AMethod-Comparison Study of Lighthouse and CrUXMeasurements on the Turkish Web",
                    "url": "https://consensus.app/papers/details/w:8e93afd2-bf2d-4a1b-9a3c-57cfce056504/?utm_source=claude_desktop",
                    "authors": "1st.com.tr Araştırma Birimi",
                    "year": 2026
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
    "How common were errors on the 1,000 most popular sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-130",
            "claim": "JavaScript errors are routine in production websites, including the most popular ones",
            "grade": "moderate",
            "boundary": "[169] found errors in their own resources on as many as 16% of the top 1,000 sites, and more on less popular sites. [168] found JavaScript errors in production web applications, falling into a small number of categories. Both are older measurements",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "Client-side monitoring techniques for web sites",
                    "url": "https://consensus.app/papers/details/w:ee318402-06d1-4633-b691-5d5fffe765f6/?utm_source=claude_desktop",
                    "authors": "Ricardo Ângelo Filipe and Filipe Araújo",
                    "year": 2016
                },
                {
                    "n": 168,
                    "title": "JavaScript Errors in the Wild: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:edccf83a-b48e-4076-9a7c-91e7f1021227/?utm_source=claude_desktop",
                    "authors": "Frolin S. Ocariza",
                    "year": 2011
                }
            ]
        }
    ],
    "How common were hard-coded values on framework-built sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-63",
            "claim": "Smell prevalence in framework-built sites depends on the smell: hard-coded property values appear on nearly every site, while embedded style rules vary widely between frameworks",
            "grade": "moderate",
            "boundary": "[27] collected several hundred sites from each of 19 frameworks. Hard-coded values ranged from 96.91% (Mojolicious) to 99.58% (Adobe Experience Manager) of sites. Embedded rules ranged from 39.5% (Google Web Toolkit) to 90.07% (Wordpress). [27] also reports [85] finding at least one CSS smell on 99.8% of 500 websites. Narrower than frontend-18, which records prevalence only",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "An Empirical Study of CSS Code Smells in Web Frameworks",
                    "url": "https://consensus.app/papers/details/71b16fb0e0f65162882243407831d549/?utm_source=claude_desktop",
                    "authors": "T. Bleisch",
                    "year": 2018
                },
                {
                    "n": 85,
                    "title": "Code smells in cascading style sheets : an empirical study and a predictive model",
                    "url": "https://consensus.app/papers/details/w:5fa3af8d-a606-4736-833c-5572e33921cc/?utm_source=claude_desktop",
                    "authors": "Golnaz Gharachorlu",
                    "year": 2014
                }
            ]
        }
    ],
    "How did those smells rank for fault hazard?": [
        {
            "area": "frontend",
            "claimId": "frontend-16",
            "claim": "Variable re-assignment and assignment inside conditional statements carry the highest fault hazard rates among JavaScript smells, and variable re-assignment is also the most prevalent",
            "grade": "moderate",
            "boundary": "Same two studies as `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An empirical study of code smells in JavaScript projects",
                    "url": "https://consensus.app/papers/details/cc9925adee105f39a3b5637431823ddf/?utm_source=claude_desktop",
                    "authors": "Amir Saboury et al.",
                    "year": 2017
                },
                {
                    "n": 26,
                    "title": "A large-scale empirical study of code smells in JavaScript projects",
                    "url": "https://consensus.app/papers/details/4b209234f93e5c55b886030882fcf729/?utm_source=claude_desktop",
                    "authors": "David Johannes et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many detected races were harmful across 26 sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-123",
            "claim": "Most event races that detectors find in web applications are benign, and harmful races are a small minority",
            "grade": "moderate",
            "boundary": "[159] found 19 harmful against 621 benign races on 26 sites, where harmful means a change to persistent browser or server state. [160] reports that race tools give many bogus or benign warnings. Harmful has a narrow definition in [159]",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "Detecting JavaScript races that matter",
                    "url": "https://consensus.app/papers/details/w:073d87ee-ce59-4be0-b07b-8e10abea90d3/?utm_source=claude_desktop",
                    "authors": "Erdal Mutlu",
                    "year": 2015
                },
                {
                    "n": 160,
                    "title": "RClassify: Classifying Race Conditions in Web Applications via Deterministic Replay",
                    "url": "https://consensus.app/papers/details/w:f46bf48d-3157-4c91-a4bc-b7fbab35d5d8/?utm_source=claude_desktop",
                    "authors": "Lu Zhang and Chao Wang",
                    "year": 2017
                }
            ]
        }
    ],
    "How many in the developer tools group finished every change?": [
        {
            "area": "frontend",
            "claimId": "frontend-73",
            "claim": "CSS is hard for novices because property names often do not reveal their visual effect, and browser developer tools alone leave most novice styling tasks unfinished",
            "grade": "moderate",
            "boundary": "[103] ran a between-subjects study with 40 participants: 7 of 20 developer-tools users finished all changes against 16 of 20 Stylette users, who were also 35% faster. Participants struggled most with properties such as border-radius and padding. Novice end users, not professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Stylette: Styling the Web with Natural Language",
                    "url": "https://consensus.app/papers/details/w:0f5316ae-4fee-4f24-a061-1bb4ba3d9577/?utm_source=claude_desktop",
                    "authors": "Tae Soo Kim",
                    "year": 2022
                }
            ]
        }
    ],
    "How much more did removing unused functions cut in studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-83",
            "claim": "Bundler tree shaking leaves a large share of unused library code in production bundles, because it must keep anything it cannot prove unreachable",
            "grade": "moderate",
            "boundary": "[116] removed unused foreign functions from already bundled code in 22 JavaScript applications for a further 26% average size reduction, up to 66%. [115] reduced bundled distributions by a further 37% on average. Both use dynamic analysis, which can remove code that a rare path needs, and [115] fetches such code on demand",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Stubbifier: debloating dynamic server-side JavaScript applications",
                    "url": "https://consensus.app/papers/details/w:04d44fed-22e4-422b-a45b-9f475949b923/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte",
                    "year": 2022
                },
                {
                    "n": 116,
                    "title": "Slimming javascript applications: An approach for removing unused functions from javascript libraries",
                    "url": "https://consensus.app/papers/details/w:5236fff7-e9f8-4ea2-9165-c5184ce5309e/?utm_source=claude_desktop",
                    "authors": "Herminio Vazquez",
                    "year": 2018
                }
            ]
        }
    ],
    "How much render-blocking CSS did top sites use before render?": [
        {
            "area": "frontend",
            "claimId": "frontend-62",
            "claim": "Most external CSS on popular sites loads as render-blocking, yet only about 15% of it is used before the page renders",
            "grade": "moderate",
            "boundary": "[86] analyzed the top 10,000 pages of the Tranco list: about 90% of externally loaded CSS is render-blocking, and on average about 15% of that CSS is used until page render. One crawl, one point in time. It measures use before first render, not use over the session",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "An In-Depth Analysis of Web Page Structure and Efficiency with Focus on Optimization Potential for Initial Page Load",
                    "url": "https://consensus.app/papers/details/w:3d89d7d2-2f0f-4aa2-b912-d6d0309d991e/?utm_source=claude_desktop",
                    "authors": "Lucas Vogel and Thomas Springer",
                    "year": 2022
                }
            ]
        }
    ],
    "In real CSS code bases, what share of declarations repeat?": [
        {
            "area": "frontend",
            "claimId": "frontend-59",
            "claim": "Duplication of style declarations is the normal state of real CSS code bases, with about two thirds of declarations repeated at least once",
            "grade": "moderate",
            "boundary": "[82] found duplication widely prevalent in 38 real web systems and 91 CSS files, and [27] reports from that study that an average of 66% of declarations repeat at least once. [83] reports an average of 68% duplication in a larger dataset. One research group. Prevalence only, no outcome such as defects or effort is measured",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Discovering refactoring opportunities in cascading style sheets",
                    "url": "https://consensus.app/papers/details/w:631dcb93-af7c-48e7-945a-f7724cb89497/?utm_source=claude_desktop",
                    "authors": "Davood Mazinanian",
                    "year": 2014
                },
                {
                    "n": 83,
                    "title": "Eliminating Code Duplication in Cascading Style Sheets",
                    "url": "https://consensus.app/papers/details/w:c4daaef6-0a03-4f8d-bbac-0636af808020/?utm_source=claude_desktop",
                    "authors": "Davood Mazinanian",
                    "year": 2017
                },
                {
                    "n": 27,
                    "title": "An Empirical Study of CSS Code Smells in Web Frameworks",
                    "url": "https://consensus.app/papers/details/71b16fb0e0f65162882243407831d549/?utm_source=claude_desktop",
                    "authors": "T. Bleisch",
                    "year": 2018
                }
            ]
        }
    ],
    "What did 20 popular repositories show about async anti-patterns?": [
        {
            "area": "frontend",
            "claimId": "frontend-125",
            "claim": "Anti-patterns in promise and async/await code are common in popular JavaScript projects, and most of them can be removed by refactoring",
            "grade": "moderate",
            "boundary": "[161] found 2.6K static anti-pattern instances in 20 popular repositories, and the majority of a checked subset could be refactored away. [162] found common promise anti-patterns in 12 applications. Both mainly study Node.js code, not browser code",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "DrAsync: identifying and visualizing anti-patterns in asynchronous JavaScript",
                    "url": "https://consensus.app/papers/details/w:9933cf69-551a-414a-9fd4-a2dd84b26ea8/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte",
                    "year": 2022
                },
                {
                    "n": 162,
                    "title": "Finding broken promises in asynchronous JavaScript programs",
                    "url": "https://consensus.app/papers/details/w:019b2bad-c122-46bf-8690-534b7951332c/?utm_source=claude_desktop",
                    "authors": "Saba Alimadadi",
                    "year": 2018
                }
            ]
        }
    ],
    "What did a dynamic analysis of real JavaScript find?": [
        {
            "area": "frontend",
            "claimId": "frontend-126",
            "claim": "Implicit type coercion is used constantly in real JavaScript and is almost always harmless: 80.42% of function executions perform a coercion and 98.85% of coercions are likely harmless",
            "grade": "moderate",
            "boundary": "One dynamic-analysis study [165] of hundreds of programs including real web applications. There were 269 coercions for each explicit conversion. Harmless was judged by the researchers. A small set of rare coercions was potentially harmful",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "The Good, the Bad, and the Ugly: An Empirical Study of Implicit Type Conversions in JavaScript",
                    "url": "https://consensus.app/papers/details/w:035e36bf-5c18-4ee4-8277-53b3081aefda/?utm_source=claude_desktop",
                    "authors": "Michael Pradel and Koushik Sen",
                    "year": 2015
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-132",
            "claim": "Implicit type coercion in JavaScript is error-prone and so is rarely used in real code",
            "grade": "folklore",
            "boundary": "Documented as common by [165], which states that it is common to assume coercions are error-prone and rarely used, and that type systems prohibit them on that basis. Contradicted by [165], where 80.42% of function executions perform a coercion and 98.85% of coercions are likely harmless. One source both documents and contradicts",
            "role": "distractor",
            "sources": [
                {
                    "n": 165,
                    "title": "The Good, the Bad, and the Ugly: An Empirical Study of Implicit Type Conversions in JavaScript",
                    "url": "https://consensus.app/papers/details/w:035e36bf-5c18-4ee4-8277-53b3081aefda/?utm_source=claude_desktop",
                    "authors": "Michael Pradel and Koushik Sen",
                    "year": 2015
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
    "What did load measurements of the two approaches find?": [
        {
            "area": "frontend",
            "claimId": "frontend-87",
            "claim": "Neither client-side nor server-side rendering wins on every load metric: server rendering gives faster interactivity and largest paint as content grows, while the difference is small on light pages",
            "grade": "moderate",
            "boundary": "[125] measured photo galleries over five data sizes: server rendering cut time to interactive by 62.3% and largest contentful paint by 58.7% on average, while client rendering had better first contentful paint and speed index for smaller datasets. [124] found no significant difference on pages with few elements. Lab tools on purpose-built apps, not field data",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Comparisons of Server-side Rendering and Client-side Rendering for Web Pages",
                    "url": "https://consensus.app/papers/details/w:5766d754-0514-4765-9044-691061b5444e/?utm_source=claude_desktop",
                    "authors": "Nordström",
                    "year": 2023
                },
                {
                    "n": 125,
                    "title": "Client-Side vs Server-Side Rendering: Impacts on Performance and User Experience in Web Applications",
                    "url": "https://consensus.app/papers/details/w:d575b705-de9c-4e52-bdbc-6b7af6f2cdc6/?utm_source=claude_desktop",
                    "authors": "Joey Clapton",
                    "year": 2025
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-93",
            "claim": "A single-page application with client-side rendering is faster than a server-rendered site",
            "grade": "folklore",
            "boundary": "Documented as common by [122], whose motivation states that client-side rendering makes software more fast and efficient, and by [130], whose introduction calls the multi-page model relatively slow against the single-page model. Contradicted by [122], where server rendering was faster on every load metric measured, [125], where server rendering cut time to interactive by 62.3% as data grew, and [123], where the pure single-page build fell short on initial load",
            "role": "distractor",
            "sources": [
                {
                    "n": 122,
                    "title": "Comparison between client-side and server-side rendering in the web development",
                    "url": "https://consensus.app/papers/details/w:9efca716-2164-40f0-a4e2-41a2fb548239/?utm_source=claude_desktop",
                    "authors": "Taufan Fadhilah Iskandar",
                    "year": 2020
                },
                {
                    "n": 130,
                    "title": "Web application performance analysis using Angular, React and Vue.js frameworks",
                    "url": "https://consensus.app/papers/details/w:09c8a048-47d2-4be4-bee9-26b40bddc562/?utm_source=claude_desktop",
                    "authors": "Konrad Bielak",
                    "year": 2022
                },
                {
                    "n": 125,
                    "title": "Client-Side vs Server-Side Rendering: Impacts on Performance and User Experience in Web Applications",
                    "url": "https://consensus.app/papers/details/w:d575b705-de9c-4e52-bdbc-6b7af6f2cdc6/?utm_source=claude_desktop",
                    "authors": "Joey Clapton",
                    "year": 2025
                },
                {
                    "n": 123,
                    "title": "Analysis and comparative study of architectural approaches to the development of single-page applications (SPA, SSR, SSG)",
                    "url": "https://consensus.app/papers/details/w:06473601-a766-4c24-a5cc-af30a377ab43/?utm_source=claude_desktop",
                    "authors": "Mihail Aleksandrovich Romanov",
                    "year": 2025
                }
            ]
        }
    ],
    "What did small usability studies find for nondisabled users?": [
        {
            "area": "frontend",
            "claimId": "frontend-24",
            "claim": "Accessible design measurably benefits users without disabilities, raising task completion rate, completion time and satisfaction",
            "grade": "moderate",
            "boundary": "One controlled usability study across two age groups and two devices, one psychophysiological study with 20 participants. The direction is consistent; the samples are small",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Effects of accessible website design on nondisabled users: age and device as moderating factors",
                    "url": "https://consensus.app/papers/details/9469a0145c44597ca771d1a81555fa24/?utm_source=claude_desktop",
                    "authors": "S. Schmutz et al.",
                    "year": 2018
                },
                {
                    "n": 38,
                    "title": "Impact of web accessibility on cognitive engagement in individuals without disabilities: Evidence from a psychophysiological study",
                    "url": "https://consensus.app/papers/details/c14d33682d845cca9cf5c62820449966/?utm_source=claude_desktop",
                    "authors": "Merve Ekin et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-44",
            "claim": "Accessibility work only benefits users with disabilities, and does nothing for, or even harms, the nondisabled majority of users.",
            "grade": "folklore",
            "boundary": "Documented as common by [60], which states that practitioners believe guidelines give no benefit or have negative effects for nondisabled users, and by [61], where 37.4% of 91 Turkish software professionals agreed that accessibility problems only affect disabled people and 54.4% agreed that accessibility mainly benefits blind users. Contradicted by [60], where 61 nondisabled participants on a high-accessibility site had better task completion time, completion rate and ratings than on low-accessibility versions. [58] found that over 300 people with an interest in accessibility think it applies to everyone, so the belief is weaker among specialists.",
            "role": "distractor",
            "sources": [
                {
                    "n": 60,
                    "title": "Implementing Recommendations From Web Accessibility Guidelines: Would They Also Provide Benefits to Nondisabled Users",
                    "url": "https://consensus.app/papers/details/w:27d8290b-e738-448f-8cc0-cec705f8a35d/?utm_source=claude_desktop",
                    "authors": "Sven Schmutz",
                    "year": 2016
                },
                {
                    "n": 61,
                    "title": "The Perception of Website Accessibility: A Survey of Turkish Software Professionals",
                    "url": "https://consensus.app/papers/details/w:876457fc-6b3a-4aa3-8ece-101180d17a16/?utm_source=claude_desktop",
                    "authors": "Pınar Onay Durdu and Zehra Altuntaş",
                    "year": 2020
                },
                {
                    "n": 58,
                    "title": "Exploring perceptions of web accessibility: a survey approach",
                    "url": "https://consensus.app/papers/details/w:e3a1b0cb-f84b-4cc5-b99b-cd95ae684350/?utm_source=claude_desktop",
                    "authors": "Yeliz Yeşilada",
                    "year": 2013
                }
            ]
        }
    ],
    "What did studies find about cross-browser differences?": [
        {
            "area": "frontend",
            "claimId": "frontend-66",
            "claim": "Cross-browser incompatibilities are prevalent in real web applications and range from cosmetic differences to failures that block access to functionality",
            "grade": "strong",
            "boundary": "Three studies by one group on real applications, [89] [90] [91], plus [93] at industry scale. [89] found 121 issues in nine real applications with 21 false positives. [93] evaluated 1,052 websites at Mozilla. The severity range is described, not quantified as a distribution",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "WEBDIFF: Automated identification of cross-browser issues in web applications",
                    "url": "https://consensus.app/papers/details/w:63c408e4-b8ed-4dc3-beec-e9c2ff116e4a/?utm_source=claude_desktop",
                    "authors": "Shauvik Roy Choudhary",
                    "year": 2010
                },
                {
                    "n": 90,
                    "title": "CrossCheck: Combining Crawling and Differencing to Better Detect Cross-browser Incompatibilities in Web Applications",
                    "url": "https://consensus.app/papers/details/w:64d46ad7-04c4-4f66-9d47-0ae398c036b9/?utm_source=claude_desktop",
                    "authors": "Shauvik Roy Choudhary",
                    "year": 2012
                },
                {
                    "n": 91,
                    "title": "X-PERT: Accurate identification of cross-browser issues in web applications",
                    "url": "https://consensus.app/papers/details/w:1e90e480-bfc7-49a2-95d5-a96cf613fb5f/?utm_source=claude_desktop",
                    "authors": "Shauvik Roy Choudhary",
                    "year": 2013
                },
                {
                    "n": 93,
                    "title": "XBIDetective: Leveraging Vision Language Models for Identifying Cross-Browser Visual Inconsistencies",
                    "url": "https://consensus.app/papers/details/w:2c698b18-174b-40c5-8d59-9f412ad20712/?utm_source=claude_desktop",
                    "authors": "Balreet Grewal",
                    "year": 2026
                }
            ]
        }
    ],
    "What do benchmark studies of Angular, React and Vue show?": [
        {
            "area": "frontend",
            "claimId": "frontend-90",
            "claim": "Benchmark rankings of Angular, React and Vue disagree from one study to the next, so no framework is reliably fastest",
            "grade": "moderate",
            "boundary": "[129] ranked Angular first and React last on table manipulation. [130] cites prior work finding React slightly faster than Vue. [127] found Angular used 21.66% less energy than React. [128] found Vue lowest in energy. Small purpose-built apps, different versions and workloads, which is the reason the rankings move",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Energy Consumption of Web Frontend Frameworks: An Empirical Comparison of Angular and React",
                    "url": "https://consensus.app/papers/details/w:66fd49d4-aa64-4c08-b6f3-a34b9b2b15a3/?utm_source=claude_desktop",
                    "authors": "Anas Shatnawi",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Environmental Impact Between Client-Side Rendering And Server-Side Rendering In Popular Front-end Frameworks : A comparative analysis",
                    "url": "https://consensus.app/papers/details/w:4dba099f-3e01-478d-bc29-c7790dc92084/?utm_source=claude_desktop",
                    "authors": "Finckelsen",
                    "year": 2025
                },
                {
                    "n": 129,
                    "title": "Performance analysis of web application client layer development tools us-ing Angular, React and Vue as examples",
                    "url": "https://consensus.app/papers/details/w:eb75613d-224a-4a92-b372-f60ac60553a7/?utm_source=claude_desktop",
                    "authors": "Damian Bogusz",
                    "year": 2024
                },
                {
                    "n": 130,
                    "title": "Web application performance analysis using Angular, React and Vue.js frameworks",
                    "url": "https://consensus.app/papers/details/w:09c8a048-47d2-4be4-bee9-26b40bddc562/?utm_source=claude_desktop",
                    "authors": "Konrad Bielak",
                    "year": 2022
                }
            ]
        }
    ],
    "What do large studies of deployed pages show about ARIA?": [
        {
            "area": "frontend",
            "claimId": "frontend-32",
            "claim": "Misused ARIA is among the most common accessibility defects, and the amount of ARIA on a page is not a sign that the page is accessible.",
            "grade": "moderate",
            "boundary": "In [43] about 24% of pages violated info-and-relationships, mainly through improper ARIA roles and properties. In [46] 45% of 106 deployed chatbots had missing semantic structure or ARIA role misuse. In [78] misused ARIA semantics was the top defect type across 126 components. In [44] the volume of ARIA had only a weak relationship (r=0.18) with the accessibility burden of 100 library sites. [44] and [78] are low-profile venues. None of these measures a page before and after ARIA was added.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "A large-scale web accessibility analysis considering technology adoption",
                    "url": "https://consensus.app/papers/details/w:e9802d72-609e-4874-a193-bfaf9b94b8ec/?utm_source=claude_desktop",
                    "authors": "Beatriz Martins and Carlos Duarte",
                    "year": 2023
                },
                {
                    "n": 44,
                    "title": "Feature Density and Digital Inclusion: An Accessibility Burden Analysis of Indian Academic Library Websites",
                    "url": "https://consensus.app/papers/details/w:fddf1e21-f67c-45b3-a1fc-ed19ba652c72/?utm_source=claude_desktop",
                    "authors": "Madhuri Kumari and Madhumita Parmar",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Multi-Tool Analysis of User Interface & Accessibility in Deployed Web-Based Chatbots",
                    "url": "https://consensus.app/papers/details/w:d0066adc-519c-4488-bb39-b0e853d77f68/?utm_source=claude_desktop",
                    "authors": "Mukesh Rajmohan",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                }
            ]
        }
    ],
    "What does such a fix often do at other widths?": [
        {
            "area": "frontend",
            "claimId": "frontend-69",
            "claim": "A CSS change that fixes layout at one viewport width often regresses layout at other widths, and automated comparison of responsive layouts finds more of these regressions than manual checks",
            "grade": "moderate",
            "boundary": "[95] used 15 real responsive pages with injected mutations as a stand-in for developer changes: the automated approach detected 12.5% more injected changes than manual and 18.75% more than automated baselines. [96] found 91% of inserted faults on 5 sites. Injected faults, not observed developer changes",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Automatically identifying potential regressions in the layout of responsive web pages",
                    "url": "https://consensus.app/papers/details/w:8e57d36d-30ff-4148-9937-9ae55d6d14da/?utm_source=claude_desktop",
                    "authors": "Thomas A. Walsh",
                    "year": 2020
                },
                {
                    "n": 96,
                    "title": "Automatic Detection of Potential Layout Faults Following Changes to Responsive Web Pages (N)",
                    "url": "https://consensus.app/papers/details/w:bfbe8a0e-9466-433b-a124-f5896af10d1c/?utm_source=claude_desktop",
                    "authors": "Thomas A. Walsh",
                    "year": 2015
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
    "What is the main bottleneck of mobile page loads?": [
        {
            "area": "frontend",
            "claimId": "frontend-97",
            "claim": "On mobile devices, computation on the device is the main bottleneck of page load, while on desktop the network is the main bottleneck",
            "grade": "strong",
            "boundary": "[150] compared mobile and desktop loads of the same pages directly. [152] found that compute time grows faster than network time on slow CPUs. [77] used real-user data and found that device generation changes page load time more than network type. Three independent groups. The studies date from 2016 to 2018",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "An In-depth Study of Mobile Browser Performance",
                    "url": "https://consensus.app/papers/details/w:cda0eb83-bf0f-4e12-8f01-233717baba7f/?utm_source=claude_desktop",
                    "authors": "Javad Nejati and Aruna Balasubramanian",
                    "year": 2016
                },
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 77,
                    "title": "What slows you down? Your network or your device?",
                    "url": "https://consensus.app/papers/details/w:102382b0-8b22-4925-9946-e2b517828466/?utm_source=claude_desktop",
                    "authors": "Moritz Steiner and Ruomei Gao",
                    "year": 2016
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
    "What share of internationalized pages had translation layout failures?": [
        {
            "area": "frontend",
            "claimId": "frontend-71",
            "claim": "Internationalization presentation failures caused by translated text expanding or contracting occur on most internationalized web pages",
            "grade": "moderate",
            "boundary": "[98] analyzed 449 real internationalized pages and found such failures frequent and wide-ranging in severity. [99] reports from that study an occurrence in over 75% of internationalized pages. [104] detected them across 54 web applications. One research group",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "An Empirical Study of Internationalization Failures in the Web",
                    "url": "https://consensus.app/papers/details/w:97f20ead-ff05-477a-9a94-e09754935dba/?utm_source=claude_desktop",
                    "authors": "Abdulmajeed Alameer and William G. J. Halfond",
                    "year": 2016
                },
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 104,
                    "title": "Detecting and Localizing Internationalization Presentation Failures in Web Applications",
                    "url": "https://consensus.app/papers/details/w:925355c1-e24c-4fa2-9b08-6cdf782029e7/?utm_source=claude_desktop",
                    "authors": "Abdulmajeed Alameer",
                    "year": 2016
                }
            ]
        }
    ],
    "What share of layout failures did manual spot checks miss?": [
        {
            "area": "frontend",
            "claimId": "frontend-68",
            "claim": "Responsive layout failures are common in live production pages, and manual spot-checking at popular viewport widths misses a substantial share of them",
            "grade": "moderate",
            "boundary": "[94] found failures in 16 of 26 real production pages, 33 distinct failures in total, and found that manual spot-checking with available tools missed between 19% and 34% of them. One research group, small sample of pages",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Automated layout failure detection for responsive web pages without an explicit oracle",
                    "url": "https://consensus.app/papers/details/w:af39e9b4-ce3a-4d27-a29a-141bdc2b5896/?utm_source=claude_desktop",
                    "authors": "Thomas A. Walsh",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of measured websites called eval?": [
        {
            "area": "frontend",
            "claimId": "frontend-129",
            "claim": "Dynamic code generation is common on real websites: more than 44.4% of measured sites call eval, and document.write and innerHTML are used more than DOM methods to generate scripts",
            "grade": "moderate",
            "boundary": "[163] measured 6,805 sites. [164] recorded 550,358 eval calls on more than 10,000 sites. Both are older measurements. The security effect of these practices belongs to the security ledger",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "A measurement study of insecure javascript practices on the web",
                    "url": "https://consensus.app/papers/details/w:fb76a1ba-8c98-4e44-83a9-433c9374ff90/?utm_source=claude_desktop",
                    "authors": "Chuan Yue and Haining Wang",
                    "year": 2013
                },
                {
                    "n": 164,
                    "title": "The Eval That Men Do",
                    "url": "https://consensus.app/papers/details/w:b93607c7-14ac-403a-b9fe-9947c316a805/?utm_source=claude_desktop",
                    "authors": "Gregor Richards",
                    "year": 2011
                }
            ]
        }
    ],
    "What share of npm dependents met breaking non-major updates?": [
        {
            "area": "frontend",
            "claimId": "frontend-85",
            "claim": "Breaking changes from dependency updates reach a meaningful share of npm clients, about 12% of dependent packages and 14% of their releases",
            "grade": "moderate",
            "boundary": "[118] measured manifesting breaking changes during non-major updates in npm projects on GitHub. Clients recovered by themselves in half of the cases, most often by upgrading or downgrading the provider. Build breakages only. Silent behavior changes are not counted",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "I Depended on You and You Broke Me: An Empirical Study of Manifesting Breaking Changes in Client Packages",
                    "url": "https://consensus.app/papers/details/w:c55c2407-c46d-4c5c-9469-32eb5f043b2a/?utm_source=claude_desktop",
                    "authors": "Daniel Venturini",
                    "year": 2023
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-94",
            "claim": "A minor or patch release of a dependency is backward compatible, so automatic non-major updates are safe",
            "grade": "folklore",
            "boundary": "Documented as common by [118], which records that developers often configure package managers to update automatically on each new release, and cites maintainers interviewed on the importance of semantic versioning. Contradicted by [118], where 44% of manifesting breaking changes arrived in minor and patch releases, [120], where almost half of client-impacting breaking changes in Maven came in non-major updates, [132], where most behavioral breaking changes came in non-major updates, and [121], which names the failure of semantic versioning as a trust mechanism as an open challenge",
            "role": "distractor",
            "sources": [
                {
                    "n": 118,
                    "title": "I Depended on You and You Broke Me: An Empirical Study of Manifesting Breaking Changes in Client Packages",
                    "url": "https://consensus.app/papers/details/w:c55c2407-c46d-4c5c-9469-32eb5f043b2a/?utm_source=claude_desktop",
                    "authors": "Daniel Venturini",
                    "year": 2023
                },
                {
                    "n": 120,
                    "title": "Understanding Breaking Changes in the Wild",
                    "url": "https://consensus.app/papers/details/w:e91bd963-8c68-40e7-9623-b8a49a911221/?utm_source=claude_desktop",
                    "authors": "Dhanushka Jayasuriya",
                    "year": 2023
                },
                {
                    "n": 132,
                    "title": "Understanding the Impact of APIs Behavioral Breaking Changes on Client Applications",
                    "url": "https://consensus.app/papers/details/w:fa284320-b2fa-4960-84da-9a6a7ee015bf/?utm_source=claude_desktop",
                    "authors": "Dhanushka Jayasuriya",
                    "year": 2024
                },
                {
                    "n": 121,
                    "title": "Breaking Changes in Software Ecosystems: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/w:ece8cf7a-1f13-4fe7-b5b8-1d337d90edb2/?utm_source=claude_desktop",
                    "authors": "Juntao Chen",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of public JavaScript bugs did TypeScript 2.0 detect?": [
        {
            "area": "frontend",
            "claimId": "frontend-119",
            "claim": "Static type checkers find a real but minor share of shipped JavaScript bugs: Flow 0.30 and TypeScript 2.0 each detected 15% of a sample of public bugs",
            "grade": "moderate",
            "boundary": "One study [137]. The authors state that public bugs survived testing and review, so the figure understates detection during private development. It does not measure other benefits of types",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "To Type or Not to Type: Quantifying Detectable Bugs in JavaScript",
                    "url": "https://consensus.app/papers/details/w:a0bc791f-4f40-4c05-8c73-c17fcbd6975f/?utm_source=claude_desktop",
                    "authors": "Zheng Gao",
                    "year": 2017
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-131",
            "claim": "Adopting TypeScript removes most bugs from a JavaScript codebase",
            "grade": "folklore",
            "boundary": "Documented as common by [139], which describes the perceived positive influence of TypeScript on bugs and reports its bug result as contrary to expectations. Contradicted by [137], where type checkers caught 15% of public bugs, by [139], where TypeScript projects were not less bug prone, and by [138], where TypeScript bugs are mostly tooling, configuration, API misuse and async faults",
            "role": "distractor",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                },
                {
                    "n": 137,
                    "title": "To Type or Not to Type: Quantifying Detectable Bugs in JavaScript",
                    "url": "https://consensus.app/papers/details/w:a0bc791f-4f40-4c05-8c73-c17fcbd6975f/?utm_source=claude_desktop",
                    "authors": "Zheng Gao",
                    "year": 2017
                },
                {
                    "n": 138,
                    "title": "From Logic to Toolchains: An Empirical Study of Bugs in the TypeScript Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a5770342-f71a-4682-9cf9-85725224345f/?utm_source=claude_desktop",
                    "authors": "TianYi Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the faults involved the DOM?": [
        {
            "area": "frontend",
            "claimId": "frontend-116",
            "claim": "Most client-side JavaScript faults are DOM-related, caused by faulty interaction between the JavaScript code and the DOM",
            "grade": "moderate",
            "boundary": "65% of 317 bug reports in [135] and 68% of 502 bug reports from 19 repositories in [136]. The second study extends the first and comes from the same group. Data predates modern frameworks",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "An Empirical Study of Client-Side JavaScript Bugs",
                    "url": "https://consensus.app/papers/details/w:13e97c57-adba-4f95-b90c-1e60994ba0f9/?utm_source=claude_desktop",
                    "authors": "Frolin S. Ocariza",
                    "year": 2013
                },
                {
                    "n": 136,
                    "title": "A Study of Causes and Consequences of Client-Side JavaScript Bugs",
                    "url": "https://consensus.app/papers/details/w:18f1850e-becc-4a6b-8a9a-ea0d83a105d4/?utm_source=claude_desktop",
                    "authors": "Frolin S. Ocariza",
                    "year": 2016
                }
            ]
        }
    ],
    "What share of the pages had no detected errors?": [
        {
            "area": "frontend",
            "claimId": "frontend-30",
            "claim": "An automated scan of nearly three million web pages found an average of 30 accessibility errors per page, with only 0.5% of pages free of detected errors and 63% carrying at least 10.",
            "grade": "moderate",
            "boundary": "One very large cross-sectional study from 2021 data [43], using one ACT-rules tool. The authors note that WebAIM reported 51.4 errors per page with a different tool, so the count is tool-dependent but the shape matches. Automated detection only, so the real figure is worse. It does not measure user impact.",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "A large-scale web accessibility analysis considering technology adoption",
                    "url": "https://consensus.app/papers/details/w:e9802d72-609e-4874-a193-bfaf9b94b8ec/?utm_source=claude_desktop",
                    "authors": "Beatriz Martins and Carlos Duarte",
                    "year": 2023
                }
            ]
        }
    ],
    "What size reduction did such refactoring give in studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-60",
            "claim": "Presentation-preserving refactoring of existing CSS gives only a modest size reduction, in the order of 8% per file",
            "grade": "moderate",
            "boundary": "[27] reports an average 8% file-size reduction from the refactorings of [82] on 38 web applications, and an average 7.75% reduction, maximum 17.83%, from a separate redundant-rule removal tool on single CSS files. Size only. It does not measure maintainability or load time. The second figure is reported second-hand in [27]",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Discovering refactoring opportunities in cascading style sheets",
                    "url": "https://consensus.app/papers/details/w:631dcb93-af7c-48e7-945a-f7724cb89497/?utm_source=claude_desktop",
                    "authors": "Davood Mazinanian",
                    "year": 2014
                },
                {
                    "n": 27,
                    "title": "An Empirical Study of CSS Code Smells in Web Frameworks",
                    "url": "https://consensus.app/papers/details/71b16fb0e0f65162882243407831d549/?utm_source=claude_desktop",
                    "authors": "T. Bleisch",
                    "year": 2018
                }
            ]
        }
    ],
    "What took most of the compute time in measured loads?": [
        {
            "area": "frontend",
            "claimId": "frontend-98",
            "claim": "On mobile page loads, script execution takes 51% to 60% of compute time, while layout and painting take only about 4% of compute time on the critical path",
            "grade": "moderate",
            "boundary": "One study [152], Android devices at several CPU clock speeds. News and sports pages, which have the most script, slowed about 6 times. It does not measure interaction after load",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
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
                    "authors": "Oliver Viljamaa et al."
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
    "What was the top cause of 98 fixed JavaScript performance issues?": [
        {
            "area": "frontend",
            "claimId": "frontend-95",
            "claim": "Inefficient use of APIs is the most common root cause of fixed JavaScript performance issues, and most of these issues are fixed by changes to only a few lines of code",
            "grade": "moderate",
            "boundary": "[133] studied 98 fixed issues in 16 client-side and server-side projects and found eight root causes. [170] found recurring fix patterns in 37 real fixes from eleven projects. Same research group. Not limited to browser code",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Performance issues and optimizations in JavaScript: an empirical study",
                    "url": "https://consensus.app/papers/details/w:5aca84a4-7bb3-4990-b150-406e2d34a2b2/?utm_source=claude_desktop",
                    "authors": "Marija Selakovic and Michael Pradel",
                    "year": 2016
                },
                {
                    "n": 170,
                    "title": "Automatically fixing real-world JavaScript performance bugs",
                    "url": "https://consensus.app/papers/details/w:e7a449bc-6abe-43d4-a95b-db258e7e2f3c/?utm_source=claude_desktop",
                    "authors": "Marija Selakovic and Michael Pradel",
                    "year": 2015
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-114",
            "claim": "Rewriting JavaScript syntax with known performance tricks makes code reliably faster",
            "grade": "folklore",
            "boundary": "Documented as common by [134], a preprint that tested 85 recurring JavaScript performance claims. Contradicted by [134], where the large differences came from workload size and data representation rather than syntax, and effects below 5% were inconclusive, and by [133], where only 42.68% of real optimizations helped consistently across engines",
            "role": "distractor",
            "sources": [
                {
                    "n": 134,
                    "title": "JavaScript Performance Myths at Scale: Empirical Boundaries Across 85 Claims and 224 Conditions",
                    "url": "https://consensus.app/papers/details/w:326eaf5e-49fc-42e7-a511-cc649f0520be/?utm_source=claude_desktop",
                    "authors": "Andrei P",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Performance issues and optimizations in JavaScript: an empirical study",
                    "url": "https://consensus.app/papers/details/w:5aca84a4-7bb3-4990-b150-406e2d34a2b2/?utm_source=claude_desktop",
                    "authors": "Marija Selakovic and Michael Pradel",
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
        },
        {
            "area": "frontend",
            "claimId": "frontend-12",
            "claim": "Users tolerate approximately two seconds of waiting for information retrieval",
            "grade": "contested",
            "boundary": "[19] reports about two seconds. [1] ran 0 to 12 second delays and found the decline in performance and behavioural intentions flattens around four seconds, and attitudes around eight; [39] found users only reliably notice the difference at five. The two-second figure is the best known and the least supported of the three",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Towards Automated Web Accessibility Evaluation: A Comparative Study",
                    "url": "https://consensus.app/papers/details/50bea2267aff554191f2c2b6f82bc738/?utm_source=claude_desktop",
                    "authors": "Siddikjon Gaibullojonovich Abduganiev",
                    "year": 2017
                },
                {
                    "n": 19,
                    "title": "A study on tolerable waiting time: how long are Web users willing to wait?",
                    "url": "https://consensus.app/papers/details/77da12fdabc751c1a8ad66483781d102/?utm_source=claude_desktop",
                    "authors": "F. Nah",
                    "year": 2004
                },
                {
                    "n": 39,
                    "title": "User Preference and Search Engine Latency",
                    "url": "https://consensus.app/papers/details/56d55f9cf3885e65a2fac01bdd97e94c/?utm_source=claude_desktop",
                    "authors": "J. Brutlag et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Which level did most of those scanned sites fail?": [
        {
            "area": "frontend",
            "claimId": "frontend-06",
            "claim": "Most real-world sites scanned in the literature fail WCAG Level A, so failing AA is the normal case rather than the exception",
            "grade": "moderate",
            "boundary": "Systematic review plus one large scan; both skew toward educational and government sites, which are the sectors under legal obligation and so probably better than average",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Empirical Studies on Web Accessibility of Educational Websites: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/2055e435fd3c5640ad6d2ba090f7fe7f/?utm_source=claude_desktop",
                    "authors": "Milton Campoverde-Molina et al.",
                    "year": 2020
                },
                {
                    "n": 4,
                    "title": "Web accessibility of university websites in China: An empirical study",
                    "url": "https://consensus.app/papers/details/4dfc85b6fa2151318f91cee48adecd2f/?utm_source=claude_desktop",
                    "authors": "Hao Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which property predicted load behavior best?": [
        {
            "area": "frontend",
            "claimId": "frontend-47",
            "claim": "The number of objects on a page remains the strongest predictor of its load behavior, ahead of total bytes and number of origins, although these correlations have weakened since 2011.",
            "grade": "moderate",
            "boundary": "One large measurement study [71]. It does not test whether reducing objects changes load time on a given site.",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Fresh Look at Website Complexity",
                    "url": "https://consensus.app/papers/details/w:1c2c439c-dc7d-4753-9b78-9a19fb9190e0/?utm_source=claude_desktop",
                    "authors": "Adrian Kunz",
                    "year": 2026
                }
            ]
        }
    ],
};
