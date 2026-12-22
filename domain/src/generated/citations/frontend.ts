// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: frontend

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many eval calls did it record?": [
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
    "About how many experiments were those page speed lessons drawn from?": [
        {
            "area": "frontend",
            "claimId": "frontend-27",
            "claim": "Speed does not matter uniformly across a page: which region of the page is slow changes the size of the effect",
            "grade": "moderate",
            "boundary": "Rule of thumb generalised from thousands of controlled experiments at several large properties; the authors state these are not provably correct and known exceptions exist",
            "role": "key",
            "sources": [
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
    "About how many initialization races did they find on those 100 sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-124",
            "claim": "Harmful event races still occur on many widely used websites, especially during page initialization and around AJAX responses",
            "grade": "moderate",
            "boundary": "[157] found 1085 initialization races on 100 sites, and of 218 checked by hand, 111 caused uncaught exceptions and at least 47 affected functionality. [158] found harmful AJAX races in 12 of 20 pages. Same research group. Read with the benign majority in the row above",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 158,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                }
            ]
        }
    ],
    "About how much of that compute did layout and painting take?": [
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
    "At which stage were shoppers most sensitive to slowdown?": [
        {
            "area": "frontend",
            "claimId": "frontend-26",
            "claim": "Sensitivity to slowdown varies across a single session, and is highest at the checkout stage",
            "grade": "moderate",
            "boundary": "One online retailer, observational",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Need for Speed: The Impact of In-Process Delays on Customer Behavior in Online Retail",
                    "url": "https://consensus.app/papers/details/05bb8ce52f185cd58e2f8e933fe956ac/?utm_source=claude_desktop",
                    "authors": "Santiago Gallino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "At worst, how much of npm can one removal affect?": [
        {
            "area": "frontend",
            "claimId": "frontend-76",
            "claim": "Trivial packages are not trivial in effect: they sit in central project files, and removing a single one can affect about 29% of the npm ecosystem",
            "grade": "moderate",
            "boundary": "[108] mined JavaScript projects and found a high share of external API calls in central files go to trivial packages. The 29% figure is a worst case for some packages, not the average",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "Besides code quality, which outcome got worse with more any use?": [
        {
            "area": "frontend",
            "claimId": "frontend-121",
            "claim": "In TypeScript applications, more use of the any type correlates with worse code quality, understandability and bug resolution time, but the correlations are small and not with bug proneness",
            "grade": "moderate",
            "boundary": "One study [139]. Spearman's rho was between 0.17 and 0.26",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                }
            ]
        }
    ],
    "Beyond about how many seconds did the attitude decline flatten?": [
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
    "By how much did automated tools under-detect the defects at most?": [
        {
            "area": "frontend",
            "claimId": "frontend-43",
            "claim": "Complex interactive components carry most screen reader defects, and static scanners miss runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated.",
            "grade": "moderate",
            "boundary": "[78] tested 126 components across browser and screen reader pairs: 84.38% of complex interactive components had defects, and automated tools under-detected by up to 58.21%. [48] simulated NVDA navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. [80] reached 69.2% coverage of expert-found errors on 14 mobile screens, against 31.3% for a widely used rule-based checker. [78] is a low-profile venue.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Automated Detection of Web Application Navigation Barriers for Screen Reader Users",
                    "url": "https://consensus.app/papers/details/w:a6948773-aaa4-41e5-bb43-af2a5f8ff073/?utm_source=claude_desktop",
                    "authors": "Shubhi Jain",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "ScreenAudit: Detecting Screen Reader Accessibility Errors in Mobile Apps Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:5e3c9917-5eed-40f8-9239-4ad4036b495d/?utm_source=claude_desktop",
                    "authors": "Mingyuan Zhong",
                    "year": 2025
                }
            ]
        }
    ],
    "By how much did the growing pages grow, at the median?": [
        {
            "area": "frontend",
            "claimId": "frontend-48",
            "claim": "Most JavaScript-heavy pages grow after their scripts execute, 77.2% of them with a median increase of 31.9%, so the delivered HTML understates what the browser finally builds.",
            "grade": "moderate",
            "boundary": "One large measurement study [71]. The same study found minification still gives limited benefit for many sites. It does not measure user-perceived effects.",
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
    "By how much has median desktop page weight grown since 2010?": [
        {
            "area": "frontend",
            "claimId": "frontend-58",
            "claim": "Page weight keeps growing over time, and desktop pages grew faster than their mobile versions.",
            "grade": "moderate",
            "boundary": "[72] cites HTTP Archive data that desktop pages grew 525% since 2010 to a median of 2,900 KB, and its own case study found images at 50% to 65% of page size. [73] measured two years of desktop and mobile pages and found initial page view sizes and object counts grew faster for desktop. [72] is a single-site case study plus a secondary figure. [73] dates from 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Wasteback Machine: a method for quantitative measurement of the archived web",
                    "url": "https://consensus.app/papers/details/w:ddcc4427-90b5-4518-bdea-cafe15cbd69f/?utm_source=claude_desktop",
                    "authors": "David Mahoney",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Desktop and mobile web page comparison: characteristics, trends, and implications",
                    "url": "https://consensus.app/papers/details/w:a8f3ac29-3379-41aa-9399-34019989c0e5/?utm_source=claude_desktop",
                    "authors": "Troy A. Johnson and Patrick Seeling",
                    "year": 2014
                }
            ]
        }
    ],
    "Did Google's thresholds show up in the user ratings?": [
        {
            "area": "frontend",
            "claimId": "frontend-50",
            "claim": "In controlled crowdsourcing studies, Core Web Vitals predicted users' web quality of experience less well than page load time and Speed Index did, and Google's poor, moderate and good thresholds did not show in user ratings.",
            "grade": "moderate",
            "boundary": "One study [65] with Lighthouse measurements on the top 50 Tranco pages plus crowdsourced ratings on three custom pages. The authors note that Google's work used field engagement, a different outcome, which can explain the gap. FID has since been replaced by INP, which this study did not test.",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "A Vital Improvement? Relating Google's Core Web Vitals to Actual Web QoE",
                    "url": "https://consensus.app/papers/details/w:3f3ee4fd-9779-4f63-97e8-b632f0cd3be3/?utm_source=claude_desktop",
                    "authors": "Nikolas Wehner",
                    "year": 2022
                }
            ]
        }
    ],
    "For which waits did interactive loading screens help most?": [
        {
            "area": "frontend",
            "claimId": "frontend-56",
            "claim": "A blank screen during loading is perceived as the slowest wait, and animated or interactive loading feedback makes the same wait feel shorter, with the largest gain for long waits.",
            "grade": "moderate",
            "boundary": "[70] showed 21 participants six techniques at a fixed 5 seconds: 52.4% rated the blank page slow or very slow. [68] found interactive loading screens shortened perceived time against passive ones, most for long waits. [67] found pages with no animation rated lower than pages with animation, in 60 participants. All are small experiments. This narrows frontend-13 to the choice of loading indicator.",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Improving perceived performance of loading screens through animation",
                    "url": "https://consensus.app/papers/details/w:15cee30f-d725-47d7-bee3-9d8a3afb2d65/?utm_source=claude_desktop",
                    "authors": "Samantha Persson",
                    "year": 2019
                },
                {
                    "n": 68,
                    "title": "The effects of mobile applications’ passive and interactive loading screen types on waiting experience",
                    "url": "https://consensus.app/papers/details/w:f6fd7a95-1103-42d3-a081-c7212311b218/?utm_source=claude_desktop",
                    "authors": "Anping Cheng",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "A Percepção do Tempo de Espera em Aplicações Digitais: Um Estudo Comparativo de Estratégias de Carregamento",
                    "url": "https://consensus.app/papers/details/w:d77ad34b-e223-4760-967e-d3e34b3ef438/?utm_source=claude_desktop",
                    "authors": "André Roberto Simões F. Costa and Felipe de Castro Belém",
                    "year": 2025
                }
            ]
        }
    ],
    "How broad is the research base behind those studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-108",
            "claim": "WebAssembly programs use significantly more memory than their JavaScript equivalents",
            "grade": "moderate",
            "boundary": "[142] and [143], one research group, several benchmark sets and browsers. No contradicting study was returned",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                }
            ]
        }
    ],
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
    "How common was undoing style on 41 well-known sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-64",
            "claim": "Undoing style, where a property is set, overridden and set back, is common in real CSS, at about one detection for every four style rules",
            "grade": "moderate",
            "boundary": "[27] reports a study of 41 well-known websites that found the ratio of undoing-style detections to style rules at 25%, with 2060 occurrences on average per site. Second-hand report in a thesis. The original paper was not returned by a search",
            "role": "key",
            "sources": [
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
    "How common were CSS smells on framework-built sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-18",
            "claim": "CSS code smells such as duplicated rules and hard-coded values are highly prevalent even in sites built with established web frameworks",
            "grade": "moderate",
            "boundary": "One thesis and one detector paper; prevalence only, no outcome measured",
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
                    "n": 31,
                    "title": "JSNOSE: Detecting JavaScript Code Smells",
                    "url": "https://consensus.app/papers/details/e68e4b25b1e25a6cb130cacc60c672db/?utm_source=claude_desktop",
                    "authors": "Amin Milani Fard et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-74",
            "claim": "The CSS that frameworks and preprocessors generate does not need to meet quality standards, because only the source that developers edit is maintained",
            "grade": "folklore",
            "boundary": "Documented as common by [27], which names this as the likely prevailing school of thought behind smells in generated CSS. Contradicted by [27], where smells appear on most sites across all 19 frameworks studied, often in the nineties as a percentage, and by [85], where 99.8% of 500 websites contained at least one CSS smell. The served CSS is what the browser and the next maintainer receive",
            "role": "distractor",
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
    "How current are those production error measurements?": [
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
    "How did any usage correlate with bug proneness?": [
        {
            "area": "frontend",
            "claimId": "frontend-121",
            "claim": "In TypeScript applications, more use of the any type correlates with worse code quality, understandability and bug resolution time, but the correlations are small and not with bug proneness",
            "grade": "moderate",
            "boundary": "One study [139]. Spearman's rho was between 0.17 and 0.26",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                }
            ]
        }
    ],
    "How did automated layout comparison do against manual checks?": [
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
    "How did CDN URLs compare on known vulnerable versions?": [
        {
            "area": "frontend",
            "claimId": "frontend-81",
            "claim": "Packages compiled into a bundle are updated faster than the same packages included from a public CDN",
            "grade": "moderate",
            "boundary": "[111] crawled the Tranco top 100,000 and found bundled packages updated significantly faster longitudinally, with CDN URLs 7 to 10 times more likely to include a known vulnerable version. The authors caution that a few large vendors drive much of the timely updating",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "How did clients most often recover by themselves?": [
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
        }
    ],
    "How did Core Web Vitals predict ratings against Speed Index?": [
        {
            "area": "frontend",
            "claimId": "frontend-50",
            "claim": "In controlled crowdsourcing studies, Core Web Vitals predicted users' web quality of experience less well than page load time and Speed Index did, and Google's poor, moderate and good thresholds did not show in user ratings.",
            "grade": "moderate",
            "boundary": "One study [65] with Lighthouse measurements on the top 50 Tranco pages plus crowdsourced ratings on three custom pages. The authors note that Google's work used field engagement, a different outcome, which can explain the gap. FID has since been replaced by INP, which this study did not test.",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "A Vital Improvement? Relating Google's Core Web Vitals to Actual Web QoE",
                    "url": "https://consensus.app/papers/details/w:3f3ee4fd-9779-4f63-97e8-b632f0cd3be3/?utm_source=claude_desktop",
                    "authors": "Nikolas Wehner",
                    "year": 2022
                }
            ]
        }
    ],
    "How did implicit conversions compare in number with explicit ones?": [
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
    "How did in-browser inference compare with native inference?": [
        {
            "area": "frontend",
            "claimId": "frontend-112",
            "claim": "Heavy computation in the browser slows the user interface: in-browser deep learning inference ran 16.9 times slower than native on PC CPUs and increased GUI rendering time by 67.2%",
            "grade": "moderate",
            "boundary": "One large measurement study [149], 9 models, 50 PC devices and 20 mobile devices. It covers deep learning inference only",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Anatomizing Deep Learning Inference in Web Browsers",
                    "url": "https://consensus.app/papers/details/w:1ea9adf2-e498-4d8c-a2f0-dbbd5109d410/?utm_source=claude_desktop",
                    "authors": "Qipeng Wang",
                    "year": 2025
                }
            ]
        }
    ],
    "How did it do against those older tools?": [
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
    "How did its authors rate the generality of their findings?": [
        {
            "area": "frontend",
            "claimId": "frontend-91",
            "claim": "Developers choose a front-end framework mainly on popularity and learnability, and migrating between frameworks takes at least as long as the project spent on the old one",
            "grade": "moderate",
            "boundary": "[131] surveyed 49 developers: one in four planned to migrate, and in all migrating projects studied the migration time was greater than or equal to the time spent on the old framework. Small sample, the authors state the findings are not fully generalizable",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "On the (un‐)adoption of JavaScript front‐end frameworks",
                    "url": "https://consensus.app/papers/details/w:ec67a099-8af3-4cf7-8e73-514ce39eb35a/?utm_source=claude_desktop",
                    "authors": "Fábio Ferreira",
                    "year": 2021
                }
            ]
        }
    ],
    "How did npm compare with PyPI on trivial packages?": [
        {
            "area": "frontend",
            "claimId": "frontend-75",
            "claim": "Trivial packages that implement only a few lines of code are common in npm, about one package in six",
            "grade": "moderate",
            "boundary": "[105] mined more than 230,000 npm packages: 16.8% are trivial and their use is increasing. [106] extended this to more than 500,000 packages, 16.0% in npm against 10.5% in PyPI. [108] confirms 16.8% in the dependency network. One research group, one definition of trivial",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "How did one study describe a user's experience of waiting?": [
        {
            "area": "frontend",
            "claimId": "frontend-10",
            "claim": "A user's experience is a series of waiting times across a session rather than one page load, and the interactive-load-time curve deviates from the page-load-time curve",
            "grade": "moderate",
            "boundary": "Single study; consistent with the checkout-stage sensitivity in `-27`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/?utm_source=claude_desktop",
                    "authors": "Hamed Z. Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did one study of 26 real sites find barriers that those scanners missed?": [
        {
            "area": "frontend",
            "claimId": "frontend-43",
            "claim": "Complex interactive components carry most screen reader defects, and static scanners miss runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated.",
            "grade": "moderate",
            "boundary": "[78] tested 126 components across browser and screen reader pairs: 84.38% of complex interactive components had defects, and automated tools under-detected by up to 58.21%. [48] simulated NVDA navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. [80] reached 69.2% coverage of expert-found errors on 14 mobile screens, against 31.3% for a widely used rule-based checker. [78] is a low-profile venue.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Automated Detection of Web Application Navigation Barriers for Screen Reader Users",
                    "url": "https://consensus.app/papers/details/w:a6948773-aaa4-41e5-bb43-af2a5f8ff073/?utm_source=claude_desktop",
                    "authors": "Shubhi Jain",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "ScreenAudit: Detecting Screen Reader Accessibility Errors in Mobile Apps Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:5e3c9917-5eed-40f8-9239-4ad4036b495d/?utm_source=claude_desktop",
                    "authors": "Mingyuan Zhong",
                    "year": 2025
                }
            ]
        }
    ],
    "How did Shopify and WooCommerce sites compare?": [
        {
            "area": "frontend",
            "claimId": "frontend-51",
            "claim": "Field Core Web Vitals pass rates differ widely by e-commerce platform: in August 2026, 76.5% of Shopify sites passed all three metrics on mobile against 39.5% of WooCommerce sites and 53.0% of all websites.",
            "grade": "moderate",
            "boundary": "One dataset [66] built from Chrome UX Report data through HTTP Archive, deposited on Zenodo and not peer reviewed. Platform is detected from the home page only. It is correlational and does not separate the platform from hosting or site owner choices.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Ecommerce site speed by platform: Core Web Vitals from real visitors, 2020-2026",
                    "url": "https://consensus.app/papers/details/w:9d7177bd-b521-4bd5-a8d2-081c6f7638ef/?utm_source=claude_desktop",
                    "authors": "Adrian Wadowski",
                    "year": 2026
                }
            ]
        }
    ],
    "How did task time change on the accessible version?": [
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
    "How did testing diversity change with experience?": [
        {
            "area": "frontend",
            "claimId": "frontend-40",
            "claim": "Developers who are more familiar with accessibility guidelines implement significantly more accessibility features, and testing diversity grows with experience.",
            "grade": "moderate",
            "boundary": "One survey of 110 mobile developers in 43 countries [51], with statistical comparison. [59] supports the role of education in guideline use for student developers. Self-reported features, not audited apps. Correlation, not cause.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "How did that smell pattern compare with other languages?": [
        {
            "area": "frontend",
            "claimId": "frontend-17",
            "claim": "JavaScript code smells are usually introduced at the moment the file is created and then persist for a long time",
            "grade": "moderate",
            "boundary": "One large study; matches the same finding in `code_quality-13` for other languages, which is corroboration across areas rather than replication",
            "role": "key",
            "sources": [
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
    "How did the agreement of those ratings compare with chance?": [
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
        }
    ],
    "How did the authors describe that finding?": [
        {
            "area": "frontend",
            "claimId": "frontend-27",
            "claim": "Speed does not matter uniformly across a page: which region of the page is slow changes the size of the effect",
            "grade": "moderate",
            "boundary": "Rule of thumb generalised from thousands of controlled experiments at several large properties; the authors state these are not provably correct and known exceptions exist",
            "role": "key",
            "sources": [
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
    "How did the interactive load time curve relate to the page load curve?": [
        {
            "area": "frontend",
            "claimId": "frontend-10",
            "claim": "A user's experience is a series of waiting times across a session rather than one page load, and the interactive-load-time curve deviates from the page-load-time curve",
            "grade": "moderate",
            "boundary": "Single study; consistent with the checkout-stage sensitivity in `-27`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/?utm_source=claude_desktop",
                    "authors": "Hamed Z. Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did the larger dataset's duplication rate compare?": [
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
    "How did the PyPI share compare with npm?": [
        {
            "area": "frontend",
            "claimId": "frontend-77",
            "claim": "A trivial package often brings a large dependency tree with it, with between 11.5% and 18.4% of trivial npm packages having more than 20 dependencies",
            "grade": "moderate",
            "boundary": "[105] found 11.5% and [106] found 18.4% in npm, against 2.9% in PyPI. [107] found that grouping trivial packages always used together would cut the ecosystem dependency count by about 13%",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 107,
                    "title": "Helping or not helping? Why and how trivial packages impact the npm ecosystem",
                    "url": "https://consensus.app/papers/details/w:cfd683f0-6c42-487a-bd24-d88c417cbff7/?utm_source=claude_desktop",
                    "authors": "Xiaowei Chen",
                    "year": 2021
                }
            ]
        }
    ],
    "How did the two checkers compare on that bug sample?": [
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
        }
    ],
    "How did the TypeScript bug fix commit share compare?": [
        {
            "area": "frontend",
            "claimId": "frontend-120",
            "claim": "TypeScript applications show better code quality and understandability than JavaScript applications, but not lower bug proneness or faster bug resolution",
            "grade": "moderate",
            "boundary": "One repository study [139] of 604 GitHub projects and 16M lines. The TypeScript bug fix commit ratio was 0.206 against 0.126, and fix time was 33.04 against 31.86 days. Correlational, and project complexity and developer experience were not controlled",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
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
    "How did the Web Workers compare with OpenMP?": [
        {
            "area": "frontend",
            "claimId": "frontend-106",
            "claim": "The speedup from parallel Web Workers is limited and depends on the task, the hardware and the browser",
            "grade": "moderate",
            "boundary": "[153] found at best 67% more computational power with eight workers, and only 3% to 9% more with sixteen. [155] found Web Workers slower than OpenMP in every test. [154] found that scaling differs across processor microarchitectures and browsers. Two of the three are student theses",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 154,
                    "title": "Performance Scalability Analysis of JavaScript Applications with Web Workers",
                    "url": "https://consensus.app/papers/details/w:63d28940-500a-44e8-b69b-f2ec39bbc626/?utm_source=claude_desktop",
                    "authors": "Javier Verdú and Alex Pajuelo",
                    "year": 2015
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-115",
            "claim": "Web Workers will improve performance in most web projects",
            "grade": "folklore",
            "boundary": "Documented as common by [153], where most surveyed developers believed Web Workers would be useful in their current and future projects while their knowledge of Web Workers was low. Contradicted by [153], where load-time gains were restricted to specific use cases, by [155], which concludes that workers suit simple repeated tasks only, and by [156], where the DOM has no concurrent implementation. The documenting source is a student thesis survey",
            "role": "distractor",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "How did the WooCommerce pass rate compare with the rate for all websites?": [
        {
            "area": "frontend",
            "claimId": "frontend-51",
            "claim": "Field Core Web Vitals pass rates differ widely by e-commerce platform: in August 2026, 76.5% of Shopify sites passed all three metrics on mobile against 39.5% of WooCommerce sites and 53.0% of all websites.",
            "grade": "moderate",
            "boundary": "One dataset [66] built from Chrome UX Report data through HTTP Archive, deposited on Zenodo and not peer reviewed. Platform is detected from the home page only. It is correlational and does not separate the platform from hosting or site owner choices.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Ecommerce site speed by platform: Core Web Vitals from real visitors, 2020-2026",
                    "url": "https://consensus.app/papers/details/w:9d7177bd-b521-4bd5-a8d2-081c6f7638ef/?utm_source=claude_desktop",
                    "authors": "Adrian Wadowski",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the worst clients' variation compare with the best?": [
        {
            "area": "frontend",
            "claimId": "frontend-54",
            "claim": "Network latency varies a lot for real users: two thirds of samples showed more than 100 ms of variation, the worst clients saw ten times the variation of the best, and latency variation did not fall over six years while throughput rose.",
            "grade": "moderate",
            "boundary": "One study [76] over a large active measurement dataset and passive ISP data. Load-induced queueing explains a large part, with more than 200 ms in the median when it occurs. It measures network latency, not page load directly.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Measuring Latency Variation in the Internet",
                    "url": "https://consensus.app/papers/details/w:323eb6ff-35db-4e83-8511-2f9acfb591b9/?utm_source=claude_desktop",
                    "authors": "Toke Høiland-Jørgensen",
                    "year": 2016
                }
            ]
        }
    ],
    "How did they rate the pages with no animation?": [
        {
            "area": "frontend",
            "claimId": "frontend-56",
            "claim": "A blank screen during loading is perceived as the slowest wait, and animated or interactive loading feedback makes the same wait feel shorter, with the largest gain for long waits.",
            "grade": "moderate",
            "boundary": "[70] showed 21 participants six techniques at a fixed 5 seconds: 52.4% rated the blank page slow or very slow. [68] found interactive loading screens shortened perceived time against passive ones, most for long waits. [67] found pages with no animation rated lower than pages with animation, in 60 participants. All are small experiments. This narrows frontend-13 to the choice of loading indicator.",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Improving perceived performance of loading screens through animation",
                    "url": "https://consensus.app/papers/details/w:15cee30f-d725-47d7-bee3-9d8a3afb2d65/?utm_source=claude_desktop",
                    "authors": "Samantha Persson",
                    "year": 2019
                },
                {
                    "n": 68,
                    "title": "The effects of mobile applications’ passive and interactive loading screen types on waiting experience",
                    "url": "https://consensus.app/papers/details/w:f6fd7a95-1103-42d3-a081-c7212311b218/?utm_source=claude_desktop",
                    "authors": "Anping Cheng",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "A Percepção do Tempo de Espera em Aplicações Digitais: Um Estudo Comparativo de Estratégias de Carregamento",
                    "url": "https://consensus.app/papers/details/w:d77ad34b-e223-4760-967e-d3e34b3ef438/?utm_source=claude_desktop",
                    "authors": "André Roberto Simões F. Costa and Felipe de Castro Belém",
                    "year": 2025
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
    "How did those users respond to the frustrations?": [
        {
            "area": "frontend",
            "claimId": "frontend-33",
            "claim": "Blind screen reader users lose a large share of their web time to accessibility frustrations, about 30.4% on average, and the top causes are confusing page layout, screen reader conflicts, unlabeled forms and missing alt text.",
            "grade": "moderate",
            "boundary": "One diary study of 100 blind users [47], from 2007. The cause ranking is from that era of the web. Users in the study kept trying rather than giving up. The 30.4% figure is self-reported time.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "What Frustrates Screen Reader Users on the Web: A Study of 100 Blind Users",
                    "url": "https://consensus.app/papers/details/w:539d1157-09d2-42f6-996c-0d22ee129b3c/?utm_source=claude_desktop",
                    "authors": "Jonathan K. Lazar",
                    "year": 2007
                }
            ]
        }
    ],
    "How did TypeScript bug fix time compare?": [
        {
            "area": "frontend",
            "claimId": "frontend-120",
            "claim": "TypeScript applications show better code quality and understandability than JavaScript applications, but not lower bug proneness or faster bug resolution",
            "grade": "moderate",
            "boundary": "One repository study [139] of 604 GitHub projects and 16M lines. The TypeScript bug fix commit ratio was 0.206 against 0.126, and fix time was 33.04 against 31.86 days. Correlational, and project complexity and developer experience were not controlled",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                }
            ]
        }
    ],
    "How did user problems relate to WCAG conformance?": [
        {
            "area": "frontend",
            "claimId": "frontend-34",
            "claim": "Problems that disabled users actually meet on websites show no significant relationship to most WCAG conformance measures, and many user problems are not covered by the guidelines at all.",
            "grade": "moderate",
            "boundary": "One task-based study [49] of 16 websites with 64 print-disabled users (32 blind, 19 partially sighted, 13 dyslexic), which logged 3,012 problems and compared them against WCAG 1.0 and 2.0 audits. A study with 11 blind users on web widgets [79] also found gaps between barriers and WCAG plus ARIA guidance. Both predate WCAG 2.1 and 2.2.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Disabled people and the Web: User-based measurement of accessibility",
                    "url": "https://consensus.app/papers/details/w:e6a4a801-dfe2-499b-b2e2-9aef9f2356a3/?utm_source=claude_desktop",
                    "authors": "André Pimenta Freire",
                    "year": 2012
                },
                {
                    "n": 79,
                    "title": "Correlating Navigation Barriers on Web 2.0 with Accessibility Guidelines",
                    "url": "https://consensus.app/papers/details/w:7871ac3e-4ed1-47da-8073-dbee848c6940/?utm_source=claude_desktop",
                    "authors": "Letícia Seixas Pereira and Dominique Archambault",
                    "year": 2018
                }
            ]
        }
    ],
    "How did WebAssembly compare with JavaScript in measurements?": [
        {
            "area": "frontend",
            "claimId": "frontend-107",
            "claim": "WebAssembly performance relative to JavaScript is not uniform: it varies with the execution environment and differs between micro-benchmarks and real applications",
            "grade": "moderate",
            "boundary": "[142] and [143] report mixed results across settings and find that LLVM optimizations often do not help WebAssembly. [141] found WebAssembly faster but with different differences on micro-benchmarks and real-world benchmarks. [142] and [143] share an author",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "WebAssembly versus JavaScript: Energy and Runtime Performance",
                    "url": "https://consensus.app/papers/details/w:566135ef-8014-468d-898e-cb355fe5dd99/?utm_source=claude_desktop",
                    "authors": "Joao De Macedo",
                    "year": 2022
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-113",
            "claim": "WebAssembly is always faster than JavaScript",
            "grade": "folklore",
            "boundary": "Documented as common by [142] and [143], which both state that WebAssembly is generally expected or believed to be faster. Contradicted by [142] and [143], where performance varies by environment, JIT helps JavaScript and not WebAssembly, and WebAssembly uses much more memory, and by [141], where differences change between micro-benchmarks and real applications",
            "role": "distractor",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "WebAssembly versus JavaScript: Energy and Runtime Performance",
                    "url": "https://consensus.app/papers/details/w:566135ef-8014-468d-898e-cb355fe5dd99/?utm_source=claude_desktop",
                    "authors": "Joao De Macedo",
                    "year": 2022
                }
            ]
        }
    ],
    "How did WebAssembly memory use compare with JavaScript?": [
        {
            "area": "frontend",
            "claimId": "frontend-108",
            "claim": "WebAssembly programs use significantly more memory than their JavaScript equivalents",
            "grade": "moderate",
            "boundary": "[142] and [143], one research group, several benchmark sets and browsers. No contradicting study was returned",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                }
            ]
        }
    ],
    "How do those scanned sites likely compare with the average site?": [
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
    "How fast were the Stylette users by comparison?": [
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
    "How had those correlations changed since 2011?": [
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
    "How independent are those CSS duplication studies?": [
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
    "How independent are those translation layout studies?": [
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
    "How independent are those two WebAssembly speed studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-107",
            "claim": "WebAssembly performance relative to JavaScript is not uniform: it varies with the execution environment and differs between micro-benchmarks and real applications",
            "grade": "moderate",
            "boundary": "[142] and [143] report mixed results across settings and find that LLVM optimizations often do not help WebAssembly. [141] found WebAssembly faster but with different differences on micro-benchmarks and real-world benchmarks. [142] and [143] share an author",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "WebAssembly versus JavaScript: Energy and Runtime Performance",
                    "url": "https://consensus.app/papers/details/w:566135ef-8014-468d-898e-cb355fe5dd99/?utm_source=claude_desktop",
                    "authors": "Joao De Macedo",
                    "year": 2022
                }
            ]
        }
    ],
    "How independent were those two bug report studies?": [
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
    "How large did framework performance gaps get on one task?": [
        {
            "area": "frontend",
            "claimId": "frontend-89",
            "claim": "Framework rendering cost scales with the input size of its render loops, so performance differences between frameworks can reach several orders of magnitude on the same task",
            "grade": "moderate",
            "boundary": "[126] benchmarked Angular, React, Vue, Svelte and Blazor and found the best strategies minimize render-loop input through compile-time optimization and reactive models. The extreme gaps occur under certain circumstances, not in typical use",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Modern Web Frameworks: A Comparison of Rendering Performance",
                    "url": "https://consensus.app/papers/details/w:e4986191-f942-4f2c-bd8c-35eaced378cc/?utm_source=claude_desktop",
                    "authors": "Risto Ollila",
                    "year": 2022
                }
            ]
        }
    ],
    "How large were most fixes for real JavaScript performance issues?": [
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
        }
    ],
    "How large were the confusion effects in those experiments?": [
        {
            "area": "frontend",
            "claimId": "frontend-127",
            "claim": "Some small JavaScript code patterns measurably confuse programmers, notably the comma operator and assignments used as values, and such patterns are common in popular projects",
            "grade": "moderate",
            "boundary": "One mixed-methods study [166]: two experiments with medium or high effect sizes, interviews, and mining of 72 projects where four candidate patterns appeared in 90% of them. Automatic semicolon insertion and object destructuring also showed potential to confuse",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "An Investigation of confusing code patterns in JavaScript",
                    "url": "https://consensus.app/papers/details/w:c97dabe7-3350-4254-97eb-0ec437c41241/?utm_source=claude_desktop",
                    "authors": "Adriano Torres",
                    "year": 2023
                }
            ]
        }
    ],
    "How long did migration take against time on the old framework?": [
        {
            "area": "frontend",
            "claimId": "frontend-91",
            "claim": "Developers choose a front-end framework mainly on popularity and learnability, and migrating between frameworks takes at least as long as the project spent on the old one",
            "grade": "moderate",
            "boundary": "[131] surveyed 49 developers: one in four planned to migrate, and in all migrating projects studied the migration time was greater than or equal to the time spent on the old framework. Small sample, the authors state the findings are not fully generalizable",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "On the (un‐)adoption of JavaScript front‐end frameworks",
                    "url": "https://consensus.app/papers/details/w:ec67a099-8af3-4cf7-8e73-514ce39eb35a/?utm_source=claude_desktop",
                    "authors": "Fábio Ferreira",
                    "year": 2021
                }
            ]
        }
    ],
    "How long did those smells usually stay in the code?": [
        {
            "area": "frontend",
            "claimId": "frontend-17",
            "claim": "JavaScript code smells are usually introduced at the moment the file is created and then persist for a long time",
            "grade": "moderate",
            "boundary": "One large study; matches the same finding in `code_quality-13` for other languages, which is corroboration across areas rather than replication",
            "role": "key",
            "sources": [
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
    "How long was the average window after a patch release?": [
        {
            "area": "frontend",
            "claimId": "frontend-78",
            "claim": "Websites lag behind the newest release of their client-side libraries by years, and few update promptly",
            "grade": "strong",
            "boundary": "[109] measured over 133,000 websites and found the lag in the order of years. [110] followed Alexa Top 1M for four years and measured an average 531.2-day window after a patch release. [111] found only 5% to 20% of the Tranco top 100,000 domains update dependencies within 16 weeks. The security consequence is security ledger ground and is not claimed here",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                },
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "How many categories did those errors fall into?": [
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
    "How many cores did a mobile browser use during page load?": [
        {
            "area": "frontend",
            "claimId": "frontend-99",
            "claim": "Web pages make little use of multi-core hardware, and a mobile browser uses no more than two cores during page load whatever the number available",
            "grade": "moderate",
            "boundary": "[152] found that page load time changed only a little when cores went from four to one. [156] surveyed 174 web developers and studied 12 applications, and found that current web applications make little use of hardware parallelism and that the DOM has no concurrent implementation",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "How many detected errors did the average page carry?": [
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
    "How many distinct failures did they count in total?": [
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
    "How many independent groups produced that phone and desktop bottleneck evidence?": [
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
    "How many issues did an affected app carry on average?": [
        {
            "area": "frontend",
            "claimId": "frontend-35",
            "claim": "Nearly all Android apps contain accessibility issues: 88.99% of 2,270 apps, 94.8% of 479 apps, and almost all of over 1,000 apps in three independent large studies.",
            "grade": "strong",
            "boundary": "Three independent automated studies [54] [56] [57] agree. [54] found 43 issues per affected app on average. Detection is tool-based, so the counts are lower bounds. Android only. It does not cover iOS or the web.",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Accessible or Not? An Empirical Investigation of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:da1c61a6-e166-463c-9413-cfc6d5edc76c/?utm_source=claude_desktop",
                    "authors": "Sen Chen",
                    "year": 2021
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "How many of the 2,000 websites do you expect to use version 5 now?": [
        {
            "area": "frontend",
            "claimId": "frontend-78",
            "claim": "Websites lag behind the newest release of their client-side libraries by years, and few update promptly",
            "grade": "strong",
            "boundary": "[109] measured over 133,000 websites and found the lag in the order of years. [110] followed Alexa Top 1M for four years and measured an average 531.2-day window after a patch release. [111] found only 5% to 20% of the Tranco top 100,000 domains update dependencies within 16 weeks. The security consequence is security ledger ground and is not claimed here",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                },
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the 20 pages had harmful AJAX races?": [
        {
            "area": "frontend",
            "claimId": "frontend-124",
            "claim": "Harmful event races still occur on many widely used websites, especially during page initialization and around AJAX responses",
            "grade": "moderate",
            "boundary": "[157] found 1085 initialization races on 100 sites, and of 218 checked by hand, 111 caused uncaught exceptions and at least 47 affected functionality. [158] found harmful AJAX races in 12 of 20 pages. Same research group. Read with the benign majority in the row above",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 158,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                }
            ]
        }
    ],
    "How many of the five still had WAVE errors?": [
        {
            "area": "frontend",
            "claimId": "frontend-42",
            "claim": "A page that one automated checker rates as accessible or scores highly can still carry high-severity barriers found by another tool.",
            "grade": "moderate",
            "boundary": "In [45] all five homepages that AccessScan rated as accessible still had WAVE errors (mean 2.4). In [81] combining Lighthouse and WAVE found high-severity barriers on pages with high Lighthouse scores, over nine Brazilian public-service pages. Both samples are small. This is narrower than frontend-02, which compares tool coverage in general.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Meta-Auditor: A Meta-Auditing Approach for Web Accessibility Quality Assessment",
                    "url": "https://consensus.app/papers/details/w:f1d6c971-3d45-4678-bdb4-6756eb548685/?utm_source=claude_desktop",
                    "authors": "Fernando Luiz da Silva Freire",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of them caused uncaught exceptions?": [
        {
            "area": "frontend",
            "claimId": "frontend-124",
            "claim": "Harmful event races still occur on many widely used websites, especially during page initialization and around AJAX responses",
            "grade": "moderate",
            "boundary": "[157] found 1085 initialization races on 100 sites, and of 218 checked by hand, 111 caused uncaught exceptions and at least 47 affected functionality. [158] found harmful AJAX races in 12 of 20 pages. Same research group. Read with the benign majority in the row above",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 158,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                }
            ]
        }
    ],
    "How many of those 121 issues were false positives?": [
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
    "How many of those homepages were free of detectable accessibility issues?": [
        {
            "area": "frontend",
            "claimId": "frontend-41",
            "claim": "Good load performance does not predict accessibility, and on all 50 U.S. state government homepages the associations between accessibility and Core Web Vitals were weak.",
            "grade": "moderate",
            "boundary": "One population-level study [45] of 50 homepages. Most pages met individual Core Web Vitals thresholds, but no page was free of detectable accessibility issues. Automated tools only, which detect about 13 to 30% of WCAG 2.1 AA criteria per the authors. Public sector, U.S. only.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those pages had layout failures?": [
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
    "How many of those user problems did the guidelines cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-34",
            "claim": "Problems that disabled users actually meet on websites show no significant relationship to most WCAG conformance measures, and many user problems are not covered by the guidelines at all.",
            "grade": "moderate",
            "boundary": "One task-based study [49] of 16 websites with 64 print-disabled users (32 blind, 19 partially sighted, 13 dyslexic), which logged 3,012 problems and compared them against WCAG 1.0 and 2.0 audits. A study with 11 blind users on web widgets [79] also found gaps between barriers and WCAG plus ARIA guidance. Both predate WCAG 2.1 and 2.2.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Disabled people and the Web: User-based measurement of accessibility",
                    "url": "https://consensus.app/papers/details/w:e6a4a801-dfe2-499b-b2e2-9aef9f2356a3/?utm_source=claude_desktop",
                    "authors": "André Pimenta Freire",
                    "year": 2012
                },
                {
                    "n": 79,
                    "title": "Correlating Navigation Barriers on Web 2.0 with Accessibility Guidelines",
                    "url": "https://consensus.app/papers/details/w:7871ac3e-4ed1-47da-8073-dbee848c6940/?utm_source=claude_desktop",
                    "authors": "Letícia Seixas Pereira and Dominique Archambault",
                    "year": 2018
                }
            ]
        }
    ],
    "How many pages did that combined-tool study cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-42",
            "claim": "A page that one automated checker rates as accessible or scores highly can still carry high-severity barriers found by another tool.",
            "grade": "moderate",
            "boundary": "In [45] all five homepages that AccessScan rated as accessible still had WAVE errors (mean 2.4). In [81] combining Lighthouse and WAVE found high-severity barriers on pages with high Lighthouse scores, over nine Brazilian public-service pages. Both samples are small. This is narrower than frontend-02, which compares tool coverage in general.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Meta-Auditor: A Meta-Auditing Approach for Web Accessibility Quality Assessment",
                    "url": "https://consensus.app/papers/details/w:f1d6c971-3d45-4678-bdb4-6756eb548685/?utm_source=claude_desktop",
                    "authors": "Fernando Luiz da Silva Freire",
                    "year": 2026
                }
            ]
        }
    ],
    "How many participants did that psychophysiological study have?": [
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
        }
    ],
    "How many research groups produced that JIT evidence?": [
        {
            "area": "frontend",
            "claimId": "frontend-109",
            "claim": "JIT optimization has a large effect on JavaScript speed but no substantial effect on WebAssembly speed",
            "grade": "moderate",
            "boundary": "[142] and [143], one research group. [143] measured this in Chrome",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                }
            ]
        }
    ],
    "How many root causes did those 98 issues fall into?": [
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
        }
    ],
    "How many static anti-pattern instances did it find?": [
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
    "How many technology categories went with better scores?": [
        {
            "area": "frontend",
            "claimId": "frontend-31",
            "claim": "The technology a page is built with is associated with its accessibility, with development frameworks and template systems such as LMS and wikis linked to better scores and plugged-in components linked to worse scores.",
            "grade": "moderate",
            "boundary": "One large correlational study [43] over about 2.9 million pages. 16 technology categories went with better scores and 13 with worse. Within every category some technologies helped and some hurt, so the category alone does not decide it. It shows association, not cause.",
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
    "How many undoing-style detections did an average site carry?": [
        {
            "area": "frontend",
            "claimId": "frontend-64",
            "claim": "Undoing style, where a property is set, overridden and set back, is common in real CSS, at about one detection for every four style rules",
            "grade": "moderate",
            "boundary": "[27] reports a study of 41 well-known websites that found the ratio of undoing-style detections to style rules at 25%, with 2060 occurrences on average per site. Second-hand report in a thesis. The original paper was not returned by a search",
            "role": "key",
            "sources": [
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
    "How many web applications did that detection study cover?": [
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
    "How much did embedded rule prevalence vary across frameworks?": [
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
    "How much did fixing found leaks cut heap growth in one study?": [
        {
            "area": "frontend",
            "claimId": "frontend-111",
            "claim": "Fixing the memory leaks in a web application produces large memory reductions",
            "grade": "moderate",
            "boundary": "[145] reduced heap growth by an average of 94% after fixing the leaks it found. [146] contributed to a Gmail effort that reduced memory bloat by 75% at the 99th percentile and about 50% at the median. Both are tool papers measured on their own fixes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                }
            ]
        }
    ],
    "How much did grouping cut the ecosystem dependency count?": [
        {
            "area": "frontend",
            "claimId": "frontend-77",
            "claim": "A trivial package often brings a large dependency tree with it, with between 11.5% and 18.4% of trivial npm packages having more than 20 dependencies",
            "grade": "moderate",
            "boundary": "[105] found 11.5% and [106] found 18.4% in npm, against 2.9% in PyPI. [107] found that grouping trivial packages always used together would cut the ecosystem dependency count by about 13%",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 107,
                    "title": "Helping or not helping? Why and how trivial packages impact the npm ecosystem",
                    "url": "https://consensus.app/papers/details/w:cfd683f0-6c42-487a-bd24-d88c417cbff7/?utm_source=claude_desktop",
                    "authors": "Xiaowei Chen",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did inference raise interface rendering time?": [
        {
            "area": "frontend",
            "claimId": "frontend-112",
            "claim": "Heavy computation in the browser slows the user interface: in-browser deep learning inference ran 16.9 times slower than native on PC CPUs and increased GUI rendering time by 67.2%",
            "grade": "moderate",
            "boundary": "One large measurement study [149], 9 models, 50 PC devices and 20 mobile devices. It covers deep learning inference only",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Anatomizing Deep Learning Inference in Web Browsers",
                    "url": "https://consensus.app/papers/details/w:1ea9adf2-e498-4d8c-a2f0-dbbd5109d410/?utm_source=claude_desktop",
                    "authors": "Qipeng Wang",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did load performance differ on those light pages?": [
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
    "How much did minification help many of those sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-48",
            "claim": "Most JavaScript-heavy pages grow after their scripts execute, 77.2% of them with a median increase of 31.9%, so the delivered HTML understates what the browser finally builds.",
            "grade": "moderate",
            "boundary": "One large measurement study [71]. The same study found minification still gives limited benefit for many sites. It does not measure user-perceived effects.",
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
    "How much did one phone generation upgrade cut median load time?": [
        {
            "area": "frontend",
            "claimId": "frontend-55",
            "claim": "On mobile, device processing power has a large effect on page load: one phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular.",
            "grade": "moderate",
            "boundary": "One real-user study [77] from Akamai with more than 10 million samples for one e-commerce page. It is an arXiv preprint, not peer reviewed, and dates from 2016. One URL only.",
            "role": "key",
            "sources": [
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
    "How much did page load time change with one core?": [
        {
            "area": "frontend",
            "claimId": "frontend-99",
            "claim": "Web pages make little use of multi-core hardware, and a mobile browser uses no more than two cores during page load whatever the number available",
            "grade": "moderate",
            "boundary": "[152] found that page load time changed only a little when cores went from four to one. [156] surveyed 174 web developers and studied 12 applications, and found that current web applications make little use of hardware parallelism and that the DOM has no concurrent implementation",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "How much did server rendering cut time to interactive on average?": [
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
        }
    ],
    "How much did the effort cut memory bloat at the median?": [
        {
            "area": "frontend",
            "claimId": "frontend-111",
            "claim": "Fixing the memory leaks in a web application produces large memory reductions",
            "grade": "moderate",
            "boundary": "[145] reduced heap growth by an average of 94% after fixing the leaks it found. [146] contributed to a Gmail effort that reduced memory bloat by 75% at the 99th percentile and about 50% at the median. Both are tool papers measured on their own fixes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                }
            ]
        }
    ],
    "How much did the move cut blocking time at most?": [
        {
            "area": "frontend",
            "claimId": "frontend-105",
            "claim": "Moving heavy work off the main thread into Web Workers keeps a page responsive, at a small memory cost",
            "grade": "moderate",
            "boundary": "[153] found that a page that froze became fully responsive when the work moved to a worker. [140] moved third-party scripts into a worker on three sites and reduced blocking time by up to 51.8%, with 1% to 4% more memory. Both are small experiments",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 140,
                    "title": "Website Optimization by Relocating Third-Party Script Using Web Worker",
                    "url": "https://consensus.app/papers/details/w:7c88cb82-96ca-43ef-99fd-fa795bad2276/?utm_source=claude_desktop",
                    "authors": "Nur Rokhman and Muhammad Pazrin Andreanor",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did third parties inflate load time at the extreme?": [
        {
            "area": "frontend",
            "claimId": "frontend-45",
            "claim": "Third-party content is a large part of page load cost: third parties inflated page load time by as much as 50% in the extreme case, and ads alone took more than 15% of the browser page loading workload, about 88% of it JavaScript.",
            "grade": "moderate",
            "boundary": "Two independent measurement studies. [62] also showed speedups up to 25% when third-party assets were served from first-party infrastructure. [63] found the ad cost 7% lower on smartphones, and two ad domains caused 35% of ad cost. The 50% figure is an extreme case, not a typical one.",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Measuring What is Not Ours: A Tale of 3rd Party Performance",
                    "url": "https://consensus.app/papers/details/w:e9fde1bb-dbae-475f-a759-c84119590c79/?utm_source=claude_desktop",
                    "authors": "Utkarsh Goel",
                    "year": 2017
                },
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did those script-heavy pages slow as the clock speed fell?": [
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
    "How much evidence backs each of those perceived wait mechanisms?": [
        {
            "area": "frontend",
            "claimId": "frontend-13",
            "claim": "Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages",
            "grade": "strong",
            "boundary": "Three independent mechanisms, three independent studies, spanning 2000 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Website Loading Animation and Perceived Waiting Time: The Role of Temporal Attention",
                    "url": "https://consensus.app/papers/details/9a5352b7a12f5d13b2183af8e77ca72e/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Don't keep your Internet customers waiting too long at the (virtual) front door",
                    "url": "https://consensus.app/papers/details/4e5bfbd3cc47578b92692c852e2c5481/?utm_source=claude_desktop",
                    "authors": "B. Weinberg",
                    "year": 2000
                },
                {
                    "n": 22,
                    "title": "Fake it 'til you load it: User Perceptions and Performance with Fast-Loading \"False Front\" Web Pages",
                    "url": "https://consensus.app/papers/details/cd82d4fb9cfb5e3f8acbf2e61b925a49/?utm_source=claude_desktop",
                    "authors": "Taylan Dufresne et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much faster than cellular was a fiber connection?": [
        {
            "area": "frontend",
            "claimId": "frontend-55",
            "claim": "On mobile, device processing power has a large effect on page load: one phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular.",
            "grade": "moderate",
            "boundary": "One real-user study [77] from Akamai with more than 10 million samples for one e-commerce page. It is an arXiv preprint, not peer reviewed, and dates from 2016. One URL only.",
            "role": "key",
            "sources": [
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
    "How much higher was the fault hazard of smelly files?": [
        {
            "area": "frontend",
            "claimId": "frontend-15",
            "claim": "JavaScript files containing code smells have substantially higher fault hazard rates than smell-free files, reported between 33% and 65% higher",
            "grade": "moderate",
            "boundary": "Two studies, the second a large-scale replication of the first; smell detection is tool-defined",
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
    "How much less energy did Angular use than React in that study?": [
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
    "How much longer did script processing take on low-end phones?": [
        {
            "area": "frontend",
            "claimId": "frontend-101",
            "claim": "Web browsing is more sensitive to low-end phone hardware than video applications are, and CPU clock frequency is the device factor that matters most for page load time",
            "grade": "moderate",
            "boundary": "[152] found that video uses coprocessors and many cores while browsing does not. Page load time also doubled when memory went from 2GB to 512MB. [151] reports that script processing time is tripled on low-end devices compared to desktops",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "How much longer was the median mobile page load?": [
        {
            "area": "frontend",
            "claimId": "frontend-53",
            "claim": "Mobile broadband access adds a sizeable penalty to page load: median page load time is about a third longer than on wired access, and handovers during mobility cause the clearest further penalties.",
            "grade": "moderate",
            "boundary": "[74] measured nearly two million page visits on 11 commercial networks in four countries. [75] found LTE TCP connect time 160% and time to first byte 30% longer than fixed line in the median case, over six networks. Both use the European MONROE platform, so they are not fully independent. It does not cover protocol choice, which is api_design ground.",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah",
                    "year": 2019
                },
                {
                    "n": 75,
                    "title": "Measuring Web Quality of Experience in Cellular Networks",
                    "url": "https://consensus.app/papers/details/w:c65fa3ad-7aa0-4a8b-9bef-a27640ba101d/?utm_source=claude_desktop",
                    "authors": "Alemnew Sheferaw Asrese",
                    "year": 2019
                }
            ]
        }
    ],
    "How much longer was the median time to first byte over LTE?": [
        {
            "area": "frontend",
            "claimId": "frontend-53",
            "claim": "Mobile broadband access adds a sizeable penalty to page load: median page load time is about a third longer than on wired access, and handovers during mobility cause the clearest further penalties.",
            "grade": "moderate",
            "boundary": "[74] measured nearly two million page visits on 11 commercial networks in four countries. [75] found LTE TCP connect time 160% and time to first byte 30% longer than fixed line in the median case, over six networks. Both use the European MONROE platform, so they are not fully independent. It does not cover protocol choice, which is api_design ground.",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah",
                    "year": 2019
                },
                {
                    "n": 75,
                    "title": "Measuring Web Quality of Experience in Cellular Networks",
                    "url": "https://consensus.app/papers/details/w:c65fa3ad-7aa0-4a8b-9bef-a27640ba101d/?utm_source=claude_desktop",
                    "authors": "Alemnew Sheferaw Asrese",
                    "year": 2019
                }
            ]
        }
    ],
    "How much longer was the TCP connect time over LTE?": [
        {
            "area": "frontend",
            "claimId": "frontend-53",
            "claim": "Mobile broadband access adds a sizeable penalty to page load: median page load time is about a third longer than on wired access, and handovers during mobility cause the clearest further penalties.",
            "grade": "moderate",
            "boundary": "[74] measured nearly two million page visits on 11 commercial networks in four countries. [75] found LTE TCP connect time 160% and time to first byte 30% longer than fixed line in the median case, over six networks. Both use the European MONROE platform, so they are not fully independent. It does not cover protocol choice, which is api_design ground.",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah",
                    "year": 2019
                },
                {
                    "n": 75,
                    "title": "Measuring Web Quality of Experience in Cellular Networks",
                    "url": "https://consensus.app/papers/details/w:c65fa3ad-7aa0-4a8b-9bef-a27640ba101d/?utm_source=claude_desktop",
                    "authors": "Alemnew Sheferaw Asrese",
                    "year": 2019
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
    "How much of that parallel hardware did current web apps use?": [
        {
            "area": "frontend",
            "claimId": "frontend-99",
            "claim": "Web pages make little use of multi-core hardware, and a mobile browser uses no more than two cores during page load whatever the number available",
            "grade": "moderate",
            "boundary": "[152] found that page load time changed only a little when cores went from four to one. [156] surveyed 174 web developers and studied 12 applications, and found that current web applications make little use of hardware parallelism and that the DOM has no concurrent implementation",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "How much of the ad cost did two well-known domains cause?": [
        {
            "area": "frontend",
            "claimId": "frontend-102",
            "claim": "Third-party advertising takes more than 15% of the browser page-load workload, about 88% of that ad cost is JavaScript, and two well-known ad domains cause 35% of it",
            "grade": "moderate",
            "boundary": "One measurement study [63] in Chrome. On smartphones the ad cost was 7% lower. Top news sites included unknown third-party ads. It covers ads only, not analytics or other third-party scripts",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "How much of the variation in user responses did delay explain?": [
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
    "How much of their web time did frustrations cost?": [
        {
            "area": "frontend",
            "claimId": "frontend-33",
            "claim": "Blind screen reader users lose a large share of their web time to accessibility frustrations, about 30.4% on average, and the top causes are confusing page layout, screen reader conflicts, unlabeled forms and missing alt text.",
            "grade": "moderate",
            "boundary": "One diary study of 100 blind users [47], from 2007. The cause ranking is from that era of the web. Users in the study kept trying rather than giving up. The 30.4% figure is self-reported time.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "What Frustrates Screen Reader Users on the Web: A Study of 100 Blind Users",
                    "url": "https://consensus.app/papers/details/w:539d1157-09d2-42f6-996c-0d22ee129b3c/?utm_source=claude_desktop",
                    "authors": "Jonathan K. Lazar",
                    "year": 2007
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
    "How often did onLoad match majority human perception?": [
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
    "How often did the scripts use the object-oriented features?": [
        {
            "area": "frontend",
            "claimId": "frontend-128",
            "claim": "Developers show widespread confusion about newly introduced JavaScript features, keep using deprecated and problematic features, and rarely use the object-oriented features",
            "grade": "moderate",
            "boundary": "One study [167] of more than one million scripts and interviews with 152 developers. Data from 2016, before most modern syntax was common",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Growing a language: An empirical study on how (and why) developers use some recently-introduced and/or recently-evolving JavaScript features",
                    "url": "https://consensus.app/papers/details/w:d3766d51-2659-4b4e-befc-f36b3a185243/?utm_source=claude_desktop",
                    "authors": "Munawar Hafiz",
                    "year": 2016
                }
            ]
        }
    ],
    "How severe were translation failures in a study of 449 pages?": [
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
    "How strongly did any usage correlate with worse code quality?": [
        {
            "area": "frontend",
            "claimId": "frontend-121",
            "claim": "In TypeScript applications, more use of the any type correlates with worse code quality, understandability and bug resolution time, but the correlations are small and not with bug proneness",
            "grade": "moderate",
            "boundary": "One study [139]. Spearman's rho was between 0.17 and 0.26",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                }
            ]
        }
    ],
    "How strongly did ARIA volume track accessibility burden?": [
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
    "How strongly did good load scores go with accessibility?": [
        {
            "area": "frontend",
            "claimId": "frontend-41",
            "claim": "Good load performance does not predict accessibility, and on all 50 U.S. state government homepages the associations between accessibility and Core Web Vitals were weak.",
            "grade": "moderate",
            "boundary": "One population-level study [45] of 50 homepages. Most pages met individual Core Web Vitals thresholds, but no page was free of detectable accessibility issues. Automated tools only, which detect about 13 to 30% of WCAG 2.1 AA criteria per the authors. Public sector, U.S. only.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                }
            ]
        }
    ],
    "How was the lost time in that diary study measured?": [
        {
            "area": "frontend",
            "claimId": "frontend-33",
            "claim": "Blind screen reader users lose a large share of their web time to accessibility frustrations, about 30.4% on average, and the top causes are confusing page layout, screen reader conflicts, unlabeled forms and missing alt text.",
            "grade": "moderate",
            "boundary": "One diary study of 100 blind users [47], from 2007. The cause ranking is from that era of the web. Users in the study kept trying rather than giving up. The 30.4% figure is self-reported time.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "What Frustrates Screen Reader Users on the Web: A Study of 100 Blind Users",
                    "url": "https://consensus.app/papers/details/w:539d1157-09d2-42f6-996c-0d22ee129b3c/?utm_source=claude_desktop",
                    "authors": "Jonathan K. Lazar",
                    "year": 2007
                }
            ]
        }
    ],
    "How was the use of trivial packages changing?": [
        {
            "area": "frontend",
            "claimId": "frontend-75",
            "claim": "Trivial packages that implement only a few lines of code are common in npm, about one package in six",
            "grade": "moderate",
            "boundary": "[105] mined more than 230,000 npm packages: 16.8% are trivial and their use is increasing. [106] extended this to more than 500,000 packages, 16.0% in npm against 10.5% in PyPI. [108] confirms 16.8% in the dependency network. One research group, one definition of trivial",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "How well did store ratings reveal accessibility problems?": [
        {
            "area": "frontend",
            "claimId": "frontend-37",
            "claim": "App store ratings and popularity do not reveal accessibility problems, because users with disabilities are too small a share of reviewers, so highly rated popular apps can carry many accessibility issues.",
            "grade": "moderate",
            "boundary": "One large study [56] that combined a mining study of over 1,000 Android apps with an analysis of user ratings and reviews. It covers Android app stores only. It does not cover web analytics or complaint channels.",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                }
            ]
        }
    ],
    "How well did that education prepare them for accessibility work?": [
        {
            "area": "frontend",
            "claimId": "frontend-38",
            "claim": "Most developers lack working knowledge of accessibility guidelines, and their formal education did not prepare them for accessibility work.",
            "grade": "strong",
            "boundary": "Convergent surveys across several countries. [52] found formal education inadequate in 77 responses and 10 interviews. [59] found low guideline familiarity among student developers. [53] found low awareness among Kuwaiti professionals. [56] found Android developers largely unaware of design principles and tools. [51] confirms limited guideline knowledge in 110 mobile developers across 43 countries. All are self-report.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                },
                {
                    "n": 53,
                    "title": "Understanding mindsets, skills, current practices, and barriers of adoption of digital accessibility in Kuwait’s software development landscape",
                    "url": "https://consensus.app/papers/details/w:55028a4b-4b2a-4ff0-82f4-4dcb00a16499/?utm_source=claude_desktop",
                    "authors": "Zainab AlMeraj",
                    "year": 2023
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "How well did the micro-benchmark gaps predict real applications?": [
        {
            "area": "frontend",
            "claimId": "frontend-107",
            "claim": "WebAssembly performance relative to JavaScript is not uniform: it varies with the execution environment and differs between micro-benchmarks and real applications",
            "grade": "moderate",
            "boundary": "[142] and [143] report mixed results across settings and find that LLVM optimizations often do not help WebAssembly. [141] found WebAssembly faster but with different differences on micro-benchmarks and real-world benchmarks. [142] and [143] share an author",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "WebAssembly versus JavaScript: Energy and Runtime Performance",
                    "url": "https://consensus.app/papers/details/w:566135ef-8014-468d-898e-cb355fe5dd99/?utm_source=claude_desktop",
                    "authors": "Joao De Macedo",
                    "year": 2022
                }
            ]
        }
    ],
    "How wide a range of failures did overlays fix reliably?": [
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
    "In how many of them was one tool best on every axis?": [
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
    "In what share of cases did clients recover by themselves?": [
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
        }
    ],
    "In what share of projects did those patterns appear?": [
        {
            "area": "frontend",
            "claimId": "frontend-127",
            "claim": "Some small JavaScript code patterns measurably confuse programmers, notably the comma operator and assignments used as values, and such patterns are common in popular projects",
            "grade": "moderate",
            "boundary": "One mixed-methods study [166]: two experiments with medium or high effect sizes, interviews, and mining of 72 projects where four candidate patterns appeared in 90% of them. Automatic semicolon insertion and object destructuring also showed potential to confuse",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "An Investigation of confusing code patterns in JavaScript",
                    "url": "https://consensus.app/papers/details/w:c97dabe7-3350-4254-97eb-0ec437c41241/?utm_source=claude_desktop",
                    "authors": "Adriano Torres",
                    "year": 2023
                }
            ]
        }
    ],
    "In which years were those phone and desktop studies done?": [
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
    "On what share of criteria did agreement stay under 80 percent?": [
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
    "Over which years were those perceived wait studies published?": [
        {
            "area": "frontend",
            "claimId": "frontend-13",
            "claim": "Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages",
            "grade": "strong",
            "boundary": "Three independent mechanisms, three independent studies, spanning 2000 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Website Loading Animation and Perceived Waiting Time: The Role of Temporal Attention",
                    "url": "https://consensus.app/papers/details/9a5352b7a12f5d13b2183af8e77ca72e/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Don't keep your Internet customers waiting too long at the (virtual) front door",
                    "url": "https://consensus.app/papers/details/4e5bfbd3cc47578b92692c852e2c5481/?utm_source=claude_desktop",
                    "authors": "B. Weinberg",
                    "year": 2000
                },
                {
                    "n": 22,
                    "title": "Fake it 'til you load it: User Perceptions and Performance with Fast-Loading \"False Front\" Web Pages",
                    "url": "https://consensus.app/papers/details/cd82d4fb9cfb5e3f8acbf2e61b925a49/?utm_source=claude_desktop",
                    "authors": "Taylan Dufresne et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What accuracy did the model reach?": [
        {
            "area": "frontend",
            "claimId": "frontend-67",
            "claim": "Automated cross-browser detection catches most incompatibilities but not all, and dynamic content such as timers, asynchronous requests and advertisements is the main source of error",
            "grade": "moderate",
            "boundary": "[92] reached 83% precision and 93% recall on 21 real JavaScript applications. [93] reached 79% accuracy on 1,052 websites with a fine-tuned vision language model. Both name dynamic or nondeterministic elements as the hard case. Tool accuracy, not a measure of what reaches production",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "X-Check: Improving Effectiveness and Efficiency of Cross-Browser Issues Detection for JavaScript-Based Web Applications",
                    "url": "https://consensus.app/papers/details/w:bf856d0b-3e52-4406-8c73-0795046e7fda/?utm_source=claude_desktop",
                    "authors": "Guoquan Wu",
                    "year": 2021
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
    "What average extra size cut did that tool reach?": [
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
    "What bounds the reach of that dead code result?": [
        {
            "area": "frontend",
            "claimId": "frontend-84",
            "claim": "Removing JavaScript dead code from mobile web apps shortens load time and significantly reduces the bytes transferred",
            "grade": "moderate",
            "boundary": "[117] applied Lacuna at four optimization levels to 30 third-party mobile web apps on an Android device. Dead code is attributed mainly to third-party libraries and frameworks. One device platform, one tool",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                }
            ]
        }
    ],
    "What can still change how long the wait feels?": [
        {
            "area": "frontend",
            "claimId": "frontend-13",
            "claim": "Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages",
            "grade": "strong",
            "boundary": "Three independent mechanisms, three independent studies, spanning 2000 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Website Loading Animation and Perceived Waiting Time: The Role of Temporal Attention",
                    "url": "https://consensus.app/papers/details/9a5352b7a12f5d13b2183af8e77ca72e/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Don't keep your Internet customers waiting too long at the (virtual) front door",
                    "url": "https://consensus.app/papers/details/4e5bfbd3cc47578b92692c852e2c5481/?utm_source=claude_desktop",
                    "authors": "B. Weinberg",
                    "year": 2000
                },
                {
                    "n": 22,
                    "title": "Fake it 'til you load it: User Perceptions and Performance with Fast-Loading \"False Front\" Web Pages",
                    "url": "https://consensus.app/papers/details/cd82d4fb9cfb5e3f8acbf2e61b925a49/?utm_source=claude_desktop",
                    "authors": "Taylan Dufresne et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What caused the clearest extra load penalty on mobile?": [
        {
            "area": "frontend",
            "claimId": "frontend-53",
            "claim": "Mobile broadband access adds a sizeable penalty to page load: median page load time is about a third longer than on wired access, and handovers during mobility cause the clearest further penalties.",
            "grade": "moderate",
            "boundary": "[74] measured nearly two million page visits on 11 commercial networks in four countries. [75] found LTE TCP connect time 160% and time to first byte 30% longer than fixed line in the median case, over six networks. Both use the European MONROE platform, so they are not fully independent. It does not cover protocol choice, which is api_design ground.",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Web Experience in Mobile Networks: Lessons from Two Million Page Visits",
                    "url": "https://consensus.app/papers/details/w:29dcaf50-0666-4328-b337-5ff1b0f7f95d/?utm_source=claude_desktop",
                    "authors": "Mohammad Rajiullah",
                    "year": 2019
                },
                {
                    "n": 75,
                    "title": "Measuring Web Quality of Experience in Cellular Networks",
                    "url": "https://consensus.app/papers/details/w:c65fa3ad-7aa0-4a8b-9bef-a27640ba101d/?utm_source=claude_desktop",
                    "authors": "Alemnew Sheferaw Asrese",
                    "year": 2019
                }
            ]
        }
    ],
    "What changed the size of the slowdown effect?": [
        {
            "area": "frontend",
            "claimId": "frontend-27",
            "claim": "Speed does not matter uniformly across a page: which region of the page is slow changes the size of the effect",
            "grade": "moderate",
            "boundary": "Rule of thumb generalised from thousands of controlled experiments at several large properties; the authors state these are not provably correct and known exceptions exist",
            "role": "key",
            "sources": [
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
    "What code did those anti-pattern studies mainly cover?": [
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
    "What decided how common a smell was across those sites?": [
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
    "What decided in those evaluations that a repair had worked?": [
        {
            "area": "frontend",
            "claimId": "frontend-72",
            "claim": "Search-based automated CSS repair resolves the large majority of detected presentation failures, and users rate the repaired pages better than the originals",
            "grade": "strong",
            "boundary": "Four independent evaluations: internationalization failures 98% of 23 pages [99] and 94% of 46 pages [100], mobile-friendly problems 95% of subjects [101] and 94% of 38 pages [102]. User studies in [99] [100] [101] preferred the repaired versions. Detected failures only. Repair success is judged by the tools' own oracles",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "Effective automated repair of internationalization presentation failures in web applications using style similarity clustering and search‐based techniques",
                    "url": "https://consensus.app/papers/details/w:7c13f849-b35e-4c71-8330-f84d76bd2115/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2020
                },
                {
                    "n": 101,
                    "title": "Automated repair of mobile friendly problems in web pages",
                    "url": "https://consensus.app/papers/details/w:b9e2ff73-63c1-496b-adae-90c3b23ed95d/?utm_source=claude_desktop",
                    "authors": "Sonai Mahajan",
                    "year": 2018
                },
                {
                    "n": 102,
                    "title": "Usability and Aesthetics: Better Together for Automated Repair of Web Pages",
                    "url": "https://consensus.app/papers/details/w:f544e6aa-aa79-48ae-9ac6-08b6fb34d244/?utm_source=claude_desktop",
                    "authors": "Thanh Le-Cong",
                    "year": 2021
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
    "What did a second tool find on such pages?": [
        {
            "area": "frontend",
            "claimId": "frontend-42",
            "claim": "A page that one automated checker rates as accessible or scores highly can still carry high-severity barriers found by another tool.",
            "grade": "moderate",
            "boundary": "In [45] all five homepages that AccessScan rated as accessible still had WAVE errors (mean 2.4). In [81] combining Lighthouse and WAVE found high-severity barriers on pages with high Lighthouse scores, over nine Brazilian public-service pages. Both samples are small. This is narrower than frontend-02, which compares tool coverage in general.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Meta-Auditor: A Meta-Auditing Approach for Web Accessibility Quality Assessment",
                    "url": "https://consensus.app/papers/details/w:f1d6c971-3d45-4678-bdb4-6756eb548685/?utm_source=claude_desktop",
                    "authors": "Fernando Luiz da Silva Freire",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of 604 GitHub projects find for TypeScript?": [
        {
            "area": "frontend",
            "claimId": "frontend-120",
            "claim": "TypeScript applications show better code quality and understandability than JavaScript applications, but not lower bug proneness or faster bug resolution",
            "grade": "moderate",
            "boundary": "One repository study [139] of 604 GitHub projects and 16M lines. The TypeScript bug fix commit ratio was 0.206 against 0.126, and fix time was 33.04 against 31.86 days. Correlational, and project complexity and developer experience were not controlled",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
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
    "What did causal profiling of desktop Chromium find?": [
        {
            "area": "frontend",
            "claimId": "frontend-104",
            "claim": "JavaScript execution has a measurable causal effect on desktop page load time: a 40% speedup of JavaScript is predicted to improve Chromium page load by more than 8.5% under typical network conditions",
            "grade": "moderate",
            "boundary": "One causal-profiling study [148] of the Chromium desktop browser. The figure is a predicted what-if effect, not a measured field result",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "What-If Analysis of Page Load Time in Web Browsers Using Causal Profiling",
                    "url": "https://consensus.app/papers/details/w:2e7c64f1-29f7-4429-8474-2d32896fb4e9/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2019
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
    "What did classifying those failure reports show?": [
        {
            "area": "frontend",
            "claimId": "frontend-70",
            "claim": "DOM-based layout testing tools report many potential failures that a human cannot see, so their reports need visual confirmation before they are acted on",
            "grade": "moderate",
            "boundary": "[97] classified 469 responsive layout failure reports from ReDeCheck over 45 pages into true positive, false positive and non-observable issue, and found automated visual classification less subjective than the manual process. Tool study by the same group as [94]",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Automated visual classification of DOM‐based presentation failure reports for responsive web pages",
                    "url": "https://consensus.app/papers/details/w:6dfa3713-1cc1-42fa-83e4-9243f3ad9c82/?utm_source=claude_desktop",
                    "authors": "Ibrahim Althomali",
                    "year": 2021
                }
            ]
        }
    ],
    "What did developers do with deprecated JavaScript features?": [
        {
            "area": "frontend",
            "claimId": "frontend-128",
            "claim": "Developers show widespread confusion about newly introduced JavaScript features, keep using deprecated and problematic features, and rarely use the object-oriented features",
            "grade": "moderate",
            "boundary": "One study [167] of more than one million scripts and interviews with 152 developers. Data from 2016, before most modern syntax was common",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Growing a language: An empirical study on how (and why) developers use some recently-introduced and/or recently-evolving JavaScript features",
                    "url": "https://consensus.app/papers/details/w:d3766d51-2659-4b4e-befc-f36b3a185243/?utm_source=claude_desktop",
                    "authors": "Munawar Hafiz",
                    "year": 2016
                }
            ]
        }
    ],
    "What did each framework's rendering cost scale with?": [
        {
            "area": "frontend",
            "claimId": "frontend-89",
            "claim": "Framework rendering cost scales with the input size of its render loops, so performance differences between frameworks can reach several orders of magnitude on the same task",
            "grade": "moderate",
            "boundary": "[126] benchmarked Angular, React, Vue, Svelte and Blazor and found the best strategies minimize render-loop input through compile-time optimization and reactive models. The extreme gaps occur under certain circumstances, not in typical use",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Modern Web Frameworks: A Comparison of Rendering Performance",
                    "url": "https://consensus.app/papers/details/w:e4986191-f942-4f2c-bd8c-35eaced378cc/?utm_source=claude_desktop",
                    "authors": "Risto Ollila",
                    "year": 2022
                }
            ]
        }
    ],
    "What did latency variation do over the same six years?": [
        {
            "area": "frontend",
            "claimId": "frontend-54",
            "claim": "Network latency varies a lot for real users: two thirds of samples showed more than 100 ms of variation, the worst clients saw ten times the variation of the best, and latency variation did not fall over six years while throughput rose.",
            "grade": "moderate",
            "boundary": "One study [76] over a large active measurement dataset and passive ISP data. Load-induced queueing explains a large part, with more than 200 ms in the median when it occurs. It measures network latency, not page load directly.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Measuring Latency Variation in the Internet",
                    "url": "https://consensus.app/papers/details/w:323eb6ff-35db-4e83-8511-2f9acfb591b9/?utm_source=claude_desktop",
                    "authors": "Toke Høiland-Jørgensen",
                    "year": 2016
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
    "What did manual inspection of the potential issues do?": [
        {
            "area": "frontend",
            "claimId": "frontend-03",
            "claim": "Automated tools report large numbers of potential issues that require human judgement, and manually inspecting those potential issues significantly changes the evaluation result",
            "grade": "moderate",
            "boundary": "Two case studies, both on public-sector sites in Greece",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Effect of Potential Issues Flagged by Automated Tools on Web Accessibility Evaluation Results: A Case Study on University Department Websites",
                    "url": "https://consensus.app/papers/details/b2410f8c57905b43b3a4dc3d29f899ef/?utm_source=claude_desktop",
                    "authors": "G. Akritidis et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Do Potential Issues Reported by Automated Tools Affect Guideline-based Web Accessibility Evaluation? A Case Study on Greek Public Hospitals",
                    "url": "https://consensus.app/papers/details/eb7c9ff4fd065ed5bfd9c82b2fd11493/?utm_source=claude_desktop",
                    "authors": "Ilias Tzimas et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did mining studies find about trivial package dependencies?": [
        {
            "area": "frontend",
            "claimId": "frontend-77",
            "claim": "A trivial package often brings a large dependency tree with it, with between 11.5% and 18.4% of trivial npm packages having more than 20 dependencies",
            "grade": "moderate",
            "boundary": "[105] found 11.5% and [106] found 18.4% in npm, against 2.9% in PyPI. [107] found that grouping trivial packages always used together would cut the ecosystem dependency count by about 13%",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 107,
                    "title": "Helping or not helping? Why and how trivial packages impact the npm ecosystem",
                    "url": "https://consensus.app/papers/details/w:cfd683f0-6c42-487a-bd24-d88c417cbff7/?utm_source=claude_desktop",
                    "authors": "Xiaowei Chen",
                    "year": 2021
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-92",
            "claim": "Trivial npm packages are safe to depend on because they are well implemented and tested",
            "grade": "folklore",
            "boundary": "Documented as common by [105], where the 88 surveyed developers gave this as the main reason for use, and [106], with 125 developers. Contradicted by [105], where only 45.2% of trivial packages have tests, and [106], where only about 28% of npm trivial packages have tests. Both note the packages appear deployment tested through wide use",
            "role": "distractor",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                }
            ]
        }
    ],
    "What did most developers report about their guideline knowledge?": [
        {
            "area": "frontend",
            "claimId": "frontend-38",
            "claim": "Most developers lack working knowledge of accessibility guidelines, and their formal education did not prepare them for accessibility work.",
            "grade": "strong",
            "boundary": "Convergent surveys across several countries. [52] found formal education inadequate in 77 responses and 10 interviews. [59] found low guideline familiarity among student developers. [53] found low awareness among Kuwaiti professionals. [56] found Android developers largely unaware of design principles and tools. [51] confirms limited guideline knowledge in 110 mobile developers across 43 countries. All are self-report.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                },
                {
                    "n": 53,
                    "title": "Understanding mindsets, skills, current practices, and barriers of adoption of digital accessibility in Kuwait’s software development landscape",
                    "url": "https://consensus.app/papers/details/w:55028a4b-4b2a-4ff0-82f4-4dcb00a16499/?utm_source=claude_desktop",
                    "authors": "Zainab AlMeraj",
                    "year": 2023
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "What did one study find about such metrics on mobile?": [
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
    "What did studies find about LLVM optimizations for WebAssembly?": [
        {
            "area": "frontend",
            "claimId": "frontend-107",
            "claim": "WebAssembly performance relative to JavaScript is not uniform: it varies with the execution environment and differs between micro-benchmarks and real applications",
            "grade": "moderate",
            "boundary": "[142] and [143] report mixed results across settings and find that LLVM optimizations often do not help WebAssembly. [141] found WebAssembly faster but with different differences on micro-benchmarks and real-world benchmarks. [142] and [143] share an author",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "WebAssembly versus JavaScript: Energy and Runtime Performance",
                    "url": "https://consensus.app/papers/details/w:566135ef-8014-468d-898e-cb355fe5dd99/?utm_source=claude_desktop",
                    "authors": "Joao De Macedo",
                    "year": 2022
                }
            ]
        }
    ],
    "What did that ad study find on top news sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-102",
            "claim": "Third-party advertising takes more than 15% of the browser page-load workload, about 88% of that ad cost is JavaScript, and two well-known ad domains cause 35% of it",
            "grade": "moderate",
            "boundary": "One measurement study [63] in Chrome. On smartphones the ad cost was 7% lower. Top news sites included unknown third-party ads. It covers ads only, not analytics or other third-party scripts",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "What did that compute breakdown study leave unmeasured?": [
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
    "What did that CSS tooling survey measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-65",
            "claim": "Most front-end developers use a CSS processing tool, and Sass is the dominant choice",
            "grade": "moderate",
            "boundary": "[87] and [88] both analyze a 2016 front-end tooling survey of 4,715 developers: 86.36% use a CSS processing tool, 63.39% choose Sass, and Less fell from 15.19% to 10.14% in a year. One self-selected survey, mostly experienced developers, one year. Adoption only, no outcome",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "A Survey on CSS Preprocessors",
                    "url": "https://consensus.app/papers/details/w:945f42f5-86f3-421e-bd40-75a0158fc6b9/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2017
                },
                {
                    "n": 88,
                    "title": "CSS Preprocessing: Tools and Automation Techniques",
                    "url": "https://consensus.app/papers/details/w:8b9d3df2-c0b9-485b-b5d9-c5b755bf1cf0/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2018
                }
            ]
        }
    ],
    "What did that npm bloat study leave unmeasured?": [
        {
            "area": "frontend",
            "claimId": "frontend-82",
            "claim": "About half of the dependencies in a package dependency tree are bloated, and the bloat sits mostly in indirect dependencies",
            "grade": "strong",
            "boundary": "[112] found 50.6% of 50,488 dependencies of 91 CommonJS packages bloated, 13.8% of direct against 51.3% of indirect. The same shape replicates in Maven, 57% of transitive [113], and PyPI, more than 50% [114]. [112] is server-side npm. Client bundles were not measured",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Detecting and removing bloated dependencies in CommonJS packages",
                    "url": "https://consensus.app/papers/details/w:0e60a1e7-059f-4ed8-9a8b-84efccacae32/?utm_source=claude_desktop",
                    "authors": "Yuxin Liu",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "César Soto-Valero",
                    "year": 2021
                },
                {
                    "n": 114,
                    "title": "Bloat beneath Python’s Scales: A Fine-Grained Inter-Project Dependency Analysis",
                    "url": "https://consensus.app/papers/details/w:4d3ac04b-6ebe-4475-bcce-58a95ea2bacc/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos",
                    "year": 2024
                }
            ]
        }
    ],
    "What did that type checker bug study not measure?": [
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
        }
    ],
    "What did the authors caution about that result?": [
        {
            "area": "frontend",
            "claimId": "frontend-81",
            "claim": "Packages compiled into a bundle are updated faster than the same packages included from a public CDN",
            "grade": "moderate",
            "boundary": "[111] crawled the Tranco top 100,000 and found bundled packages updated significantly faster longitudinally, with CDN URLs 7 to 10 times more likely to include a known vulnerable version. The authors caution that a few large vendors drive much of the timely updating",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the developers show about those new features?": [
        {
            "area": "frontend",
            "claimId": "frontend-128",
            "claim": "Developers show widespread confusion about newly introduced JavaScript features, keep using deprecated and problematic features, and rarely use the object-oriented features",
            "grade": "moderate",
            "boundary": "One study [167] of more than one million scripts and interviews with 152 developers. Data from 2016, before most modern syntax was common",
            "role": "key",
            "sources": [
                {
                    "n": 167,
                    "title": "Growing a language: An empirical study on how (and why) developers use some recently-introduced and/or recently-evolving JavaScript features",
                    "url": "https://consensus.app/papers/details/w:d3766d51-2659-4b4e-befc-f36b3a185243/?utm_source=claude_desktop",
                    "authors": "Munawar Hafiz",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the extra eight workers add?": [
        {
            "area": "frontend",
            "claimId": "frontend-106",
            "claim": "The speedup from parallel Web Workers is limited and depends on the task, the hardware and the browser",
            "grade": "moderate",
            "boundary": "[153] found at best 67% more computational power with eight workers, and only 3% to 9% more with sixteen. [155] found Web Workers slower than OpenMP in every test. [154] found that scaling differs across processor microarchitectures and browsers. Two of the three are student theses",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 154,
                    "title": "Performance Scalability Analysis of JavaScript Applications with Web Workers",
                    "url": "https://consensus.app/papers/details/w:63d28940-500a-44e8-b69b-f2ec39bbc626/?utm_source=claude_desktop",
                    "authors": "Javier Verdú and Alex Pajuelo",
                    "year": 2015
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the gap between their error counts show?": [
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
    "What did the most common TypeScript faults correlate with?": [
        {
            "area": "frontend",
            "claimId": "frontend-122",
            "claim": "Bugs in real TypeScript projects are dominated by tooling and configuration faults, API misuse and asynchronous error handling rather than logic or type errors, and these faults correlate with build complexity",
            "grade": "moderate",
            "boundary": "One study [138] of 633 bug reports from 16 repositories. Its comparison with JavaScript studies suggests that typing reduced runtime and type errors and moved fragility to build systems",
            "role": "key",
            "sources": [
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
    "What did the move cost in extra memory?": [
        {
            "area": "frontend",
            "claimId": "frontend-105",
            "claim": "Moving heavy work off the main thread into Web Workers keeps a page responsive, at a small memory cost",
            "grade": "moderate",
            "boundary": "[153] found that a page that froze became fully responsive when the work moved to a worker. [140] moved third-party scripts into a worker on three sites and reduced blocking time by up to 51.8%, with 1% to 4% more memory. Both are small experiments",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 140,
                    "title": "Website Optimization by Relocating Third-Party Script Using Web Worker",
                    "url": "https://consensus.app/papers/details/w:7c88cb82-96ca-43ef-99fd-fa795bad2276/?utm_source=claude_desktop",
                    "authors": "Nur Rokhman and Muhammad Pazrin Andreanor",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the study find about the shape of those fixes?": [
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
        }
    ],
    "What did they find about the DOM?": [
        {
            "area": "frontend",
            "claimId": "frontend-99",
            "claim": "Web pages make little use of multi-core hardware, and a mobile browser uses no more than two cores during page load whatever the number available",
            "grade": "moderate",
            "boundary": "[152] found that page load time changed only a little when cores went from four to one. [156] surveyed 174 web developers and studied 12 applications, and found that current web applications make little use of hardware parallelism and that the DOM has no concurrent implementation",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "What did those duplication studies measure?": [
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
    "What did those indexing studies actually measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-88",
            "claim": "Server-rendered pages are more readily indexed by search engines than client-rendered single-page applications",
            "grade": "moderate",
            "boundary": "[122] measured a higher search engine optimization audit score for server rendering. [123] simulated Googlebot and Yandexbot with cURL against equivalent React and Next.js builds and found the pure client-rendered build falling short. Audit scores and simulated crawlers, not measured rankings",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Comparison between client-side and server-side rendering in the web development",
                    "url": "https://consensus.app/papers/details/w:9efca716-2164-40f0-a4e2-41a2fb548239/?utm_source=claude_desktop",
                    "authors": "Taufan Fadhilah Iskandar",
                    "year": 2020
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
    "What did those leak searches find in popular code?": [
        {
            "area": "frontend",
            "claimId": "frontend-110",
            "claim": "Memory leaks are common in real web applications and popular libraries despite garbage collection, often from event listeners that are never removed or cleanup routines that are never called",
            "grade": "moderate",
            "boundary": "[145] found and fixed more than 50 leaks in Airbnb, AngularJS, Google Analytics, Google Maps SDK and jQuery. [146] found 89 leaks across Gmail, Docs, Spreadsheets, Books and Closure. [144] found leaks in large popular applications. [147] states that single page applications stay open for hours or days, so leaks accumulate",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                },
                {
                    "n": 144,
                    "title": "LeakSpot: detection and diagnosis of memory leaks in JavaScript applications",
                    "url": "https://consensus.app/papers/details/w:e5bddb3e-37fb-4167-b83a-11faf3ba5392/?utm_source=claude_desktop",
                    "authors": "Masoomeh Rudafshani and Paul A. S. Ward",
                    "year": 2016
                },
                {
                    "n": 147,
                    "title": "Leakpair: Proactive Repairing of Memory Leaks in Single Page Web Applications",
                    "url": "https://consensus.app/papers/details/w:66fe381f-405c-42be-9a0e-c1762229c6a4/?utm_source=claude_desktop",
                    "authors": "Arooba Shahoor",
                    "year": 2023
                }
            ]
        }
    ],
    "What did those warnings need before they counted?": [
        {
            "area": "frontend",
            "claimId": "frontend-03",
            "claim": "Automated tools report large numbers of potential issues that require human judgement, and manually inspecting those potential issues significantly changes the evaluation result",
            "grade": "moderate",
            "boundary": "Two case studies, both on public-sector sites in Greece",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Effect of Potential Issues Flagged by Automated Tools on Web Accessibility Evaluation Results: A Case Study on University Department Websites",
                    "url": "https://consensus.app/papers/details/b2410f8c57905b43b3a4dc3d29f899ef/?utm_source=claude_desktop",
                    "authors": "G. Akritidis et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Do Potential Issues Reported by Automated Tools Affect Guideline-based Web Accessibility Evaluation? A Case Study on Greek Public Hospitals",
                    "url": "https://consensus.app/papers/details/eb7c9ff4fd065ed5bfd9c82b2fd11493/?utm_source=claude_desktop",
                    "authors": "Ilias Tzimas et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did video apps use that browsing did not?": [
        {
            "area": "frontend",
            "claimId": "frontend-101",
            "claim": "Web browsing is more sensitive to low-end phone hardware than video applications are, and CPU clock frequency is the device factor that matters most for page load time",
            "grade": "moderate",
            "boundary": "[152] found that video uses coprocessors and many cores while browsing does not. Page load time also doubled when memory went from 2GB to 512MB. [151] reports that script processing time is tripled on low-end devices compared to desktops",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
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
    "What do the cross-browser studies offer on that split?": [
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
    "What do those cross-browser detector figures not measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-67",
            "claim": "Automated cross-browser detection catches most incompatibilities but not all, and dynamic content such as timers, asynchronous requests and advertisements is the main source of error",
            "grade": "moderate",
            "boundary": "[92] reached 83% precision and 93% recall on 21 real JavaScript applications. [93] reached 79% accuracy on 1,052 websites with a fine-tuned vision language model. Both name dynamic or nondeterministic elements as the hard case. Tool accuracy, not a measure of what reaches production",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "X-Check: Improving Effectiveness and Efficiency of Cross-Browser Issues Detection for JavaScript-Based Web Applications",
                    "url": "https://consensus.app/papers/details/w:bf856d0b-3e52-4406-8c73-0795046e7fda/?utm_source=claude_desktop",
                    "authors": "Guoquan Wu",
                    "year": 2021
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
    "What does a speedup measured on one engine show?": [
        {
            "area": "frontend",
            "claimId": "frontend-96",
            "claim": "A JavaScript performance optimization that helps on one engine often does not help on others, and only 42.68% of real optimizations improved performance consistently across all tested versions of V8 and SpiderMonkey",
            "grade": "moderate",
            "boundary": "One study [133], 98 fixed issues, several engine versions. Engines change, so the exact share will move. The finding is that a fix measured on one engine does not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Performance issues and optimizations in JavaScript: an empirical study",
                    "url": "https://consensus.app/papers/details/w:5aca84a4-7bb3-4990-b150-406e2d34a2b2/?utm_source=claude_desktop",
                    "authors": "Marija Selakovic and Michael Pradel",
                    "year": 2016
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
    "What does that causal smell finding rest on?": [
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
    "What does that crawl leave unknown about the unused CSS?": [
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
    "What does that desktop score prove?": [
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
    "What does that platform dataset fail to separate from the platform?": [
        {
            "area": "frontend",
            "claimId": "frontend-51",
            "claim": "Field Core Web Vitals pass rates differ widely by e-commerce platform: in August 2026, 76.5% of Shopify sites passed all three metrics on mobile against 39.5% of WooCommerce sites and 53.0% of all websites.",
            "grade": "moderate",
            "boundary": "One dataset [66] built from Chrome UX Report data through HTTP Archive, deposited on Zenodo and not peer reviewed. Platform is detected from the home page only. It is correlational and does not separate the platform from hosting or site owner choices.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Ecommerce site speed by platform: Core Web Vitals from real visitors, 2020-2026",
                    "url": "https://consensus.app/papers/details/w:9d7177bd-b521-4bd5-a8d2-081c6f7638ef/?utm_source=claude_desktop",
                    "authors": "Adrian Wadowski",
                    "year": 2026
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
    "What drove the choice of framework most?": [
        {
            "area": "frontend",
            "claimId": "frontend-91",
            "claim": "Developers choose a front-end framework mainly on popularity and learnability, and migrating between frameworks takes at least as long as the project spent on the old one",
            "grade": "moderate",
            "boundary": "[131] surveyed 49 developers: one in four planned to migrate, and in all migrating projects studied the migration time was greater than or equal to the time spent on the old framework. Small sample, the authors state the findings are not fully generalizable",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "On the (un‐)adoption of JavaScript front‐end frameworks",
                    "url": "https://consensus.app/papers/details/w:ec67a099-8af3-4cf7-8e73-514ce39eb35a/?utm_source=claude_desktop",
                    "authors": "Fábio Ferreira",
                    "year": 2021
                }
            ]
        }
    ],
    "What evidence backs that finding on scanned sites?": [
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
    "What explained a large part of that latency variation?": [
        {
            "area": "frontend",
            "claimId": "frontend-54",
            "claim": "Network latency varies a lot for real users: two thirds of samples showed more than 100 ms of variation, the worst clients saw ten times the variation of the best, and latency variation did not fall over six years while throughput rose.",
            "grade": "moderate",
            "boundary": "One study [76] over a large active measurement dataset and passive ISP data. Load-induced queueing explains a large part, with more than 200 ms in the median when it occurs. It measures network latency, not page load directly.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Measuring Latency Variation in the Internet",
                    "url": "https://consensus.app/papers/details/w:323eb6ff-35db-4e83-8511-2f9acfb591b9/?utm_source=claude_desktop",
                    "authors": "Toke Høiland-Jørgensen",
                    "year": 2016
                }
            ]
        }
    ],
    "What explained more of those problems than any single smell?": [
        {
            "area": "frontend",
            "claimId": "frontend-20",
            "claim": "The overall role of code smells in maintainability is relatively minor, with roughly 30% of observed maintenance problems relating to smelly files, and interactions between co-located or coupled smells explain more than individual smells do",
            "grade": "moderate",
            "boundary": "Two studies, one research group, not web-specific",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "To what extent can maintenance problems be predicted by code smell detection? An empirical study",
                    "url": "https://consensus.app/papers/details/dcf602f5a07c58518f01b75e60813678/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                },
                {
                    "n": 30,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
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
    "What had that earlier work found for React against Vue?": [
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
    "What happened to page load time with less memory?": [
        {
            "area": "frontend",
            "claimId": "frontend-101",
            "claim": "Web browsing is more sensitive to low-end phone hardware than video applications are, and CPU clock frequency is the device factor that matters most for page load time",
            "grade": "moderate",
            "boundary": "[152] found that video uses coprocessors and many cores while browsing does not. Page load time also doubled when memory went from 2GB to 512MB. [151] reports that script processing time is tripled on low-end devices compared to desktops",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened to the load time of those pages?": [
        {
            "area": "frontend",
            "claimId": "frontend-103",
            "claim": "Removing unused or non-essential JavaScript measurably reduces mobile page load time and network transfer",
            "grade": "moderate",
            "boundary": "[117] removed dead code from 30 mobile web apps on an Android device and found shorter load time and fewer bytes transferred. [151] blocked non-essential JavaScript on 500 popular pages on real 3G and 4G networks and cut page load time by 50%. Both are mobile only",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened to the share of developers choosing Less?": [
        {
            "area": "frontend",
            "claimId": "frontend-65",
            "claim": "Most front-end developers use a CSS processing tool, and Sass is the dominant choice",
            "grade": "moderate",
            "boundary": "[87] and [88] both analyze a 2016 front-end tooling survey of 4,715 developers: 86.36% use a CSS processing tool, 63.39% choose Sass, and Less fell from 15.19% to 10.14% in a year. One self-selected survey, mostly experienced developers, one year. Adoption only, no outcome",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "A Survey on CSS Preprocessors",
                    "url": "https://consensus.app/papers/details/w:945f42f5-86f3-421e-bd40-75a0158fc6b9/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2017
                },
                {
                    "n": 88,
                    "title": "CSS Preprocessing: Tools and Automation Techniques",
                    "url": "https://consensus.app/papers/details/w:8b9d3df2-c0b9-485b-b5d9-c5b755bf1cf0/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2018
                }
            ]
        }
    ],
    "What happened to their load time and transferred bytes?": [
        {
            "area": "frontend",
            "claimId": "frontend-84",
            "claim": "Removing JavaScript dead code from mobile web apps shortens load time and significantly reduces the bytes transferred",
            "grade": "moderate",
            "boundary": "[117] applied Lacuna at four optimization levels to 30 third-party mobile web apps on an Android device. Dead code is attributed mainly to third-party libraries and frameworks. One device platform, one tool",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened when such work moved into a worker?": [
        {
            "area": "frontend",
            "claimId": "frontend-105",
            "claim": "Moving heavy work off the main thread into Web Workers keeps a page responsive, at a small memory cost",
            "grade": "moderate",
            "boundary": "[153] found that a page that froze became fully responsive when the work moved to a worker. [140] moved third-party scripts into a worker on three sites and reduced blocking time by up to 51.8%, with 1% to 4% more memory. Both are small experiments",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 140,
                    "title": "Website Optimization by Relocating Third-Party Script Using Web Worker",
                    "url": "https://consensus.app/papers/details/w:7c88cb82-96ca-43ef-99fd-fa795bad2276/?utm_source=claude_desktop",
                    "authors": "Nur Rokhman and Muhammad Pazrin Andreanor",
                    "year": 2026
                }
            ]
        }
    ],
    "What has page weight done since 2010?": [
        {
            "area": "frontend",
            "claimId": "frontend-58",
            "claim": "Page weight keeps growing over time, and desktop pages grew faster than their mobile versions.",
            "grade": "moderate",
            "boundary": "[72] cites HTTP Archive data that desktop pages grew 525% since 2010 to a median of 2,900 KB, and its own case study found images at 50% to 65% of page size. [73] measured two years of desktop and mobile pages and found initial page view sizes and object counts grew faster for desktop. [72] is a single-site case study plus a secondary figure. [73] dates from 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Wasteback Machine: a method for quantitative measurement of the archived web",
                    "url": "https://consensus.app/papers/details/w:ddcc4427-90b5-4518-bdea-cafe15cbd69f/?utm_source=claude_desktop",
                    "authors": "David Mahoney",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Desktop and mobile web page comparison: characteristics, trends, and implications",
                    "url": "https://consensus.app/papers/details/w:a8f3ac29-3379-41aa-9399-34019989c0e5/?utm_source=claude_desktop",
                    "authors": "Troy A. Johnson and Patrick Seeling",
                    "year": 2014
                }
            ]
        }
    ],
    "What is the catch with metrics that track perception better?": [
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
    "What is the risk of that dynamic removal?": [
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
    "What kind of apps did those studies measure?": [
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
    "What kind of changes did those evaluations test against?": [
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
    "What kind of evidence backs that session stage finding?": [
        {
            "area": "frontend",
            "claimId": "frontend-26",
            "claim": "Sensitivity to slowdown varies across a single session, and is highest at the checkout stage",
            "grade": "moderate",
            "boundary": "One online retailer, observational",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Need for Speed: The Impact of In-Process Delays on Customer Behavior in Online Retail",
                    "url": "https://consensus.app/papers/details/05bb8ce52f185cd58e2f8e933fe956ac/?utm_source=claude_desktop",
                    "authors": "Santiago Gallino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What kind of evidence did those main-thread offloading studies give?": [
        {
            "area": "frontend",
            "claimId": "frontend-105",
            "claim": "Moving heavy work off the main thread into Web Workers keeps a page responsive, at a small memory cost",
            "grade": "moderate",
            "boundary": "[153] found that a page that froze became fully responsive when the work moved to a worker. [140] moved third-party scripts into a worker on three sites and reduced blocking time by up to 51.8%, with 1% to 4% more memory. Both are small experiments",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 140,
                    "title": "Website Optimization by Relocating Third-Party Script Using Web Worker",
                    "url": "https://consensus.app/papers/details/w:7c88cb82-96ca-43ef-99fd-fa795bad2276/?utm_source=claude_desktop",
                    "authors": "Nur Rokhman and Muhammad Pazrin Andreanor",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence do those developer surveys give?": [
        {
            "area": "frontend",
            "claimId": "frontend-38",
            "claim": "Most developers lack working knowledge of accessibility guidelines, and their formal education did not prepare them for accessibility work.",
            "grade": "strong",
            "boundary": "Convergent surveys across several countries. [52] found formal education inadequate in 77 responses and 10 interviews. [59] found low guideline familiarity among student developers. [53] found low awareness among Kuwaiti professionals. [56] found Android developers largely unaware of design principles and tools. [51] confirms limited guideline knowledge in 110 mobile developers across 43 countries. All are self-report.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                },
                {
                    "n": 53,
                    "title": "Understanding mindsets, skills, current practices, and barriers of adoption of digital accessibility in Kuwait’s software development landscape",
                    "url": "https://consensus.app/papers/details/w:55028a4b-4b2a-4ff0-82f4-4dcb00a16499/?utm_source=claude_desktop",
                    "authors": "Zainab AlMeraj",
                    "year": 2023
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "What kind of evidence is that page load figure?": [
        {
            "area": "frontend",
            "claimId": "frontend-104",
            "claim": "JavaScript execution has a measurable causal effect on desktop page load time: a 40% speedup of JavaScript is predicted to improve Chromium page load by more than 8.5% under typical network conditions",
            "grade": "moderate",
            "boundary": "One causal-profiling study [148] of the Chromium desktop browser. The figure is a predicted what-if effect, not a measured field result",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "What-If Analysis of Page Load Time in Web Browsers Using Causal Profiling",
                    "url": "https://consensus.app/papers/details/w:2e7c64f1-29f7-4429-8474-2d32896fb4e9/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2019
                }
            ]
        }
    ],
    "What kind of fixes did teams usually make?": [
        {
            "area": "frontend",
            "claimId": "frontend-39",
            "claim": "Accessibility is usually addressed late and in a simple, short-term way, and organizational factors such as priorities, timelines and budget strongly decide whether it succeeds.",
            "grade": "moderate",
            "boundary": "Mixed-methods evidence. [50] has 15 interviews and 365 survey respondents in 26 countries. [51] found mobile developers test compliance late. [52] names timelines that do not account for retroactive change. All are practitioner self-report, not observed project outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Accessibility in Software Practice: A Practitioner’s Perspective",
                    "url": "https://consensus.app/papers/details/w:fbf9e71d-7aba-404d-86f7-cad58da8ced0/?utm_source=claude_desktop",
                    "authors": "Tingting Bi",
                    "year": 2022
                },
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                }
            ]
        }
    ],
    "What kind of link can that developer survey show?": [
        {
            "area": "frontend",
            "claimId": "frontend-40",
            "claim": "Developers who are more familiar with accessibility guidelines implement significantly more accessibility features, and testing diversity grows with experience.",
            "grade": "moderate",
            "boundary": "One survey of 110 mobile developers in 43 countries [51], with statistical comparison. [59] supports the role of education in guideline use for student developers. Self-reported features, not audited apps. Correlation, not cause.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "What kind of measurement did those rendering comparisons use?": [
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
        }
    ],
    "What kind of source backs that figure?": [
        {
            "area": "frontend",
            "claimId": "frontend-64",
            "claim": "Undoing style, where a property is set, overridden and set back, is common in real CSS, at about one detection for every four style rules",
            "grade": "moderate",
            "boundary": "[27] reports a study of 41 well-known websites that found the ratio of undoing-style detections to style rules at 25%, with 2060 occurrences on average per site. Second-hand report in a thesis. The original paper was not returned by a search",
            "role": "key",
            "sources": [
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
    "What kind of sources back that research?": [
        {
            "area": "frontend",
            "claimId": "frontend-18",
            "claim": "CSS code smells such as duplicated rules and hard-coded values are highly prevalent even in sites built with established web frameworks",
            "grade": "moderate",
            "boundary": "One thesis and one detector paper; prevalence only, no outcome measured",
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
                    "n": 31,
                    "title": "JSNOSE: Detecting JavaScript Code Smells",
                    "url": "https://consensus.app/papers/details/e68e4b25b1e25a6cb130cacc60c672db/?utm_source=claude_desktop",
                    "authors": "Amin Milani Fard et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What limits how far that device result reaches?": [
        {
            "area": "frontend",
            "claimId": "frontend-55",
            "claim": "On mobile, device processing power has a large effect on page load: one phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular.",
            "grade": "moderate",
            "boundary": "One real-user study [77] from Akamai with more than 10 million samples for one e-commerce page. It is an arXiv preprint, not peer reviewed, and dates from 2016. One URL only.",
            "role": "key",
            "sources": [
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
    "What limits how far that responsive layout study reaches?": [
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
    "What limits how far that result reaches?": [
        {
            "area": "frontend",
            "claimId": "frontend-15",
            "claim": "JavaScript files containing code smells have substantially higher fault hazard rates than smell-free files, reported between 33% and 65% higher",
            "grade": "moderate",
            "boundary": "Two studies, the second a large-scale replication of the first; smell detection is tool-defined",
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
    "What limits how far that version study reaches?": [
        {
            "area": "frontend",
            "claimId": "frontend-80",
            "claim": "Fear of upgrade breakage keeps old major versions of front-end libraries in wide use long after newer versions ship",
            "grade": "moderate",
            "boundary": "[110] found jQuery 1.12.4, released May 2016, still dominant at 28.5% of websites over four years, and found compatibility concerns named in developer communities as a major reason. jQuery-Migrate 1.4.1 accounted for 50.0% of its usage. One library, observational",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                }
            ]
        }
    ],
    "What limits how far their results apply to a React app today?": [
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
    "What limits how far those eval figures speak for today?": [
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
    "What limits how far those render-blocking CSS figures reach?": [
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
    "What limits how long that comparison will hold?": [
        {
            "area": "frontend",
            "claimId": "frontend-07",
            "claim": "Large language models classify more WCAG criteria than traditional tools but are less reliable at deciding applicability, so they suit human-in-the-loop review rather than replacing it",
            "grade": "moderate",
            "boundary": "One 2026 study; the models tested will date quickly",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "An empirical investigation of Large Language Models for automated software compliance testing: Evidence from web accessibility",
                    "url": "https://consensus.app/papers/details/42958ed4b96f5dfb9a71e1523c311824/?utm_source=claude_desktop",
                    "authors": "Juan Miguel López et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the reach of the trivial package figures?": [
        {
            "area": "frontend",
            "claimId": "frontend-75",
            "claim": "Trivial packages that implement only a few lines of code are common in npm, about one package in six",
            "grade": "moderate",
            "boundary": "[105] mined more than 230,000 npm packages: 16.8% are trivial and their use is increasing. [106] extended this to more than 500,000 packages, 16.0% in npm against 10.5% in PyPI. [108] confirms 16.8% in the dependency network. One research group, one definition of trivial",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "What made a race count as harmful in that study?": [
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
    "What made those properties hard for novices?": [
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
    "What made up most of the ad cost in the browser?": [
        {
            "area": "frontend",
            "claimId": "frontend-102",
            "claim": "Third-party advertising takes more than 15% of the browser page-load workload, about 88% of that ad cost is JavaScript, and two well-known ad domains cause 35% of it",
            "grade": "moderate",
            "boundary": "One measurement study [63] in Chrome. On smartphones the ad cost was 7% lower. Top news sites included unknown third-party ads. It covers ads only, not analytics or other third-party scripts",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "What median desktop page weight does that data show?": [
        {
            "area": "frontend",
            "claimId": "frontend-58",
            "claim": "Page weight keeps growing over time, and desktop pages grew faster than their mobile versions.",
            "grade": "moderate",
            "boundary": "[72] cites HTTP Archive data that desktop pages grew 525% since 2010 to a median of 2,900 KB, and its own case study found images at 50% to 65% of page size. [73] measured two years of desktop and mobile pages and found initial page view sizes and object counts grew faster for desktop. [72] is a single-site case study plus a secondary figure. [73] dates from 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Wasteback Machine: a method for quantitative measurement of the archived web",
                    "url": "https://consensus.app/papers/details/w:ddcc4427-90b5-4518-bdea-cafe15cbd69f/?utm_source=claude_desktop",
                    "authors": "David Mahoney",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Desktop and mobile web page comparison: characteristics, trends, and implications",
                    "url": "https://consensus.app/papers/details/w:a8f3ac29-3379-41aa-9399-34019989c0e5/?utm_source=claude_desktop",
                    "authors": "Troy A. Johnson and Patrick Seeling",
                    "year": 2014
                }
            ]
        }
    ],
    "What outcome did those CSS smell studies measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-18",
            "claim": "CSS code smells such as duplicated rules and hard-coded values are highly prevalent even in sites built with established web frameworks",
            "grade": "moderate",
            "boundary": "One thesis and one detector paper; prevalence only, no outcome measured",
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
                    "n": 31,
                    "title": "JSNOSE: Detecting JavaScript Code Smells",
                    "url": "https://consensus.app/papers/details/e68e4b25b1e25a6cb130cacc60c672db/?utm_source=claude_desktop",
                    "authors": "Amin Milani Fard et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What page load gain did the profiling report?": [
        {
            "area": "frontend",
            "claimId": "frontend-104",
            "claim": "JavaScript execution has a measurable causal effect on desktop page load time: a 40% speedup of JavaScript is predicted to improve Chromium page load by more than 8.5% under typical network conditions",
            "grade": "moderate",
            "boundary": "One causal-profiling study [148] of the Chromium desktop browser. The figure is a predicted what-if effect, not a measured field result",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "What-If Analysis of Page Load Time in Web Browsers Using Causal Profiling",
                    "url": "https://consensus.app/papers/details/w:2e7c64f1-29f7-4429-8474-2d32896fb4e9/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2019
                }
            ]
        }
    ],
    "What problem did practitioners report with those project timelines?": [
        {
            "area": "frontend",
            "claimId": "frontend-39",
            "claim": "Accessibility is usually addressed late and in a simple, short-term way, and organizational factors such as priorities, timelines and budget strongly decide whether it succeeds.",
            "grade": "moderate",
            "boundary": "Mixed-methods evidence. [50] has 15 interviews and 365 survey respondents in 26 countries. [51] found mobile developers test compliance late. [52] names timelines that do not account for retroactive change. All are practitioner self-report, not observed project outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Accessibility in Software Practice: A Practitioner’s Perspective",
                    "url": "https://consensus.app/papers/details/w:fbf9e71d-7aba-404d-86f7-cad58da8ced0/?utm_source=claude_desktop",
                    "authors": "Tingting Bi",
                    "year": 2022
                },
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                }
            ]
        }
    ],
    "What reason did developer communities name for staying on it?": [
        {
            "area": "frontend",
            "claimId": "frontend-80",
            "claim": "Fear of upgrade breakage keeps old major versions of front-end libraries in wide use long after newer versions ship",
            "grade": "moderate",
            "boundary": "[110] found jQuery 1.12.4, released May 2016, still dominant at 28.5% of websites over four years, and found compatibility concerns named in developer communities as a major reason. jQuery-Migrate 1.4.1 accounted for 50.0% of its usage. One library, observational",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                }
            ]
        }
    ],
    "What recall did that detector reach?": [
        {
            "area": "frontend",
            "claimId": "frontend-67",
            "claim": "Automated cross-browser detection catches most incompatibilities but not all, and dynamic content such as timers, asynchronous requests and advertisements is the main source of error",
            "grade": "moderate",
            "boundary": "[92] reached 83% precision and 93% recall on 21 real JavaScript applications. [93] reached 79% accuracy on 1,052 websites with a fine-tuned vision language model. Both name dynamic or nondeterministic elements as the hard case. Tool accuracy, not a measure of what reaches production",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "X-Check: Improving Effectiveness and Efficiency of Cross-Browser Issues Detection for JavaScript-Based Web Applications",
                    "url": "https://consensus.app/papers/details/w:bf856d0b-3e52-4406-8c73-0795046e7fda/?utm_source=claude_desktop",
                    "authors": "Guoquan Wu",
                    "year": 2021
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
    "What role did the results support for the models?": [
        {
            "area": "frontend",
            "claimId": "frontend-07",
            "claim": "Large language models classify more WCAG criteria than traditional tools but are less reliable at deciding applicability, so they suit human-in-the-loop review rather than replacing it",
            "grade": "moderate",
            "boundary": "One 2026 study; the models tested will date quickly",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "An empirical investigation of Large Language Models for automated software compliance testing: Evidence from web accessibility",
                    "url": "https://consensus.app/papers/details/42958ed4b96f5dfb9a71e1523c311824/?utm_source=claude_desktop",
                    "authors": "Juan Miguel López et al.",
                    "year": 2026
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
    "What share had missing semantic structure or misused ARIA roles?": [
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
    "What share loaded several different jQuery versions in one page?": [
        {
            "area": "frontend",
            "claimId": "frontend-79",
            "claim": "Ad hoc script inclusion causes some sites to load several versions of the same library into one page",
            "grade": "moderate",
            "boundary": "[109] found that 10.9% of jQuery sites in the Alexa crawl load multiple different jQuery versions in one document, and 4.2% load the same version more than once. Transitive inclusion through ads and third-party code is a main cause. One crawl, 2017",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of all those dependencies were bloated?": [
        {
            "area": "frontend",
            "claimId": "frontend-82",
            "claim": "About half of the dependencies in a package dependency tree are bloated, and the bloat sits mostly in indirect dependencies",
            "grade": "strong",
            "boundary": "[112] found 50.6% of 50,488 dependencies of 91 CommonJS packages bloated, 13.8% of direct against 51.3% of indirect. The same shape replicates in Maven, 57% of transitive [113], and PyPI, more than 50% [114]. [112] is server-side npm. Client bundles were not measured",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Detecting and removing bloated dependencies in CommonJS packages",
                    "url": "https://consensus.app/papers/details/w:0e60a1e7-059f-4ed8-9a8b-84efccacae32/?utm_source=claude_desktop",
                    "authors": "Yuxin Liu",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "César Soto-Valero",
                    "year": 2021
                },
                {
                    "n": 114,
                    "title": "Bloat beneath Python’s Scales: A Fine-Grained Inter-Project Dependency Analysis",
                    "url": "https://consensus.app/papers/details/w:4d3ac04b-6ebe-4475-bcce-58a95ea2bacc/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of all websites passed all three metrics?": [
        {
            "area": "frontend",
            "claimId": "frontend-51",
            "claim": "Field Core Web Vitals pass rates differ widely by e-commerce platform: in August 2026, 76.5% of Shopify sites passed all three metrics on mobile against 39.5% of WooCommerce sites and 53.0% of all websites.",
            "grade": "moderate",
            "boundary": "One dataset [66] built from Chrome UX Report data through HTTP Archive, deposited on Zenodo and not peer reviewed. Platform is detected from the home page only. It is correlational and does not separate the platform from hosting or site owner choices.",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Ecommerce site speed by platform: Core Web Vitals from real visitors, 2020-2026",
                    "url": "https://consensus.app/papers/details/w:9d7177bd-b521-4bd5-a8d2-081c6f7638ef/?utm_source=claude_desktop",
                    "authors": "Adrian Wadowski",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of complex interactive components had defects?": [
        {
            "area": "frontend",
            "claimId": "frontend-43",
            "claim": "Complex interactive components carry most screen reader defects, and static scanners miss runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated.",
            "grade": "moderate",
            "boundary": "[78] tested 126 components across browser and screen reader pairs: 84.38% of complex interactive components had defects, and automated tools under-detected by up to 58.21%. [48] simulated NVDA navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. [80] reached 69.2% coverage of expert-found errors on 14 mobile screens, against 31.3% for a widely used rule-based checker. [78] is a low-profile venue.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Automated Detection of Web Application Navigation Barriers for Screen Reader Users",
                    "url": "https://consensus.app/papers/details/w:a6948773-aaa4-41e5-bb43-af2a5f8ff073/?utm_source=claude_desktop",
                    "authors": "Shubhi Jain",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "ScreenAudit: Detecting Screen Reader Accessibility Errors in Mobile Apps Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:5e3c9917-5eed-40f8-9239-4ad4036b495d/?utm_source=claude_desktop",
                    "authors": "Mingyuan Zhong",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of criteria did they judge tools to address correctly?": [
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
    "What share of detected failures did such repair resolve?": [
        {
            "area": "frontend",
            "claimId": "frontend-72",
            "claim": "Search-based automated CSS repair resolves the large majority of detected presentation failures, and users rate the repaired pages better than the originals",
            "grade": "strong",
            "boundary": "Four independent evaluations: internationalization failures 98% of 23 pages [99] and 94% of 46 pages [100], mobile-friendly problems 95% of subjects [101] and 94% of 38 pages [102]. User studies in [99] [100] [101] preferred the repaired versions. Detected failures only. Repair success is judged by the tools' own oracles",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "Effective automated repair of internationalization presentation failures in web applications using style similarity clustering and search‐based techniques",
                    "url": "https://consensus.app/papers/details/w:7c13f849-b35e-4c71-8330-f84d76bd2115/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2020
                },
                {
                    "n": 101,
                    "title": "Automated repair of mobile friendly problems in web pages",
                    "url": "https://consensus.app/papers/details/w:b9e2ff73-63c1-496b-adae-90c3b23ed95d/?utm_source=claude_desktop",
                    "authors": "Sonai Mahajan",
                    "year": 2018
                },
                {
                    "n": 102,
                    "title": "Usability and Aesthetics: Better Together for Automated Repair of Web Pages",
                    "url": "https://consensus.app/papers/details/w:f544e6aa-aa79-48ae-9ac6-08b6fb34d244/?utm_source=claude_desktop",
                    "authors": "Thanh Le-Cong",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of external CSS loaded as render-blocking?": [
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
    "What share of function executions performed an implicit type coercion?": [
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
    "What share of its usage was version 1.4.1?": [
        {
            "area": "frontend",
            "claimId": "frontend-80",
            "claim": "Fear of upgrade breakage keeps old major versions of front-end libraries in wide use long after newer versions ship",
            "grade": "moderate",
            "boundary": "[110] found jQuery 1.12.4, released May 2016, still dominant at 28.5% of websites over four years, and found compatibility concerns named in developer communities as a major reason. jQuery-Migrate 1.4.1 accounted for 50.0% of its usage. One library, observational",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of jQuery sites loaded the same version more than once?": [
        {
            "area": "frontend",
            "claimId": "frontend-79",
            "claim": "Ad hoc script inclusion causes some sites to load several versions of the same library into one page",
            "grade": "moderate",
            "boundary": "[109] found that 10.9% of jQuery sites in the Alexa crawl load multiple different jQuery versions in one document, and 4.2% load the same version more than once. Transitive inclusion through ads and third-party code is a main cause. One crawl, 2017",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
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
    "What share of maintenance problems related to smelly files?": [
        {
            "area": "frontend",
            "claimId": "frontend-20",
            "claim": "The overall role of code smells in maintainability is relatively minor, with roughly 30% of observed maintenance problems relating to smelly files, and interactions between co-located or coupled smells explain more than individual smells do",
            "grade": "moderate",
            "boundary": "Two studies, one research group, not web-specific",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "To what extent can maintenance problems be predicted by code smell detection? An empirical study",
                    "url": "https://consensus.app/papers/details/dcf602f5a07c58518f01b75e60813678/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                },
                {
                    "n": 30,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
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
    "What share of mobile app problem types did automation cover?": [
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
    "What share of npm breaking changes escaped regression tests?": [
        {
            "area": "frontend",
            "claimId": "frontend-86",
            "claim": "Regression tests miss a share of breaking changes, about 19% in popular npm projects",
            "grade": "moderate",
            "boundary": "[119] built a dataset of 1,519 documented breaking changes from 381 popular npm projects and found 19% undetectable by regression testing, while 95.4% appeared in developer documentation. [121] reports detection reaching high accuracy on syntactic breaks but limited coverage on behavioral ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Toward Better Comprehension of Breaking Changes in the NPM Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a3302897-9162-4770-9ea6-63c80cf7d815/?utm_source=claude_desktop",
                    "authors": "Dezhen Kong",
                    "year": 2025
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
    "What share of npm packages were trivial in mining studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-75",
            "claim": "Trivial packages that implement only a few lines of code are common in npm, about one package in six",
            "grade": "moderate",
            "boundary": "[105] mined more than 230,000 npm packages: 16.8% are trivial and their use is increasing. [106] extended this to more than 500,000 packages, 16.0% in npm against 10.5% in PyPI. [108] confirms 16.8% in the dependency network. One research group, one definition of trivial",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Why do developers use trivial packages? an empirical case study on npm",
                    "url": "https://consensus.app/papers/details/w:da477697-d83d-4165-a405-a94f808ba7a4/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2017
                },
                {
                    "n": 106,
                    "title": "On the impact of using trivial packages: an empirical case study on npm and PyPI",
                    "url": "https://consensus.app/papers/details/w:35747beb-01b9-4573-85c6-27407acffc80/?utm_source=claude_desktop",
                    "authors": "Rabe Abdalkareem",
                    "year": 2020
                },
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of page size did images take?": [
        {
            "area": "frontend",
            "claimId": "frontend-58",
            "claim": "Page weight keeps growing over time, and desktop pages grew faster than their mobile versions.",
            "grade": "moderate",
            "boundary": "[72] cites HTTP Archive data that desktop pages grew 525% since 2010 to a median of 2,900 KB, and its own case study found images at 50% to 65% of page size. [73] measured two years of desktop and mobile pages and found initial page view sizes and object counts grew faster for desktop. [72] is a single-site case study plus a secondary figure. [73] dates from 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Wasteback Machine: a method for quantitative measurement of the archived web",
                    "url": "https://consensus.app/papers/details/w:ddcc4427-90b5-4518-bdea-cafe15cbd69f/?utm_source=claude_desktop",
                    "authors": "David Mahoney",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Desktop and mobile web page comparison: characteristics, trends, and implications",
                    "url": "https://consensus.app/papers/details/w:a8f3ac29-3379-41aa-9399-34019989c0e5/?utm_source=claude_desktop",
                    "authors": "Troy A. Johnson and Patrick Seeling",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of pages broke that structure rule, mainly through misused ARIA?": [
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
    "What share of real optimizations helped on every tested engine?": [
        {
            "area": "frontend",
            "claimId": "frontend-96",
            "claim": "A JavaScript performance optimization that helps on one engine often does not help on others, and only 42.68% of real optimizations improved performance consistently across all tested versions of V8 and SpiderMonkey",
            "grade": "moderate",
            "boundary": "One study [133], 98 fixed issues, several engine versions. Engines change, so the exact share will move. The finding is that a fix measured on one engine does not transfer",
            "role": "key",
            "sources": [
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
    "What share of the breaking changes appeared in documentation?": [
        {
            "area": "frontend",
            "claimId": "frontend-86",
            "claim": "Regression tests miss a share of breaking changes, about 19% in popular npm projects",
            "grade": "moderate",
            "boundary": "[119] built a dataset of 1,519 documented breaking changes from 381 popular npm projects and found 19% undetectable by regression testing, while 95.4% appeared in developer documentation. [121] reports detection reaching high accuracy on syntactic breaks but limited coverage on behavioral ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Toward Better Comprehension of Breaking Changes in the NPM Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a3302897-9162-4770-9ea6-63c80cf7d815/?utm_source=claude_desktop",
                    "authors": "Dezhen Kong",
                    "year": 2025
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
    "What share of the domains updated within 16 weeks?": [
        {
            "area": "frontend",
            "claimId": "frontend-78",
            "claim": "Websites lag behind the newest release of their client-side libraries by years, and few update promptly",
            "grade": "strong",
            "boundary": "[109] measured over 133,000 websites and found the lag in the order of years. [110] followed Alexa Top 1M for four years and measured an average 531.2-day window after a patch release. [111] found only 5% to 20% of the Tranco top 100,000 domains update dependencies within 16 weeks. The security consequence is security ledger ground and is not claimed here",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                },
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the expert-found errors did the checker cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-43",
            "claim": "Complex interactive components carry most screen reader defects, and static scanners miss runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated.",
            "grade": "moderate",
            "boundary": "[78] tested 126 components across browser and screen reader pairs: 84.38% of complex interactive components had defects, and automated tools under-detected by up to 58.21%. [48] simulated NVDA navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. [80] reached 69.2% coverage of expert-found errors on 14 mobile screens, against 31.3% for a widely used rule-based checker. [78] is a low-profile venue.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Automated Detection of Web Application Navigation Barriers for Screen Reader Users",
                    "url": "https://consensus.app/papers/details/w:a6948773-aaa4-41e5-bb43-af2a5f8ff073/?utm_source=claude_desktop",
                    "authors": "Shubhi Jain",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "ScreenAudit: Detecting Screen Reader Accessibility Errors in Mobile Apps Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:5e3c9917-5eed-40f8-9239-4ad4036b495d/?utm_source=claude_desktop",
                    "authors": "Mingyuan Zhong",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of the faults did that checker detect?": [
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
    "What share of the highest-impact faults involved the DOM?": [
        {
            "area": "frontend",
            "claimId": "frontend-117",
            "claim": "DOM-related faults are 80% of the highest-impact client-side JavaScript faults",
            "grade": "moderate",
            "boundary": "[135] and [136], same group and method. Impact was classified by the researchers from bug reports",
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
    "What share of the pages carried at least 10 detected errors?": [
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
    "What share of the sites carried a tag manager?": [
        {
            "area": "frontend",
            "claimId": "frontend-46",
            "claim": "Resources from other origins now outweigh same-origin content on typical websites, with JavaScript at 77.9% of non-origin bytes and tag managers present on 67.1% of sites.",
            "grade": "moderate",
            "boundary": "One large IMC 2026 replication study [71] of the current web against a 2011 baseline. It measures composition, not the load cost of each origin.",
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
    "What share of the tools' reported issues were correct?": [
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
    "What share of them had at least one CSS smell?": [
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
    "What share of them planned to migrate to another framework?": [
        {
            "area": "frontend",
            "claimId": "frontend-91",
            "claim": "Developers choose a front-end framework mainly on popularity and learnability, and migrating between frameworks takes at least as long as the project spent on the old one",
            "grade": "moderate",
            "boundary": "[131] surveyed 49 developers: one in four planned to migrate, and in all migrating projects studied the migration time was greater than or equal to the time spent on the old framework. Small sample, the authors state the findings are not fully generalizable",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "On the (un‐)adoption of JavaScript front‐end frameworks",
                    "url": "https://consensus.app/papers/details/w:ec67a099-8af3-4cf7-8e73-514ce39eb35a/?utm_source=claude_desktop",
                    "authors": "Fábio Ferreira",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of them rated that blank wait slow or very slow?": [
        {
            "area": "frontend",
            "claimId": "frontend-56",
            "claim": "A blank screen during loading is perceived as the slowest wait, and animated or interactive loading feedback makes the same wait feel shorter, with the largest gain for long waits.",
            "grade": "moderate",
            "boundary": "[70] showed 21 participants six techniques at a fixed 5 seconds: 52.4% rated the blank page slow or very slow. [68] found interactive loading screens shortened perceived time against passive ones, most for long waits. [67] found pages with no animation rated lower than pages with animation, in 60 participants. All are small experiments. This narrows frontend-13 to the choice of loading indicator.",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Improving perceived performance of loading screens through animation",
                    "url": "https://consensus.app/papers/details/w:15cee30f-d725-47d7-bee3-9d8a3afb2d65/?utm_source=claude_desktop",
                    "authors": "Samantha Persson",
                    "year": 2019
                },
                {
                    "n": 68,
                    "title": "The effects of mobile applications’ passive and interactive loading screen types on waiting experience",
                    "url": "https://consensus.app/papers/details/w:f6fd7a95-1103-42d3-a081-c7212311b218/?utm_source=claude_desktop",
                    "authors": "Anping Cheng",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "A Percepção do Tempo de Espera em Aplicações Digitais: Um Estudo Comparativo de Estratégias de Carregamento",
                    "url": "https://consensus.app/papers/details/w:d77ad34b-e223-4760-967e-d3e34b3ef438/?utm_source=claude_desktop",
                    "authors": "André Roberto Simões F. Costa and Felipe de Castro Belém",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of those Android apps had accessibility issues?": [
        {
            "area": "frontend",
            "claimId": "frontend-35",
            "claim": "Nearly all Android apps contain accessibility issues: 88.99% of 2,270 apps, 94.8% of 479 apps, and almost all of over 1,000 apps in three independent large studies.",
            "grade": "strong",
            "boundary": "Three independent automated studies [54] [56] [57] agree. [54] found 43 issues per affected app on average. Detection is tool-based, so the counts are lower bounds. Android only. It does not cover iOS or the web.",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Accessible or Not? An Empirical Investigation of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:da1c61a6-e166-463c-9413-cfc6d5edc76c/?utm_source=claude_desktop",
                    "authors": "Sen Chen",
                    "year": 2021
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "What share of those image buttons had an undersized touch target?": [
        {
            "area": "frontend",
            "claimId": "frontend-36",
            "claim": "Missing labels and undersized touch targets are the most prevalent barriers in Android apps, and image buttons are the most barrier-prone reused element, with 53% missing labels and 40% undersized.",
            "grade": "moderate",
            "boundary": "One test of 9,999 free apps [55] for seven barrier types. [57] also names missing element descriptions, low contrast and small sizes among the main causes over 479 apps. Android only. The seven barriers tested were chosen in advance, so other barrier types are not ranked.",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "An Epidemiology-inspired Large-scale Analysis of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:939e3e01-272b-4925-80c5-aba2546b37a1/?utm_source=claude_desktop",
                    "authors": "Anne Spencer Ross",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "What share of those image buttons lacked a label?": [
        {
            "area": "frontend",
            "claimId": "frontend-36",
            "claim": "Missing labels and undersized touch targets are the most prevalent barriers in Android apps, and image buttons are the most barrier-prone reused element, with 53% missing labels and 40% undersized.",
            "grade": "moderate",
            "boundary": "One test of 9,999 free apps [55] for seven barrier types. [57] also names missing element descriptions, low contrast and small sizes among the main causes over 479 apps. Android only. The seven barriers tested were chosen in advance, so other barrier types are not ranked.",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "An Epidemiology-inspired Large-scale Analysis of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:939e3e01-272b-4925-80c5-aba2546b37a1/?utm_source=claude_desktop",
                    "authors": "Anne Spencer Ross",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "What share of those pages grew after their scripts ran?": [
        {
            "area": "frontend",
            "claimId": "frontend-48",
            "claim": "Most JavaScript-heavy pages grow after their scripts execute, 77.2% of them with a median increase of 31.9%, so the delivered HTML understates what the browser finally builds.",
            "grade": "moderate",
            "boundary": "One large measurement study [71]. The same study found minification still gives limited benefit for many sites. It does not measure user-perceived effects.",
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
    "What share of those selectors matched nothing?": [
        {
            "area": "frontend",
            "claimId": "frontend-61",
            "claim": "Deployed web applications carry a large share of CSS selectors that match nothing, about 60% on average",
            "grade": "moderate",
            "boundary": "[84] measured an average of 60% unused selectors over fifteen open source and industrial web systems by runtime analysis of CSS rules against DOM states. [85] also studied unused CSS on 187 websites but the returned abstract gives no figure. Unused at runtime in the states explored, which can overstate dead code for states the crawl did not reach",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Automated analysis of CSS rules to support style maintenance",
                    "url": "https://consensus.app/papers/details/w:766a91de-6ec3-4ca3-adf8-833c15d96847/?utm_source=claude_desktop",
                    "authors": "Ali Mesbah and Shabnam Mirshokraie",
                    "year": 2012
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
    "What share of website problem types did automation cover?": [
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
    "What share of websites still ran it across the next four years?": [
        {
            "area": "frontend",
            "claimId": "frontend-80",
            "claim": "Fear of upgrade breakage keeps old major versions of front-end libraries in wide use long after newer versions ship",
            "grade": "moderate",
            "boundary": "[110] found jQuery 1.12.4, released May 2016, still dominant at 28.5% of websites over four years, and found compatibility concerns named in developer communities as a major reason. jQuery-Migrate 1.4.1 accounted for 50.0% of its usage. One library, observational",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                }
            ]
        }
    ],
    "What share passed all metrics on mobile and desktop?": [
        {
            "area": "frontend",
            "claimId": "frontend-52",
            "claim": "Passing each Core Web Vital on its own overstates how many sites pass them all: 74% to 98% of state government homepages met each individual threshold, but only 40% passed all metrics on both mobile and desktop.",
            "grade": "moderate",
            "boundary": "One population-level study [45] of 50 U.S. state homepages, measured through PageSpeed Insights. Public sector only.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                }
            ]
        }
    ],
    "What share used a CSS processing tool?": [
        {
            "area": "frontend",
            "claimId": "frontend-65",
            "claim": "Most front-end developers use a CSS processing tool, and Sass is the dominant choice",
            "grade": "moderate",
            "boundary": "[87] and [88] both analyze a 2016 front-end tooling survey of 4,715 developers: 86.36% use a CSS processing tool, 63.39% choose Sass, and Less fell from 15.19% to 10.14% in a year. One self-selected survey, mostly experienced developers, one year. Adoption only, no outcome",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "A Survey on CSS Preprocessors",
                    "url": "https://consensus.app/papers/details/w:945f42f5-86f3-421e-bd40-75a0158fc6b9/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2017
                },
                {
                    "n": 88,
                    "title": "CSS Preprocessing: Tools and Automation Techniques",
                    "url": "https://consensus.app/papers/details/w:8b9d3df2-c0b9-485b-b5d9-c5b755bf1cf0/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2018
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
    "What speedup did eight parallel workers give at best?": [
        {
            "area": "frontend",
            "claimId": "frontend-106",
            "claim": "The speedup from parallel Web Workers is limited and depends on the task, the hardware and the browser",
            "grade": "moderate",
            "boundary": "[153] found at best 67% more computational power with eight workers, and only 3% to 9% more with sixteen. [155] found Web Workers slower than OpenMP in every test. [154] found that scaling differs across processor microarchitectures and browsers. Two of the three are student theses",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 154,
                    "title": "Performance Scalability Analysis of JavaScript Applications with Web Workers",
                    "url": "https://consensus.app/papers/details/w:63d28940-500a-44e8-b69b-f2ec39bbc626/?utm_source=claude_desktop",
                    "authors": "Javier Verdú and Alex Pajuelo",
                    "year": 2015
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                }
            ]
        },
        {
            "area": "frontend",
            "claimId": "frontend-115",
            "claim": "Web Workers will improve performance in most web projects",
            "grade": "folklore",
            "boundary": "Documented as common by [153], where most surveyed developers believed Web Workers would be useful in their current and future projects while their knowledge of Web Workers was low. Contradicted by [153], where load-time gains were restricted to specific use cases, by [155], which concludes that workers suit simple repeated tasks only, and by [156], where the DOM has no concurrent implementation. The documenting source is a student thesis survey",
            "role": "distractor",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                },
                {
                    "n": 156,
                    "title": "Are web applications ready for parallelism?",
                    "url": "https://consensus.app/papers/details/w:4781c147-928b-4866-b4be-7f2be6609c1d/?utm_source=claude_desktop",
                    "authors": "Cosmin Radoi",
                    "year": 2015
                }
            ]
        }
    ],
    "What speedup did first-party serving give at most?": [
        {
            "area": "frontend",
            "claimId": "frontend-45",
            "claim": "Third-party content is a large part of page load cost: third parties inflated page load time by as much as 50% in the extreme case, and ads alone took more than 15% of the browser page loading workload, about 88% of it JavaScript.",
            "grade": "moderate",
            "boundary": "Two independent measurement studies. [62] also showed speedups up to 25% when third-party assets were served from first-party infrastructure. [63] found the ad cost 7% lower on smartphones, and two ad domains caused 35% of ad cost. The 50% figure is an extreme case, not a typical one.",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Measuring What is Not Ours: A Tale of 3rd Party Performance",
                    "url": "https://consensus.app/papers/details/w:e9fde1bb-dbae-475f-a759-c84119590c79/?utm_source=claude_desktop",
                    "authors": "Utkarsh Goel",
                    "year": 2017
                },
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "What step must come before the team fixes them?": [
        {
            "area": "frontend",
            "claimId": "frontend-70",
            "claim": "DOM-based layout testing tools report many potential failures that a human cannot see, so their reports need visual confirmation before they are acted on",
            "grade": "moderate",
            "boundary": "[97] classified 469 responsive layout failure reports from ReDeCheck over 45 pages into true positive, false positive and non-observable issue, and found automated visual classification less subjective than the manual process. Tool study by the same group as [94]",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Automated visual classification of DOM‐based presentation failure reports for responsive web pages",
                    "url": "https://consensus.app/papers/details/w:6dfa3713-1cc1-42fa-83e4-9243f3ad9c82/?utm_source=claude_desktop",
                    "authors": "Ibrahim Althomali",
                    "year": 2021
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
    "What was a frequent cause of leaks in real web apps?": [
        {
            "area": "frontend",
            "claimId": "frontend-110",
            "claim": "Memory leaks are common in real web applications and popular libraries despite garbage collection, often from event listeners that are never removed or cleanup routines that are never called",
            "grade": "moderate",
            "boundary": "[145] found and fixed more than 50 leaks in Airbnb, AngularJS, Google Analytics, Google Maps SDK and jQuery. [146] found 89 leaks across Gmail, Docs, Spreadsheets, Books and Closure. [144] found leaks in large popular applications. [147] states that single page applications stay open for hours or days, so leaks accumulate",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                },
                {
                    "n": 144,
                    "title": "LeakSpot: detection and diagnosis of memory leaks in JavaScript applications",
                    "url": "https://consensus.app/papers/details/w:e5bddb3e-37fb-4167-b83a-11faf3ba5392/?utm_source=claude_desktop",
                    "authors": "Masoomeh Rudafshani and Paul A. S. Ward",
                    "year": 2016
                },
                {
                    "n": 147,
                    "title": "Leakpair: Proactive Repairing of Memory Leaks in Single Page Web Applications",
                    "url": "https://consensus.app/papers/details/w:66fe381f-405c-42be-9a0e-c1762229c6a4/?utm_source=claude_desktop",
                    "authors": "Arooba Shahoor",
                    "year": 2023
                }
            ]
        }
    ],
    "What was a main cause of the duplicate versions?": [
        {
            "area": "frontend",
            "claimId": "frontend-79",
            "claim": "Ad hoc script inclusion causes some sites to load several versions of the same library into one page",
            "grade": "moderate",
            "boundary": "[109] found that 10.9% of jQuery sites in the Alexa crawl load multiple different jQuery versions in one document, and 4.2% load the same version more than once. Transitive inclusion through ads and third-party code is a main cause. One crawl, 2017",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                }
            ]
        }
    ],
    "What was the largest extra size cut in one app?": [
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
    "What was the largest size reduction that it reached?": [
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
    "What was the main source of error for such detectors?": [
        {
            "area": "frontend",
            "claimId": "frontend-67",
            "claim": "Automated cross-browser detection catches most incompatibilities but not all, and dynamic content such as timers, asynchronous requests and advertisements is the main source of error",
            "grade": "moderate",
            "boundary": "[92] reached 83% precision and 93% recall on 21 real JavaScript applications. [93] reached 79% accuracy on 1,052 websites with a fine-tuned vision language model. Both name dynamic or nondeterministic elements as the hard case. Tool accuracy, not a measure of what reaches production",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "X-Check: Improving Effectiveness and Efficiency of Cross-Browser Issues Detection for JavaScript-Based Web Applications",
                    "url": "https://consensus.app/papers/details/w:bf856d0b-3e52-4406-8c73-0795046e7fda/?utm_source=claude_desktop",
                    "authors": "Guoquan Wu",
                    "year": 2021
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
    "What was the mean count of errors that WAVE, a second checker, found on them?": [
        {
            "area": "frontend",
            "claimId": "frontend-42",
            "claim": "A page that one automated checker rates as accessible or scores highly can still carry high-severity barriers found by another tool.",
            "grade": "moderate",
            "boundary": "In [45] all five homepages that AccessScan rated as accessible still had WAVE errors (mean 2.4). In [81] combining Lighthouse and WAVE found high-severity barriers on pages with high Lighthouse scores, over nine Brazilian public-service pages. Both samples are small. This is narrower than frontend-02, which compares tool coverage in general.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Meta-Auditor: A Meta-Auditing Approach for Web Accessibility Quality Assessment",
                    "url": "https://consensus.app/papers/details/w:f1d6c971-3d45-4678-bdb4-6756eb548685/?utm_source=claude_desktop",
                    "authors": "Fernando Luiz da Silva Freire",
                    "year": 2026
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
    "What went with more familiarity with the guidelines?": [
        {
            "area": "frontend",
            "claimId": "frontend-40",
            "claim": "Developers who are more familiar with accessibility guidelines implement significantly more accessibility features, and testing diversity grows with experience.",
            "grade": "moderate",
            "boundary": "One survey of 110 mobile developers in 43 countries [51], with statistical comparison. [59] supports the role of education in guideline use for student developers. Self-reported features, not audited apps. Correlation, not cause.",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Perceptions of web accessibility guidelines by student website and app developers",
                    "url": "https://consensus.app/papers/details/w:80a1acc6-1b85-4c34-96b1-d993ba297e7f/?utm_source=claude_desktop",
                    "authors": "Shiya Cao and Eleanor T. Loiacono",
                    "year": 2021
                }
            ]
        }
    ],
    "What, besides the task, changed how workers scaled?": [
        {
            "area": "frontend",
            "claimId": "frontend-106",
            "claim": "The speedup from parallel Web Workers is limited and depends on the task, the hardware and the browser",
            "grade": "moderate",
            "boundary": "[153] found at best 67% more computational power with eight workers, and only 3% to 9% more with sixteen. [155] found Web Workers slower than OpenMP in every test. [154] found that scaling differs across processor microarchitectures and browsers. Two of the three are student theses",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Performance of Multi-threaded Web Applications using Web Workers in Client-side JavaScript",
                    "url": "https://consensus.app/papers/details/w:42c3b367-1893-461d-bf64-feeceec503d8/?utm_source=claude_desktop",
                    "authors": "Djärv Karltorp",
                    "year": 2020
                },
                {
                    "n": 154,
                    "title": "Performance Scalability Analysis of JavaScript Applications with Web Workers",
                    "url": "https://consensus.app/papers/details/w:63d28940-500a-44e8-b69b-f2ec39bbc626/?utm_source=claude_desktop",
                    "authors": "Javier Verdú and Alex Pajuelo",
                    "year": 2015
                },
                {
                    "n": 155,
                    "title": "Performance evaluation of Web Workers API and OpenMP",
                    "url": "https://consensus.app/papers/details/w:edc7d589-400b-4bd4-933f-e24061d2c92e/?utm_source=claude_desktop",
                    "authors": "Hellberg",
                    "year": 2022
                }
            ]
        }
    ],
    "When did most of those teams address accessibility?": [
        {
            "area": "frontend",
            "claimId": "frontend-39",
            "claim": "Accessibility is usually addressed late and in a simple, short-term way, and organizational factors such as priorities, timelines and budget strongly decide whether it succeeds.",
            "grade": "moderate",
            "boundary": "Mixed-methods evidence. [50] has 15 interviews and 365 survey respondents in 26 countries. [51] found mobile developers test compliance late. [52] names timelines that do not account for retroactive change. All are practitioner self-report, not observed project outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Accessibility in Software Practice: A Practitioner’s Perspective",
                    "url": "https://consensus.app/papers/details/w:fbf9e71d-7aba-404d-86f7-cad58da8ced0/?utm_source=claude_desktop",
                    "authors": "Tingting Bi",
                    "year": 2022
                },
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                }
            ]
        }
    ],
    "When did most sites adopt the new library releases?": [
        {
            "area": "frontend",
            "claimId": "frontend-78",
            "claim": "Websites lag behind the newest release of their client-side libraries by years, and few update promptly",
            "grade": "strong",
            "boundary": "[109] measured over 133,000 websites and found the lag in the order of years. [110] followed Alexa Top 1M for four years and measured an average 531.2-day window after a patch release. [111] found only 5% to 20% of the Tranco top 100,000 domains update dependencies within 16 weeks. The security consequence is security ledger ground and is not claimed here",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Thou Shalt Not Depend on Me: Analysing the Use of Outdated JavaScript Libraries on the Web",
                    "url": "https://consensus.app/papers/details/w:7c1873a5-4fd8-4f3f-99e7-3d2fdf249a83/?utm_source=claude_desktop",
                    "authors": "Tobias Lauinger",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "A Longitudinal Study of Vulnerable Client-side Resources and Web Developers' Updating Behaviors",
                    "url": "https://consensus.app/papers/details/w:43093373-6e6a-4c34-8037-9bcc7140c11b/?utm_source=claude_desktop",
                    "authors": "Kyungchan Lim",
                    "year": 2023
                },
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "When were most JavaScript smells introduced?": [
        {
            "area": "frontend",
            "claimId": "frontend-17",
            "claim": "JavaScript code smells are usually introduced at the moment the file is created and then persist for a long time",
            "grade": "moderate",
            "boundary": "One large study; matches the same finding in `code_quality-13` for other languages, which is corroboration across areas rather than replication",
            "role": "key",
            "sources": [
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
    "Where did a similar share of bloat replicate?": [
        {
            "area": "frontend",
            "claimId": "frontend-82",
            "claim": "About half of the dependencies in a package dependency tree are bloated, and the bloat sits mostly in indirect dependencies",
            "grade": "strong",
            "boundary": "[112] found 50.6% of 50,488 dependencies of 91 CommonJS packages bloated, 13.8% of direct against 51.3% of indirect. The same shape replicates in Maven, 57% of transitive [113], and PyPI, more than 50% [114]. [112] is server-side npm. Client bundles were not measured",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Detecting and removing bloated dependencies in CommonJS packages",
                    "url": "https://consensus.app/papers/details/w:0e60a1e7-059f-4ed8-9a8b-84efccacae32/?utm_source=claude_desktop",
                    "authors": "Yuxin Liu",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "César Soto-Valero",
                    "year": 2021
                },
                {
                    "n": 114,
                    "title": "Bloat beneath Python’s Scales: A Fine-Grained Inter-Project Dependency Analysis",
                    "url": "https://consensus.app/papers/details/w:4d3ac04b-6ebe-4475-bcce-58a95ea2bacc/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did client rendering come out ahead?": [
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
    "Where did expert inspection fall in that comparison?": [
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
    "Where did harmful races cluster on popular sites?": [
        {
            "area": "frontend",
            "claimId": "frontend-124",
            "claim": "Harmful event races still occur on many widely used websites, especially during page initialization and around AJAX responses",
            "grade": "moderate",
            "boundary": "[157] found 1085 initialization races on 100 sites, and of 218 checked by hand, 111 caused uncaught exceptions and at least 47 affected functionality. [158] found harmful AJAX races in 12 of 20 pages. Same research group. Read with the benign majority in the row above",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 158,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                }
            ]
        }
    ],
    "Where did JIT optimization have a large effect on speed?": [
        {
            "area": "frontend",
            "claimId": "frontend-109",
            "claim": "JIT optimization has a large effect on JavaScript speed but no substantial effect on WebAssembly speed",
            "grade": "moderate",
            "boundary": "[142] and [143], one research group. [143] measured this in Chrome",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                }
            ]
        }
    ],
    "Where did most client-side JavaScript faults come from in studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-118",
            "claim": "Most client-side JavaScript faults come from mistakes in the JavaScript code itself, not from the server-side code or the HTML",
            "grade": "moderate",
            "boundary": "[135] and [136], same group and method, bug reports from open repositories",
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
    "Where did most of the dead code come from?": [
        {
            "area": "frontend",
            "claimId": "frontend-84",
            "claim": "Removing JavaScript dead code from mobile web apps shortens load time and significantly reduces the bytes transferred",
            "grade": "moderate",
            "boundary": "[117] applied Lacuna at four optimization levels to 30 third-party mobile web apps on an Android device. Dead code is attributed mainly to third-party libraries and frameworks. One device platform, one tool",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did most of the dependency bloat sit?": [
        {
            "area": "frontend",
            "claimId": "frontend-82",
            "claim": "About half of the dependencies in a package dependency tree are bloated, and the bloat sits mostly in indirect dependencies",
            "grade": "strong",
            "boundary": "[112] found 50.6% of 50,488 dependencies of 91 CommonJS packages bloated, 13.8% of direct against 51.3% of indirect. The same shape replicates in Maven, 57% of transitive [113], and PyPI, more than 50% [114]. [112] is server-side npm. Client bundles were not measured",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Detecting and removing bloated dependencies in CommonJS packages",
                    "url": "https://consensus.app/papers/details/w:0e60a1e7-059f-4ed8-9a8b-84efccacae32/?utm_source=claude_desktop",
                    "authors": "Yuxin Liu",
                    "year": 2025
                },
                {
                    "n": 113,
                    "title": "A comprehensive study of bloated dependencies in the Maven ecosystem",
                    "url": "https://consensus.app/papers/details/w:ce5d46cc-a98a-42da-a65f-c1963de208a4/?utm_source=claude_desktop",
                    "authors": "César Soto-Valero",
                    "year": 2021
                },
                {
                    "n": 114,
                    "title": "Bloat beneath Python’s Scales: A Fine-Grained Inter-Project Dependency Analysis",
                    "url": "https://consensus.app/papers/details/w:4d3ac04b-6ebe-4475-bcce-58a95ea2bacc/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos",
                    "year": 2024
                }
            ]
        }
    ],
    "Where do most bytes on a typical site now come from?": [
        {
            "area": "frontend",
            "claimId": "frontend-46",
            "claim": "Resources from other origins now outweigh same-origin content on typical websites, with JavaScript at 77.9% of non-origin bytes and tag managers present on 67.1% of sites.",
            "grade": "moderate",
            "boundary": "One large IMC 2026 replication study [71] of the current web against a 2011 baseline. It measures composition, not the load cost of each origin.",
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
    "Where in projects did those calls tend to sit?": [
        {
            "area": "frontend",
            "claimId": "frontend-76",
            "claim": "Trivial packages are not trivial in effect: they sit in central project files, and removing a single one can affect about 29% of the npm ecosystem",
            "grade": "moderate",
            "boundary": "[108] mined JavaScript projects and found a high share of external API calls in central files go to trivial packages. The 29% figure is a worst case for some packages, not the average",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "On the Untriviality of Trivial Packages: An Empirical Study of npm JavaScript Packages",
                    "url": "https://consensus.app/papers/details/w:788a1c6b-4842-4660-afa9-578846a8a703/?utm_source=claude_desktop",
                    "authors": "Md Atique Reza Chowdhury",
                    "year": 2021
                }
            ]
        }
    ],
    "Where were production JavaScript errors more common?": [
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
    "Where were the models less reliable than traditional tools?": [
        {
            "area": "frontend",
            "claimId": "frontend-07",
            "claim": "Large language models classify more WCAG criteria than traditional tools but are less reliable at deciding applicability, so they suit human-in-the-loop review rather than replacing it",
            "grade": "moderate",
            "boundary": "One 2026 study; the models tested will date quickly",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "An empirical investigation of Large Language Models for automated software compliance testing: Evidence from web accessibility",
                    "url": "https://consensus.app/papers/details/42958ed4b96f5dfb9a71e1523c311824/?utm_source=claude_desktop",
                    "authors": "Juan Miguel López et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which barriers were the most prevalent in those apps?": [
        {
            "area": "frontend",
            "claimId": "frontend-36",
            "claim": "Missing labels and undersized touch targets are the most prevalent barriers in Android apps, and image buttons are the most barrier-prone reused element, with 53% missing labels and 40% undersized.",
            "grade": "moderate",
            "boundary": "One test of 9,999 free apps [55] for seven barrier types. [57] also names missing element descriptions, low contrast and small sizes among the main causes over 479 apps. Android only. The seven barriers tested were chosen in advance, so other barrier types are not ranked.",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "An Epidemiology-inspired Large-scale Analysis of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:939e3e01-272b-4925-80c5-aba2546b37a1/?utm_source=claude_desktop",
                    "authors": "Anne Spencer Ross",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "Which breaks did those tools cover poorly?": [
        {
            "area": "frontend",
            "claimId": "frontend-86",
            "claim": "Regression tests miss a share of breaking changes, about 19% in popular npm projects",
            "grade": "moderate",
            "boundary": "[119] built a dataset of 1,519 documented breaking changes from 381 popular npm projects and found 19% undetectable by regression testing, while 95.4% appeared in developer documentation. [121] reports detection reaching high accuracy on syntactic breaks but limited coverage on behavioral ones",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "Toward Better Comprehension of Breaking Changes in the NPM Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a3302897-9162-4770-9ea6-63c80cf7d815/?utm_source=claude_desktop",
                    "authors": "Dezhen Kong",
                    "year": 2025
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
    "Which browser did that JIT measurement cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-109",
            "claim": "JIT optimization has a large effect on JavaScript speed but no substantial effect on WebAssembly speed",
            "grade": "moderate",
            "boundary": "[142] and [143], one research group. [143] measured this in Chrome",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Understanding the performance of webassembly applications",
                    "url": "https://consensus.app/papers/details/w:bf56a491-b9f6-4f3d-848b-3cb2669ff58c/?utm_source=claude_desktop",
                    "authors": "Yutian Yan",
                    "year": 2021
                },
                {
                    "n": 143,
                    "title": "Empowering Web Applications with WebAssembly: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/w:3baf30bf-af38-4fa4-b08b-b61e5b7611e6/?utm_source=claude_desktop",
                    "authors": "Weihang Wang",
                    "year": 2021
                }
            ]
        }
    ],
    "Which build did simulated search crawlers index more readily?": [
        {
            "area": "frontend",
            "claimId": "frontend-88",
            "claim": "Server-rendered pages are more readily indexed by search engines than client-rendered single-page applications",
            "grade": "moderate",
            "boundary": "[122] measured a higher search engine optimization audit score for server rendering. [123] simulated Googlebot and Yandexbot with cURL against equivalent React and Next.js builds and found the pure client-rendered build falling short. Audit scores and simulated crawlers, not measured rankings",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Comparison between client-side and server-side rendering in the web development",
                    "url": "https://consensus.app/papers/details/w:9efca716-2164-40f0-a4e2-41a2fb548239/?utm_source=claude_desktop",
                    "authors": "Taufan Fadhilah Iskandar",
                    "year": 2020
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
    "Which cause was at the top of their list?": [
        {
            "area": "frontend",
            "claimId": "frontend-33",
            "claim": "Blind screen reader users lose a large share of their web time to accessibility frustrations, about 30.4% on average, and the top causes are confusing page layout, screen reader conflicts, unlabeled forms and missing alt text.",
            "grade": "moderate",
            "boundary": "One diary study of 100 blind users [47], from 2007. The cause ranking is from that era of the web. Users in the study kept trying rather than giving up. The 30.4% figure is self-reported time.",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "What Frustrates Screen Reader Users on the Web: A Study of 100 Blind Users",
                    "url": "https://consensus.app/papers/details/w:539d1157-09d2-42f6-996c-0d22ee129b3c/?utm_source=claude_desktop",
                    "authors": "Jonathan K. Lazar",
                    "year": 2007
                }
            ]
        }
    ],
    "Which change do you expect to reduce Chrome's work the most?": [
        {
            "area": "frontend",
            "claimId": "frontend-102",
            "claim": "Third-party advertising takes more than 15% of the browser page-load workload, about 88% of that ad cost is JavaScript, and two well-known ad domains cause 35% of it",
            "grade": "moderate",
            "boundary": "One measurement study [63] in Chrome. On smartphones the ad cost was 7% lower. Top news sites included unknown third-party ads. It covers ads only, not analytics or other third-party scripts",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "Which change removes the extra delay of the clicks?": [
        {
            "area": "frontend",
            "claimId": "frontend-54",
            "claim": "Network latency varies a lot for real users: two thirds of samples showed more than 100 ms of variation, the worst clients saw ten times the variation of the best, and latency variation did not fall over six years while throughput rose.",
            "grade": "moderate",
            "boundary": "One study [76] over a large active measurement dataset and passive ISP data. Load-induced queueing explains a large part, with more than 200 ms in the median when it occurs. It measures network latency, not page load directly.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Measuring Latency Variation in the Internet",
                    "url": "https://consensus.app/papers/details/w:323eb6ff-35db-4e83-8511-2f9acfb591b9/?utm_source=claude_desktop",
                    "authors": "Toke Høiland-Jørgensen",
                    "year": 2016
                }
            ]
        }
    ],
    "Which change stops the wrong results for these users?": [
        {
            "area": "frontend",
            "claimId": "frontend-54",
            "claim": "Network latency varies a lot for real users: two thirds of samples showed more than 100 ms of variation, the worst clients saw ten times the variation of the best, and latency variation did not fall over six years while throughput rose.",
            "grade": "moderate",
            "boundary": "One study [76] over a large active measurement dataset and passive ISP data. Load-induced queueing explains a large part, with more than 200 ms in the median when it occurs. It measures network latency, not page load directly.",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Measuring Latency Variation in the Internet",
                    "url": "https://consensus.app/papers/details/w:323eb6ff-35db-4e83-8511-2f9acfb591b9/?utm_source=claude_desktop",
                    "authors": "Toke Høiland-Jørgensen",
                    "year": 2016
                }
            ]
        }
    ],
    "Which classification method was less subjective?": [
        {
            "area": "frontend",
            "claimId": "frontend-70",
            "claim": "DOM-based layout testing tools report many potential failures that a human cannot see, so their reports need visual confirmation before they are acted on",
            "grade": "moderate",
            "boundary": "[97] classified 469 responsive layout failure reports from ReDeCheck over 45 pages into true positive, false positive and non-observable issue, and found automated visual classification less subjective than the manual process. Tool study by the same group as [94]",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Automated visual classification of DOM‐based presentation failure reports for responsive web pages",
                    "url": "https://consensus.app/papers/details/w:6dfa3713-1cc1-42fa-83e4-9243f3ad9c82/?utm_source=claude_desktop",
                    "authors": "Ibrahim Althomali",
                    "year": 2021
                }
            ]
        }
    ],
    "Which coercions did it judge potentially harmful?": [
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
        }
    ],
    "Which comparison did none of those ARIA studies make?": [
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
    "Which CSS processing tool did most respondents choose?": [
        {
            "area": "frontend",
            "claimId": "frontend-65",
            "claim": "Most front-end developers use a CSS processing tool, and Sass is the dominant choice",
            "grade": "moderate",
            "boundary": "[87] and [88] both analyze a 2016 front-end tooling survey of 4,715 developers: 86.36% use a CSS processing tool, 63.39% choose Sass, and Less fell from 15.19% to 10.14% in a year. One self-selected survey, mostly experienced developers, one year. Adoption only, no outcome",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "A Survey on CSS Preprocessors",
                    "url": "https://consensus.app/papers/details/w:945f42f5-86f3-421e-bd40-75a0158fc6b9/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2017
                },
                {
                    "n": 88,
                    "title": "CSS Preprocessing: Tools and Automation Techniques",
                    "url": "https://consensus.app/papers/details/w:8b9d3df2-c0b9-485b-b5d9-c5b755bf1cf0/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2018
                }
            ]
        }
    ],
    "Which current Core Web Vital did those rating studies leave untested?": [
        {
            "area": "frontend",
            "claimId": "frontend-50",
            "claim": "In controlled crowdsourcing studies, Core Web Vitals predicted users' web quality of experience less well than page load time and Speed Index did, and Google's poor, moderate and good thresholds did not show in user ratings.",
            "grade": "moderate",
            "boundary": "One study [65] with Lighthouse measurements on the top 50 Tranco pages plus crowdsourced ratings on three custom pages. The authors note that Google's work used field engagement, a different outcome, which can explain the gap. FID has since been replaced by INP, which this study did not test.",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "A Vital Improvement? Relating Google's Core Web Vitals to Actual Web QoE",
                    "url": "https://consensus.app/papers/details/w:3f3ee4fd-9779-4f63-97e8-b632f0cd3be3/?utm_source=claude_desktop",
                    "authors": "Nikolas Wehner",
                    "year": 2022
                }
            ]
        }
    ],
    "Which device factor mattered most for page load time?": [
        {
            "area": "frontend",
            "claimId": "frontend-101",
            "claim": "Web browsing is more sensitive to low-end phone hardware than video applications are, and CPU clock frequency is the device factor that matters most for page load time",
            "grade": "moderate",
            "boundary": "[152] found that video uses coprocessors and many cores while browsing does not. Page load time also doubled when memory went from 2GB to 512MB. [151] reports that script processing time is tripled on low-end devices compared to desktops",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "Which effect did that page growth measurement leave out?": [
        {
            "area": "frontend",
            "claimId": "frontend-48",
            "claim": "Most JavaScript-heavy pages grow after their scripts execute, 77.2% of them with a median increase of 31.9%, so the delivered HTML understates what the browser finally builds.",
            "grade": "moderate",
            "boundary": "One large measurement study [71]. The same study found minification still gives limited benefit for many sites. It does not measure user-perceived effects.",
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
    "Which errors did typing seem to reduce?": [
        {
            "area": "frontend",
            "claimId": "frontend-122",
            "claim": "Bugs in real TypeScript projects are dominated by tooling and configuration faults, API misuse and asynchronous error handling rather than logic or type errors, and these faults correlate with build complexity",
            "grade": "moderate",
            "boundary": "One study [138] of 633 bug reports from 16 repositories. Its comparison with JavaScript studies suggests that typing reduced runtime and type errors and moved fragility to build systems",
            "role": "key",
            "sources": [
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
    "Which factor did that 604-project study not control for?": [
        {
            "area": "frontend",
            "claimId": "frontend-120",
            "claim": "TypeScript applications show better code quality and understandability than JavaScript applications, but not lower bug proneness or faster bug resolution",
            "grade": "moderate",
            "boundary": "One repository study [139] of 604 GitHub projects and 16M lines. The TypeScript bug fix commit ratio was 0.206 against 0.126, and fix time was 33.04 against 31.86 days. Correlational, and project complexity and developer experience were not controlled",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "To type or not to type? a systematic comparison of the software quality of JavaScript and typescript applications on GitHub",
                    "url": "https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop",
                    "authors": "Justus Bogner and Manuel Merkel",
                    "year": 2022
                }
            ]
        }
    ],
    "Which factor, besides site and metric, changed the effect size?": [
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
        }
    ],
    "Which factors strongly decided that success?": [
        {
            "area": "frontend",
            "claimId": "frontend-39",
            "claim": "Accessibility is usually addressed late and in a simple, short-term way, and organizational factors such as priorities, timelines and budget strongly decide whether it succeeds.",
            "grade": "moderate",
            "boundary": "Mixed-methods evidence. [50] has 15 interviews and 365 survey respondents in 26 countries. [51] found mobile developers test compliance late. [52] names timelines that do not account for retroactive change. All are practitioner self-report, not observed project outcomes.",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Accessibility in Software Practice: A Practitioner’s Perspective",
                    "url": "https://consensus.app/papers/details/w:fbf9e71d-7aba-404d-86f7-cad58da8ced0/?utm_source=claude_desktop",
                    "authors": "Tingting Bi",
                    "year": 2022
                },
                {
                    "n": 51,
                    "title": "Practitioner Views on Mobile App Accessibility: Practices and Challenges",
                    "url": "https://consensus.app/papers/details/w:f07b9029-9e71-4954-9ac3-9d2488cddfdc/?utm_source=claude_desktop",
                    "authors": "Amila Indika",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Why Software is Not Accessible: Technology Professionals' Perspectives and Challenges",
                    "url": "https://consensus.app/papers/details/w:9d09594b-b6b3-4e51-aea9-7dcee26e0d36/?utm_source=claude_desktop",
                    "authors": "Rohan V. Patel",
                    "year": 2020
                }
            ]
        }
    ],
    "Which failures do the published repair rates cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-72",
            "claim": "Search-based automated CSS repair resolves the large majority of detected presentation failures, and users rate the repaired pages better than the originals",
            "grade": "strong",
            "boundary": "Four independent evaluations: internationalization failures 98% of 23 pages [99] and 94% of 46 pages [100], mobile-friendly problems 95% of subjects [101] and 94% of 38 pages [102]. User studies in [99] [100] [101] preferred the repaired versions. Detected failures only. Repair success is judged by the tools' own oracles",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "Effective automated repair of internationalization presentation failures in web applications using style similarity clustering and search‐based techniques",
                    "url": "https://consensus.app/papers/details/w:7c13f849-b35e-4c71-8330-f84d76bd2115/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2020
                },
                {
                    "n": 101,
                    "title": "Automated repair of mobile friendly problems in web pages",
                    "url": "https://consensus.app/papers/details/w:b9e2ff73-63c1-496b-adae-90c3b23ed95d/?utm_source=claude_desktop",
                    "authors": "Sonai Mahajan",
                    "year": 2018
                },
                {
                    "n": 102,
                    "title": "Usability and Aesthetics: Better Together for Automated Repair of Web Pages",
                    "url": "https://consensus.app/papers/details/w:f544e6aa-aa79-48ae-9ac6-08b6fb34d244/?utm_source=claude_desktop",
                    "authors": "Thanh Le-Cong",
                    "year": 2021
                }
            ]
        }
    ],
    "Which failures topped the list in that scan?": [
        {
            "area": "frontend",
            "claimId": "frontend-05",
            "claim": "Image alt text, link names and colour contrast are the most prevalent accessibility failures in large-scale scans, and the large majority of failures are against Level A rather than AA",
            "grade": "moderate",
            "boundary": "Large scan, single country and sector",
            "role": "key",
            "sources": [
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
    "Which faults dominated the TypeScript bug reports?": [
        {
            "area": "frontend",
            "claimId": "frontend-122",
            "claim": "Bugs in real TypeScript projects are dominated by tooling and configuration faults, API misuse and asynchronous error handling rather than logic or type errors, and these faults correlate with build complexity",
            "grade": "moderate",
            "boundary": "One study [138] of 633 bug reports from 16 repositories. Its comparison with JavaScript studies suggests that typing reduced runtime and type errors and moved fragility to build systems",
            "role": "key",
            "sources": [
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
    "Which feature did it place in that potential group?": [
        {
            "area": "frontend",
            "claimId": "frontend-127",
            "claim": "Some small JavaScript code patterns measurably confuse programmers, notably the comma operator and assignments used as values, and such patterns are common in popular projects",
            "grade": "moderate",
            "boundary": "One mixed-methods study [166]: two experiments with medium or high effect sizes, interviews, and mining of 72 projects where four candidate patterns appeared in 90% of them. Automatic semicolon insertion and object destructuring also showed potential to confuse",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "An Investigation of confusing code patterns in JavaScript",
                    "url": "https://consensus.app/papers/details/w:c97dabe7-3350-4254-97eb-0ec437c41241/?utm_source=claude_desktop",
                    "authors": "Adriano Torres",
                    "year": 2023
                }
            ]
        }
    ],
    "Which feedback channel did that study leave unexamined?": [
        {
            "area": "frontend",
            "claimId": "frontend-37",
            "claim": "App store ratings and popularity do not reveal accessibility problems, because users with disabilities are too small a share of reviewers, so highly rated popular apps can carry many accessibility issues.",
            "grade": "moderate",
            "boundary": "One large study [56] that combined a mining study of over 1,000 Android apps with an analysis of user ratings and reviews. It covers Android app stores only. It does not cover web analytics or complaint channels.",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                }
            ]
        }
    ],
    "Which framework ranked first on that table task?": [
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
    "Which framework's sites embedded style rules most often?": [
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
    "Which group made up half of those 64 users?": [
        {
            "area": "frontend",
            "claimId": "frontend-34",
            "claim": "Problems that disabled users actually meet on websites show no significant relationship to most WCAG conformance measures, and many user problems are not covered by the guidelines at all.",
            "grade": "moderate",
            "boundary": "One task-based study [49] of 16 websites with 64 print-disabled users (32 blind, 19 partially sighted, 13 dyslexic), which logged 3,012 problems and compared them against WCAG 1.0 and 2.0 audits. A study with 11 blind users on web widgets [79] also found gaps between barriers and WCAG plus ARIA guidance. Both predate WCAG 2.1 and 2.2.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Disabled people and the Web: User-based measurement of accessibility",
                    "url": "https://consensus.app/papers/details/w:e6a4a801-dfe2-499b-b2e2-9aef9f2356a3/?utm_source=claude_desktop",
                    "authors": "André Pimenta Freire",
                    "year": 2012
                },
                {
                    "n": 79,
                    "title": "Correlating Navigation Barriers on Web 2.0 with Accessibility Guidelines",
                    "url": "https://consensus.app/papers/details/w:7871ac3e-4ed1-47da-8073-dbee848c6940/?utm_source=claude_desktop",
                    "authors": "Letícia Seixas Pereira and Dominique Archambault",
                    "year": 2018
                }
            ]
        }
    ],
    "Which groups were the most sensitive to delay?": [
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
    "Which kind of breakage did that npm study count?": [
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
        }
    ],
    "Which kind of code did those 16 projects hold?": [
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
        }
    ],
    "Which kind of heavy computation did that browser study cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-112",
            "claim": "Heavy computation in the browser slows the user interface: in-browser deep learning inference ran 16.9 times slower than native on PC CPUs and increased GUI rendering time by 67.2%",
            "grade": "moderate",
            "boundary": "One large measurement study [149], 9 models, 50 PC devices and 20 mobile devices. It covers deep learning inference only",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Anatomizing Deep Learning Inference in Web Browsers",
                    "url": "https://consensus.app/papers/details/w:1ea9adf2-e498-4d8c-a2f0-dbbd5109d410/?utm_source=claude_desktop",
                    "authors": "Qipeng Wang",
                    "year": 2025
                }
            ]
        }
    ],
    "Which level did most of those failures fall under?": [
        {
            "area": "frontend",
            "claimId": "frontend-05",
            "claim": "Image alt text, link names and colour contrast are the most prevalent accessibility failures in large-scale scans, and the large majority of failures are against Level A rather than AA",
            "grade": "moderate",
            "boundary": "Large scan, single country and sector",
            "role": "key",
            "sources": [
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
    "Which loading display felt slowest to the most people?": [
        {
            "area": "frontend",
            "claimId": "frontend-56",
            "claim": "A blank screen during loading is perceived as the slowest wait, and animated or interactive loading feedback makes the same wait feel shorter, with the largest gain for long waits.",
            "grade": "moderate",
            "boundary": "[70] showed 21 participants six techniques at a fixed 5 seconds: 52.4% rated the blank page slow or very slow. [68] found interactive loading screens shortened perceived time against passive ones, most for long waits. [67] found pages with no animation rated lower than pages with animation, in 60 participants. All are small experiments. This narrows frontend-13 to the choice of loading indicator.",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Improving perceived performance of loading screens through animation",
                    "url": "https://consensus.app/papers/details/w:15cee30f-d725-47d7-bee3-9d8a3afb2d65/?utm_source=claude_desktop",
                    "authors": "Samantha Persson",
                    "year": 2019
                },
                {
                    "n": 68,
                    "title": "The effects of mobile applications’ passive and interactive loading screen types on waiting experience",
                    "url": "https://consensus.app/papers/details/w:f6fd7a95-1103-42d3-a081-c7212311b218/?utm_source=claude_desktop",
                    "authors": "Anping Cheng",
                    "year": 2023
                },
                {
                    "n": 70,
                    "title": "A Percepção do Tempo de Espera em Aplicações Digitais: Um Estudo Comparativo de Estratégias de Carregamento",
                    "url": "https://consensus.app/papers/details/w:d77ad34b-e223-4760-967e-d3e34b3ef438/?utm_source=claude_desktop",
                    "authors": "André Roberto Simões F. Costa and Felipe de Castro Belém",
                    "year": 2025
                }
            ]
        }
    ],
    "Which measure fell after the dead code was removed?": [
        {
            "area": "frontend",
            "claimId": "frontend-103",
            "claim": "Removing unused or non-essential JavaScript measurably reduces mobile page load time and network transfer",
            "grade": "moderate",
            "boundary": "[117] removed dead code from 30 mobile web apps on an Android device and found shorter load time and fewer bytes transferred. [151] blocked non-essential JavaScript on 500 popular pages on real 3G and 4G networks and cut page load time by 50%. Both are mobile only",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "Which metric designs failed to estimate mobile experience?": [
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
        }
    ],
    "Which metric reached moderate lab and field agreement?": [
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
        }
    ],
    "Which network conditions did that profiling study use?": [
        {
            "area": "frontend",
            "claimId": "frontend-104",
            "claim": "JavaScript execution has a measurable causal effect on desktop page load time: a 40% speedup of JavaScript is predicted to improve Chromium page load by more than 8.5% under typical network conditions",
            "grade": "moderate",
            "boundary": "One causal-profiling study [148] of the Chromium desktop browser. The figure is a predicted what-if effect, not a measured field result",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "What-If Analysis of Page Load Time in Web Browsers Using Causal Profiling",
                    "url": "https://consensus.app/papers/details/w:2e7c64f1-29f7-4429-8474-2d32896fb4e9/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2019
                }
            ]
        }
    ],
    "Which of these did that study not test?": [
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
    "Which other failure type did such tools also repair?": [
        {
            "area": "frontend",
            "claimId": "frontend-72",
            "claim": "Search-based automated CSS repair resolves the large majority of detected presentation failures, and users rate the repaired pages better than the originals",
            "grade": "strong",
            "boundary": "Four independent evaluations: internationalization failures 98% of 23 pages [99] and 94% of 46 pages [100], mobile-friendly problems 95% of subjects [101] and 94% of 38 pages [102]. User studies in [99] [100] [101] preferred the repaired versions. Detected failures only. Repair success is judged by the tools' own oracles",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "Effective automated repair of internationalization presentation failures in web applications using style similarity clustering and search‐based techniques",
                    "url": "https://consensus.app/papers/details/w:7c13f849-b35e-4c71-8330-f84d76bd2115/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2020
                },
                {
                    "n": 101,
                    "title": "Automated repair of mobile friendly problems in web pages",
                    "url": "https://consensus.app/papers/details/w:b9e2ff73-63c1-496b-adae-90c3b23ed95d/?utm_source=claude_desktop",
                    "authors": "Sonai Mahajan",
                    "year": 2018
                },
                {
                    "n": 102,
                    "title": "Usability and Aesthetics: Better Together for Automated Repair of Web Pages",
                    "url": "https://consensus.app/papers/details/w:f544e6aa-aa79-48ae-9ac6-08b6fb34d244/?utm_source=claude_desktop",
                    "authors": "Thanh Le-Cong",
                    "year": 2021
                }
            ]
        }
    ],
    "Which outcome did Google's own threshold work use?": [
        {
            "area": "frontend",
            "claimId": "frontend-50",
            "claim": "In controlled crowdsourcing studies, Core Web Vitals predicted users' web quality of experience less well than page load time and Speed Index did, and Google's poor, moderate and good thresholds did not show in user ratings.",
            "grade": "moderate",
            "boundary": "One study [65] with Lighthouse measurements on the top 50 Tranco pages plus crowdsourced ratings on three custom pages. The authors note that Google's work used field engagement, a different outcome, which can explain the gap. FID has since been replaced by INP, which this study did not test.",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "A Vital Improvement? Relating Google's Core Web Vitals to Actual Web QoE",
                    "url": "https://consensus.app/papers/details/w:3f3ee4fd-9779-4f63-97e8-b632f0cd3be3/?utm_source=claude_desktop",
                    "authors": "Nikolas Wehner",
                    "year": 2022
                }
            ]
        }
    ],
    "Which outcome did those refactoring studies leave unmeasured?": [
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
    "Which outcomes did the smells contribute to?": [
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
    "Which packages were updated faster over time?": [
        {
            "area": "frontend",
            "claimId": "frontend-81",
            "claim": "Packages compiled into a bundle are updated faster than the same packages included from a public CDN",
            "grade": "moderate",
            "boundary": "[111] crawled the Tranco top 100,000 and found bundled packages updated significantly faster longitudinally, with CDN URLs 7 to 10 times more likely to include a known vulnerable version. The authors caution that a few large vendors drive much of the timely updating",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Insecure Ingredients? Exploring Dependency Update Patterns of Bundled JavaScript Packages on the Web",
                    "url": "https://consensus.app/papers/details/w:53a0333f-b3e5-4d80-91a3-d39ca0527c0b/?utm_source=claude_desktop",
                    "authors": "Ben Swierzy",
                    "year": 2026
                }
            ]
        }
    ],
    "Which page loads did both JavaScript removal studies cover?": [
        {
            "area": "frontend",
            "claimId": "frontend-103",
            "claim": "Removing unused or non-essential JavaScript measurably reduces mobile page load time and network transfer",
            "grade": "moderate",
            "boundary": "[117] removed dead code from 30 mobile web apps on an Android device and found shorter load time and fewer bytes transferred. [151] blocked non-essential JavaScript on 500 popular pages on real 3G and 4G networks and cut page load time by 50%. Both are mobile only",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "JavaScript Dead Code Identification, Elimination, and Empirical Assessment",
                    "url": "https://consensus.app/papers/details/w:fa914157-09a5-4d02-b821-3e468d0ee936/?utm_source=claude_desktop",
                    "authors": "Ivano Malavolta",
                    "year": 2023
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "Which page technique shortened felt waits in studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-13",
            "claim": "Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages",
            "grade": "strong",
            "boundary": "Three independent mechanisms, three independent studies, spanning 2000 to 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Website Loading Animation and Perceived Waiting Time: The Role of Temporal Attention",
                    "url": "https://consensus.app/papers/details/9a5352b7a12f5d13b2183af8e77ca72e/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Don't keep your Internet customers waiting too long at the (virtual) front door",
                    "url": "https://consensus.app/papers/details/4e5bfbd3cc47578b92692c852e2c5481/?utm_source=claude_desktop",
                    "authors": "B. Weinberg",
                    "year": 2000
                },
                {
                    "n": 22,
                    "title": "Fake it 'til you load it: User Perceptions and Performance with Fast-Loading \"False Front\" Web Pages",
                    "url": "https://consensus.app/papers/details/cd82d4fb9cfb5e3f8acbf2e61b925a49/?utm_source=claude_desktop",
                    "authors": "Taylan Dufresne et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which pages did users rate better?": [
        {
            "area": "frontend",
            "claimId": "frontend-72",
            "claim": "Search-based automated CSS repair resolves the large majority of detected presentation failures, and users rate the repaired pages better than the originals",
            "grade": "strong",
            "boundary": "Four independent evaluations: internationalization failures 98% of 23 pages [99] and 94% of 46 pages [100], mobile-friendly problems 95% of subjects [101] and 94% of 38 pages [102]. User studies in [99] [100] [101] preferred the repaired versions. Detected failures only. Repair success is judged by the tools' own oracles",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Automated Repair of Internationalization Presentation Failures in Web Pages Using Style Similarity Clustering and Search-Based Techniques",
                    "url": "https://consensus.app/papers/details/w:f094dc36-055b-48e8-b54c-7441c1341943/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2018
                },
                {
                    "n": 100,
                    "title": "Effective automated repair of internationalization presentation failures in web applications using style similarity clustering and search‐based techniques",
                    "url": "https://consensus.app/papers/details/w:7c13f849-b35e-4c71-8330-f84d76bd2115/?utm_source=claude_desktop",
                    "authors": "Sonal Mahajan",
                    "year": 2020
                },
                {
                    "n": 101,
                    "title": "Automated repair of mobile friendly problems in web pages",
                    "url": "https://consensus.app/papers/details/w:b9e2ff73-63c1-496b-adae-90c3b23ed95d/?utm_source=claude_desktop",
                    "authors": "Sonai Mahajan",
                    "year": 2018
                },
                {
                    "n": 102,
                    "title": "Usability and Aesthetics: Better Together for Automated Repair of Web Pages",
                    "url": "https://consensus.app/papers/details/w:f544e6aa-aa79-48ae-9ac6-08b6fb34d244/?utm_source=claude_desktop",
                    "authors": "Thanh Le-Cong",
                    "year": 2021
                }
            ]
        }
    ],
    "Which part grew faster as the CPU slowed?": [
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
    "Which pattern confused programmers in those experiments?": [
        {
            "area": "frontend",
            "claimId": "frontend-127",
            "claim": "Some small JavaScript code patterns measurably confuse programmers, notably the comma operator and assignments used as values, and such patterns are common in popular projects",
            "grade": "moderate",
            "boundary": "One mixed-methods study [166]: two experiments with medium or high effect sizes, interviews, and mining of 72 projects where four candidate patterns appeared in 90% of them. Automatic semicolon insertion and object destructuring also showed potential to confuse",
            "role": "key",
            "sources": [
                {
                    "n": 166,
                    "title": "An Investigation of confusing code patterns in JavaScript",
                    "url": "https://consensus.app/papers/details/w:c97dabe7-3350-4254-97eb-0ec437c41241/?utm_source=claude_desktop",
                    "authors": "Adriano Torres",
                    "year": 2023
                }
            ]
        }
    ],
    "Which property of the visit changed the cost of a delay?": [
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
    "Which quantity did that origin study leave unmeasured?": [
        {
            "area": "frontend",
            "claimId": "frontend-46",
            "claim": "Resources from other origins now outweigh same-origin content on typical websites, with JavaScript at 77.9% of non-origin bytes and tag managers present on 67.1% of sites.",
            "grade": "moderate",
            "boundary": "One large IMC 2026 replication study [71] of the current web against a 2011 baseline. It measures composition, not the load cost of each origin.",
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
    "Which resource type made up most of those bytes?": [
        {
            "area": "frontend",
            "claimId": "frontend-46",
            "claim": "Resources from other origins now outweigh same-origin content on typical websites, with JavaScript at 77.9% of non-origin bytes and tag managers present on 67.1% of sites.",
            "grade": "moderate",
            "boundary": "One large IMC 2026 replication study [71] of the current web against a 2011 baseline. It measures composition, not the load cost of each origin.",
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
    "Which reused element was the most barrier-prone?": [
        {
            "area": "frontend",
            "claimId": "frontend-36",
            "claim": "Missing labels and undersized touch targets are the most prevalent barriers in Android apps, and image buttons are the most barrier-prone reused element, with 53% missing labels and 40% undersized.",
            "grade": "moderate",
            "boundary": "One test of 9,999 free apps [55] for seven barrier types. [57] also names missing element descriptions, low contrast and small sizes among the main causes over 479 apps. Android only. The seven barriers tested were chosen in advance, so other barrier types are not ranked.",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "An Epidemiology-inspired Large-scale Analysis of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:939e3e01-272b-4925-80c5-aba2546b37a1/?utm_source=claude_desktop",
                    "authors": "Anne Spencer Ross",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "Which runtime defect did studies find that static scanners miss here?": [
        {
            "area": "frontend",
            "claimId": "frontend-43",
            "claim": "Complex interactive components carry most screen reader defects, and static scanners miss runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated.",
            "grade": "moderate",
            "boundary": "[78] tested 126 components across browser and screen reader pairs: 84.38% of complex interactive components had defects, and automated tools under-detected by up to 58.21%. [48] simulated NVDA navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. [80] reached 69.2% coverage of expert-found errors on 14 mobile screens, against 31.3% for a widely used rule-based checker. [78] is a low-profile venue.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Automated Detection of Web Application Navigation Barriers for Screen Reader Users",
                    "url": "https://consensus.app/papers/details/w:a6948773-aaa4-41e5-bb43-af2a5f8ff073/?utm_source=claude_desktop",
                    "authors": "Shubhi Jain",
                    "year": 2025
                },
                {
                    "n": 78,
                    "title": "An Empirical Study on Accessibility Defects of Web Components for Screen‑Reader‑Using Visually Impaired Users",
                    "url": "https://consensus.app/papers/details/w:a217ec50-b180-4802-bb52-3a8fc26710a9/?utm_source=claude_desktop",
                    "authors": "Xincheng Liu",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "ScreenAudit: Detecting Screen Reader Accessibility Errors in Mobile Apps Using Large Language Models",
                    "url": "https://consensus.app/papers/details/w:5e3c9917-5eed-40f8-9239-4ad4036b495d/?utm_source=claude_desktop",
                    "authors": "Mingyuan Zhong",
                    "year": 2025
                }
            ]
        }
    ],
    "Which site property changed the cost of a delay?": [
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
    "Which smell was the most prevalent?": [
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
    "Which study designs back the link between load time and conversion?": [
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
    "Which techniques did the best rendering strategies rely on?": [
        {
            "area": "frontend",
            "claimId": "frontend-89",
            "claim": "Framework rendering cost scales with the input size of its render loops, so performance differences between frameworks can reach several orders of magnitude on the same task",
            "grade": "moderate",
            "boundary": "[126] benchmarked Angular, React, Vue, Svelte and Blazor and found the best strategies minimize render-loop input through compile-time optimization and reactive models. The extreme gaps occur under certain circumstances, not in typical use",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Modern Web Frameworks: A Comparison of Rendering Performance",
                    "url": "https://consensus.app/papers/details/w:e4986191-f942-4f2c-bd8c-35eaced378cc/?utm_source=claude_desktop",
                    "authors": "Risto Ollila",
                    "year": 2022
                }
            ]
        }
    ],
    "Which technologies went with worse accessibility scores?": [
        {
            "area": "frontend",
            "claimId": "frontend-31",
            "claim": "The technology a page is built with is associated with its accessibility, with development frameworks and template systems such as LMS and wikis linked to better scores and plugged-in components linked to worse scores.",
            "grade": "moderate",
            "boundary": "One large correlational study [43] over about 2.9 million pages. 16 technology categories went with better scores and 13 with worse. Within every category some technologies helped and some hurt, so the category alone does not decide it. It shows association, not cause.",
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
    "Which third-party scripts did that ad study leave out?": [
        {
            "area": "frontend",
            "claimId": "frontend-102",
            "claim": "Third-party advertising takes more than 15% of the browser page-load workload, about 88% of that ad cost is JavaScript, and two well-known ad domains cause 35% of it",
            "grade": "moderate",
            "boundary": "One measurement study [63] in Chrome. On smartphones the ad cost was 7% lower. Top news sites included unknown third-party ads. It covers ads only, not analytics or other third-party scripts",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "adPerf: Characterizing the Performance of Third-party Ads",
                    "url": "https://consensus.app/papers/details/w:3a3f66f7-f7c8-4c37-b885-720019c31748/?utm_source=claude_desktop",
                    "authors": "Behnam Pourghassemi",
                    "year": 2021
                }
            ]
        }
    ],
    "Which tool supplied the measurements for that study?": [
        {
            "area": "frontend",
            "claimId": "frontend-52",
            "claim": "Passing each Core Web Vital on its own overstates how many sites pass them all: 74% to 98% of state government homepages met each individual threshold, but only 40% passed all metrics on both mobile and desktop.",
            "grade": "moderate",
            "boundary": "One population-level study [45] of 50 U.S. state homepages, measured through PageSpeed Insights. Public sector only.",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Automated evaluation of detectable accessibility issues on U.S. state government homepages: a baseline assessment ahead of the 2026–2027 ADA Title II deadlines",
                    "url": "https://consensus.app/papers/details/w:61fccef7-82cd-461d-a957-d76af093555d/?utm_source=claude_desktop",
                    "authors": "Tolu Adedoja",
                    "year": 2026
                }
            ]
        }
    ],
    "Which two builds did that crawler study compare?": [
        {
            "area": "frontend",
            "claimId": "frontend-88",
            "claim": "Server-rendered pages are more readily indexed by search engines than client-rendered single-page applications",
            "grade": "moderate",
            "boundary": "[122] measured a higher search engine optimization audit score for server rendering. [123] simulated Googlebot and Yandexbot with cURL against equivalent React and Next.js builds and found the pure client-rendered build falling short. Audit scores and simulated crawlers, not measured rankings",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Comparison between client-side and server-side rendering in the web development",
                    "url": "https://consensus.app/papers/details/w:9efca716-2164-40f0-a4e2-41a2fb548239/?utm_source=claude_desktop",
                    "authors": "Taufan Fadhilah Iskandar",
                    "year": 2020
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
    "Which two lines of evidence back that finding?": [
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
    "Which versions of the pages grew faster?": [
        {
            "area": "frontend",
            "claimId": "frontend-58",
            "claim": "Page weight keeps growing over time, and desktop pages grew faster than their mobile versions.",
            "grade": "moderate",
            "boundary": "[72] cites HTTP Archive data that desktop pages grew 525% since 2010 to a median of 2,900 KB, and its own case study found images at 50% to 65% of page size. [73] measured two years of desktop and mobile pages and found initial page view sizes and object counts grew faster for desktop. [72] is a single-site case study plus a secondary figure. [73] dates from 2014.",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Wasteback Machine: a method for quantitative measurement of the archived web",
                    "url": "https://consensus.app/papers/details/w:ddcc4427-90b5-4518-bdea-cafe15cbd69f/?utm_source=claude_desktop",
                    "authors": "David Mahoney",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Desktop and mobile web page comparison: characteristics, trends, and implications",
                    "url": "https://consensus.app/papers/details/w:a8f3ac29-3379-41aa-9399-34019989c0e5/?utm_source=claude_desktop",
                    "authors": "Troy A. Johnson and Patrick Seeling",
                    "year": 2014
                }
            ]
        }
    ],
    "Which way did most of the lab ratings lean?": [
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
        }
    ],
    "Which way of generating scripts did sites use most?": [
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
    "Which WCAG versions came out after both of those user studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-34",
            "claim": "Problems that disabled users actually meet on websites show no significant relationship to most WCAG conformance measures, and many user problems are not covered by the guidelines at all.",
            "grade": "moderate",
            "boundary": "One task-based study [49] of 16 websites with 64 print-disabled users (32 blind, 19 partially sighted, 13 dyslexic), which logged 3,012 problems and compared them against WCAG 1.0 and 2.0 audits. A study with 11 blind users on web widgets [79] also found gaps between barriers and WCAG plus ARIA guidance. Both predate WCAG 2.1 and 2.2.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Disabled people and the Web: User-based measurement of accessibility",
                    "url": "https://consensus.app/papers/details/w:e6a4a801-dfe2-499b-b2e2-9aef9f2356a3/?utm_source=claude_desktop",
                    "authors": "André Pimenta Freire",
                    "year": 2012
                },
                {
                    "n": 79,
                    "title": "Correlating Navigation Barriers on Web 2.0 with Accessibility Guidelines",
                    "url": "https://consensus.app/papers/details/w:7871ac3e-4ed1-47da-8073-dbee848c6940/?utm_source=claude_desktop",
                    "authors": "Letícia Seixas Pereira and Dominique Archambault",
                    "year": 2018
                }
            ]
        }
    ],
    "Which workload suffered more on the low-end hardware?": [
        {
            "area": "frontend",
            "claimId": "frontend-101",
            "claim": "Web browsing is more sensitive to low-end phone hardware than video applications are, and CPU clock frequency is the device factor that matters most for page load time",
            "grade": "moderate",
            "boundary": "[152] found that video uses coprocessors and many cores while browsing does not. Page load time also doubled when memory went from 2GB to 512MB. [151] reports that script processing time is tripled on low-end devices compared to desktops",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Impact of Device Performance on Mobile Internet QoE",
                    "url": "https://consensus.app/papers/details/w:9c3528bb-2be0-4fca-83b6-43573fe241e3/?utm_source=claude_desktop",
                    "authors": "Mallesham Dasari",
                    "year": 2018
                },
                {
                    "n": 151,
                    "title": "To Block or Not to Block: Accelerating Mobile Web Pages On-The-Fly Through JavaScript Classification",
                    "url": "https://consensus.app/papers/details/w:9472bc43-d5fb-424f-818e-b0d4d1c1229e/?utm_source=claude_desktop",
                    "authors": "Moumena Chaqfeh",
                    "year": 2022
                }
            ]
        }
    ],
    "Who decided which faults had the highest impact?": [
        {
            "area": "frontend",
            "claimId": "frontend-117",
            "claim": "DOM-related faults are 80% of the highest-impact client-side JavaScript faults",
            "grade": "moderate",
            "boundary": "[135] and [136], same group and method. Impact was classified by the researchers from bug reports",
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
    "Who decided which of those coercions were harmless?": [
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
        }
    ],
    "Who mostly answered that front-end tooling survey?": [
        {
            "area": "frontend",
            "claimId": "frontend-65",
            "claim": "Most front-end developers use a CSS processing tool, and Sass is the dominant choice",
            "grade": "moderate",
            "boundary": "[87] and [88] both analyze a 2016 front-end tooling survey of 4,715 developers: 86.36% use a CSS processing tool, 63.39% choose Sass, and Less fell from 15.19% to 10.14% in a year. One self-selected survey, mostly experienced developers, one year. Adoption only, no outcome",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "A Survey on CSS Preprocessors",
                    "url": "https://consensus.app/papers/details/w:945f42f5-86f3-421e-bd40-75a0158fc6b9/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2017
                },
                {
                    "n": 88,
                    "title": "CSS Preprocessing: Tools and Automation Techniques",
                    "url": "https://consensus.app/papers/details/w:8b9d3df2-c0b9-485b-b5d9-c5b755bf1cf0/?utm_source=claude_desktop",
                    "authors": "Ricardo Queirós",
                    "year": 2018
                }
            ]
        }
    ],
    "Who ran those two smell maintenance studies?": [
        {
            "area": "frontend",
            "claimId": "frontend-20",
            "claim": "The overall role of code smells in maintainability is relatively minor, with roughly 30% of observed maintenance problems relating to smelly files, and interactions between co-located or coupled smells explain more than individual smells do",
            "grade": "moderate",
            "boundary": "Two studies, one research group, not web-specific",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "To what extent can maintenance problems be predicted by code smell detection? An empirical study",
                    "url": "https://consensus.app/papers/details/dcf602f5a07c58518f01b75e60813678/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                },
                {
                    "n": 30,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Whose fixes did those memory figures measure?": [
        {
            "area": "frontend",
            "claimId": "frontend-111",
            "claim": "Fixing the memory leaks in a web application produces large memory reductions",
            "grade": "moderate",
            "boundary": "[145] reduced heap growth by an average of 94% after fixing the leaks it found. [146] contributed to a Gmail effort that reduced memory bloat by 75% at the 99th percentile and about 50% at the median. Both are tool papers measured on their own fixes",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                }
            ]
        }
    ],
    "Why are those issue counts best read as lower bounds?": [
        {
            "area": "frontend",
            "claimId": "frontend-35",
            "claim": "Nearly all Android apps contain accessibility issues: 88.99% of 2,270 apps, 94.8% of 479 apps, and almost all of over 1,000 apps in three independent large studies.",
            "grade": "strong",
            "boundary": "Three independent automated studies [54] [56] [57] agree. [54] found 43 issues per affected app on average. Detection is tool-based, so the counts are lower bounds. Android only. It does not cover iOS or the web.",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Accessible or Not? An Empirical Investigation of Android App Accessibility",
                    "url": "https://consensus.app/papers/details/w:da1c61a6-e166-463c-9413-cfc6d5edc76c/?utm_source=claude_desktop",
                    "authors": "Sen Chen",
                    "year": 2021
                },
                {
                    "n": 56,
                    "title": "Accessibility issues in Android apps: state of affairs, sentiments, and ways forward",
                    "url": "https://consensus.app/papers/details/w:1791602c-97a7-4a13-8aec-a33ec42c19e5/?utm_source=claude_desktop",
                    "authors": "Abdulaziz Alshayban",
                    "year": 2020
                },
                {
                    "n": 57,
                    "title": "The Current Status of Accessibility in Mobile Apps",
                    "url": "https://consensus.app/papers/details/w:f130d155-26c9-4dd7-8a2d-377026f115f7/?utm_source=claude_desktop",
                    "authors": "Shunguo Yan and P. G. Ramachandran",
                    "year": 2019
                }
            ]
        }
    ],
    "Why can such an analysis overstate the dead CSS?": [
        {
            "area": "frontend",
            "claimId": "frontend-61",
            "claim": "Deployed web applications carry a large share of CSS selectors that match nothing, about 60% on average",
            "grade": "moderate",
            "boundary": "[84] measured an average of 60% unused selectors over fifteen open source and industrial web systems by runtime analysis of CSS rules against DOM states. [85] also studied unused CSS on 187 websites but the returned abstract gives no figure. Unused at runtime in the states explored, which can overstate dead code for states the crawl did not reach",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Automated analysis of CSS rules to support style maintenance",
                    "url": "https://consensus.app/papers/details/w:766a91de-6ec3-4ca3-adf8-833c15d96847/?utm_source=claude_desktop",
                    "authors": "Ali Mesbah and Shabnam Mirshokraie",
                    "year": 2012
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
    "Why do such leaks hurt single page applications most?": [
        {
            "area": "frontend",
            "claimId": "frontend-110",
            "claim": "Memory leaks are common in real web applications and popular libraries despite garbage collection, often from event listeners that are never removed or cleanup routines that are never called",
            "grade": "moderate",
            "boundary": "[145] found and fixed more than 50 leaks in Airbnb, AngularJS, Google Analytics, Google Maps SDK and jQuery. [146] found 89 leaks across Gmail, Docs, Spreadsheets, Books and Closure. [144] found leaks in large popular applications. [147] states that single page applications stay open for hours or days, so leaks accumulate",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "BLeak: automatically debugging memory leaks in web applications",
                    "url": "https://consensus.app/papers/details/w:c6ca90d2-6ec7-4e98-85be-601395efd467/?utm_source=claude_desktop",
                    "authors": "John Vilk and Emery D. Berger",
                    "year": 2018
                },
                {
                    "n": 146,
                    "title": "Static Analysis for JavaScript Memory Leaks",
                    "url": "https://consensus.app/papers/details/w:5c3769ca-5bde-4624-8d00-4db7e4c1aaba/?utm_source=claude_desktop",
                    "authors": "Jacques A. Pienaar and Robert Hundt",
                    "year": 2013
                },
                {
                    "n": 144,
                    "title": "LeakSpot: detection and diagnosis of memory leaks in JavaScript applications",
                    "url": "https://consensus.app/papers/details/w:e5bddb3e-37fb-4167-b83a-11faf3ba5392/?utm_source=claude_desktop",
                    "authors": "Masoomeh Rudafshani and Paul A. S. Ward",
                    "year": 2016
                },
                {
                    "n": 147,
                    "title": "Leakpair: Proactive Repairing of Memory Leaks in Single Page Web Applications",
                    "url": "https://consensus.app/papers/details/w:66fe381f-405c-42be-9a0e-c1762229c6a4/?utm_source=claude_desktop",
                    "authors": "Arooba Shahoor",
                    "year": 2023
                }
            ]
        }
    ],
    "Why does the share they caught understate what types catch?": [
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
    "Why will the share of optimizations that help everywhere move over time?": [
        {
            "area": "frontend",
            "claimId": "frontend-96",
            "claim": "A JavaScript performance optimization that helps on one engine often does not help on others, and only 42.68% of real optimizations improved performance consistently across all tested versions of V8 and SpiderMonkey",
            "grade": "moderate",
            "boundary": "One study [133], 98 fixed issues, several engine versions. Engines change, so the exact share will move. The finding is that a fix measured on one engine does not transfer",
            "role": "key",
            "sources": [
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
    "Within one category, how did individual technologies relate to scores?": [
        {
            "area": "frontend",
            "claimId": "frontend-31",
            "claim": "The technology a page is built with is associated with its accessibility, with development frameworks and template systems such as LMS and wikis linked to better scores and plugged-in components linked to worse scores.",
            "grade": "moderate",
            "boundary": "One large correlational study [43] over about 2.9 million pages. 16 technology categories went with better scores and 13 with worse. Within every category some technologies helped and some hurt, so the category alone does not decide it. It shows association, not cause.",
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
};
