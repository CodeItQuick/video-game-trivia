// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: code_quality

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "Against what?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Are those the same thing?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-69",
            "claim": "Readability and understandability are different constructs: automated readability models predict human readability judgements well and correlate with defect reports and code churn, while none of 121 code, documentation and developer metrics captures understandability",
            "grade": "moderate",
            "boundary": "[48] and [106] are the readability models. [105] is the negative result, over 444 human evaluations from 63 developers, and its authors state the models are far from practical use",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning a Metric for Code Readability",
                    "url": "https://consensus.app/papers/details/af4dacb3cbcd5970aa0ed447652558db/?utm_source=claude_desktop",
                    "authors": "Raymond P. L. Buse et al.",
                    "year": 2010
                },
                {
                    "n": 105,
                    "title": "Automatically Assessing Code Understandability",
                    "url": "https://consensus.app/papers/details/863406be366e5c64a6b4495d128a2e06/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "A comprehensive model for code readability",
                    "url": "https://consensus.app/papers/details/c564f4592c4755b9af77cdc9d660b285/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Are those two related?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-24",
            "claim": "Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity",
            "grade": "moderate",
            "boundary": "Association only, and both sides are tool-measured",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Relating Identifier Naming Flaws and Code Quality: An Empirical Study",
                    "url": "https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop",
                    "authors": "Simon Butler et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "Did bug finding improve?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Did it hold per person?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-87",
            "claim": "Indented code is read markedly faster than non-indented code, and the larger the block that indentation lets a reader skip, the larger the gap",
            "grade": "moderate",
            "boundary": "Replicated randomized trials on generated Java control flows and on JSON, with 20, 27 and 40 participants including professionals. Effect sizes are large, with non-indented reading times roughly double or worse, but the effect varies between individuals and holds for the whole sample rather than for every participant",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Indentation in Source Code: A Randomized Control Trial on the Readability of Control Flows in Java Code with Large Effects",
                    "url": "https://consensus.app/papers/details/7752970c6eab5440bc40e260de88bdaa/?utm_source=claude_desktop",
                    "authors": "Johannes Morzeck et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Indentation and reading time: a randomized control trial on the differences between generated indented and non-indented if-statements",
                    "url": "https://consensus.app/papers/details/ff198afaae255e5e98ec8bc2bf612621/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Indentation and Reading Time: A Controlled Experiment on the Differences Between Generated Indented and Non-indented JSON Objects",
                    "url": "https://consensus.app/papers/details/f8aedfb5704653e0835af92283101b71/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How broad is that base?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-100",
            "claim": "Only part of technical debt actually charges interest: about 42 to 44 percent of self-admitted technical debt was found to incur positive interest, meaning it genuinely costs more to pay off later",
            "grade": "moderate",
            "boundary": "One case study on a single Apache project, with interest measured through lines of code and fan-in. It bounds -99 rather than contradicting it: debt is real and not uniformly expensive",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Using Analytics to Quantify Interest of Self-Admitted Technical Debt",
                    "url": "https://consensus.app/papers/details/62062a1a9ee555c99bdffb4a3ec83691/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How common is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-98",
            "claim": "Most code smells that disappear from a codebase do so without any matching refactoring: about 82 percent of removed smells are dangling, extract method is the technique that fixes the most smell types, and design smells outlive implementation smells",
            "grade": "moderate",
            "boundary": "212,664 commits from 87 open-source Java projects, automated detection with manual review",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Mapping Code Smells and Refactorings Accurately: Insights from an Empirical Study",
                    "url": "https://consensus.app/papers/details/fb95653414e55414acaa3e17eb1e575d/?utm_source=claude_desktop",
                    "authors": "Gautam Shetty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How concentrated is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-78",
            "claim": "Developers test far less than they believe: half do not test in the IDE at all, most programming sessions end with no test run, test-driven development is not widely practised, and developers estimate they spend half their time testing when the measured share is a quarter",
            "grade": "moderate",
            "boundary": "2,443 engineers monitored over 2.5 years across four IDEs in Java and C#. It counts IDE activity, so testing outside the IDE is invisible to it",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How did it do that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-78",
            "claim": "Developers test far less than they believe: half do not test in the IDE at all, most programming sessions end with no test run, test-driven development is not widely practised, and developers estimate they spend half their time testing when the measured share is a quarter",
            "grade": "moderate",
            "boundary": "2,443 engineers monitored over 2.5 years across four IDEs in Java and C#. It counts IDE activity, so testing outside the IDE is invisible to it",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How did it fare?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-67",
            "claim": "The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power",
            "grade": "moderate",
            "boundary": "One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the correlation between size and metric validity",
                    "url": "https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop",
                    "authors": "J. Gil et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How did that compare?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-70",
            "claim": "Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory",
            "grade": "moderate",
            "boundary": "Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Personalized Code Readability Assessment: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop",
                    "authors": "Antonio Vitale et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "A Model to Detect Readability Improvements in Incremental Changes",
                    "url": "https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop",
                    "authors": "Devjeet Roy et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did the second differ?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How do naming flaws relate to warnings?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-24",
            "claim": "Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity",
            "grade": "moderate",
            "boundary": "Association only, and both sides are tool-measured",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Relating Identifier Naming Flaws and Code Quality: An Empirical Study",
                    "url": "https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop",
                    "authors": "Simon Butler et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How do the two ratings compare?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-105",
            "claim": "Developers rate code smells as harmful when they read the description and not when they meet one in real code: 17 of 23 smells were called harmful or very harmful in the abstract, and few of the same smells were judged harmful when shown in an infected class",
            "grade": "moderate",
            "boundary": "Replicated survey study with 63 and then 41 highly experienced developers, the largest of its kind. It measures perception in two settings rather than the harm itself",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "How developers perceive smells in source code: A replicated study",
                    "url": "https://consensus.app/papers/details/35a1f414d53459388907e6b2be0376a4/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How do the types compare?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "How do they usually respond?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-94",
            "claim": "Developers recognise linguistic antipatterns as poor practice when shown them, at 69 percent of developers unfamiliar with the code and 51 percent of those maintaining it, and act on 10 percent of the cases they are told about",
            "grade": "moderate",
            "boundary": "Two studies with 30 external and 14 internal developers, plus reactions from open-source maintainers. The gap between recognising and acting is the finding",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Linguistic antipatterns: what they are and how developers perceive them",
                    "url": "https://consensus.app/papers/details/b695155a15375b7a9d236096a70e2b3d/?utm_source=claude_desktop",
                    "authors": "Venera Arnaoudova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How does the cost appear?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-99",
            "claim": "Technical debt charges interest in proportion to its amount: modules carrying more debt show both a higher frequency of corrective maintenance and a higher corrective maintenance effort",
            "grade": "moderate",
            "boundary": "Ten open-source PHP projects, debt measured by static analysis. It confirms the cornerstone assumption of the metaphor rather than testing an alternative",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "The relation between technical debt and corrective maintenance in PHP web applications",
                    "url": "https://consensus.app/papers/details/a8b97a619c3757c4a5d17c94af676bfb/?utm_source=claude_desktop",
                    "authors": "Theodoros Amanatidis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How far does that get?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-69",
            "claim": "Readability and understandability are different constructs: automated readability models predict human readability judgements well and correlate with defect reports and code churn, while none of 121 code, documentation and developer metrics captures understandability",
            "grade": "moderate",
            "boundary": "[48] and [106] are the readability models. [105] is the negative result, over 444 human evaluations from 63 developers, and its authors state the models are far from practical use",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning a Metric for Code Readability",
                    "url": "https://consensus.app/papers/details/af4dacb3cbcd5970aa0ed447652558db/?utm_source=claude_desktop",
                    "authors": "Raymond P. L. Buse et al.",
                    "year": 2010
                },
                {
                    "n": 105,
                    "title": "Automatically Assessing Code Understandability",
                    "url": "https://consensus.app/papers/details/863406be366e5c64a6b4495d128a2e06/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "A comprehensive model for code readability",
                    "url": "https://consensus.app/papers/details/c564f4592c4755b9af77cdc9d660b285/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How far should you look?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-50",
            "claim": "Up to 10 percent of code clones carry a replicated bug, and about 55 percent of all the bugs experienced by clones were replicated through cloning",
            "grade": "moderate",
            "boundary": "Six systems in C and Java over thousands of revisions",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How good is that judgement?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-80",
            "claim": "Practitioners' perceptions of which defect-detection technique is most effective do not match measured effectiveness, and the mismatch is costly in quality",
            "grade": "moderate",
            "boundary": "Controlled experiment plus a replication, with students rather than professionals. The perception appears to track how well participants thought they had applied a technique",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How hard is that pair?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-96",
            "claim": "Removing co-occurring code smells significantly reduces complexity while making cohesion and coupling worse, and God Class together with Long Method is the co-occurrence developers find hardest to refactor",
            "grade": "moderate",
            "boundary": "Eleven releases of three closed-source systems, plus the developers' own ranking of refactoring difficulty",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Are Code Smell Co-occurrences Harmful to Internal Quality Attributes?: A Mixed-Method Study",
                    "url": "https://consensus.app/papers/details/9832c2a5cf0f5d2984f6fa6e166c0811/?utm_source=claude_desktop",
                    "authors": "J. Martins et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How is the repetition read?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-72",
            "claim": "Regular code, which repeats the same basic pattern, is read with sharply decaying effort: initial segments draw far more fixations and later ones are skimmed, so size and control-flow metrics overstate what repetition costs a reader",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 subjects. The decay fits an exponential model",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "How programmers read regular code: a controlled experiment using eye tracking",
                    "url": "https://consensus.app/papers/details/c23b745397e95d9c85210c2e219492cb/?utm_source=claude_desktop",
                    "authors": "Ahmad Jbara et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How large is the quality gain?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-20",
            "claim": "Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort",
            "grade": "strong",
            "boundary": "Meta-analysis; mostly short experimental tasks",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How large was the study?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-79",
            "claim": "Testability smells do not correlate with test smells at class granularity or with test-suite size, and no causal relationship to bugs was found, which contradicts what the developers surveyed about the same catalogue believed",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and about 46 million lines, all smells tool-detected",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How linear is the reading?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-72",
            "claim": "Regular code, which repeats the same basic pattern, is read with sharply decaying effort: initial segments draw far more fixations and later ones are skimmed, so size and control-flow metrics overstate what repetition costs a reader",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 subjects. The decay fits an exponential model",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "How programmers read regular code: a controlled experiment using eye tracking",
                    "url": "https://consensus.app/papers/details/c23b745397e95d9c85210c2e219492cb/?utm_source=claude_desktop",
                    "authors": "Ahmad Jbara et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How many alarmed them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-105",
            "claim": "Developers rate code smells as harmful when they read the description and not when they meet one in real code: 17 of 23 smells were called harmful or very harmful in the abstract, and few of the same smells were judged harmful when shown in an infected class",
            "grade": "moderate",
            "boundary": "Replicated survey study with 63 and then 41 highly experienced developers, the largest of its kind. It measures perception in two settings rather than the harm itself",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "How developers perceive smells in source code: A replicated study",
                    "url": "https://consensus.app/papers/details/35a1f414d53459388907e6b2be0376a4/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many carry a copied bug?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-50",
            "claim": "Up to 10 percent of code clones carry a replicated bug, and about 55 percent of all the bugs experienced by clones were replicated through cloning",
            "grade": "moderate",
            "boundary": "Six systems in C and Java over thousands of revisions",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How many did the analyser flag?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-71",
            "claim": "Developers' real readability improvements fall into 26 distinct types, most of them making code more intuitive, more modular and less verbose, and a leading static analyser detected 26 of 370 of them",
            "grade": "moderate",
            "boundary": "370 improvements from 284 merged pull requests across 109 repositories; one analyser",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "How do Developers Improve Code Readability? An Empirical Study of Pull Requests",
                    "url": "https://consensus.app/papers/details/28ffb0f100c5551d92758d0a4eea0a31/?utm_source=claude_desktop",
                    "authors": "C. Dantas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many did they name?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-83",
            "claim": "Practitioners judge code quality on functionality, readability, efficiency, security and reliability, which differs from the dimensions researchers use, so a quality model must be adapted to its domain rather than applied as one size",
            "grade": "moderate",
            "boundary": "Two systematic reviews plus 50 practitioner interviews",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many distinct kinds?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-71",
            "claim": "Developers' real readability improvements fall into 26 distinct types, most of them making code more intuitive, more modular and less verbose, and a leading static analyser detected 26 of 370 of them",
            "grade": "moderate",
            "boundary": "370 improvements from 284 merged pull requests across 109 repositories; one analyser",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "How do Developers Improve Code Readability? An Empirical Study of Pull Requests",
                    "url": "https://consensus.app/papers/details/28ffb0f100c5551d92758d0a4eea0a31/?utm_source=claude_desktop",
                    "authors": "C. Dantas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many elements?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-91",
            "claim": "The evidence base for code formatting is thin and internally contradictory: a systematic review found 15 human-centric studies covering 13 formatting elements, many null results, and direct disagreements including one study favouring camel case and another favouring snake case",
            "grade": "moderate",
            "boundary": "Systematic literature review. It bounds every formatting guideline, including the ones this ledger grades elsewhere",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "A systematic literature review on the impact of formatting elements on code legibility",
                    "url": "https://consensus.app/papers/details/31181a3b5d7054e78f7ce5e6c5f112a0/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many held throughout?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-75",
            "claim": "Most widely-held software engineering beliefs are only sporadically supported by project data: a large effect appears in one release and vanishes in the next, which is why a developer's belief was true of their previous project and not their current one",
            "grade": "moderate",
            "boundary": "Ten beliefs checked against 300,000 changes; the finding is about volatility of support, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many levels are studied?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-91",
            "claim": "The evidence base for code formatting is thin and internally contradictory: a systematic review found 15 human-centric studies covering 13 formatting elements, many null results, and direct disagreements including one study favouring camel case and another favouring snake case",
            "grade": "moderate",
            "boundary": "Systematic literature review. It bounds every formatting guideline, including the ones this ledger grades elsewhere",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "A systematic literature review on the impact of formatting elements on code legibility",
                    "url": "https://consensus.app/papers/details/31181a3b5d7054e78f7ce5e6c5f112a0/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How many measures did it use?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-51",
            "claim": "The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers",
            "grade": "moderate",
            "boundary": "One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is cloned code really stable?",
                    "url": "https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 80,
                    "title": "An empirical study on the maintenance of source code clones",
                    "url": "https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop",
                    "authors": "Suresh Thummalapenta et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "How many pairs dominate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-96",
            "claim": "Removing co-occurring code smells significantly reduces complexity while making cohesion and coupling worse, and God Class together with Long Method is the co-occurrence developers find hardest to refactor",
            "grade": "moderate",
            "boundary": "Eleven releases of three closed-source systems, plus the developers' own ranking of refactoring difficulty",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Are Code Smell Co-occurrences Harmful to Internal Quality Attributes?: A Mixed-Method Study",
                    "url": "https://consensus.app/papers/details/9832c2a5cf0f5d2984f6fa6e166c0811/?utm_source=claude_desktop",
                    "authors": "J. Martins et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How many people rated?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-69",
            "claim": "Readability and understandability are different constructs: automated readability models predict human readability judgements well and correlate with defect reports and code churn, while none of 121 code, documentation and developer metrics captures understandability",
            "grade": "moderate",
            "boundary": "[48] and [106] are the readability models. [105] is the negative result, over 444 human evaluations from 63 developers, and its authors state the models are far from practical use",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning a Metric for Code Readability",
                    "url": "https://consensus.app/papers/details/af4dacb3cbcd5970aa0ed447652558db/?utm_source=claude_desktop",
                    "authors": "Raymond P. L. Buse et al.",
                    "year": 2010
                },
                {
                    "n": 105,
                    "title": "Automatically Assessing Code Understandability",
                    "url": "https://consensus.app/papers/details/863406be366e5c64a6b4495d128a2e06/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "A comprehensive model for code readability",
                    "url": "https://consensus.app/papers/details/c564f4592c4755b9af77cdc9d660b285/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How many repositories?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-71",
            "claim": "Developers' real readability improvements fall into 26 distinct types, most of them making code more intuitive, more modular and less verbose, and a leading static analyser detected 26 of 370 of them",
            "grade": "moderate",
            "boundary": "370 improvements from 284 merged pull requests across 109 repositories; one analyser",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "How do Developers Improve Code Readability? An Empirical Study of Pull Requests",
                    "url": "https://consensus.app/papers/details/28ffb0f100c5551d92758d0a4eea0a31/?utm_source=claude_desktop",
                    "authors": "C. Dantas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many types?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-97",
            "claim": "Refactoring as practised rarely removes code smells and frequently creates them: of 16,566 refactorings, 9.7 percent removed a smell while 33.3 percent introduced one, and more than 95 percent of the induced smells were never removed",
            "grade": "moderate",
            "boundary": "Longitudinal study of 23 projects across ten refactoring types. Around 30 percent of Move Method and Pull Up Method refactorings induced a God Class, and Extract Superclass created Speculative Generality in 68 percent of cases",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Understanding the impact of refactoring on smells: a longitudinal study of 23 software projects",
                    "url": "https://consensus.app/papers/details/622e0fd85f2d59038ef372b6d97a5499/?utm_source=claude_desktop",
                    "authors": "Diego Cedrim et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How many were reverted?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-59",
            "claim": "Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised",
            "grade": "moderate",
            "boundary": "2,401 comments from Java open-source projects on GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Understanding Code Understandability Improvements in Code Reviews",
                    "url": "https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many were screened?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-43",
            "claim": "Ten years of software modernization research identifies eight strategies and fourteen driving forces, with reduced operating cost, better performance and scalability, and reduced complexity the most common drivers; the field's three main open challenges are tooling support, an agreed modernization process, and better evaluation metrics",
            "grade": "moderate",
            "boundary": "One rapid review of 126 studies drawn from 3,460 candidates. It describes the field rather than measuring an effect",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop",
                    "authors": "W. K. Assunção et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many will they fix?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-94",
            "claim": "Developers recognise linguistic antipatterns as poor practice when shown them, at 69 percent of developers unfamiliar with the code and 51 percent of those maintaining it, and act on 10 percent of the cases they are told about",
            "grade": "moderate",
            "boundary": "Two studies with 30 external and 14 internal developers, plus reactions from open-source maintainers. The gap between recognising and acting is the finding",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Linguistic antipatterns: what they are and how developers perceive them",
                    "url": "https://consensus.app/papers/details/b695155a15375b7a9d236096a70e2b3d/?utm_source=claude_desktop",
                    "authors": "Venera Arnaoudova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How much actually changes?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-94",
            "claim": "Developers recognise linguistic antipatterns as poor practice when shown them, at 69 percent of developers unfamiliar with the code and 51 percent of those maintaining it, and act on 10 percent of the cases they are told about",
            "grade": "moderate",
            "boundary": "Two studies with 30 external and 14 internal developers, plus reactions from open-source maintainers. The gap between recognising and acting is the finding",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Linguistic antipatterns: what they are and how developers perceive them",
                    "url": "https://consensus.app/papers/details/b695155a15375b7a9d236096a70e2b3d/?utm_source=claude_desktop",
                    "authors": "Venera Arnaoudova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How much charges interest?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-100",
            "claim": "Only part of technical debt actually charges interest: about 42 to 44 percent of self-admitted technical debt was found to incur positive interest, meaning it genuinely costs more to pay off later",
            "grade": "moderate",
            "boundary": "One case study on a single Apache project, with interest measured through lines of code and fan-in. It bounds -99 rather than contradicting it: debt is real and not uniformly expensive",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Using Analytics to Quantify Interest of Self-Admitted Technical Debt",
                    "url": "https://consensus.app/papers/details/62062a1a9ee555c99bdffb4a3ec83691/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How much cost do they carry?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-101",
            "claim": "Architectural debt mostly charges a stable interest rate, with maintenance cost fitting a linear model, but 12 to 27 percent of debts in some projects fit an exponential model instead, and a small number of compound debts account for a large share of all maintenance cost",
            "grade": "moderate",
            "boundary": "18 real-world projects. The exponential minority is what makes prioritisation worth doing, and the models predicted next-release cost for 82 to 100 percent of debts",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did they cover?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-59",
            "claim": "Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised",
            "grade": "moderate",
            "boundary": "2,401 comments from Java open-source projects on GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Understanding Code Understandability Improvements in Code Reviews",
                    "url": "https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much do evaluators agree?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-106",
            "claim": "Different evaluators do not agree on whether a class carries a design smell: inter-rater agreement on God Class and Feature Envy is fair or poor by the Kappa scale, both between people and between tools",
            "grade": "moderate",
            "boundary": "Series of experiments using Kappa-Fleiss. The subjectivity it measures bounds every study in this ledger that rests on tool-detected smells, including -10, -11 and -13",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Analysing Agreement Among Different Evaluators in God Class and Feature Envy Detection",
                    "url": "https://consensus.app/papers/details/6fa8912f026a53e381525304b424588f/?utm_source=claude_desktop",
                    "authors": "Khalid Alkharabsheh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much faster are full words read?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much faster is it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did one add a smell?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-97",
            "claim": "Refactoring as practised rarely removes code smells and frequently creates them: of 16,566 refactorings, 9.7 percent removed a smell while 33.3 percent introduced one, and more than 95 percent of the induced smells were never removed",
            "grade": "moderate",
            "boundary": "Longitudinal study of 23 projects across ten refactoring types. Around 30 percent of Move Method and Pull Up Method refactorings induced a God Class, and Extract Superclass created Speculative Generality in 68 percent of cases",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Understanding the impact of refactoring on smells: a longitudinal study of 23 software projects",
                    "url": "https://consensus.app/papers/details/622e0fd85f2d59038ef372b6d97a5499/?utm_source=claude_desktop",
                    "authors": "Diego Cedrim et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How often is that accepted?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-59",
            "claim": "Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised",
            "grade": "moderate",
            "boundary": "2,401 comments from Java open-source projects on GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Understanding Code Understandability Improvements in Code Reviews",
                    "url": "https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How selective was it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-57",
            "claim": "There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic",
            "grade": "moderate",
            "boundary": "Systematic literature review over 2,353 papers, 47 reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A Decade of Code Comment Quality Assessment: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How settled is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-57",
            "claim": "There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic",
            "grade": "moderate",
            "boundary": "Systematic literature review over 2,353 papers, 47 reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A Decade of Code Comment Quality Assessment: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How strong is that result?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "How was it assessed?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How was that done?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-67",
            "claim": "The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power",
            "grade": "moderate",
            "boundary": "One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the correlation between size and metric validity",
                    "url": "https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop",
                    "authors": "J. Gil et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How well cited is it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-05",
            "claim": "Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code",
            "grade": "moderate",
            "boundary": "Recent and thinly cited; measures code smells specifically, not defects",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Do code reviews lead to fewer code smells?",
                    "url": "https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop",
                    "authors": "Erdem Tuna et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Towards a taxonomy of code review smells",
                    "url": "https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop",
                    "authors": "Emre Dogan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How well does it do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-70",
            "claim": "Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory",
            "grade": "moderate",
            "boundary": "Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Personalized Code Readability Assessment: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop",
                    "authors": "Antonio Vitale et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "A Model to Detect Readability Improvements in Incremental Changes",
                    "url": "https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop",
                    "authors": "Devjeet Roy et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How well does it travel?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-74",
            "claim": "Developers hold strong prior beliefs about what affects quality, form them primarily from personal experience rather than from research findings, and those beliefs do not necessarily match the evidence in the very project they are working on",
            "grade": "strong",
            "boundary": "Replicated across a Microsoft case study and two later studies over 300,000 changes in dozens of open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                },
                {
                    "n": 114,
                    "title": "Assessing practitioner beliefs about software engineering",
                    "url": "https://consensus.app/papers/details/818eaa5ba0a2583cb43c06fa46e1ef1b/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How wide is its base?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-46",
            "claim": "Legacy modernization outcomes turn on human, process and organisational factors alongside technical ones, and a purely technical programme is the common failure shape",
            "grade": "moderate",
            "boundary": "Qualitative, 19 informants, public sector only",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Qualitative Study of Legacy Systems Modernisation for Citizen-Centric Digital Government",
                    "url": "https://consensus.app/papers/details/814d50d4f35f5db1bcec788f0b52dfc1/?utm_source=claude_desktop",
                    "authors": "Humairath Abu Bakar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How wide was the sample?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-82",
            "claim": "Asked to bring examples of good and bad code, developers name readability and structure most often as the defining properties and comprehensibility as the property they are ultimately after; the properties they rely on most are the ones that lack clear definitions and measures",
            "grade": "moderate",
            "boundary": "34 semi-structured interviews with professionals, teachers and students in Europe and the US. Extends -35 from what quality is to which properties developers reach for",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Is that use valid?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What accuracy should you expect?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-108",
            "claim": "Some smells are defined by how code changes over time rather than by how it is structured, so snapshot analysis cannot find them: history-based detection finds Divergent Change, Shotgun Surgery, Parallel Inheritance, Blob and Feature Envy that code analysis misses, and developers recognised more than 75 percent of those instances as real problems",
            "grade": "moderate",
            "boundary": "Two studies over 20 and 8 open-source projects, with precision of 72 to 86 percent, validated against 12 developers of four projects",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Mining Version Histories for Detecting Code Smells",
                    "url": "https://consensus.app/papers/details/12abdd8cd229563ab9b589f45b5e6b14/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What actually carries the benefit?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-07",
            "claim": "The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself",
            "grade": "moderate",
            "boundary": "One dissection study and one experiment family, same research group",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What are most comments about?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-59",
            "claim": "Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised",
            "grade": "moderate",
            "boundary": "2,401 comments from Java open-source projects on GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Understanding Code Understandability Improvements in Code Reviews",
                    "url": "https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What are they meant to be?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-45",
            "claim": "Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method",
            "grade": "moderate",
            "boundary": "Systematic mapping of 43 studies plus an evaluation by industry practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture",
                    "url": "https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop",
                    "authors": "Lucas Fernando Fávero et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What are those themes?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-102",
            "claim": "Technical debt quantification measures cost far more often than benefit, and quantifies debt retrospectively rather than to decide whether taking it on is worthwhile",
            "grade": "moderate",
            "boundary": "Systematic mapping of 39 quantification approaches. The benefit of taking debt, which is the half of the metaphor that justifies it, is the least examined concept",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "A Systematic Mapping Study Exploring Quantification Approaches to Code, Design, and Architecture Technical Debt",
                    "url": "https://consensus.app/papers/details/1a12f9e333905aa8b777a59b0ac6f66c/?utm_source=claude_desktop",
                    "authors": "Judith Perera et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What are those two cases?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-12",
            "claim": "Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells",
            "grade": "moderate",
            "boundary": "Single study, industrial setting",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What are those two?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-99",
            "claim": "Technical debt charges interest in proportion to its amount: modules carrying more debt show both a higher frequency of corrective maintenance and a higher corrective maintenance effort",
            "grade": "moderate",
            "boundary": "Ten open-source PHP projects, debt measured by static analysis. It confirms the cornerstone assumption of the metaphor rather than testing an alternative",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "The relation between technical debt and corrective maintenance in PHP web applications",
                    "url": "https://consensus.app/papers/details/a8b97a619c3757c4a5d17c94af676bfb/?utm_source=claude_desktop",
                    "authors": "Theodoros Amanatidis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What assumption carries that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-95",
            "claim": "The harm attributed to God and Brain Classes largely disappears once the effect is normalised for size: they change more often and carry more defects in absolute terms, and fewer of both per line than ordinary classes",
            "grade": "moderate",
            "boundary": "Seven to ten years of history from three open-source systems. It rests on the assumption that these classes carry as much functionality per line as others, which the study states rather than proves",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Are all code smells harmful? A study of God Classes and Brain Classes in the evolution of three open source systems",
                    "url": "https://consensus.app/papers/details/abc7b0f37fde5156a93f662d15539d59/?utm_source=claude_desktop",
                    "authors": "Steffen M. Olbrich et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What beat them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What becomes less predictable?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What besides defects?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What best explains that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-67",
            "claim": "The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power",
            "grade": "moderate",
            "boundary": "One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the correlation between size and metric validity",
                    "url": "https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop",
                    "authors": "J. Gil et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What blocks that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-57",
            "claim": "There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic",
            "grade": "moderate",
            "boundary": "Systematic literature review over 2,353 papers, 47 reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A Decade of Code Comment Quality Assessment: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What bounds that transfer?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-20",
            "claim": "Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort",
            "grade": "strong",
            "boundary": "Meta-analysis; mostly short experimental tasks",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What breaks that ranking?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What builds up there?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What can happen there?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What can it not establish?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What can it not see?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-64",
            "claim": "Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures",
            "grade": "moderate",
            "boundary": "Maintenance releases of one large Java system; the authors describe the results as preliminary",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Dynamic coupling measurement for object-oriented software",
                    "url": "https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "What can you drop first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What cannot be ruled out?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What carries it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-07",
            "claim": "The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself",
            "grade": "moderate",
            "boundary": "One dissection study and one experiment family, same research group",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What design showed that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-42",
            "claim": "Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse",
            "grade": "moderate",
            "boundary": "Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What improves developer productivity at google? code quality",
                    "url": "https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop",
                    "authors": "Lan Cheng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did all three name?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did auditing it find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-70",
            "claim": "Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory",
            "grade": "moderate",
            "boundary": "Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Personalized Code Readability Assessment: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop",
                    "authors": "Antonio Vitale et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "A Model to Detect Readability Improvements in Incremental Changes",
                    "url": "https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop",
                    "authors": "Devjeet Roy et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did industrial case studies find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What did interviews with practitioners find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did it also do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-104",
            "claim": "Large language models applied to refactoring improve some internal quality attributes while degrading others and inserting new smells, and developers still outperform them on context-sensitive refactorings",
            "grade": "moderate",
            "boundary": "30 open-source Java projects across five models, plus 48 developers producing 535 refactorings across three models. The second source has no citations yet. Long Parameter List refactoring produced both the largest improvement and the largest degradation, and inserted 65 new smell instances",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "An Empirical Study on the Code Refactoring Capability of Large Language Models",
                    "url": "https://consensus.app/papers/details/d89c2776f3f452cb81f3803c0a16fe4b/?utm_source=claude_desktop",
                    "authors": "Jonathan Cordeiro et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Evaluating LLMs-Driven Java Code Refactoring from a Developer's Perspective",
                    "url": "https://consensus.app/papers/details/ae4c335040a650d8a9acb8d6dd03e024/?utm_source=claude_desktop",
                    "authors": "Javel Freitas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did it conclude?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-91",
            "claim": "The evidence base for code formatting is thin and internally contradictory: a systematic review found 15 human-centric studies covering 13 formatting elements, many null results, and direct disagreements including one study favouring camel case and another favouring snake case",
            "grade": "moderate",
            "boundary": "Systematic literature review. It bounds every formatting guideline, including the ones this ledger grades elsewhere",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "A systematic literature review on the impact of formatting elements on code legibility",
                    "url": "https://consensus.app/papers/details/31181a3b5d7054e78f7ce5e6c5f112a0/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did it measure with?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-100",
            "claim": "Only part of technical debt actually charges interest: about 42 to 44 percent of self-admitted technical debt was found to incur positive interest, meaning it genuinely costs more to pay off later",
            "grade": "moderate",
            "boundary": "One case study on a single Apache project, with interest measured through lines of code and fan-in. It bounds -99 rather than contradicting it: debt is real and not uniformly expensive",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Using Analytics to Quantify Interest of Self-Admitted Technical Debt",
                    "url": "https://consensus.app/papers/details/62062a1a9ee555c99bdffb4a3ec83691/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did it measure?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did it produce?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-90",
            "claim": "Visually richer code presentations reduce the time needed to answer questions about code features, and they do not cause the visual overload developers expect them to",
            "grade": "moderate",
            "boundary": "One rigorous user study comparing mainstream highlighting to two enhanced presentations. The subjective perception of overload was measured and contradicted",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "The Effect of Richer Visualizations on Code Comprehension",
                    "url": "https://consensus.app/papers/details/475f69ee5cd956b1b695a4e97f8a1e5c/?utm_source=claude_desktop",
                    "authors": "Dimitar Asenov et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did it show them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-105",
            "claim": "Developers rate code smells as harmful when they read the description and not when they meet one in real code: 17 of 23 smells were called harmful or very harmful in the abstract, and few of the same smells were judged harmful when shown in an infected class",
            "grade": "moderate",
            "boundary": "Replicated survey study with 63 and then 41 highly experienced developers, the largest of its kind. It measures perception in two settings rather than the harm itself",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "How developers perceive smells in source code: A replicated study",
                    "url": "https://consensus.app/papers/details/35a1f414d53459388907e6b2be0376a4/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did measured comprehension do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-53",
            "claim": "The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 computer science students",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "The Effect of Comments on Program Comprehension: An Eye-tracking Study",
                    "url": "https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop",
                    "authors": "Youssef Abdelsalam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did measurement find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-99",
            "claim": "Technical debt charges interest in proportion to its amount: modules carrying more debt show both a higher frequency of corrective maintenance and a higher corrective maintenance effort",
            "grade": "moderate",
            "boundary": "Ten open-source PHP projects, debt measured by static analysis. It confirms the cornerstone assumption of the metaphor rather than testing an alternative",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "The relation between technical debt and corrective maintenance in PHP web applications",
                    "url": "https://consensus.app/papers/details/a8b97a619c3757c4a5d17c94af676bfb/?utm_source=claude_desktop",
                    "authors": "Theodoros Amanatidis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did measurement show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-78",
            "claim": "Developers test far less than they believe: half do not test in the IDE at all, most programming sessions end with no test run, test-driven development is not widely practised, and developers estimate they spend half their time testing when the measured share is a quarter",
            "grade": "moderate",
            "boundary": "2,443 engineers monitored over 2.5 years across four IDEs in Java and C#. It counts IDE activity, so testing outside the IDE is invisible to it",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Developer Testing in the IDE: Patterns, Beliefs, and Behavior",
                    "url": "https://consensus.app/papers/details/29c1a8a802c8549387e729b839896bb3/?utm_source=claude_desktop",
                    "authors": "M. Beller et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did mining find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did richer displays do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-90",
            "claim": "Visually richer code presentations reduce the time needed to answer questions about code features, and they do not cause the visual overload developers expect them to",
            "grade": "moderate",
            "boundary": "One rigorous user study comparing mainstream highlighting to two enhanced presentations. The subjective perception of overload was measured and contradicted",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "The Effect of Richer Visualizations on Code Comprehension",
                    "url": "https://consensus.app/papers/details/475f69ee5cd956b1b695a4e97f8a1e5c/?utm_source=claude_desktop",
                    "authors": "Dimitar Asenov et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did that comparison show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-56",
            "claim": "Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones",
            "grade": "moderate",
            "boundary": "Java and Python only",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Do Comments follow Commenting Conventions? A Case Study in Java and Python",
                    "url": "https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did that expose?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-103",
            "claim": "Explicitly tracking technical debt costs a great deal to start and very little to continue: the start-up cost of tracking and monitoring is significant, and the ongoing cost declines quickly to a reasonable level",
            "grade": "moderate",
            "boundary": "One ongoing software project tracked through its lifecycle, plus a follow-up study of the obstacles. Single project, so the numbers do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Exploring the costs of technical debt management, a case study",
                    "url": "https://consensus.app/papers/details/412c25a5869259b79efb8a12e0a090e4/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2014
                },
                {
                    "n": 148,
                    "title": "Costs and obstacles encountered in technical debt management - A case study",
                    "url": "https://consensus.app/papers/details/fb920d22235655cea9ec07cbdc3f4ac1/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did that produce?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did that show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-97",
            "claim": "Refactoring as practised rarely removes code smells and frequently creates them: of 16,566 refactorings, 9.7 percent removed a smell while 33.3 percent introduced one, and more than 95 percent of the induced smells were never removed",
            "grade": "moderate",
            "boundary": "Longitudinal study of 23 projects across ten refactoring types. Around 30 percent of Move Method and Pull Up Method refactorings induced a God Class, and Extract Superclass created Speculative Generality in 68 percent of cases",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Understanding the impact of refactoring on smells: a longitudinal study of 23 software projects",
                    "url": "https://consensus.app/papers/details/622e0fd85f2d59038ef372b6d97a5499/?utm_source=claude_desktop",
                    "authors": "Diego Cedrim et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did that study use?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        }
    ],
    "What did that uncover?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-70",
            "claim": "Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory",
            "grade": "moderate",
            "boundary": "Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Personalized Code Readability Assessment: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop",
                    "authors": "Antonio Vitale et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "A Model to Detect Readability Improvements in Incremental Changes",
                    "url": "https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop",
                    "authors": "Devjeet Roy et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the authors urge?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-74",
            "claim": "Developers hold strong prior beliefs about what affects quality, form them primarily from personal experience rather than from research findings, and those beliefs do not necessarily match the evidence in the very project they are working on",
            "grade": "strong",
            "boundary": "Replicated across a Microsoft case study and two later studies over 300,000 changes in dozens of open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                },
                {
                    "n": 114,
                    "title": "Assessing practitioner beliefs about software engineering",
                    "url": "https://consensus.app/papers/details/818eaa5ba0a2583cb43c06fa46e1ef1b/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the data show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-79",
            "claim": "Testability smells do not correlate with test smells at class granularity or with test-suite size, and no causal relationship to bugs was found, which contradicts what the developers surveyed about the same catalogue believed",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and about 46 million lines, all smells tool-detected",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the experiment find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-60",
            "claim": "Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone",
            "grade": "moderate",
            "boundary": "One experiment covering procedural and object-oriented maintenance tasks",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "The structural complexity of software an experimental test",
                    "url": "https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop",
                    "authors": "D. Darcy et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What did the experiment predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-60",
            "claim": "Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone",
            "grade": "moderate",
            "boundary": "One experiment covering procedural and object-oriented maintenance tasks",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "The structural complexity of software an experimental test",
                    "url": "https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop",
                    "authors": "D. Darcy et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What did the gaze show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-93",
            "claim": "Longer descriptive compound identifier names help developers find a semantic defect about 14 percent faster than short names, and the advantage disappears when the task is finding a syntax error",
            "grade": "moderate",
            "boundary": "88 Java developers in a web-based study. The effect appeared for more experienced developers and not for less experienced ones, which is the reverse of the casing effect in -25",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the pooled result show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-51",
            "claim": "The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers",
            "grade": "moderate",
            "boundary": "One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is cloned code really stable?",
                    "url": "https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 80,
                    "title": "An empirical study on the maintenance of source code clones",
                    "url": "https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop",
                    "authors": "Suresh Thummalapenta et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did the replication find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-51",
            "claim": "The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers",
            "grade": "moderate",
            "boundary": "One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is cloned code really stable?",
                    "url": "https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 80,
                    "title": "An empirical study on the maintenance of source code clones",
                    "url": "https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop",
                    "authors": "Suresh Thummalapenta et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did the study blame?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-103",
            "claim": "Explicitly tracking technical debt costs a great deal to start and very little to continue: the start-up cost of tracking and monitoring is significant, and the ongoing cost declines quickly to a reasonable level",
            "grade": "moderate",
            "boundary": "One ongoing software project tracked through its lifecycle, plus a follow-up study of the obstacles. Single project, so the numbers do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Exploring the costs of technical debt management, a case study",
                    "url": "https://consensus.app/papers/details/412c25a5869259b79efb8a12e0a090e4/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2014
                },
                {
                    "n": 148,
                    "title": "Costs and obstacles encountered in technical debt management - A case study",
                    "url": "https://consensus.app/papers/details/fb920d22235655cea9ec07cbdc3f4ac1/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the study emphasise?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-46",
            "claim": "Legacy modernization outcomes turn on human, process and organisational factors alongside technical ones, and a purely technical programme is the common failure shape",
            "grade": "moderate",
            "boundary": "Qualitative, 19 informants, public sector only",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Qualitative Study of Legacy Systems Modernisation for Citizen-Centric Digital Government",
                    "url": "https://consensus.app/papers/details/814d50d4f35f5db1bcec788f0b52dfc1/?utm_source=claude_desktop",
                    "authors": "Humairath Abu Bakar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the study raise?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-106",
            "claim": "Different evaluators do not agree on whether a class carries a design smell: inter-rater agreement on God Class and Feature Envy is fair or poor by the Kappa scale, both between people and between tools",
            "grade": "moderate",
            "boundary": "Series of experiments using Kappa-Fleiss. The subjectivity it measures bounds every study in this ledger that rests on tool-detected smells, including -10, -11 and -13",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Analysing Agreement Among Different Evaluators in God Class and Feature Envy Detection",
                    "url": "https://consensus.app/papers/details/6fa8912f026a53e381525304b424588f/?utm_source=claude_desktop",
                    "authors": "Khalid Alkharabsheh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the study suggest?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-107",
            "claim": "Smells differ in the reading effort they impose: Data Class lowers cognitive effort while Long Method and Feature Envy raise it considerably, which matches which smells developers most often choose to refactor",
            "grade": "moderate",
            "boundary": "Eye-tracking study. It links a measured cost to an observed refactoring preference, which most smell studies do not",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Eyes on Code Smells: Analyzing Developers' Responses During Code Snippet Analysis",
                    "url": "https://consensus.app/papers/details/dae00610d8375e19a6ad9327e71e84b4/?utm_source=claude_desktop",
                    "authors": "Vinicius Martins et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the timing show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-93",
            "claim": "Longer descriptive compound identifier names help developers find a semantic defect about 14 percent faster than short names, and the advantage disappears when the task is finding a syntax error",
            "grade": "moderate",
            "boundary": "88 Java developers in a web-based study. The effect appeared for more experienced developers and not for less experienced ones, which is the reverse of the casing effect in -25",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the two groups differ on?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-54",
            "claim": "Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments",
            "grade": "moderate",
            "boundary": "277 participants, mostly professional, plus one ethnographic study of 30",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Commenting source code: is it worth it for small programming tasks?",
                    "url": "https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop",
                    "authors": "Sebastian Nielebock et al.",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals",
                    "url": "https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop",
                    "authors": "Felice Salviulo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did they add?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-54",
            "claim": "Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments",
            "grade": "moderate",
            "boundary": "277 participants, mostly professional, plus one ethnographic study of 30",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Commenting source code: is it worth it for small programming tasks?",
                    "url": "https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop",
                    "authors": "Sebastian Nielebock et al.",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals",
                    "url": "https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop",
                    "authors": "Felice Salviulo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did they blame?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-105",
            "claim": "Developers rate code smells as harmful when they read the description and not when they meet one in real code: 17 of 23 smells were called harmful or very harmful in the abstract, and few of the same smells were judged harmful when shown in an infected class",
            "grade": "moderate",
            "boundary": "Replicated survey study with 63 and then 41 highly experienced developers, the largest of its kind. It measures perception in two settings rather than the harm itself",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "How developers perceive smells in source code: A replicated study",
                    "url": "https://consensus.app/papers/details/35a1f414d53459388907e6b2be0376a4/?utm_source=claude_desktop",
                    "authors": "D. Taibi et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did they build instead?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-61",
            "claim": "Developers' own modular structures beat arbitrary ones on cohesion and coupling and still leave about 25 percent improvement available, but taking that improvement requires changing more than 57 percent of the structure, which developers avoid",
            "grade": "moderate",
            "boundary": "233 sequential releases of ten systems; the largest longitudinal study of its kind",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "An Empirical Study of Cohesion and Coupling: Balancing Optimization and Disruption",
                    "url": "https://consensus.app/papers/details/0bdf82bcbbab530999fd617fd348621d/?utm_source=claude_desktop",
                    "authors": "M. Paixão et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did they propose?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did this one add?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-73",
            "claim": "Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors",
            "grade": "moderate",
            "boundary": "Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Measuring Program Comprehension: A Large-Scale Field Study with Professionals",
                    "url": "https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop",
                    "authors": "Xin Xia et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did those two add?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-66",
            "claim": "Class size and import direct coupling predict class maintainability; inheritance, cohesion and indirect or export coupling do not",
            "grade": "moderate",
            "boundary": "Two studies over three open-source systems and one medium-sized system's maintenance history. Consistent with -27",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Predicting maintainability with object-oriented metrics -an empirical comparison",
                    "url": "https://consensus.app/papers/details/c38c7e57f2fc5fd296fe4b336bced758/?utm_source=claude_desktop",
                    "authors": "Melis Dagpinar et al.",
                    "year": 2003
                },
                {
                    "n": 102,
                    "title": "Object-oriented class maintainability prediction using internal quality attributes",
                    "url": "https://consensus.app/papers/details/bb656e2a113b5fb9bee662b94d2d1976/?utm_source=claude_desktop",
                    "authors": "J. Dallal",
                    "year": 2013
                }
            ]
        }
    ],
    "What did users report?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-90",
            "claim": "Visually richer code presentations reduce the time needed to answer questions about code features, and they do not cause the visual overload developers expect them to",
            "grade": "moderate",
            "boundary": "One rigorous user study comparing mainstream highlighting to two enhanced presentations. The subjective perception of overload was measured and contradicted",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "The Effect of Richer Visualizations on Code Comprehension",
                    "url": "https://consensus.app/papers/details/475f69ee5cd956b1b695a4e97f8a1e5c/?utm_source=claude_desktop",
                    "authors": "Dimitar Asenov et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What discriminates them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-99",
            "claim": "Technical debt charges interest in proportion to its amount: modules carrying more debt show both a higher frequency of corrective maintenance and a higher corrective maintenance effort",
            "grade": "moderate",
            "boundary": "Ten open-source PHP projects, debt measured by static analysis. It confirms the cornerstone assumption of the metaphor rather than testing an alternative",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "The relation between technical debt and corrective maintenance in PHP web applications",
                    "url": "https://consensus.app/papers/details/a8b97a619c3757c4a5d17c94af676bfb/?utm_source=claude_desktop",
                    "authors": "Theodoros Amanatidis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What do developers report it carries?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do single changes do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What do the measurements show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What do the surveys report?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do they lean on?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-54",
            "claim": "Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments",
            "grade": "moderate",
            "boundary": "277 participants, mostly professional, plus one ethnographic study of 30",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Commenting source code: is it worth it for small programming tasks?",
                    "url": "https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop",
                    "authors": "Sebastian Nielebock et al.",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals",
                    "url": "https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop",
                    "authors": "Felice Salviulo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What do they mostly cover?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-56",
            "claim": "Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones",
            "grade": "moderate",
            "boundary": "Java and Python only",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Do Comments follow Commenting Conventions? A Case Study in Java and Python",
                    "url": "https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do they name most?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-83",
            "claim": "Practitioners judge code quality on functionality, readability, efficiency, security and reliability, which differs from the dimensions researchers use, so a quality model must be adapted to its domain rather than applied as one size",
            "grade": "moderate",
            "boundary": "Two systematic reviews plus 50 practitioner interviews",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do they read first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-53",
            "claim": "The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 computer science students",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "The Effect of Comments on Program Comprehension: An Eye-tracking Study",
                    "url": "https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop",
                    "authors": "Youssef Abdelsalam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do they say first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-04",
            "claim": "Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions",
            "grade": "strong",
            "boundary": "Replicated across Microsoft and open source, by survey and by observation",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                },
                {
                    "n": 57,
                    "title": "Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft",
                    "url": "https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What do they share?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-108",
            "claim": "Some smells are defined by how code changes over time rather than by how it is structured, so snapshot analysis cannot find them: history-based detection finds Divergent Change, Shotgun Surgery, Parallel Inheritance, Blob and Feature Envy that code analysis misses, and developers recognised more than 75 percent of those instances as real problems",
            "grade": "moderate",
            "boundary": "Two studies over 20 and 8 open-source projects, with precision of 72 to 86 percent, validated against 12 developers of four projects",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Mining Version Histories for Detecting Code Smells",
                    "url": "https://consensus.app/papers/details/12abdd8cd229563ab9b589f45b5e6b14/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do those predict about code smells?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-05",
            "claim": "Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code",
            "grade": "moderate",
            "boundary": "Recent and thinly cited; measures code smells specifically, not defects",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Do code reviews lead to fewer code smells?",
                    "url": "https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop",
                    "authors": "Erdem Tuna et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Towards a taxonomy of code review smells",
                    "url": "https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop",
                    "authors": "Emre Dogan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do those predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-05",
            "claim": "Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code",
            "grade": "moderate",
            "boundary": "Recent and thinly cited; measures code smells specifically, not defects",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Do code reviews lead to fewer code smells?",
                    "url": "https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop",
                    "authors": "Erdem Tuna et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Towards a taxonomy of code review smells",
                    "url": "https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop",
                    "authors": "Emre Dogan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do you owe it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What does a per-smell count miss?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-12",
            "claim": "Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells",
            "grade": "moderate",
            "boundary": "Single study, industrial setting",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does debt amount predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-99",
            "claim": "Technical debt charges interest in proportion to its amount: modules carrying more debt show both a higher frequency of corrective maintenance and a higher corrective maintenance effort",
            "grade": "moderate",
            "boundary": "Ten open-source PHP projects, debt measured by static analysis. It confirms the cornerstone assumption of the metaphor rather than testing an alternative",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "The relation between technical debt and corrective maintenance in PHP web applications",
                    "url": "https://consensus.app/papers/details/a8b97a619c3757c4a5d17c94af676bfb/?utm_source=claude_desktop",
                    "authors": "Theodoros Amanatidis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does flattening measurably improve?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does it mostly measure?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does it predict well?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-69",
            "claim": "Readability and understandability are different constructs: automated readability models predict human readability judgements well and correlate with defect reports and code churn, while none of 121 code, documentation and developer metrics captures understandability",
            "grade": "moderate",
            "boundary": "[48] and [106] are the readability models. [105] is the negative result, over 444 human evaluations from 63 developers, and its authors state the models are far from practical use",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning a Metric for Code Readability",
                    "url": "https://consensus.app/papers/details/af4dacb3cbcd5970aa0ed447652558db/?utm_source=claude_desktop",
                    "authors": "Raymond P. L. Buse et al.",
                    "year": 2010
                },
                {
                    "n": 105,
                    "title": "Automatically Assessing Code Understandability",
                    "url": "https://consensus.app/papers/details/863406be366e5c64a6b4495d128a2e06/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "A comprehensive model for code readability",
                    "url": "https://consensus.app/papers/details/c564f4592c4755b9af77cdc9d660b285/?utm_source=claude_desktop",
                    "authors": "Simone Scalabrino et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does it read instead?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-108",
            "claim": "Some smells are defined by how code changes over time rather than by how it is structured, so snapshot analysis cannot find them: history-based detection finds Divergent Change, Shotgun Surgery, Parallel Inheritance, Blob and Feature Envy that code analysis misses, and developers recognised more than 75 percent of those instances as real problems",
            "grade": "moderate",
            "boundary": "Two studies over 20 and 8 open-source projects, with precision of 72 to 86 percent, validated against 12 developers of four projects",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Mining Version Histories for Detecting Code Smells",
                    "url": "https://consensus.app/papers/details/12abdd8cd229563ab9b589f45b5e6b14/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does naming the pattern add?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-58",
            "claim": "Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments",
            "grade": "moderate",
            "boundary": "Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance",
                    "url": "https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop",
                    "authors": "L. Prechelt et al.",
                    "year": 2002
                },
                {
                    "n": 91,
                    "title": "Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility",
                    "url": "https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop",
                    "authors": "G. Scanniello et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does positive mean?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-100",
            "claim": "Only part of technical debt actually charges interest: about 42 to 44 percent of self-admitted technical debt was found to incur positive interest, meaning it genuinely costs more to pay off later",
            "grade": "moderate",
            "boundary": "One case study on a single Apache project, with interest measured through lines of code and fan-in. It bounds -99 rather than contradicting it: debt is real and not uniformly expensive",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Using Analytics to Quantify Interest of Self-Admitted Technical Debt",
                    "url": "https://consensus.app/papers/details/62062a1a9ee555c99bdffb4a3ec83691/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does static analysis miss?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-64",
            "claim": "Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures",
            "grade": "moderate",
            "boundary": "Maintenance releases of one large Java system; the authors describe the results as preliminary",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Dynamic coupling measurement for object-oriented software",
                    "url": "https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "What does sustained refactoring do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does taking it cost?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-61",
            "claim": "Developers' own modular structures beat arbitrary ones on cohesion and coupling and still leave about 25 percent improvement available, but taking that improvement requires changing more than 57 percent of the structure, which developers avoid",
            "grade": "moderate",
            "boundary": "233 sequential releases of ten systems; the largest longitudinal study of its kind",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "An Empirical Study of Cohesion and Coupling: Balancing Optimization and Disruption",
                    "url": "https://consensus.app/papers/details/0bdf82bcbbab530999fd617fd348621d/?utm_source=claude_desktop",
                    "authors": "M. Paixão et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that add?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-110",
            "claim": "Polymorphism creates hidden class dependencies that predict fault-proneness independently of size, so it carries a design cost measurable separately from how much code there is",
            "grade": "moderate",
            "boundary": "One study defining measures for compile-time and run-time polymorphism in C++ and validating them against class fault-proneness. Language-specific",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Polymorphism measures for early risk prediction",
                    "url": "https://consensus.app/papers/details/74701ef0fc3357639e936abb01aba73b/?utm_source=claude_desktop",
                    "authors": "S. Benlarbi et al.",
                    "year": 1999
                }
            ]
        }
    ],
    "What does that avoid?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-92",
            "claim": "Linguistic antipatterns, meaning inconsistencies between a name, its documentation and what the code actually does, significantly increase developers' measured cognitive load",
            "grade": "moderate",
            "boundary": "Functional near-infrared spectroscopy with eye tracking, mapping load to specific identifiers. Physiological measurement rather than self-report, which is what makes it stronger than the perception studies it sits beside",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "The Effect of Poor Source Code Lexicon and Readability on Developers' Cognitive Load",
                    "url": "https://consensus.app/papers/details/0f07b6100ae8572ba9b9391c7d9da56b/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that buy?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-36",
            "claim": "Applying object-oriented quality design guidelines improves the maintainability of designs",
            "grade": "moderate",
            "boundary": "Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What does that cost readers?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-107",
            "claim": "Smells differ in the reading effort they impose: Data Class lowers cognitive effort while Long Method and Feature Envy raise it considerably, which matches which smells developers most often choose to refactor",
            "grade": "moderate",
            "boundary": "Eye-tracking study. It links a measured cost to an observed refactoring preference, which most smell studies do not",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Eyes on Code Smells: Analyzing Developers' Responses During Code Snippet Analysis",
                    "url": "https://consensus.app/papers/details/dae00610d8375e19a6ad9327e71e84b4/?utm_source=claude_desktop",
                    "authors": "Vinicius Martins et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that cost?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-08",
            "claim": "Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant",
            "grade": "moderate",
            "boundary": "Same evidence base as -07",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that describe?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that design control?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that do to risk?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-49",
            "claim": "Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them",
            "grade": "moderate",
            "boundary": "Replicated across several mining studies, all detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does cloned code increase maintenance effort?",
                    "url": "https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 78,
                    "title": "On the association between code cloning and fault-proneness: An empirical investigation",
                    "url": "https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2017
                },
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                },
                {
                    "n": 81,
                    "title": "An empirical study of the fault-proneness of clone mutation and clone migration",
                    "url": "https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop",
                    "authors": "Shuai Xie et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does that do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-64",
            "claim": "Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures",
            "grade": "moderate",
            "boundary": "Maintenance releases of one large Java system; the authors describe the results as preliminary",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Dynamic coupling measurement for object-oriented software",
                    "url": "https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "What does that figure rest on?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-43",
            "claim": "Ten years of software modernization research identifies eight strategies and fourteen driving forces, with reduced operating cost, better performance and scalability, and reduced complexity the most common drivers; the field's three main open challenges are tooling support, an agreed modernization process, and better evaluation metrics",
            "grade": "moderate",
            "boundary": "One rapid review of 126 studies drawn from 3,460 candidates. It describes the field rather than measuring an effect",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop",
                    "authors": "W. K. Assunção et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-44",
            "claim": "The Strangler Fig pattern delivers specific quantified risk reductions, such as 60 to 70 percent fewer post-migration incidents than a big-bang replacement",
            "grade": "folklore",
            "boundary": "The papers carrying these numbers are single-organisation case reports, most with zero citations, and none reports a controlled comparison against the big-bang baseline it beats. Read from the research side, [69] names better evaluation metrics as one of the field's three main open challenges, which is the same gap. The pattern may well work: the numbers attached to it are not measurements",
            "role": "distractor",
            "sources": [
                {
                    "n": 72,
                    "title": "Legacy Core Modernization via Strangler-Fig with Micro Frontends: Risk-Reduced Migration Patterns: A Case Study with Defect/Incident Deltas",
                    "url": "https://consensus.app/papers/details/10e731efcf215acfbb335717a3934af7/?utm_source=claude_desktop",
                    "authors": "VijayKumar Pasunoori",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "Modernizing Legacy Healthcare Systems: A Framework For Seamless Clinical Pharmacy Transitions",
                    "url": "https://consensus.app/papers/details/828aecbec1ce544997def0feccf6e387/?utm_source=claude_desktop",
                    "authors": "Chandra Kiran Yelagam",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop",
                    "authors": "W. K. Assunção et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that make ratings?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-53",
            "claim": "The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 computer science students",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "The Effect of Comments on Program Comprehension: An Eye-tracking Study",
                    "url": "https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop",
                    "authors": "Youssef Abdelsalam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that mismatch cost?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-92",
            "claim": "Linguistic antipatterns, meaning inconsistencies between a name, its documentation and what the code actually does, significantly increase developers' measured cognitive load",
            "grade": "moderate",
            "boundary": "Functional near-infrared spectroscopy with eye tracking, mapping load to specific identifiers. Physiological measurement rather than self-report, which is what makes it stronger than the perception studies it sits beside",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "The Effect of Poor Source Code Lexicon and Readability on Developers' Cognitive Load",
                    "url": "https://consensus.app/papers/details/0f07b6100ae8572ba9b9391c7d9da56b/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that not license?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-95",
            "claim": "The harm attributed to God and Brain Classes largely disappears once the effect is normalised for size: they change more often and carry more defects in absolute terms, and fewer of both per line than ordinary classes",
            "grade": "moderate",
            "boundary": "Seven to ten years of history from three open-source systems. It rests on the assumption that these classes carry as much functionality per line as others, which the study states rather than proves",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Are all code smells harmful? A study of God Classes and Brain Classes in the evolution of three open source systems",
                    "url": "https://consensus.app/papers/details/abc7b0f37fde5156a93f662d15539d59/?utm_source=claude_desktop",
                    "authors": "Steffen M. Olbrich et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What does that postpone?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-103",
            "claim": "Explicitly tracking technical debt costs a great deal to start and very little to continue: the start-up cost of tracking and monitoring is significant, and the ongoing cost declines quickly to a reasonable level",
            "grade": "moderate",
            "boundary": "One ongoing software project tracked through its lifecycle, plus a follow-up study of the obstacles. Single project, so the numbers do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Exploring the costs of technical debt management, a case study",
                    "url": "https://consensus.app/papers/details/412c25a5869259b79efb8a12e0a090e4/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2014
                },
                {
                    "n": 148,
                    "title": "Costs and obstacles encountered in technical debt management - A case study",
                    "url": "https://consensus.app/papers/details/fb920d22235655cea9ec07cbdc3f4ac1/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-46",
            "claim": "Legacy modernization outcomes turn on human, process and organisational factors alongside technical ones, and a purely technical programme is the common failure shape",
            "grade": "moderate",
            "boundary": "Qualitative, 19 informants, public sector only",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Qualitative Study of Legacy Systems Modernisation for Citizen-Centric Digital Government",
                    "url": "https://consensus.app/papers/details/814d50d4f35f5db1bcec788f0b52dfc1/?utm_source=claude_desktop",
                    "authors": "Humairath Abu Bakar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that qualify?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-48",
            "claim": "The cost of duplication is carried by inconsistent change rather than by duplication itself: inconsistent changes to clones are very frequent, and a significant number of faults trace to them",
            "grade": "moderate",
            "boundary": "One large case study over commercial and open-source systems; detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Do code clones matter?",
                    "url": "https://consensus.app/papers/details/ee2445cef8d15e40b14dc23b54a17823/?utm_source=claude_desktop",
                    "authors": "Elmar Jürgens et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What does that request miss?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-60",
            "claim": "Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone",
            "grade": "moderate",
            "boundary": "One experiment covering procedural and object-oriented maintenance tasks",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "The structural complexity of software an experimental test",
                    "url": "https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop",
                    "authors": "D. Darcy et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What does that reveal?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-68",
            "claim": "Parameter names matter more to comprehension than local variable names, and a poor or misleading name erases the benefit that a meaningful one is supposed to carry",
            "grade": "moderate",
            "boundary": "Nine professional developers over six methods, so small. The null results came from bad names already present in the production code studied, which is the finding rather than a flaw",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Effects of Variable Names on Comprehension: An Empirical Study",
                    "url": "https://consensus.app/papers/details/25ac9c4a967b5341bc3d9364e2bd3199/?utm_source=claude_desktop",
                    "authors": "Eran Avidan et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that separate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-51",
            "claim": "The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers",
            "grade": "moderate",
            "boundary": "One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is cloned code really stable?",
                    "url": "https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 80,
                    "title": "An empirical study on the maintenance of source code clones",
                    "url": "https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop",
                    "authors": "Suresh Thummalapenta et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What does that suggest?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that trade?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-21",
            "claim": "The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality",
            "grade": "strong",
            "boundary": "Meta-analysis plus the large controlled experiment underlying the moderator",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                },
                {
                    "n": 26,
                    "title": "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise",
                    "url": "https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What does the cost curve do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-103",
            "claim": "Explicitly tracking technical debt costs a great deal to start and very little to continue: the start-up cost of tracking and monitoring is significant, and the ongoing cost declines quickly to a reasonable level",
            "grade": "moderate",
            "boundary": "One ongoing software project tracked through its lifecycle, plus a follow-up study of the obstacles. Single project, so the numbers do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Exploring the costs of technical debt management, a case study",
                    "url": "https://consensus.app/papers/details/412c25a5869259b79efb8a12e0a090e4/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2014
                },
                {
                    "n": 148,
                    "title": "Costs and obstacles encountered in technical debt management - A case study",
                    "url": "https://consensus.app/papers/details/fb920d22235655cea9ec07cbdc3f4ac1/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the cost do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-103",
            "claim": "Explicitly tracking technical debt costs a great deal to start and very little to continue: the start-up cost of tracking and monitoring is significant, and the ongoing cost declines quickly to a reasonable level",
            "grade": "moderate",
            "boundary": "One ongoing software project tracked through its lifecycle, plus a follow-up study of the obstacles. Single project, so the numbers do not transfer",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Exploring the costs of technical debt management, a case study",
                    "url": "https://consensus.app/papers/details/412c25a5869259b79efb8a12e0a090e4/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2014
                },
                {
                    "n": 148,
                    "title": "Costs and obstacles encountered in technical debt management - A case study",
                    "url": "https://consensus.app/papers/details/fb920d22235655cea9ec07cbdc3f4ac1/?utm_source=claude_desktop",
                    "authors": "Yuepu Guo et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the data show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-75",
            "claim": "Most widely-held software engineering beliefs are only sporadically supported by project data: a large effect appears in one release and vanishes in the next, which is why a developer's belief was true of their previous project and not their current one",
            "grade": "moderate",
            "boundary": "Ten beliefs checked against 300,000 changes; the finding is about volatility of support, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the evidence require?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What does the evidence say?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-111",
            "claim": "Inheritance and delegation are statistically significant factors in both defect-proneness and maintenance effort as a system evolves, and developers apply them in identifiable patterns over time rather than uniformly",
            "grade": "moderate",
            "boundary": "Exploratory study over 12 Java projects and more than 44,900 commits. Exploratory by the authors' own description, so the direction is firmer than the size",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "On the adoption and effects of source code reuse on defect proneness and maintenance effort",
                    "url": "https://consensus.app/papers/details/a922af2e4b125d5fab151a3d1c0555cd/?utm_source=claude_desktop",
                    "authors": "Giammaria Giordano et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence support?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-111",
            "claim": "Inheritance and delegation are statistically significant factors in both defect-proneness and maintenance effort as a system evolves, and developers apply them in identifiable patterns over time rather than uniformly",
            "grade": "moderate",
            "boundary": "Exploratory study over 12 Java projects and more than 44,900 commits. Exploratory by the authors' own description, so the direction is firmer than the size",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "On the adoption and effects of source code reuse on defect proneness and maintenance effort",
                    "url": "https://consensus.app/papers/details/a922af2e4b125d5fab151a3d1c0555cd/?utm_source=claude_desktop",
                    "authors": "Giammaria Giordano et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the finding license?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-100",
            "claim": "Only part of technical debt actually charges interest: about 42 to 44 percent of self-admitted technical debt was found to incur positive interest, meaning it genuinely costs more to pay off later",
            "grade": "moderate",
            "boundary": "One case study on a single Apache project, with interest measured through lines of code and fan-in. It bounds -99 rather than contradicting it: debt is real and not uniformly expensive",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Using Analytics to Quantify Interest of Self-Admitted Technical Debt",
                    "url": "https://consensus.app/papers/details/62062a1a9ee555c99bdffb4a3ec83691/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the gaze data explain?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-107",
            "claim": "Smells differ in the reading effort they impose: Data Class lowers cognitive effort while Long Method and Feature Envy raise it considerably, which matches which smells developers most often choose to refactor",
            "grade": "moderate",
            "boundary": "Eye-tracking study. It links a measured cost to an observed refactoring preference, which most smell studies do not",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Eyes on Code Smells: Analyzing Developers' Responses During Code Snippet Analysis",
                    "url": "https://consensus.app/papers/details/dae00610d8375e19a6ad9327e71e84b4/?utm_source=claude_desktop",
                    "authors": "Vinicius Martins et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the literature offer?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-45",
            "claim": "Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method",
            "grade": "moderate",
            "boundary": "Systematic mapping of 43 studies plus an evaluation by industry practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture",
                    "url": "https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop",
                    "authors": "Lucas Fernando Fávero et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the literature support?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-102",
            "claim": "Technical debt quantification measures cost far more often than benefit, and quantifies debt retrospectively rather than to decide whether taking it on is worthwhile",
            "grade": "moderate",
            "boundary": "Systematic mapping of 39 quantification approaches. The benefit of taking debt, which is the half of the metaphor that justifies it, is the least examined concept",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "A Systematic Mapping Study Exploring Quantification Approaches to Code, Design, and Architecture Technical Debt",
                    "url": "https://consensus.app/papers/details/1a12f9e333905aa8b777a59b0ac6f66c/?utm_source=claude_desktop",
                    "authors": "Judith Perera et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the mapping catalogue?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-85",
            "claim": "Cognitive biases are a documented source of software project failure, with 37 biases identified across 65 studies, and research on mitigating them is scarce",
            "grade": "moderate",
            "boundary": "Systematic mapping from 1990 to 2016. It documents which biases have been studied rather than measuring what they cost",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Cognitive Biases in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/32d9c1788a1d5c08ab7f03ed811a8099/?utm_source=claude_desktop",
                    "authors": "Rahul Mohanani et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the metric overstate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-72",
            "claim": "Regular code, which repeats the same basic pattern, is read with sharply decaying effort: initial segments draw far more fixations and later ones are skimmed, so size and control-flow metrics overstate what repetition costs a reader",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 subjects. The decay fits an exponential model",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "How programmers read regular code: a controlled experiment using eye tracking",
                    "url": "https://consensus.app/papers/details/c23b745397e95d9c85210c2e219492cb/?utm_source=claude_desktop",
                    "authors": "Ahmad Jbara et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the paper call for?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-82",
            "claim": "Asked to bring examples of good and bad code, developers name readability and structure most often as the defining properties and comprehensibility as the property they are ultimately after; the properties they rely on most are the ones that lack clear definitions and measures",
            "grade": "moderate",
            "boundary": "34 semi-structured interviews with professionals, teachers and students in Europe and the US. Extends -35 from what quality is to which properties developers reach for",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the range say?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-53",
            "claim": "The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 computer science students",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "The Effect of Comments on Program Comprehension: An Eye-tracking Study",
                    "url": "https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop",
                    "authors": "Youssef Abdelsalam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the research measure?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-57",
            "claim": "There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic",
            "grade": "moderate",
            "boundary": "Systematic literature review over 2,353 papers, 47 reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A Decade of Code Comment Quality Assessment: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the result imply?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-60",
            "claim": "Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone",
            "grade": "moderate",
            "boundary": "One experiment covering procedural and object-oriented maintenance tasks",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "The structural complexity of software an experimental test",
                    "url": "https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop",
                    "authors": "D. Darcy et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What does the study advise?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-83",
            "claim": "Practitioners judge code quality on functionality, readability, efficiency, security and reliability, which differs from the dimensions researchers use, so a quality model must be adapted to its domain rather than applied as one size",
            "grade": "moderate",
            "boundary": "Two systematic reviews plus 50 practitioner interviews",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the study urge?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-73",
            "claim": "Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors",
            "grade": "moderate",
            "boundary": "Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Measuring Program Comprehension: A Large-Scale Field Study with Professionals",
                    "url": "https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop",
                    "authors": "Xin Xia et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the taxonomy classify?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-45",
            "claim": "Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method",
            "grade": "moderate",
            "boundary": "Systematic mapping of 43 studies plus an evaluation by industry practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture",
                    "url": "https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop",
                    "authors": "Lucas Fernando Fávero et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the usage do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-111",
            "claim": "Inheritance and delegation are statistically significant factors in both defect-proneness and maintenance effort as a system evolves, and developers apply them in identifiable patterns over time rather than uniformly",
            "grade": "moderate",
            "boundary": "Exploratory study over 12 Java projects and more than 44,900 commits. Exploratory by the authors' own description, so the direction is firmer than the size",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "On the adoption and effects of source code reuse on defect proneness and maintenance effort",
                    "url": "https://consensus.app/papers/details/a922af2e4b125d5fab151a3d1c0555cd/?utm_source=claude_desktop",
                    "authors": "Giammaria Giordano et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What drives most programmes?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-43",
            "claim": "Ten years of software modernization research identifies eight strategies and fourteen driving forces, with reduced operating cost, better performance and scalability, and reduced complexity the most common drivers; the field's three main open challenges are tooling support, an agreed modernization process, and better evaluation metrics",
            "grade": "moderate",
            "boundary": "One rapid review of 126 studies drawn from 3,460 candidates. It describes the field rather than measuring an effect",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop",
                    "authors": "W. K. Assunção et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What drives the adaptation?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-83",
            "claim": "Practitioners judge code quality on functionality, readability, efficiency, security and reliability, which differs from the dimensions researchers use, so a quality model must be adapted to its domain rather than applied as one size",
            "grade": "moderate",
            "boundary": "Two systematic reviews plus 50 practitioner interviews",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What drove the difference?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What effect on external quality?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What else did it contribute?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-65",
            "claim": "Cohesion measurement in object-oriented systems has produced many measures, few defined operationally, fewer built on an explicit empirical model, and fewer still empirically validated",
            "grade": "moderate",
            "boundary": "A 1997 framework and review, so it bounds the older measures rather than every later one",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Unified Framework for Cohesion Measurement in Object-Oriented Systems",
                    "url": "https://consensus.app/papers/details/f961f1e07d0f540dae11776dcef711bc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What else does low review coverage predict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What else does review produce?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-04",
            "claim": "Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions",
            "grade": "strong",
            "boundary": "Replicated across Microsoft and open source, by survey and by observation",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                },
                {
                    "n": 57,
                    "title": "Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft",
                    "url": "https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What else is measurably different?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What else rose?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What else should you check?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-104",
            "claim": "Large language models applied to refactoring improve some internal quality attributes while degrading others and inserting new smells, and developers still outperform them on context-sensitive refactorings",
            "grade": "moderate",
            "boundary": "30 open-source Java projects across five models, plus 48 developers producing 535 refactorings across three models. The second source has no citations yet. Long Parameter List refactoring produced both the largest improvement and the largest degradation, and inserted 65 new smell instances",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "An Empirical Study on the Code Refactoring Capability of Large Language Models",
                    "url": "https://consensus.app/papers/details/d89c2776f3f452cb81f3803c0a16fe4b/?utm_source=claude_desktop",
                    "authors": "Jonathan Cordeiro et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Evaluating LLMs-Driven Java Code Refactoring from a Developer's Perspective",
                    "url": "https://consensus.app/papers/details/ae4c335040a650d8a9acb8d6dd03e024/?utm_source=claude_desktop",
                    "authors": "Javel Freitas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else showed nothing?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-79",
            "claim": "Testability smells do not correlate with test smells at class granularity or with test-suite size, and no causal relationship to bugs was found, which contradicts what the developers surveyed about the same catalogue believed",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and about 46 million lines, all smells tool-detected",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What else shows up?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What else supports it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What error should you expect?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What explained the difference best?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What explained those nulls?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-68",
            "claim": "Parameter names matter more to comprehension than local variable names, and a poor or misleading name erases the benefit that a meaningful one is supposed to carry",
            "grade": "moderate",
            "boundary": "Nine professional developers over six methods, so small. The null results came from bad names already present in the production code studied, which is the finding rather than a flaw",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Effects of Variable Names on Comprehension: An Empirical Study",
                    "url": "https://consensus.app/papers/details/25ac9c4a967b5341bc3d9364e2bd3199/?utm_source=claude_desktop",
                    "authors": "Eran Avidan et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What explains the difference?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-51",
            "claim": "The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers",
            "grade": "moderate",
            "boundary": "One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Is cloned code really stable?",
                    "url": "https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 80,
                    "title": "An empirical study on the maintenance of source code clones",
                    "url": "https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop",
                    "authors": "Suresh Thummalapenta et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What follows from that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What gap does that close?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What had they tried?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-67",
            "claim": "The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power",
            "grade": "moderate",
            "boundary": "One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the correlation between size and metric validity",
                    "url": "https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop",
                    "authors": "J. Gil et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What happened in practice?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What happens afterwards?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What happens per line?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-95",
            "claim": "The harm attributed to God and Brain Classes largely disappears once the effect is normalised for size: they change more often and carry more defects in absolute terms, and fewer of both per line than ordinary classes",
            "grade": "moderate",
            "boundary": "Seven to ten years of history from three open-source systems. It rests on the assumption that these classes carry as much functionality per line as others, which the study states rather than proves",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Are all code smells harmful? A study of God Classes and Brain Classes in the evolution of three open source systems",
                    "url": "https://consensus.app/papers/details/abc7b0f37fde5156a93f662d15539d59/?utm_source=claude_desktop",
                    "authors": "Steffen M. Olbrich et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What happens to agreement?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-106",
            "claim": "Different evaluators do not agree on whether a class carries a design smell: inter-rater agreement on God Class and Feature Envy is fair or poor by the Kappa scale, both between people and between tools",
            "grade": "moderate",
            "boundary": "Series of experiments using Kappa-Fleiss. The subjectivity it measures bounds every study in this ledger that rests on tool-detected smells, including -10, -11 and -13",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Analysing Agreement Among Different Evaluators in God Class and Feature Envy Detection",
                    "url": "https://consensus.app/papers/details/6fa8912f026a53e381525304b424588f/?utm_source=claude_desktop",
                    "authors": "Khalid Alkharabsheh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What happens to elapsed time?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-20",
            "claim": "Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort",
            "grade": "strong",
            "boundary": "Meta-analysis; mostly short experimental tasks",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What happens to inheritance measures?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens to prediction?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-67",
            "claim": "The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power",
            "grade": "moderate",
            "boundary": "One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the correlation between size and metric validity",
                    "url": "https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop",
                    "authors": "J. Gil et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What happens to reading time?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-87",
            "claim": "Indented code is read markedly faster than non-indented code, and the larger the block that indentation lets a reader skip, the larger the gap",
            "grade": "moderate",
            "boundary": "Replicated randomized trials on generated Java control flows and on JSON, with 20, 27 and 40 participants including professionals. Effect sizes are large, with non-indented reading times roughly double or worse, but the effect varies between individuals and holds for the whole sample rather than for every participant",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Indentation in Source Code: A Randomized Control Trial on the Readability of Control Flows in Java Code with Large Effects",
                    "url": "https://consensus.app/papers/details/7752970c6eab5440bc40e260de88bdaa/?utm_source=claude_desktop",
                    "authors": "Johannes Morzeck et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Indentation and reading time: a randomized control trial on the differences between generated indented and non-indented if-statements",
                    "url": "https://consensus.app/papers/details/ff198afaae255e5e98ec8bc2bf612621/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Indentation and Reading Time: A Controlled Experiment on the Differences Between Generated Indented and Non-indented JSON Objects",
                    "url": "https://consensus.app/papers/details/f8aedfb5704653e0835af92283101b71/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to refactored classes?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What happens to them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What happens to total effort?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-20",
            "claim": "Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort",
            "grade": "strong",
            "boundary": "Meta-analysis; mostly short experimental tasks",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What has controlled experiment actually shown?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-36",
            "claim": "Applying object-oriented quality design guidelines improves the maintainability of designs",
            "grade": "moderate",
            "boundary": "Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-37",
            "claim": "The SOLID principles specifically improve maintainability and scalability",
            "grade": "folklore",
            "boundary": "The literature advancing SOLID is expository, or prototype-scale metric exercises with no controlled comparison and no defect or effort outcome. [58] supports design guidelines in general, not these five",
            "role": "distractor",
            "sources": [
                {
                    "n": 60,
                    "title": "Effect of SOLID Design Principles on Quality of Software: An Empirical Assessment",
                    "url": "https://consensus.app/papers/details/ebe25a215d2f52bab6d6e343998b5b84/?utm_source=claude_desktop",
                    "authors": "Syed Harmeet Singh et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-38",
            "claim": "Using GoF design patterns improves software quality",
            "grade": "folklore",
            "boundary": "A systematic review of 611 candidate papers found firm support for none of the claims made for patterns in general, with qualitative indication they do not help novices learn design. Later maintainability-index studies are small and measure a metric, not an outcome",
            "role": "distractor",
            "sources": [
                {
                    "n": 59,
                    "title": "What Do We Know about the Effectiveness of Software Design Patterns?",
                    "url": "https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop",
                    "authors": "Cheng Zhang et al.",
                    "year": 2012
                },
                {
                    "n": 62,
                    "title": "An Empirical Study on Maintainability Index of Software Design Patterns",
                    "url": "https://consensus.app/papers/details/e92e48e470f95dd4a977392b02dabcff/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2025
                }
            ]
        }
    ],
    "What have they cost so far?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-48",
            "claim": "The cost of duplication is carried by inconsistent change rather than by duplication itself: inconsistent changes to clones are very frequent, and a significant number of faults trace to them",
            "grade": "moderate",
            "boundary": "One large case study over commercial and open-source systems; detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Do code clones matter?",
                    "url": "https://consensus.app/papers/details/ee2445cef8d15e40b14dc23b54a17823/?utm_source=claude_desktop",
                    "authors": "Elmar Jürgens et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What holds across systems?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What improves the prediction?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-66",
            "claim": "Class size and import direct coupling predict class maintainability; inheritance, cohesion and indirect or export coupling do not",
            "grade": "moderate",
            "boundary": "Two studies over three open-source systems and one medium-sized system's maintenance history. Consistent with -27",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Predicting maintainability with object-oriented metrics -an empirical comparison",
                    "url": "https://consensus.app/papers/details/c38c7e57f2fc5fd296fe4b336bced758/?utm_source=claude_desktop",
                    "authors": "Melis Dagpinar et al.",
                    "year": 2003
                },
                {
                    "n": 102,
                    "title": "Object-oriented class maintainability prediction using internal quality attributes",
                    "url": "https://consensus.app/papers/details/bb656e2a113b5fb9bee662b94d2d1976/?utm_source=claude_desktop",
                    "authors": "J. Dallal",
                    "year": 2013
                }
            ]
        }
    ],
    "What is behind this one?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is being tested?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-58",
            "claim": "Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments",
            "grade": "moderate",
            "boundary": "Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance",
                    "url": "https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop",
                    "authors": "L. Prechelt et al.",
                    "year": 2002
                },
                {
                    "n": 91,
                    "title": "Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility",
                    "url": "https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop",
                    "authors": "G. Scanniello et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is being understated?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-12",
            "claim": "Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells",
            "grade": "moderate",
            "boundary": "Single study, industrial setting",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is in both hard pairs?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-96",
            "claim": "Removing co-occurring code smells significantly reduces complexity while making cohesion and coupling worse, and God Class together with Long Method is the co-occurrence developers find hardest to refactor",
            "grade": "moderate",
            "boundary": "Eleven releases of three closed-source systems, plus the developers' own ranking of refactoring difficulty",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Are Code Smell Co-occurrences Harmful to Internal Quality Attributes?: A Mixed-Method Study",
                    "url": "https://consensus.app/papers/details/9832c2a5cf0f5d2984f6fa6e166c0811/?utm_source=claude_desktop",
                    "authors": "J. Martins et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is it built on?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What is it offered for?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-59",
            "claim": "Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised",
            "grade": "moderate",
            "boundary": "2,401 comments from Java open-source projects on GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Understanding Code Understandability Improvements in Code Reviews",
                    "url": "https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is its evidence base?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-03",
            "claim": "Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects",
            "grade": "moderate",
            "boundary": "Single case study over the same three projects as [2][3]",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop",
                    "authors": "Rodrigo Morales et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is least quantified?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-102",
            "claim": "Technical debt quantification measures cost far more often than benefit, and quantifies debt retrospectively rather than to decide whether taking it on is worthwhile",
            "grade": "moderate",
            "boundary": "Systematic mapping of 39 quantification approaches. The benefit of taking debt, which is the half of the metaphor that justifies it, is the least examined concept",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "A Systematic Mapping Study Exploring Quantification Approaches to Code, Design, and Architecture Technical Debt",
                    "url": "https://consensus.app/papers/details/1a12f9e333905aa8b777a59b0ac6f66c/?utm_source=claude_desktop",
                    "authors": "Judith Perera et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is measurably different about it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What is missing from it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-85",
            "claim": "Cognitive biases are a documented source of software project failure, with 37 biases identified across 65 studies, and research on mitigating them is scarce",
            "grade": "moderate",
            "boundary": "Systematic mapping from 1990 to 2016. It documents which biases have been studied rather than measuring what they cost",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Cognitive Biases in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/32d9c1788a1d5c08ab7f03ed811a8099/?utm_source=claude_desktop",
                    "authors": "Rahul Mohanani et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What is one such signal?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-24",
            "claim": "Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity",
            "grade": "moderate",
            "boundary": "Association only, and both sides are tool-measured",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Relating Identifier Naming Flaws and Code Quality: An Empirical Study",
                    "url": "https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop",
                    "authors": "Simon Butler et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What is rarely quantified?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-102",
            "claim": "Technical debt quantification measures cost far more often than benefit, and quantifies debt retrospectively rather than to decide whether taking it on is worthwhile",
            "grade": "moderate",
            "boundary": "Systematic mapping of 39 quantification approaches. The benefit of taking debt, which is the half of the metaphor that justifies it, is the least examined concept",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "A Systematic Mapping Study Exploring Quantification Approaches to Code, Design, and Architecture Technical Debt",
                    "url": "https://consensus.app/papers/details/1a12f9e333905aa8b777a59b0ac6f66c/?utm_source=claude_desktop",
                    "authors": "Judith Perera et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is still unsettled?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-43",
            "claim": "Ten years of software modernization research identifies eight strategies and fourteen driving forces, with reduced operating cost, better performance and scalability, and reduced complexity the most common drivers; the field's three main open challenges are tooling support, an agreed modernization process, and better evaluation metrics",
            "grade": "moderate",
            "boundary": "One rapid review of 126 studies drawn from 3,460 candidates. It describes the field rather than measuring an effect",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities",
                    "url": "https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop",
                    "authors": "W. K. Assunção et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is that called?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-92",
            "claim": "Linguistic antipatterns, meaning inconsistencies between a name, its documentation and what the code actually does, significantly increase developers' measured cognitive load",
            "grade": "moderate",
            "boundary": "Functional near-infrared spectroscopy with eye tracking, mapping load to specific identifiers. Physiological measurement rather than self-report, which is what makes it stronger than the perception studies it sits beside",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "The Effect of Poor Source Code Lexicon and Readability on Developers' Cognitive Load",
                    "url": "https://consensus.app/papers/details/0f07b6100ae8572ba9b9391c7d9da56b/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is that design called?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-07",
            "claim": "The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself",
            "grade": "moderate",
            "boundary": "One dissection study and one experiment family, same research group",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is that missing?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-65",
            "claim": "Cohesion measurement in object-oriented systems has produced many measures, few defined operationally, fewer built on an explicit empirical model, and fewer still empirically validated",
            "grade": "moderate",
            "boundary": "A 1997 framework and review, so it bounds the older measures rather than every later one",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Unified Framework for Cohesion Measurement in Object-Oriented Systems",
                    "url": "https://consensus.app/papers/details/f961f1e07d0f540dae11776dcef711bc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What is that shape called?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is the difficulty?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-82",
            "claim": "Asked to bring examples of good and bad code, developers name readability and structure most often as the defining properties and comprehensibility as the property they are ultimately after; the properties they rely on most are the ones that lack clear definitions and measures",
            "grade": "moderate",
            "boundary": "34 semi-structured interviews with professionals, teachers and students in Europe and the US. Extends -35 from what quality is to which properties developers reach for",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the starting point?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the trade?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-96",
            "claim": "Removing co-occurring code smells significantly reduces complexity while making cohesion and coupling worse, and God Class together with Long Method is the co-occurrence developers find hardest to refactor",
            "grade": "moderate",
            "boundary": "Eleven releases of three closed-source systems, plus the developers' own ranking of refactoring difficulty",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Are Code Smell Co-occurrences Harmful to Internal Quality Attributes?: A Mixed-Method Study",
                    "url": "https://consensus.app/papers/details/9832c2a5cf0f5d2984f6fa6e166c0811/?utm_source=claude_desktop",
                    "authors": "J. Martins et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the usual outcome?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-98",
            "claim": "Most code smells that disappear from a codebase do so without any matching refactoring: about 82 percent of removed smells are dangling, extract method is the technique that fixes the most smell types, and design smells outlive implementation smells",
            "grade": "moderate",
            "boundary": "212,664 commits from 87 open-source Java projects, automated detection with manual review",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Mapping Code Smells and Refactorings Accurately: Insights from an Empirical Study",
                    "url": "https://consensus.app/papers/details/fb95653414e55414acaa3e17eb1e575d/?utm_source=claude_desktop",
                    "authors": "Gautam Shetty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is true of most?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-65",
            "claim": "Cohesion measurement in object-oriented systems has produced many measures, few defined operationally, fewer built on an explicit empirical model, and fewer still empirically validated",
            "grade": "moderate",
            "boundary": "A 1997 framework and review, so it bounds the older measures rather than every later one",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Unified Framework for Cohesion Measurement in Object-Oriented Systems",
                    "url": "https://consensus.app/papers/details/f961f1e07d0f540dae11776dcef711bc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What is under-specified?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-56",
            "claim": "Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones",
            "grade": "moderate",
            "boundary": "Java and Python only",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Do Comments follow Commenting Conventions? A Case Study in Java and Python",
                    "url": "https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is usually missing?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-65",
            "claim": "Cohesion measurement in object-oriented systems has produced many measures, few defined operationally, fewer built on an explicit empirical model, and fewer still empirically validated",
            "grade": "moderate",
            "boundary": "A 1997 framework and review, so it bounds the older measures rather than every later one",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Unified Framework for Cohesion Measurement in Object-Oriented Systems",
                    "url": "https://consensus.app/papers/details/f961f1e07d0f540dae11776dcef711bc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1997
                }
            ]
        }
    ],
    "What kind of claim is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-02",
            "claim": "Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density",
            "grade": "strong",
            "boundary": "Observational, so association not causation; open-source projects (Qt, VTK, ITK)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                },
                {
                    "n": 3,
                    "title": "The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What kind of clone is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-49",
            "claim": "Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them",
            "grade": "moderate",
            "boundary": "Replicated across several mining studies, all detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does cloned code increase maintenance effort?",
                    "url": "https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 78,
                    "title": "On the association between code cloning and fault-proneness: An empirical investigation",
                    "url": "https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2017
                },
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                },
                {
                    "n": 81,
                    "title": "An empirical study of the fault-proneness of clone mutation and clone migration",
                    "url": "https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop",
                    "authors": "Shuai Xie et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What kind of guidance was it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-36",
            "claim": "Applying object-oriented quality design guidelines improves the maintainability of designs",
            "grade": "moderate",
            "boundary": "Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What kind of tasks?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What kind of theory?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-60",
            "claim": "Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone",
            "grade": "moderate",
            "boundary": "One experiment covering procedural and object-oriented maintenance tasks",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "The structural complexity of software an experimental test",
                    "url": "https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop",
                    "authors": "D. Darcy et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "What kind was it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-12",
            "claim": "Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells",
            "grade": "moderate",
            "boundary": "Single study, industrial setting",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Exploring the impact of inter-smell relations on software maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What limit do both carry?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What limits that transfer?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-57",
            "claim": "There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic",
            "grade": "moderate",
            "boundary": "Systematic literature review over 2,353 papers, 47 reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "A Decade of Code Comment Quality Assessment: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What most likely happened?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-98",
            "claim": "Most code smells that disappear from a codebase do so without any matching refactoring: about 82 percent of removed smells are dangling, extract method is the technique that fixes the most smell types, and design smells outlive implementation smells",
            "grade": "moderate",
            "boundary": "212,664 commits from 87 open-source Java projects, automated detection with manual review",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Mapping Code Smells and Refactorings Accurately: Insights from an Empirical Study",
                    "url": "https://consensus.app/papers/details/fb95653414e55414acaa3e17eb1e575d/?utm_source=claude_desktop",
                    "authors": "Gautam Shetty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What moved in both directions?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What must you do instead?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What outcome do developers actually report?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-04",
            "claim": "Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions",
            "grade": "strong",
            "boundary": "Replicated across Microsoft and open source, by survey and by observation",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                },
                {
                    "n": 57,
                    "title": "Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft",
                    "url": "https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What period does it span?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-85",
            "claim": "Cognitive biases are a documented source of software project failure, with 37 biases identified across 65 studies, and research on mitigating them is scarce",
            "grade": "moderate",
            "boundary": "Systematic mapping from 1990 to 2016. It documents which biases have been studied rather than measuring what they cost",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Cognitive Biases in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/32d9c1788a1d5c08ab7f03ed811a8099/?utm_source=claude_desktop",
                    "authors": "Rahul Mohanani et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What predicts the size of the gain?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-87",
            "claim": "Indented code is read markedly faster than non-indented code, and the larger the block that indentation lets a reader skip, the larger the gap",
            "grade": "moderate",
            "boundary": "Replicated randomized trials on generated Java control flows and on JSON, with 20, 27 and 40 participants including professionals. Effect sizes are large, with non-indented reading times roughly double or worse, but the effect varies between individuals and holds for the whole sample rather than for every participant",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Indentation in Source Code: A Randomized Control Trial on the Readability of Control Flows in Java Code with Large Effects",
                    "url": "https://consensus.app/papers/details/7752970c6eab5440bc40e260de88bdaa/?utm_source=claude_desktop",
                    "authors": "Johannes Morzeck et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Indentation and reading time: a randomized control trial on the differences between generated indented and non-indented if-statements",
                    "url": "https://consensus.app/papers/details/ff198afaae255e5e98ec8bc2bf612621/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Indentation and Reading Time: A Controlled Experiment on the Differences Between Generated Indented and Non-indented JSON Objects",
                    "url": "https://consensus.app/papers/details/f8aedfb5704653e0835af92283101b71/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What produced the moderator?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-21",
            "claim": "The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality",
            "grade": "strong",
            "boundary": "Meta-analysis plus the large controlled experiment underlying the moderator",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                },
                {
                    "n": 26,
                    "title": "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise",
                    "url": "https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "What qualifies the rates?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What rises alongside?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        }
    ],
    "What rose alongside the speed?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        }
    ],
    "What separates their external quality?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-08",
            "claim": "Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant",
            "grade": "moderate",
            "boundary": "Same evidence base as -07",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What separates them here?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-110",
            "claim": "Polymorphism creates hidden class dependencies that predict fault-proneness independently of size, so it carries a design cost measurable separately from how much code there is",
            "grade": "moderate",
            "boundary": "One study defining measures for compile-time and run-time polymorphism in C++ and validating them against class fault-proneness. Language-specific",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Polymorphism measures for early risk prediction",
                    "url": "https://consensus.app/papers/details/74701ef0fc3357639e936abb01aba73b/?utm_source=claude_desktop",
                    "authors": "S. Benlarbi et al.",
                    "year": 1999
                }
            ]
        }
    ],
    "What separates them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-08",
            "claim": "Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant",
            "grade": "moderate",
            "boundary": "Same evidence base as -07",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What shape does it take?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-72",
            "claim": "Regular code, which repeats the same basic pattern, is read with sharply decaying effort: initial segments draw far more fixations and later ones are skimmed, so size and control-flow metrics overstate what repetition costs a reader",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 subjects. The decay fits an exponential model",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "How programmers read regular code: a controlled experiment using eye tracking",
                    "url": "https://consensus.app/papers/details/c23b745397e95d9c85210c2e219492cb/?utm_source=claude_desktop",
                    "authors": "Ahmad Jbara et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of clone bugs were copied?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-50",
            "claim": "Up to 10 percent of code clones carry a replicated bug, and about 55 percent of all the bugs experienced by clones were replicated through cloning",
            "grade": "moderate",
            "boundary": "Six systems in C and Java over thousands of revisions",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What share of looks land there?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-53",
            "claim": "The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order",
            "grade": "moderate",
            "boundary": "Eye tracking, 20 computer science students",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "The Effect of Comments on Program Comprehension: An Eye-tracking Study",
                    "url": "https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop",
                    "authors": "Youssef Abdelsalam et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should carry that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-54",
            "claim": "Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments",
            "grade": "moderate",
            "boundary": "277 participants, mostly professional, plus one ethnographic study of 30",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Commenting source code: is it worth it for small programming tasks?",
                    "url": "https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop",
                    "authors": "Sebastian Nielebock et al.",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals",
                    "url": "https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop",
                    "authors": "Felice Salviulo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should come first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-49",
            "claim": "Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them",
            "grade": "moderate",
            "boundary": "Replicated across several mining studies, all detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does cloned code increase maintenance effort?",
                    "url": "https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 78,
                    "title": "On the association between code cloning and fault-proneness: An empirical investigation",
                    "url": "https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2017
                },
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                },
                {
                    "n": 81,
                    "title": "An empirical study of the fault-proneness of clone mutation and clone migration",
                    "url": "https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop",
                    "authors": "Shuai Xie et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What should not be the measure?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-84",
            "claim": "Lines of code added or changed measure the impact of AI-assisted development",
            "grade": "folklore",
            "boundary": "[123] states the measure is neither statistically valid nor meaningfully connected to software quality or delivery speed, and that developers spend roughly 14 percent of their time writing code, so code generation touches a small slice of the job. Weak sourcing: a practitioner-facing article with no citations yet, written from studies it does not fully report. Do not grade higher without corroboration. Complements -29",
            "role": "distractor",
            "sources": [
                {
                    "n": 123,
                    "title": "Eight Myths on Software Engineering and GenAI",
                    "url": "https://consensus.app/papers/details/ae7114f41a3c5f1ab32ff9bc6ba4f3be/?utm_source=claude_desktop",
                    "authors": "Jenna L. Butler et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you ask?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-15",
            "claim": "Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes",
            "grade": "strong",
            "boundary": "Systematic review plus independent empirical work",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop",
                    "authors": "Jehad Al Dallal et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "Empirical investigation of refactoring effect on software quality",
                    "url": "https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop",
                    "authors": "M. Alshayeb",
                    "year": 2009
                }
            ]
        }
    ],
    "What should you assume?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What should you compare instead?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What should you conclude?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-91",
            "claim": "The evidence base for code formatting is thin and internally contradictory: a systematic review found 15 human-centric studies covering 13 formatting elements, many null results, and direct disagreements including one study favouring camel case and another favouring snake case",
            "grade": "moderate",
            "boundary": "Systematic literature review. It bounds every formatting guideline, including the ones this ledger grades elsewhere",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "A systematic literature review on the impact of formatting elements on code legibility",
                    "url": "https://consensus.app/papers/details/31181a3b5d7054e78f7ce5e6c5f112a0/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should you count?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-81",
            "claim": "Programmers frequently do not record refactoring in commit messages, so any study identifying refactoring from commit logs undercounts it; they do intersperse refactoring with other changes, which is the assumption that survives",
            "grade": "moderate",
            "boundary": "Four data sets spanning 13,000 developers, 240,000 tool-assisted refactorings and 3,400 commits. It bounds the method of several other refactoring studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we refactor, and how we know it",
                    "url": "https://consensus.app/papers/details/02eaafe8301d57568187340e7d9e7b9c/?utm_source=claude_desktop",
                    "authors": "E. Murphy-Hill et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What should you expect?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-28",
            "claim": "There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally",
            "grade": "moderate",
            "boundary": "Replicated case studies, one research group",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "What splits the measurement?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-110",
            "claim": "Polymorphism creates hidden class dependencies that predict fault-proneness independently of size, so it carries a design cost measurable separately from how much code there is",
            "grade": "moderate",
            "boundary": "One study defining measures for compile-time and run-time polymorphism in C++ and validating them against class fault-proneness. Language-specific",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Polymorphism measures for early risk prediction",
                    "url": "https://consensus.app/papers/details/74701ef0fc3357639e936abb01aba73b/?utm_source=claude_desktop",
                    "authors": "S. Benlarbi et al.",
                    "year": 1999
                }
            ]
        }
    ],
    "What splits them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-25",
            "claim": "Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers",
            "grade": "moderate",
            "boundary": "Single large controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "The impact of identifier style on effort and comprehension",
                    "url": "https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop",
                    "authors": "D. Binkley et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What still qualifies that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-10",
            "claim": "Classes containing code smells are more change-prone and more fault-prone than smell-free classes",
            "grade": "strong",
            "boundary": "Two large independent studies; smell detection is tool-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 14,
                    "title": "An Exploratory Study of the Impact of Code Smells on Software Change-proneness",
                    "url": "https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What supports it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "What takes most of the time?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-73",
            "claim": "Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors",
            "grade": "moderate",
            "boundary": "Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Measuring Program Comprehension: A Large-Scale Field Study with Professionals",
                    "url": "https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop",
                    "authors": "Xin Xia et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What technique allowed that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-92",
            "claim": "Linguistic antipatterns, meaning inconsistencies between a name, its documentation and what the code actually does, significantly increase developers' measured cognitive load",
            "grade": "moderate",
            "boundary": "Functional near-infrared spectroscopy with eye tracking, mapping load to specific identifiers. Physiological measurement rather than self-report, which is what makes it stronger than the perception studies it sits beside",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "The Effect of Poor Source Code Lexicon and Readability on Developers' Cognitive Load",
                    "url": "https://consensus.app/papers/details/0f07b6100ae8572ba9b9391c7d9da56b/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What turns it into faults?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-48",
            "claim": "The cost of duplication is carried by inconsistent change rather than by duplication itself: inconsistent changes to clones are very frequent, and a significant number of faults trace to them",
            "grade": "moderate",
            "boundary": "One large case study over commercial and open-source systems; detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Do code clones matter?",
                    "url": "https://consensus.app/papers/details/ee2445cef8d15e40b14dc23b54a17823/?utm_source=claude_desktop",
                    "authors": "Elmar Jürgens et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What undermines that gate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-106",
            "claim": "Different evaluators do not agree on whether a class carries a design smell: inter-rater agreement on God Class and Feature Envy is fair or poor by the Kappa scale, both between people and between tools",
            "grade": "moderate",
            "boundary": "Series of experiments using Kappa-Fleiss. The subjectivity it measures bounds every study in this ledger that rests on tool-detected smells, including -10, -11 and -13",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Analysing Agreement Among Different Evaluators in God Class and Feature Envy Detection",
                    "url": "https://consensus.app/papers/details/6fa8912f026a53e381525304b424588f/?utm_source=claude_desktop",
                    "authors": "Khalid Alkharabsheh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What usually happens next?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-97",
            "claim": "Refactoring as practised rarely removes code smells and frequently creates them: of 16,566 refactorings, 9.7 percent removed a smell while 33.3 percent introduced one, and more than 95 percent of the induced smells were never removed",
            "grade": "moderate",
            "boundary": "Longitudinal study of 23 projects across ten refactoring types. Around 30 percent of Move Method and Pull Up Method refactorings induced a God Class, and Extract Superclass created Speculative Generality in 68 percent of cases",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Understanding the impact of refactoring on smells: a longitudinal study of 23 software projects",
                    "url": "https://consensus.app/papers/details/622e0fd85f2d59038ef372b6d97a5499/?utm_source=claude_desktop",
                    "authors": "Diego Cedrim et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What varies most between the two?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What was it measured against?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What was more accurate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-14",
            "claim": "Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment",
            "grade": "moderate",
            "boundary": "Four systems, one study",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Code smells as system-level indicators of maintainability: An empirical study",
                    "url": "https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop",
                    "authors": "A. Yamashita et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What was that for?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-81",
            "claim": "Programmers frequently do not record refactoring in commit messages, so any study identifying refactoring from commit logs undercounts it; they do intersperse refactoring with other changes, which is the assumption that survives",
            "grade": "moderate",
            "boundary": "Four data sets spanning 13,000 developers, 240,000 tool-assisted refactorings and 3,400 commits. It bounds the method of several other refactoring studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we refactor, and how we know it",
                    "url": "https://consensus.app/papers/details/02eaafe8301d57568187340e7d9e7b9c/?utm_source=claude_desktop",
                    "authors": "E. Murphy-Hill et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What was that method?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-45",
            "claim": "Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method",
            "grade": "moderate",
            "boundary": "Systematic mapping of 43 studies plus an evaluation by industry practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture",
                    "url": "https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop",
                    "authors": "Lucas Fernando Fávero et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What was that question?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-111",
            "claim": "Inheritance and delegation are statistically significant factors in both defect-proneness and maintenance effort as a system evolves, and developers apply them in identifiable patterns over time rather than uniformly",
            "grade": "moderate",
            "boundary": "Exploratory study over 12 Java projects and more than 44,900 commits. Exploratory by the authors' own description, so the direction is firmer than the size",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "On the adoption and effects of source code reuse on defect proneness and maintenance effort",
                    "url": "https://consensus.app/papers/details/a922af2e4b125d5fab151a3d1c0555cd/?utm_source=claude_desktop",
                    "authors": "Giammaria Giordano et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What was that testing?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-66",
            "claim": "Class size and import direct coupling predict class maintainability; inheritance, cohesion and indirect or export coupling do not",
            "grade": "moderate",
            "boundary": "Two studies over three open-source systems and one medium-sized system's maintenance history. Consistent with -27",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Predicting maintainability with object-oriented metrics -an empirical comparison",
                    "url": "https://consensus.app/papers/details/c38c7e57f2fc5fd296fe4b336bced758/?utm_source=claude_desktop",
                    "authors": "Melis Dagpinar et al.",
                    "year": 2003
                },
                {
                    "n": 102,
                    "title": "Object-oriented class maintainability prediction using internal quality attributes",
                    "url": "https://consensus.app/papers/details/bb656e2a113b5fb9bee662b94d2d1976/?utm_source=claude_desktop",
                    "authors": "J. Dallal",
                    "year": 2013
                }
            ]
        }
    ],
    "What was the average prediction error?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What was the baseline?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-90",
            "claim": "Visually richer code presentations reduce the time needed to answer questions about code features, and they do not cause the visual overload developers expect them to",
            "grade": "moderate",
            "boundary": "One rigorous user study comparing mainstream highlighting to two enhanced presentations. The subjective perception of overload was measured and contradicted",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "The Effect of Richer Visualizations on Code Comprehension",
                    "url": "https://consensus.app/papers/details/475f69ee5cd956b1b695a4e97f8a1e5c/?utm_source=claude_desktop",
                    "authors": "Dimitar Asenov et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What was the benchmark?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-56",
            "claim": "Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones",
            "grade": "moderate",
            "boundary": "Java and Python only",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Do Comments follow Commenting Conventions? A Case Study in Java and Python",
                    "url": "https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What was the outcome measured?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-05",
            "claim": "Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code",
            "grade": "moderate",
            "boundary": "Recent and thinly cited; measures code smells specifically, not defects",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Do code reviews lead to fewer code smells?",
                    "url": "https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop",
                    "authors": "Erdem Tuna et al.",
                    "year": 2024
                },
                {
                    "n": 7,
                    "title": "Towards a taxonomy of code review smells",
                    "url": "https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop",
                    "authors": "Emre Dogan et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What was the second?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-29",
            "claim": "AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation",
            "grade": "moderate",
            "boundary": "Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability",
                    "url": "https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop",
                    "authors": "Somasundaraprabhu Suryanarayanan",
                    "year": 2026
                },
                {
                    "n": 41,
                    "title": "Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study",
                    "url": "https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop",
                    "authors": "Saki Imai",
                    "year": 2022
                }
            ]
        }
    ],
    "What was the subject pool?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-23",
            "claim": "Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding",
            "grade": "strong",
            "boundary": "Replicated across four controlled experiments including 72 professional developers",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Shorter identifier names take longer to comprehend",
                    "url": "https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop",
                    "authors": "Johannes C. Hofmeister et al.",
                    "year": 2017
                },
                {
                    "n": 29,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                },
                {
                    "n": 30,
                    "title": "Effective identifier names for comprehension and memory",
                    "url": "https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop",
                    "authors": "Dawn J Lawrie et al.",
                    "year": 2007
                },
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What was the third?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-01",
            "claim": "Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code",
            "grade": "moderate",
            "boundary": "One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases",
                    "url": "https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop",
                    "authors": "Adam Tornhill et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What was the unit measured?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-16",
            "claim": "A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it",
            "grade": "moderate",
            "boundary": "One industrial programme; the aggregate effect is what was measured, not any single change",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Empirical study on refactoring large-scale industrial systems and its effects on maintainability",
                    "url": "https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop",
                    "authors": "Gábor Szoke et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What was their judgement tracking?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-80",
            "claim": "Practitioners' perceptions of which defect-detection technique is most effective do not match measured effectiveness, and the mismatch is costly in quality",
            "grade": "moderate",
            "boundary": "Controlled experiment plus a replication, with students rather than professionals. The perception appears to track how well participants thought they had applied a technique",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "On (Mis)perceptions of testing effectiveness: an empirical study",
                    "url": "https://consensus.app/papers/details/2471233ffcaa5ef780127ef27133fd83/?utm_source=claude_desktop",
                    "authors": "S. Vegas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What was there to cite?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-87",
            "claim": "Indented code is read markedly faster than non-indented code, and the larger the block that indentation lets a reader skip, the larger the gap",
            "grade": "moderate",
            "boundary": "Replicated randomized trials on generated Java control flows and on JSON, with 20, 27 and 40 participants including professionals. Effect sizes are large, with non-indented reading times roughly double or worse, but the effect varies between individuals and holds for the whole sample rather than for every participant",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Indentation in Source Code: A Randomized Control Trial on the Readability of Control Flows in Java Code with Large Effects",
                    "url": "https://consensus.app/papers/details/7752970c6eab5440bc40e260de88bdaa/?utm_source=claude_desktop",
                    "authors": "Johannes Morzeck et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Indentation and reading time: a randomized control trial on the differences between generated indented and non-indented if-statements",
                    "url": "https://consensus.app/papers/details/ff198afaae255e5e98ec8bc2bf612621/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Indentation and Reading Time: A Controlled Experiment on the Differences Between Generated Indented and Non-indented JSON Objects",
                    "url": "https://consensus.app/papers/details/f8aedfb5704653e0835af92283101b71/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What weakens that result?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-42",
            "claim": "Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse",
            "grade": "moderate",
            "boundary": "Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What improves developer productivity at google? code quality",
                    "url": "https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop",
                    "authors": "Lan Cheng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What were most of them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-71",
            "claim": "Developers' real readability improvements fall into 26 distinct types, most of them making code more intuitive, more modular and less verbose, and a leading static analyser detected 26 of 370 of them",
            "grade": "moderate",
            "boundary": "370 improvements from 284 merged pull requests across 109 repositories; one analyser",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "How do Developers Improve Code Readability? An Empirical Study of Pull Requests",
                    "url": "https://consensus.app/papers/details/28ffb0f100c5551d92758d0a4eea0a31/?utm_source=claude_desktop",
                    "authors": "C. Dantas et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What were they used for?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-111",
            "claim": "Inheritance and delegation are statistically significant factors in both defect-proneness and maintenance effort as a system evolves, and developers apply them in identifiable patterns over time rather than uniformly",
            "grade": "moderate",
            "boundary": "Exploratory study over 12 Java projects and more than 44,900 commits. Exploratory by the authors' own description, so the direction is firmer than the size",
            "role": "key",
            "sources": [
                {
                    "n": 159,
                    "title": "On the adoption and effects of source code reuse on defect proneness and maintenance effort",
                    "url": "https://consensus.app/papers/details/a922af2e4b125d5fab151a3d1c0555cd/?utm_source=claude_desktop",
                    "authors": "Giammaria Giordano et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What were they?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-02",
            "claim": "Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density",
            "grade": "strong",
            "boundary": "Observational, so association not causation; open-source projects (Qt, VTK, ITK)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                },
                {
                    "n": 3,
                    "title": "The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What will confound it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What will that count do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-81",
            "claim": "Programmers frequently do not record refactoring in commit messages, so any study identifying refactoring from commit logs undercounts it; they do intersperse refactoring with other changes, which is the assumption that survives",
            "grade": "moderate",
            "boundary": "Four data sets spanning 13,000 developers, 240,000 tool-assisted refactorings and 3,400 commits. It bounds the method of several other refactoring studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we refactor, and how we know it",
                    "url": "https://consensus.app/papers/details/02eaafe8301d57568187340e7d9e7b9c/?utm_source=claude_desktop",
                    "authors": "E. Murphy-Hill et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What will they find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-91",
            "claim": "The evidence base for code formatting is thin and internally contradictory: a systematic review found 15 human-centric studies covering 13 formatting elements, many null results, and direct disagreements including one study favouring camel case and another favouring snake case",
            "grade": "moderate",
            "boundary": "Systematic literature review. It bounds every formatting guideline, including the ones this ledger grades elsewhere",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "A systematic literature review on the impact of formatting elements on code legibility",
                    "url": "https://consensus.app/papers/details/31181a3b5d7054e78f7ce5e6c5f112a0/?utm_source=claude_desktop",
                    "authors": "Delano Oliveira et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What will you find?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-81",
            "claim": "Programmers frequently do not record refactoring in commit messages, so any study identifying refactoring from commit logs undercounts it; they do intersperse refactoring with other changes, which is the assumption that survives",
            "grade": "moderate",
            "boundary": "Four data sets spanning 13,000 developers, 240,000 tool-assisted refactorings and 3,400 commits. It bounds the method of several other refactoring studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we refactor, and how we know it",
                    "url": "https://consensus.app/papers/details/02eaafe8301d57568187340e7d9e7b9c/?utm_source=claude_desktop",
                    "authors": "E. Murphy-Hill et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "When are most smells introduced?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "When did they mostly arrive?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "When does the gain disappear?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-93",
            "claim": "Longer descriptive compound identifier names help developers find a semantic defect about 14 percent faster than short names, and the advantage disappears when the task is finding a syntax error",
            "grade": "moderate",
            "boundary": "88 Java developers in a web-based study. The effect appeared for more experienced developers and not for less experienced ones, which is the reverse of the casing effect in -25",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Where do such beliefs come from?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-74",
            "claim": "Developers hold strong prior beliefs about what affects quality, form them primarily from personal experience rather than from research findings, and those beliefs do not necessarily match the evidence in the very project they are working on",
            "grade": "strong",
            "boundary": "Replicated across a Microsoft case study and two later studies over 300,000 changes in dozens of open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                },
                {
                    "n": 114,
                    "title": "Assessing practitioner beliefs about software engineering",
                    "url": "https://consensus.app/papers/details/818eaa5ba0a2583cb43c06fa46e1ef1b/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Where do the snippets come from?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-83",
            "claim": "Practitioners judge code quality on functionality, readability, efficiency, security and reliability, which differs from the dimensions researchers use, so a quality model must be adapted to its domain rather than applied as one size",
            "grade": "moderate",
            "boundary": "Two systematic reviews plus 50 practitioner interviews",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does the effect run larger?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Where does the quality benefit concentrate?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-21",
            "claim": "The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality",
            "grade": "strong",
            "boundary": "Meta-analysis plus the large controlled experiment underlying the moderator",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                },
                {
                    "n": 26,
                    "title": "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise",
                    "url": "https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Where does the time go?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-68",
            "claim": "Parameter names matter more to comprehension than local variable names, and a poor or misleading name erases the benefit that a meaningful one is supposed to carry",
            "grade": "moderate",
            "boundary": "Nine professional developers over six methods, so small. The null results came from bad names already present in the production code studied, which is the finding rather than a flaw",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Effects of Variable Names on Comprehension: An Empirical Study",
                    "url": "https://consensus.app/papers/details/25ac9c4a967b5341bc3d9364e2bd3199/?utm_source=claude_desktop",
                    "authors": "Eran Avidan et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where else was it found?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-04",
            "claim": "Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions",
            "grade": "strong",
            "boundary": "Replicated across Microsoft and open source, by survey and by observation",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Expectations, outcomes, and challenges of modern code review",
                    "url": "https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop",
                    "authors": "Alberto Bacchelli et al.",
                    "year": 2013
                },
                {
                    "n": 57,
                    "title": "Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft",
                    "url": "https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop",
                    "authors": "A. Bosu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where else was it tested?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-87",
            "claim": "Indented code is read markedly faster than non-indented code, and the larger the block that indentation lets a reader skip, the larger the gap",
            "grade": "moderate",
            "boundary": "Replicated randomized trials on generated Java control flows and on JSON, with 20, 27 and 40 participants including professionals. Effect sizes are large, with non-indented reading times roughly double or worse, but the effect varies between individuals and holds for the whole sample rather than for every participant",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Indentation in Source Code: A Randomized Control Trial on the Readability of Control Flows in Java Code with Large Effects",
                    "url": "https://consensus.app/papers/details/7752970c6eab5440bc40e260de88bdaa/?utm_source=claude_desktop",
                    "authors": "Johannes Morzeck et al.",
                    "year": 2023
                },
                {
                    "n": 127,
                    "title": "Indentation and reading time: a randomized control trial on the differences between generated indented and non-indented if-statements",
                    "url": "https://consensus.app/papers/details/ff198afaae255e5e98ec8bc2bf612621/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                },
                {
                    "n": 128,
                    "title": "Indentation and Reading Time: A Controlled Experiment on the Differences Between Generated Indented and Non-indented JSON Objects",
                    "url": "https://consensus.app/papers/details/f8aedfb5704653e0835af92283101b71/?utm_source=claude_desktop",
                    "authors": "Stefan Hanenberg et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where is the effect larger?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-06",
            "claim": "Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings",
            "grade": "strong",
            "boundary": "Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis",
                    "url": "https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop",
                    "authors": "Yahya Rafique et al.",
                    "year": 2013
                },
                {
                    "n": 9,
                    "title": "The effects of test driven development on internal quality, external quality and productivity: A systematic review",
                    "url": "https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop",
                    "authors": "Wilson Bissi et al.",
                    "year": 2016
                },
                {
                    "n": 10,
                    "title": "Considering rigor and relevance when evaluating test driven development: A systematic review",
                    "url": "https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop",
                    "authors": "Hussan Munir et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Where is the gain largest?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-21",
            "claim": "The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality",
            "grade": "strong",
            "boundary": "Meta-analysis plus the large controlled experiment underlying the moderator",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "The effectiveness of pair programming: A meta-analysis",
                    "url": "https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop",
                    "authors": "J. Hannay et al.",
                    "year": 2009
                },
                {
                    "n": 26,
                    "title": "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise",
                    "url": "https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2007
                }
            ]
        }
    ],
    "Where should prevention sit?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-13",
            "claim": "Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance",
            "grade": "moderate",
            "boundary": "One large mining study; introduction at creation is measured against commit history, not intent",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)",
                    "url": "https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where should you look?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-101",
            "claim": "Architectural debt mostly charges a stable interest rate, with maintenance cost fitting a linear model, but 12 to 27 percent of debts in some projects fit an exponential model instead, and a small number of compound debts account for a large share of all maintenance cost",
            "grade": "moderate",
            "boundary": "18 real-world projects. The exponential minority is what makes prioritisation worth doing, and the models predicted next-release cost for 82 to 100 percent of debts",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Where was it measured?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-19",
            "claim": "Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size",
            "grade": "moderate",
            "boundary": "Microsoft only",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "An Empirical Study of Refactoring Challenges and Benefits at Microsoft",
                    "url": "https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop",
                    "authors": "Miryung Kim et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which are most widespread?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "Which assumption survived?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-81",
            "claim": "Programmers frequently do not record refactoring in commit messages, so any study identifying refactoring from commit logs undercounts it; they do intersperse refactoring with other changes, which is the assumption that survives",
            "grade": "moderate",
            "boundary": "Four data sets spanning 13,000 developers, 240,000 tool-assisted refactorings and 3,400 commits. It bounds the method of several other refactoring studies",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we refactor, and how we know it",
                    "url": "https://consensus.app/papers/details/02eaafe8301d57568187340e7d9e7b9c/?utm_source=claude_desktop",
                    "authors": "E. Murphy-Hill et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "Which attribute got worse?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-96",
            "claim": "Removing co-occurring code smells significantly reduces complexity while making cohesion and coupling worse, and God Class together with Long Method is the co-occurrence developers find hardest to refactor",
            "grade": "moderate",
            "boundary": "Eleven releases of three closed-source systems, plus the developers' own ranking of refactoring difficulty",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "Are Code Smell Co-occurrences Harmful to Internal Quality Attributes?: A Mixed-Method Study",
                    "url": "https://consensus.app/papers/details/9832c2a5cf0f5d2984f6fa6e166c0811/?utm_source=claude_desktop",
                    "authors": "J. Martins et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which came first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-42",
            "claim": "Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse",
            "grade": "moderate",
            "boundary": "Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What improves developer productivity at google? code quality",
                    "url": "https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop",
                    "authors": "Lan Cheng et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which carries more fault risk?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-49",
            "claim": "Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them",
            "grade": "moderate",
            "boundary": "Replicated across several mining studies, all detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does cloned code increase maintenance effort?",
                    "url": "https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 78,
                    "title": "On the association between code cloning and fault-proneness: An empirical investigation",
                    "url": "https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2017
                },
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                },
                {
                    "n": 81,
                    "title": "An empirical study of the fault-proneness of clone mutation and clone migration",
                    "url": "https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop",
                    "authors": "Shuai Xie et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which costs readers more?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-107",
            "claim": "Smells differ in the reading effort they impose: Data Class lowers cognitive effort while Long Method and Feature Envy raise it considerably, which matches which smells developers most often choose to refactor",
            "grade": "moderate",
            "boundary": "Eye-tracking study. It links a measured cost to an observed refactoring preference, which most smell studies do not",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Eyes on Code Smells: Analyzing Developers' Responses During Code Snippet Analysis",
                    "url": "https://consensus.app/papers/details/dae00610d8375e19a6ad9327e71e84b4/?utm_source=claude_desktop",
                    "authors": "Vinicius Martins et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which design was it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-22",
            "claim": "In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature",
            "grade": "moderate",
            "boundary": "Multiple case study, small n, one organisation",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "A multiple case study on the impact of pair programming on product quality",
                    "url": "https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop",
                    "authors": "H. Hulkko et al.",
                    "year": 2005
                }
            ]
        }
    ],
    "Which direction did the evidence show?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-42",
            "claim": "Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse",
            "grade": "moderate",
            "boundary": "Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "What improves developer productivity at google? code quality",
                    "url": "https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop",
                    "authors": "Lan Cheng et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-34",
            "claim": "Static quality metrics capture the quality improvement developers believe they have made",
            "grade": "folklore",
            "boundary": "Two independent studies mined commits where the developer stated the intended improvement; more often than not, cohesion, coupling, readability and complexity metrics did not register it. Some metrics do move on perfective changes, so the failure is per-attribute rather than total",
            "role": "distractor",
            "sources": [
                {
                    "n": 51,
                    "title": "Improving Code: The (Mis) Perception of Quality Metrics",
                    "url": "https://consensus.app/papers/details/eb48ccc57e5e5d9ba7dae4d292d27eaf/?utm_source=claude_desktop",
                    "authors": "Jevgenija Pantiuchina et al.",
                    "year": 2018
                },
                {
                    "n": 54,
                    "title": "Improving Source Code Readability: Theory and Practice",
                    "url": "https://consensus.app/papers/details/2cd491879e4a55d298b5f3fcd231c8ca/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which do developers rate higher?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-54",
            "claim": "Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments",
            "grade": "moderate",
            "boundary": "277 participants, mostly professional, plus one ethnographic study of 30",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Commenting source code: is it worth it for small programming tasks?",
                    "url": "https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop",
                    "authors": "Sebastian Nielebock et al.",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals",
                    "url": "https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop",
                    "authors": "Felice Salviulo et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which field is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-74",
            "claim": "Developers hold strong prior beliefs about what affects quality, form them primarily from personal experience rather than from research findings, and those beliefs do not necessarily match the evidence in the very project they are working on",
            "grade": "strong",
            "boundary": "Replicated across a Microsoft case study and two later studies over 300,000 changes in dozens of open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Belief & Evidence in Empirical Software Engineering",
                    "url": "https://consensus.app/papers/details/104791c922f6565db95cf8c38803ecf8/?utm_source=claude_desktop",
                    "authors": "Premkumar T. Devanbu et al.",
                    "year": 2016
                },
                {
                    "n": 113,
                    "title": "Assessing Practitioner Beliefs about Software Defect Prediction",
                    "url": "https://consensus.app/papers/details/bdae7100aa4351a18e8cb614882f5201/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2019
                },
                {
                    "n": 114,
                    "title": "Assessing practitioner beliefs about software engineering",
                    "url": "https://consensus.app/papers/details/818eaa5ba0a2583cb43c06fa46e1ef1b/?utm_source=claude_desktop",
                    "authors": "Shrikanth N. C. et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which four were they?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-73",
            "claim": "Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors",
            "grade": "moderate",
            "boundary": "Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Measuring Program Comprehension: A Large-Scale Field Study with Professionals",
                    "url": "https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop",
                    "authors": "Xin Xia et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which group rated them worse?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-94",
            "claim": "Developers recognise linguistic antipatterns as poor practice when shown them, at 69 percent of developers unfamiliar with the code and 51 percent of those maintaining it, and act on 10 percent of the cases they are told about",
            "grade": "moderate",
            "boundary": "Two studies with 30 external and 14 internal developers, plus reactions from open-source maintainers. The gap between recognising and acting is the finding",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Linguistic antipatterns: what they are and how developers perceive them",
                    "url": "https://consensus.app/papers/details/b695155a15375b7a9d236096a70e2b3d/?utm_source=claude_desktop",
                    "authors": "Venera Arnaoudova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which half gets followed?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-56",
            "claim": "Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones",
            "grade": "moderate",
            "boundary": "Java and Python only",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Do Comments follow Commenting Conventions? A Case Study in Java and Python",
                    "url": "https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop",
                    "authors": "Pooja Rani et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which is more fault-prone?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-110",
            "claim": "Polymorphism creates hidden class dependencies that predict fault-proneness independently of size, so it carries a design cost measurable separately from how much code there is",
            "grade": "moderate",
            "boundary": "One study defining measures for compile-time and run-time polymorphism in C++ and validating them against class fault-proneness. Language-specific",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "Polymorphism measures for early risk prediction",
                    "url": "https://consensus.app/papers/details/74701ef0fc3357639e936abb01aba73b/?utm_source=claude_desktop",
                    "authors": "S. Benlarbi et al.",
                    "year": 1999
                }
            ]
        }
    ],
    "Which kind induces faults most often?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which kind is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-104",
            "claim": "Large language models applied to refactoring improve some internal quality attributes while degrading others and inserting new smells, and developers still outperform them on context-sensitive refactorings",
            "grade": "moderate",
            "boundary": "30 open-source Java projects across five models, plus 48 developers producing 535 refactorings across three models. The second source has no citations yet. Long Parameter List refactoring produced both the largest improvement and the largest degradation, and inserted 65 new smell instances",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "An Empirical Study on the Code Refactoring Capability of Large Language Models",
                    "url": "https://consensus.app/papers/details/d89c2776f3f452cb81f3803c0a16fe4b/?utm_source=claude_desktop",
                    "authors": "Jonathan Cordeiro et al.",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Evaluating LLMs-Driven Java Code Refactoring from a Developer's Perspective",
                    "url": "https://consensus.app/papers/details/ae4c335040a650d8a9acb8d6dd03e024/?utm_source=claude_desktop",
                    "authors": "Javel Freitas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind lasts longer?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-98",
            "claim": "Most code smells that disappear from a codebase do so without any matching refactoring: about 82 percent of removed smells are dangling, extract method is the technique that fixes the most smell types, and design smells outlive implementation smells",
            "grade": "moderate",
            "boundary": "212,664 commits from 87 open-source Java projects, automated detection with manual review",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Mapping Code Smells and Refactorings Accurately: Insights from an Empirical Study",
                    "url": "https://consensus.app/papers/details/fb95653414e55414acaa3e17eb1e575d/?utm_source=claude_desktop",
                    "authors": "Gautam Shetty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind tops that list?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which kinds rarely do?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which levels were those?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-24",
            "claim": "Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity",
            "grade": "moderate",
            "boundary": "Association only, and both sides are tool-measured",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Relating Identifier Naming Flaws and Code Quality: An Empirical Study",
                    "url": "https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop",
                    "authors": "Simon Butler et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "Which measures predict fault-proneness best?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-27",
            "claim": "Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled",
            "grade": "strong",
            "boundary": "Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "A Validation of Object-Oriented Design Metrics as Quality Indicators",
                    "url": "https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop",
                    "authors": "V. Basili et al.",
                    "year": 1995
                },
                {
                    "n": 36,
                    "title": "A comprehensive empirical validation of design measures for object-oriented systems",
                    "url": "https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 1998
                },
                {
                    "n": 37,
                    "title": "A Validation of Object-oriented Metrics",
                    "url": "https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop",
                    "authors": "K. Emam et al.",
                    "year": 1999
                },
                {
                    "n": 38,
                    "title": "A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction",
                    "url": "https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop",
                    "authors": "Bassey Isong et al.",
                    "year": 2013
                },
                {
                    "n": 61,
                    "title": "Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review",
                    "url": "https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop",
                    "authors": "Ronald Jabangwe et al.",
                    "year": 2014
                }
            ]
        },
        {
            "area": "code_quality",
            "claimId": "code_quality-40",
            "claim": "Cognitive Complexity measures code understandability better than traditional size and control-flow metrics",
            "grade": "folklore",
            "boundary": "Introduced in 2018 for exactly this purpose and tested twice by the same group: models using it perform extremely close to models without it. [56] separately found the SonarSource measure deviates considerably from measured programmer cognitive load",
            "role": "distractor",
            "sources": [
                {
                    "n": 56,
                    "title": "On the accuracy of code complexity metrics: A neuroscience-based guideline for improvement",
                    "url": "https://consensus.app/papers/details/084bbd86690e5e63a8391b7551ced036/?utm_source=claude_desktop",
                    "authors": "Gao Hao et al.",
                    "year": 2023
                },
                {
                    "n": 66,
                    "title": "An empirical evaluation of the \"Cognitive Complexity\" measure as a predictor of code understandability",
                    "url": "https://consensus.app/papers/details/70aafd5de61e5e9fbca964b896d9f591/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2022
                },
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which methods were used?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-46",
            "claim": "Legacy modernization outcomes turn on human, process and organisational factors alongside technical ones, and a purely technical programme is the common failure shape",
            "grade": "moderate",
            "boundary": "Qualitative, 19 informants, public sector only",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Qualitative Study of Legacy Systems Modernisation for Citizen-Centric Digital Government",
                    "url": "https://consensus.app/papers/details/814d50d4f35f5db1bcec788f0b52dfc1/?utm_source=claude_desktop",
                    "authors": "Humairath Abu Bakar et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which names matter most?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-68",
            "claim": "Parameter names matter more to comprehension than local variable names, and a poor or misleading name erases the benefit that a meaningful one is supposed to carry",
            "grade": "moderate",
            "boundary": "Nine professional developers over six methods, so small. The null results came from bad names already present in the production code studied, which is the finding rather than a flaw",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Effects of Variable Names on Comprehension: An Empirical Study",
                    "url": "https://consensus.app/papers/details/25ac9c4a967b5341bc3d9364e2bd3199/?utm_source=claude_desktop",
                    "authors": "Eran Avidan et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which of the three predicts defects?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-02",
            "claim": "Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density",
            "grade": "strong",
            "boundary": "Observational, so association not causation; open-source projects (Qt, VTK, ITK)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                },
                {
                    "n": 3,
                    "title": "The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which one did not?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-32",
            "claim": "Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding",
            "grade": "moderate",
            "boundary": "Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "An eye tracking study assessing source code readability rules for program comprehension",
                    "url": "https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop",
                    "authors": "Kang-il Park et al.",
                    "year": 2024
                },
                {
                    "n": 44,
                    "title": "An Empirical Study Assessing Source Code Readability in Comprehension",
                    "url": "https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop",
                    "authors": "John Johnson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which one is named?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-17",
            "claim": "Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do",
            "grade": "moderate",
            "boundary": "Single mining study, detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "When Does a Refactoring Induce Bugs? An Empirical Study",
                    "url": "https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop",
                    "authors": "G. Bavota et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "Which one is that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-98",
            "claim": "Most code smells that disappear from a codebase do so without any matching refactoring: about 82 percent of removed smells are dangling, extract method is the technique that fixes the most smell types, and design smells outlive implementation smells",
            "grade": "moderate",
            "boundary": "212,664 commits from 87 open-source Java projects, automated detection with manual review",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Mapping Code Smells and Refactorings Accurately: Insights from an Empirical Study",
                    "url": "https://consensus.app/papers/details/fb95653414e55414acaa3e17eb1e575d/?utm_source=claude_desktop",
                    "authors": "Gautam Shetty et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one was tested?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-58",
            "claim": "Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments",
            "grade": "moderate",
            "boundary": "Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance",
                    "url": "https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop",
                    "authors": "L. Prechelt et al.",
                    "year": 2002
                },
                {
                    "n": 91,
                    "title": "Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility",
                    "url": "https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop",
                    "authors": "G. Scanniello et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which one was that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-95",
            "claim": "The harm attributed to God and Brain Classes largely disappears once the effect is normalised for size: they change more often and carry more defects in absolute terms, and fewer of both per line than ordinary classes",
            "grade": "moderate",
            "boundary": "Seven to ten years of history from three open-source systems. It rests on the assumption that these classes carry as much functionality per line as others, which the study states rather than proves",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Are all code smells harmful? A study of God Classes and Brain Classes in the evolution of three open source systems",
                    "url": "https://consensus.app/papers/details/abc7b0f37fde5156a93f662d15539d59/?utm_source=claude_desktop",
                    "authors": "Steffen M. Olbrich et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which ones deserve priority?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-101",
            "claim": "Architectural debt mostly charges a stable interest rate, with maintenance cost fitting a linear model, but 12 to 27 percent of debts in some projects fit an exponential model instead, and a small number of compound debts account for a large share of all maintenance cost",
            "grade": "moderate",
            "boundary": "18 real-world projects. The exponential minority is what makes prioritisation worth doing, and the models predicted next-release cost for 82 to 100 percent of debts",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which outcome was that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-64",
            "claim": "Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures",
            "grade": "moderate",
            "boundary": "Maintenance releases of one large Java system; the authors describe the results as preliminary",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Dynamic coupling measurement for object-oriented software",
                    "url": "https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2004
                }
            ]
        }
    ],
    "Which pair earns its place?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-66",
            "claim": "Class size and import direct coupling predict class maintainability; inheritance, cohesion and indirect or export coupling do not",
            "grade": "moderate",
            "boundary": "Two studies over three open-source systems and one medium-sized system's maintenance history. Consistent with -27",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Predicting maintainability with object-oriented metrics -an empirical comparison",
                    "url": "https://consensus.app/papers/details/c38c7e57f2fc5fd296fe4b336bced758/?utm_source=claude_desktop",
                    "authors": "Melis Dagpinar et al.",
                    "year": 2003
                },
                {
                    "n": 102,
                    "title": "Object-oriented class maintainability prediction using internal quality attributes",
                    "url": "https://consensus.app/papers/details/bb656e2a113b5fb9bee662b94d2d1976/?utm_source=claude_desktop",
                    "authors": "J. Dallal",
                    "year": 2013
                }
            ]
        }
    ],
    "Which property do they chase?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-82",
            "claim": "Asked to bring examples of good and bad code, developers name readability and structure most often as the defining properties and comprehensibility as the property they are ultimately after; the properties they rely on most are the ones that lack clear definitions and measures",
            "grade": "moderate",
            "boundary": "34 semi-structured interviews with professionals, teachers and students in Europe and the US. Extends -35 from what quality is to which properties developers reach for",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which review property most predicts that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-02",
            "claim": "Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density",
            "grade": "strong",
            "boundary": "Observational, so association not causation; open-source projects (Qt, VTK, ITK)",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                },
                {
                    "n": 3,
                    "title": "The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects",
                    "url": "https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which shape carries most risk?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-50",
            "claim": "Up to 10 percent of code clones carry a replicated bug, and about 55 percent of all the bugs experienced by clones were replicated through cloning",
            "grade": "moderate",
            "boundary": "Six systems in C and Java over thousands of revisions",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which smell does that create?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-97",
            "claim": "Refactoring as practised rarely removes code smells and frequently creates them: of 16,566 refactorings, 9.7 percent removed a smell while 33.3 percent introduced one, and more than 95 percent of the induced smells were never removed",
            "grade": "moderate",
            "boundary": "Longitudinal study of 23 projects across ten refactoring types. Around 30 percent of Move Method and Pull Up Method refactorings induced a God Class, and Extract Superclass created Speculative Generality in 68 percent of cases",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Understanding the impact of refactoring on smells: a longitudinal study of 23 software projects",
                    "url": "https://consensus.app/papers/details/622e0fd85f2d59038ef372b6d97a5499/?utm_source=claude_desktop",
                    "authors": "Diego Cedrim et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which smell should you pick?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-107",
            "claim": "Smells differ in the reading effort they impose: Data Class lowers cognitive effort while Long Method and Feature Envy raise it considerably, which matches which smells developers most often choose to refactor",
            "grade": "moderate",
            "boundary": "Eye-tracking study. It links a measured cost to an observed refactoring preference, which most smell studies do not",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Eyes on Code Smells: Analyzing Developers' Responses During Code Snippet Analysis",
                    "url": "https://consensus.app/papers/details/dae00610d8375e19a6ad9327e71e84b4/?utm_source=claude_desktop",
                    "authors": "Vinicius Martins et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which source ranked lowest for practitioners?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which source ranked lowest?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-35",
            "claim": "There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often",
            "grade": "strong",
            "boundary": "Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                },
                {
                    "n": 52,
                    "title": "\"I know it when I see it\" Perceptions of Code Quality: ITiCSE '17 Working Group Report",
                    "url": "https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2018
                },
                {
                    "n": 53,
                    "title": "How have views on Software Quality differed over time? Research and practice viewpoints",
                    "url": "https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop",
                    "authors": "Ifeanyi G. Ndukwe et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which subset qualifies?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-94",
            "claim": "Developers recognise linguistic antipatterns as poor practice when shown them, at 69 percent of developers unfamiliar with the code and 51 percent of those maintaining it, and act on 10 percent of the cases they are told about",
            "grade": "moderate",
            "boundary": "Two studies with 30 external and 14 internal developers, plus reactions from open-source maintainers. The gap between recognising and acting is the finding",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Linguistic antipatterns: what they are and how developers perceive them",
                    "url": "https://consensus.app/papers/details/b695155a15375b7a9d236096a70e2b3d/?utm_source=claude_desktop",
                    "authors": "Venera Arnaoudova et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which two properties?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-07",
            "claim": "The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself",
            "grade": "moderate",
            "boundary": "One dissection study and one experiment family, same research group",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which two were they?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-25",
            "claim": "Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers",
            "grade": "moderate",
            "boundary": "Single large controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "The impact of identifier style on effort and comprehension",
                    "url": "https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop",
                    "authors": "D. Binkley et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which type links most strongly to faults?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-11",
            "claim": "The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes",
            "grade": "strong",
            "boundary": "Holds across a large study and a systematic review",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation",
                    "url": "https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes",
                    "url": "https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop",
                    "authors": "Amandeep Kaur",
                    "year": 2019
                }
            ]
        }
    ],
    "Which types come first?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-49",
            "claim": "Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them",
            "grade": "moderate",
            "boundary": "Replicated across several mining studies, all detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Does cloned code increase maintenance effort?",
                    "url": "https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop",
                    "authors": "Manishankar Mondal et al.",
                    "year": 2017
                },
                {
                    "n": 78,
                    "title": "On the association between code cloning and fault-proneness: An empirical investigation",
                    "url": "https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop",
                    "authors": "Mahmoud O. Elish",
                    "year": 2017
                },
                {
                    "n": 79,
                    "title": "Bug Replication in Code Clones: An Empirical Study",
                    "url": "https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop",
                    "authors": "Judith F. Islam et al.",
                    "year": 2016
                },
                {
                    "n": 81,
                    "title": "An empirical study of the fault-proneness of clone mutation and clone migration",
                    "url": "https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop",
                    "authors": "Shuai Xie et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Which windows were those?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-18",
            "claim": "Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes",
            "grade": "moderate",
            "boundary": "One commercial C# system; selection effect not ruled out, since developers choose what to refactor",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "The effect of refactoring on change and fault-proneness in commercial C# software",
                    "url": "https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop",
                    "authors": "Matt Gatrell et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Who benefits most from them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-36",
            "claim": "Applying object-oriented quality design guidelines improves the maintainability of designs",
            "grade": "moderate",
            "boundary": "Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs",
                    "url": "https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop",
                    "authors": "L. Briand et al.",
                    "year": 2001
                }
            ]
        }
    ],
    "Who confirmed they were real?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-108",
            "claim": "Some smells are defined by how code changes over time rather than by how it is structured, so snapshot analysis cannot find them: history-based detection finds Divergent Change, Shotgun Surgery, Parallel Inheritance, Blob and Feature Envy that code analysis misses, and developers recognised more than 75 percent of those instances as real problems",
            "grade": "moderate",
            "boundary": "Two studies over 20 and 8 open-source projects, with precision of 72 to 86 percent, validated against 12 developers of four projects",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Mining Version Histories for Detecting Code Smells",
                    "url": "https://consensus.app/papers/details/12abdd8cd229563ab9b589f45b5e6b14/?utm_source=claude_desktop",
                    "authors": "Fabio Palomba et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Who did it actually help?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-58",
            "claim": "Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments",
            "grade": "moderate",
            "boundary": "Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance",
                    "url": "https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop",
                    "authors": "L. Prechelt et al.",
                    "year": 2002
                },
                {
                    "n": 91,
                    "title": "Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility",
                    "url": "https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop",
                    "authors": "G. Scanniello et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Who did they not help?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-93",
            "claim": "Longer descriptive compound identifier names help developers find a semantic defect about 14 percent faster than short names, and the advantage disappears when the task is finding a syntax error",
            "grade": "moderate",
            "boundary": "88 Java developers in a web-based study. The effect appeared for more experienced developers and not for less experienced ones, which is the reverse of the casing effect in -25",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Descriptive Compound Identifier Names Improve Source Code Comprehension",
                    "url": "https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop",
                    "authors": "Andrea Schankin et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Who does the choice measurably affect?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-25",
            "claim": "Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers",
            "grade": "moderate",
            "boundary": "Single large controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "The impact of identifier style on effort and comprehension",
                    "url": "https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop",
                    "authors": "D. Binkley et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Who evaluated those approaches?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-45",
            "claim": "Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method",
            "grade": "moderate",
            "boundary": "Systematic mapping of 43 studies plus an evaluation by industry practitioners",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture",
                    "url": "https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop",
                    "authors": "Lucas Fernando Fávero et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who performed the tasks?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-41",
            "claim": "Structural code measures alone cannot predict code understandability to a useful accuracy",
            "grade": "moderate",
            "boundary": "One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "An empirical study on software understandability and its dependence on code characteristics",
                    "url": "https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop",
                    "authors": "L. Lavazza et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Who spends more time reading?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-73",
            "claim": "Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors",
            "grade": "moderate",
            "boundary": "Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Measuring Program Comprehension: A Large-Scale Field Study with Professionals",
                    "url": "https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop",
                    "authors": "Xin Xia et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Who took part?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-09",
            "claim": "The task being developed determines external quality in TDD experiments more than the development approach does",
            "grade": "moderate",
            "boundary": "Experiment family with student and professional subjects",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Whose reading does it change?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-25",
            "claim": "Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers",
            "grade": "moderate",
            "boundary": "Single large controlled experiment",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "The impact of identifier style on effort and comprehension",
                    "url": "https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop",
                    "authors": "D. Binkley et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Whose view did it contradict?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-79",
            "claim": "Testability smells do not correlate with test smells at class granularity or with test-suite size, and no causal relationship to bugs was found, which contradicts what the developers surveyed about the same catalogue believed",
            "grade": "moderate",
            "boundary": "1,115 Java repositories and about 46 million lines, all smells tool-detected",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Investigating developers' perception on software testability and its effects",
                    "url": "https://consensus.app/papers/details/1c2e1f00f40c52d2a254b87d0bfa46e4/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why aggregate them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-101",
            "claim": "Architectural debt mostly charges a stable interest rate, with maintenance cost fitting a linear model, but 12 to 27 percent of debts in some projects fit an exponential model instead, and a small number of compound debts account for a large share of all maintenance cost",
            "grade": "moderate",
            "boundary": "18 real-world projects. The exponential minority is what makes prioritisation worth doing, and the models predicted next-release cost for 82 to 100 percent of debts",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why ask for examples?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-82",
            "claim": "Asked to bring examples of good and bad code, developers name readability and structure most often as the defining properties and comprehensibility as the property they are ultimately after; the properties they rely on most are the ones that lack clear definitions and measures",
            "grade": "moderate",
            "boundary": "34 semi-structured interviews with professionals, teachers and students in Europe and the US. Extends -35 from what quality is to which properties developers reach for",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Developers talking about code quality",
                    "url": "https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop",
                    "authors": "J. Börstler et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why does it miss it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-70",
            "claim": "Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory",
            "grade": "moderate",
            "boundary": "Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Personalized Code Readability Assessment: Are We There Yet?",
                    "url": "https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop",
                    "authors": "Antonio Vitale et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "A Model to Detect Readability Improvements in Incremental Changes",
                    "url": "https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop",
                    "authors": "Devjeet Roy et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Why does that matter?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-48",
            "claim": "The cost of duplication is carried by inconsistent change rather than by duplication itself: inconsistent changes to clones are very frequent, and a significant number of faults trace to them",
            "grade": "moderate",
            "boundary": "One large case study over commercial and open-source systems; detector-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Do code clones matter?",
                    "url": "https://consensus.app/papers/details/ee2445cef8d15e40b14dc23b54a17823/?utm_source=claude_desktop",
                    "authors": "Elmar Jürgens et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "Why does the minority matter?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-101",
            "claim": "Architectural debt mostly charges a stable interest rate, with maintenance cost fitting a linear model, but 12 to 27 percent of debts in some projects fit an exponential model instead, and a small number of compound debts account for a large share of all maintenance cost",
            "grade": "moderate",
            "boundary": "18 real-world projects. The exponential minority is what makes prioritisation worth doing, and the models predicted next-release cost for 82 to 100 percent of debts",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts",
                    "url": "https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop",
                    "authors": "Lu Xiao et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why has nobody done it?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-61",
            "claim": "Developers' own modular structures beat arbitrary ones on cohesion and coupling and still leave about 25 percent improvement available, but taking that improvement requires changing more than 57 percent of the structure, which developers avoid",
            "grade": "moderate",
            "boundary": "233 sequential releases of ten systems; the largest longitudinal study of its kind",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "An Empirical Study of Cohesion and Coupling: Balancing Optimization and Disruption",
                    "url": "https://consensus.app/papers/details/0bdf82bcbbab530999fd617fd348621d/?utm_source=claude_desktop",
                    "authors": "M. Paixão et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why is that wrong?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-58",
            "claim": "Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments",
            "grade": "moderate",
            "boundary": "Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance",
                    "url": "https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop",
                    "authors": "L. Prechelt et al.",
                    "year": 2002
                },
                {
                    "n": 91,
                    "title": "Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility",
                    "url": "https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop",
                    "authors": "G. Scanniello et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Why match them?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-08",
            "claim": "Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant",
            "grade": "moderate",
            "boundary": "Same evidence base as -07",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?",
                    "url": "https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop",
                    "authors": "D. Fucci et al.",
                    "year": 2016
                },
                {
                    "n": 12,
                    "title": "A family of experiments on test-driven development",
                    "url": "https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop",
                    "authors": "Adrián Santos et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Why was that?": [
        {
            "area": "code_quality",
            "claimId": "code_quality-64",
            "claim": "Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures",
            "grade": "moderate",
            "boundary": "Maintenance releases of one large Java system; the authors describe the results as preliminary",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Dynamic coupling measurement for object-oriented software",
                    "url": "https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop",
                    "authors": "E. Arisholm et al.",
                    "year": 2004
                }
            ]
        }
    ],
};
