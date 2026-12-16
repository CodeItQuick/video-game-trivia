// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: devops

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "For a fifth of the effort, what share?": [
        {
            "area": "devops",
            "claimId": "devops-57",
            "claim": "A change-risk model finds about 35% of all defect-inducing changes for 20% of the effort it would take to inspect every change",
            "grade": "moderate",
            "boundary": "The effort-aware evaluation of just-in-time quality assurance across eleven projects [89]. It is a claim about where to spend review attention, not about catching everything, and the remaining 65% is the accepted cost",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "distractor",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How common is that omission?": [
        {
            "area": "devops",
            "claimId": "devops-46",
            "claim": "Orchestration manifests carry security misconfigurations at scale: 1,051 found across 2,039 open-source Kubernetes manifests in 11 categories, including absent resource limits and absent security contexts",
            "grade": "strong",
            "boundary": "92 open-source repositories, with a static analyser built for the study [79]. Practitioners agreed to fix 60% of the ten misconfigurations reported to them, which is the corroboration that these are real rather than stylistic",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Security Misconfigurations in Open Source Kubernetes Manifests: An Empirical Study",
                    "url": "https://consensus.app/papers/details/427cd35e1f5a54d5a19b7c7367a0f9d0/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How common is that resolution?": [
        {
            "area": "devops",
            "claimId": "devops-86",
            "claim": "Higher-order conflicts, meaning those that break the build or fail a test rather than overlapping textually, are harder to detect and resolve, and the available tools address mainly the textual kind",
            "grade": "moderate",
            "boundary": "208 open-source repositories, with 538 conflicts and their resolutions inspected by hand [116]. Developers resolved 64% of true textual conflicts by keeping one branch's edits complete, and resolved most higher-order conflicts by applying a similar edit at several program locations. A clean merge is not a correct merge, and that gap is what the tooling does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Characterization Study of Merge Conflicts in Java Projects",
                    "url": "https://consensus.app/papers/details/aa9480600d925ce4a8291d96ab236ed9/?utm_source=claude_desktop",
                    "authors": "Bowen Shen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How do experts treat that list?": [
        {
            "area": "devops",
            "claimId": "devops-43",
            "claim": "Experts prioritise a small fraction of the catalogued container smells over the rest, and name additional bad practices that no existing catalogue holds",
            "grade": "moderate",
            "boundary": "94 responses covering 17 smells representative of 24, from developers whose Dockerfile change history was mined first [76]. The output is a ranked catalogue with 26 further smells. It bounds every prevalence study above: a smell count treats all smells as equal and practitioners do not",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Not all Dockerfile Smells are the Same: An Empirical Evaluation of Hadolint Writing Practices by Experts",
                    "url": "https://consensus.app/papers/details/937b2c4f62b95586aba5b3cfc2b17e6b/?utm_source=claude_desktop",
                    "authors": "Giovanni Rosa et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does that compare with ordinary code?": [
        {
            "area": "devops",
            "claimId": "devops-35",
            "claim": "Developers disagree about whether an infrastructure smell is present far more than they disagree about smells in ordinary code: 46.3% of infrastructure smell incidences drew a dissenting vote among three inspectors, against 1.6% for traditional source code",
            "grade": "moderate",
            "boundary": "Re-analysis of the oracle dataset behind a state-of-the-art detector [68]. Admins-by-default, empty passwords and hard-coded secrets are the categories raters read most differently. The consequence is methodological: majority voting does not represent the range of interpretation, so a detector benchmarked against it inherits the ambiguity",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Do Experts Agree About Smelly Infrastructure?",
                    "url": "https://consensus.app/papers/details/5c17eaea845253ff8d88b8e97a312148/?utm_source=claude_desktop",
                    "authors": "Sogol Masoumzadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How far behind is the research?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "How is that usually resolved?": [
        {
            "area": "devops",
            "claimId": "devops-90",
            "claim": "Most merge conflicts are resolved in the simplest possible way: 99% of method-level conflicts were resolved by adopting one method directly, and 44% were caused by concurrent changes to the same position in a method",
            "grade": "moderate",
            "boundary": "10 open-source Java projects, 779 method-level conflicts [120]. Deleting a method caused 48% and renaming one caused 8%. Bounded to method granularity and to Java, where the unit of conflict is well defined",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we resolve conflict: an empirical study of method-level conflict resolution",
                    "url": "https://consensus.app/papers/details/5ed5ba892ecb514da01551958afd984b/?utm_source=claude_desktop",
                    "authors": "Ryohei Yuzuki et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How long do those typically survive?": [
        {
            "area": "devops",
            "claimId": "devops-31",
            "claim": "Security smells are prevalent in infrastructure code and long-lived: 21,201 occurrences across 15,232 scripts, including 1,326 hard-coded passwords, with a hard-coded secret persisting as long as 98 months and a median of 20 months",
            "grade": "strong",
            "boundary": "Qualitative analysis of 1,726 scripts to derive the seven smells, then a static analyser over 15,232 scripts from 293 repositories [64]. 148 of 212 reported occurrences were accepted for fixing by the development teams, so this is not a tool artefact. Replicated on two further languages by devops-32",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How many problems does it hold?": [
        {
            "area": "devops",
            "claimId": "devops-80",
            "claim": "The whole body of build optimisation research divides into exactly two problems, long build durations and build failures, and the most recent work adds a third category of flaky build failures caused by environmental issues rather than by code",
            "grade": "moderate",
            "boundary": "A systematic review of 97 studies published between 2006 and 2024, which also identifies eight publicly available datasets [111]. A claim about what the literature covers rather than about what a team should do, in the shape of devops-11",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Build Optimization: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/e1ade9c1fe575999a313d427517ea2fe/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many studies trace that?": [
        {
            "area": "devops",
            "claimId": "devops-100",
            "claim": "Developer experience research does not trace its own outcomes: of 160 empirical studies only 39 follow a full chain from an intervention through a software outcome to a business measure, and quality measures are affected more often than productivity ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of studies published between 2006 and 2024, identifying 146 unique interventions [128]. That quality is affected more often than productivity runs against the usual emphasis, and cognitive load and motivation remain the least explored intervention types",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Designing with Dev-X: A systematic mapping of Developer Experience interventions and their business impact",
                    "url": "https://consensus.app/papers/details/050151361a035841b5aaf228b4400fcf/?utm_source=claude_desktop",
                    "authors": "A. Qayum et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many trace the whole chain?": [
        {
            "area": "devops",
            "claimId": "devops-100",
            "claim": "Developer experience research does not trace its own outcomes: of 160 empirical studies only 39 follow a full chain from an intervention through a software outcome to a business measure, and quality measures are affected more often than productivity ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of studies published between 2006 and 2024, identifying 146 unique interventions [128]. That quality is affected more often than productivity runs against the usual emphasis, and cognitive load and motivation remain the least explored intervention types",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Designing with Dev-X: A systematic mapping of Developer Experience interventions and their business impact",
                    "url": "https://consensus.app/papers/details/050151361a035841b5aaf228b4400fcf/?utm_source=claude_desktop",
                    "authors": "A. Qayum et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much better is it?": [
        {
            "area": "devops",
            "claimId": "devops-58",
            "claim": "Developers and teams each hold their own criteria for what makes a change risky, and a model fitted per developer beats a random model by 87% against 37% for a team model",
            "grade": "moderate",
            "boundary": "A year-long study with more than 450 developers across more than 60 teams in one large enterprise [90]. Also finds that when a change has many related changes, developers become measurably less reliable at marking it risky. Bounded to a single organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "An industrial study on the risk of software changes",
                    "url": "https://consensus.app/papers/details/4b94bf530b255a84b7f9353ffe39b0a6/?utm_source=claude_desktop",
                    "authors": "Emad Shihab et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "How much do they cover?": [
        {
            "area": "devops",
            "claimId": "devops-47",
            "claim": "Orchestration configuration defects include categories no previously studied system exhibited, and the available static analysis tools miss more than half of them: 719 defects in 15 categories across 2,260 scripts, 7 categories new, and 8 publicly available tools detect only 8 of the 15",
            "grade": "moderate",
            "boundary": "Qualitative analysis over open-source repositories, with a purpose-built linter finding 26 previously unknown defects of which 19 were fixed by practitioners [80]. Precision and recall are highest for defects about data fields, which is where the tooling is strongest and the risk is lowest",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Configuration Defects in Kubernetes",
                    "url": "https://consensus.app/papers/details/830bd590638c5d6aa3fe3ed0e438cef2/?utm_source=claude_desktop",
                    "authors": "Yue Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often do raters disagree?": [
        {
            "area": "devops",
            "claimId": "devops-35",
            "claim": "Developers disagree about whether an infrastructure smell is present far more than they disagree about smells in ordinary code: 46.3% of infrastructure smell incidences drew a dissenting vote among three inspectors, against 1.6% for traditional source code",
            "grade": "moderate",
            "boundary": "Re-analysis of the oracle dataset behind a state-of-the-art detector [68]. Admins-by-default, empty passwords and hard-coded secrets are the categories raters read most differently. The consequence is methodological: majority voting does not represent the range of interpretation, so a detector benchmarked against it inherits the ambiguity",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Do Experts Agree About Smelly Infrastructure?",
                    "url": "https://consensus.app/papers/details/5c17eaea845253ff8d88b8e97a312148/?utm_source=claude_desktop",
                    "authors": "Sogol Masoumzadeh et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often does that happen?": [
        {
            "area": "devops",
            "claimId": "devops-45",
            "claim": "Misconfiguration is a dominant cause of system failure, and a large majority of it is mistakes in parameter values: 70.0% to 85.5% across 546 real cases, with 21.7% to 57.3% of misconfigurations involving configuration external to the system being examined",
            "grade": "strong",
            "boundary": "309 cases from a commercial storage system deployed at thousands of customers plus 237 from CentOS, MySQL, Apache and OpenLDAP [78]. The external-configuration figure is the one practitioners underestimate: over half of misconfigurations in some systems are not in the system at all. 38.1% to 53.7% of parameter mistakes violate a format or rule and could be caught automatically",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "An empirical study on configuration errors in commercial and open source systems",
                    "url": "https://consensus.app/papers/details/97ba38a7f7e058db97f4ecc805114236/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "How often does that occur?": [
        {
            "area": "devops",
            "claimId": "devops-31",
            "claim": "Security smells are prevalent in infrastructure code and long-lived: 21,201 occurrences across 15,232 scripts, including 1,326 hard-coded passwords, with a hard-coded secret persisting as long as 98 months and a median of 20 months",
            "grade": "strong",
            "boundary": "Qualitative analysis of 1,726 scripts to derive the seven smells, then a static analyser over 15,232 scripts from 293 repositories [64]. 148 of 212 reported occurrences were accepted for fixing by the development teams, so this is not a tool artefact. Replicated on two further languages by devops-32",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How usual is that delay?": [
        {
            "area": "devops",
            "claimId": "devops-70",
            "claim": "Running a continuous integration service is not the same as practising continuous integration: 60% of projects using one commit infrequently, and 85% have at least one broken build left unfixed for more than four days",
            "grade": "moderate",
            "boundary": "1,270 open-source projects using the most widely adopted CI service [102]. The smallest projects, under a thousand lines, take the longest to fix a broken build, which is the opposite of what project size would predict. Most builds did run inside the ten-minute rule of thumb, so the unhealthy practice is not slowness",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Continuous Integration Theater",
                    "url": "https://consensus.app/papers/details/2dfb45589633500db144da3ba6f14283/?utm_source=claude_desktop",
                    "authors": "Wagner Felidré et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How usual is that outcome?": [
        {
            "area": "devops",
            "claimId": "devops-40",
            "claim": "A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible",
            "grade": "moderate",
            "boundary": "A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "It's Not Just Timestamps: A Study on Docker Reproducibility",
                    "url": "https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop",
                    "authors": "Oreofe Solarin",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "How widespread is that?": [
        {
            "area": "devops",
            "claimId": "devops-64",
            "claim": "Continuous experimentation is practised on intuition rather than on statistics: many organisations run canary releases, gradual rollouts and dark launches without clear guidelines or robust statistics, and the main enabler is an architecture of independently deployable services",
            "grade": "moderate",
            "boundary": "31 interviews with developers and release engineers plus a survey with 187 complete responses [95]. It also finds that experiments require extensive monitoring, which pushes organisations into developer on-call policies and changes the skill set expected of a developer. This is the strongest measured evidence this category has about progressive delivery as actually practised",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "We're doing it live: A multi-method empirical study on continuous experimentation",
                    "url": "https://consensus.app/papers/details/990ad3a4a6cf5920a5908e9b69a23b3e/?utm_source=claude_desktop",
                    "authors": "Gerald Schermann et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What accumulates instead?": [
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What actually correlates with outcomes?": [
        {
            "area": "devops",
            "claimId": "devops-78",
            "claim": "What correlates with outcomes is the continuous integration sub-practices a team upholds rather than the presence of the service: build activity and commit activity correlate with merged pull requests, and build activity, build health and time to fix broken builds correlate with the number of bug-related issues",
            "grade": "moderate",
            "boundary": "90 open-source projects tracked over two years with regression models, plus a qualitative document analysis [109]. Most earlier work measured adopting a CI service and not the sub-practices, which is why this claim and devops-70 belong together",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Investigating the Impact of Continuous Integration Practices on the Productivity and Quality of Open-Source Projects",
                    "url": "https://consensus.app/papers/details/4aad16d49ee15e7fb3a601733326d689/?utm_source=claude_desktop",
                    "authors": "Jadson Santos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What actually happened?": [
        {
            "area": "devops",
            "claimId": "devops-52",
            "claim": "Rapid releases narrow the test scope rather than shrinking testing: deeper investigation of the highest-risk features and regressions, more continuous testing and smaller spikes before a release, at the cost of test-suite diversity, a harder-to-sustain testing community and more deadline-oriented testing",
            "grade": "moderate",
            "boundary": "312,502 execution runs of 1,547 mostly manual system-level Firefox test cases from 2006 to 2012, across five traditional and nine rapid major releases, triangulated with a Mozilla QA engineer, plus a semi-systematic review of 24 papers [84]. That review also records that empirical studies of the claimed advantages of rapid releases are scarce, which bounds this whole category",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "On rapid releases and software testing: a case study and a semi-systematic literature review",
                    "url": "https://consensus.app/papers/details/ccaa00433623564ab077c7571b553da9/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What actually shortens it?": [
        {
            "area": "devops",
            "claimId": "devops-87",
            "claim": "What lengthens a conflict resolution is the merge scenario rather than the conflict: the size of the merge in chunks and lines, the developers involved and the complexity of the code correlate with resolution time more strongly than the size of the conflict itself",
            "grade": "moderate",
            "boundary": "66 projects, roughly 81,000 merge scenarios, 2 million files and over 10 million chunks, cross-validated with a survey of 140 developers from the same projects [117]. Committing in small chunks makes resolution faster with everything else held constant. The dependencies between conflicting and non-conflicting code are named as a main driver",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Challenges of Resolving Merge Conflicts: A Mining and Survey Study",
                    "url": "https://consensus.app/papers/details/f1314bcd9916562ca8d48bd4d2534287/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What appears alongside the improvement?": [
        {
            "area": "devops",
            "claimId": "devops-30",
            "claim": "Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement",
            "grade": "moderate",
            "boundary": "Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation",
                    "url": "https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop",
                    "authors": "Callum Peacock et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What are its two problems?": [
        {
            "area": "devops",
            "claimId": "devops-69",
            "claim": "Build failure patterns in industry and in open source are partly shared and partly unrelated: a taxonomy over 34,182 failing builds finds some clusters common to both, such as few compilation failures against frequent testing failures, and others that appear in only one",
            "grade": "moderate",
            "boundary": "349 Java open-source projects against 418 projects at one financial organisation [101]. It is the first comparison of its kind, so the differences it reports are between one industrial setting and open source rather than between industry and open source in general",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Tale of CI Build Failures: An Open Source and a Financial Organization Perspective",
                    "url": "https://consensus.app/papers/details/bb5220430c9b5bbdadb5949842e9b6f0/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What are they accumulating?": [
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What are they compensating for?": [
        {
            "area": "devops",
            "claimId": "devops-72",
            "claim": "A build marked successful is not proof the work was done: 11% of successful jobs are rerun, 35% of those reruns happen more than 24 hours later, and silently failing jobs that report success while skipping part of their tasks are a documented category",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects, modelled over 32 variables, plus analysis of 92 public issues yielding 11 categories of silent failure [103]. The most frequent are artifact operation errors, caching errors and ignored exit codes. Bounded to one industrial setting, and the rerun rate is a proxy for the silent failure rather than a direct count of it",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What are they coupled to most?": [
        {
            "area": "devops",
            "claimId": "devops-28",
            "claim": "Infrastructure code files are large, churn frequently, and are coupled most tightly to the test files of the same project",
            "grade": "moderate",
            "boundary": "Version-control analysis of 265 OpenStack projects [58]. The coupling to tests is the part practitioners least expect: changing the test framework often forces an infrastructure change in the same commit. Bounded to Puppet and Chef in one large open-source ecosystem",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Co-evolution of Infrastructure and Source Code - An Empirical Study",
                    "url": "https://consensus.app/papers/details/7f0bdc08b3505f209ceab7006b28c7b8/?utm_source=claude_desktop",
                    "authors": "Yujuan Jiang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What are they most coupled to?": [
        {
            "area": "devops",
            "claimId": "devops-28",
            "claim": "Infrastructure code files are large, churn frequently, and are coupled most tightly to the test files of the same project",
            "grade": "moderate",
            "boundary": "Version-control analysis of 265 OpenStack projects [58]. The coupling to tests is the part practitioners least expect: changing the test framework often forces an infrastructure change in the same commit. Bounded to Puppet and Chef in one large open-source ecosystem",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Co-evolution of Infrastructure and Source Code - An Empirical Study",
                    "url": "https://consensus.app/papers/details/7f0bdc08b3505f209ceab7006b28c7b8/?utm_source=claude_desktop",
                    "authors": "Yujuan Jiang et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What backs that product?": [
        {
            "area": "devops",
            "claimId": "devops-96",
            "claim": "No peer-reviewed empirical evidence exists for the effectiveness of scorecards, the primary governance mechanism inside internal developer platforms, despite their widespread commercial adoption",
            "grade": "moderate",
            "boundary": "Identified as the most striking gap in the same multivocal review [124]. It is a claim about an absence, and it is entered because the absence is measured rather than assumed: the review tiers its sources by provenance and assesses grey literature against a published framework",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What best predicted that day?": [
        {
            "area": "devops",
            "claimId": "devops-87",
            "claim": "What lengthens a conflict resolution is the merge scenario rather than the conflict: the size of the merge in chunks and lines, the developers involved and the complexity of the code correlate with resolution time more strongly than the size of the conflict itself",
            "grade": "moderate",
            "boundary": "66 projects, roughly 81,000 merge scenarios, 2 million files and over 10 million chunks, cross-validated with a survey of 140 developers from the same projects [117]. Committing in small chunks makes resolution faster with everything else held constant. The dependencies between conflicting and non-conflicting code are named as a main driver",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Challenges of Resolving Merge Conflicts: A Mining and Survey Study",
                    "url": "https://consensus.app/papers/details/f1314bcd9916562ca8d48bd4d2534287/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What blocks it most?": [
        {
            "area": "devops",
            "claimId": "devops-10",
            "claim": "Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints",
            "grade": "strong",
            "boundary": "Consistent across a decade and five countries, and it is `strong` by convergence rather than on any one study: 11 impediments in one company [55], five inhibiting factors in South African organisations [56], ten critical challenges [25], a six-month diary study in a UK SME [26], and the same five categories again [10]. The boundary is what it does not say. This is a list of what practitioners report blocking them, not a measurement of which barrier costs most, and no study consulted ranks them by measured effect on delivery",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop",
                    "authors": "Akalanka Nayanajith et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Management challenges for DevOps adoption within UK SMEs",
                    "url": "https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop",
                    "authors": "Stephen D. Jones et al.",
                    "year": 2016
                },
                {
                    "n": 55,
                    "title": "DevOps: A Definition and Perceived Adoption Impediments",
                    "url": "https://consensus.app/papers/details/e2be54fd86785e04931088b29f51b826/?utm_source=claude_desktop",
                    "authors": "Jens Smeds et al.",
                    "year": 2015
                },
                {
                    "n": 56,
                    "title": "Factors inhibiting the adoption of DevOps in large organisations: South African context",
                    "url": "https://consensus.app/papers/details/6d6535c1dadc5164924e4bee9d57708d/?utm_source=claude_desktop",
                    "authors": "Morgan B. Kamuto et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What blocks the comparison?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What bounds that number?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What budget does the data support?": [
        {
            "area": "devops",
            "claimId": "devops-70",
            "claim": "Running a continuous integration service is not the same as practising continuous integration: 60% of projects using one commit infrequently, and 85% have at least one broken build left unfixed for more than four days",
            "grade": "moderate",
            "boundary": "1,270 open-source projects using the most widely adopted CI service [102]. The smallest projects, under a thousand lines, take the longest to fix a broken build, which is the opposite of what project size would predict. Most builds did run inside the ten-minute rule of thumb, so the unhealthy practice is not slowness",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Continuous Integration Theater",
                    "url": "https://consensus.app/papers/details/2dfb45589633500db144da3ba6f14283/?utm_source=claude_desktop",
                    "authors": "Wagner Felidré et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What can a model reliably find?": [
        {
            "area": "devops",
            "claimId": "devops-83",
            "claim": "Merge conflicts are predictable from lightweight repository features, and the prediction is far stronger for the safe cases than the conflicting ones: an f1 of 0.95 to 0.97 for safe merge scenarios against 0.57 to 0.68 for conflicting ones",
            "grade": "moderate",
            "boundary": "267,657 merge scenarios from 744 repositories in seven languages, using nine feature sets taken from version control alone [113]. The asymmetry is the useful half: this filters out merges that need no attention rather than finding the ones that do. It does not contradict devops-81, which tested indicators developers named rather than a fitted model",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Predicting Merge Conflicts in Collaborative Software Development",
                    "url": "https://consensus.app/papers/details/0fc6affdfbd559f5b3637556dfe28ede/?utm_source=claude_desktop",
                    "authors": "Moein Owhadi-Kareshk et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What can a model use?": [
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What can be measured today?": [
        {
            "area": "devops",
            "claimId": "devops-103",
            "claim": "Cognitive load in software work is measured mostly by proxy and mostly in the laboratory: 62% of studies combine sensors, 83% measure during programming tasks, and the precision of the techniques in realistic scenarios remains low",
            "grade": "moderate",
            "boundary": "A systematic mapping narrowing 4,175 articles to 63 primary studies across 11 search engines [131]. Read alongside devops-94: platform engineering claims to reduce cognitive load, and the field cannot yet measure cognitive load reliably outside a laboratory. The two gaps compound",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Measuring the cognitive load of software developers: An extended Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/daab8563c58e5391bdc93b0271a3f492/?utm_source=claude_desktop",
                    "authors": "L. Gonçales et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can be promised?": [
        {
            "area": "devops",
            "claimId": "devops-103",
            "claim": "Cognitive load in software work is measured mostly by proxy and mostly in the laboratory: 62% of studies combine sensors, 83% measure during programming tasks, and the precision of the techniques in realistic scenarios remains low",
            "grade": "moderate",
            "boundary": "A systematic mapping narrowing 4,175 articles to 63 primary studies across 11 search engines [131]. Read alongside devops-94: platform engineering claims to reduce cognitive load, and the field cannot yet measure cognitive load reliably outside a laboratory. The two gaps compound",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Measuring the cognitive load of software developers: An extended Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/daab8563c58e5391bdc93b0271a3f492/?utm_source=claude_desktop",
                    "authors": "L. Gonçales et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can still break?": [
        {
            "area": "devops",
            "claimId": "devops-86",
            "claim": "Higher-order conflicts, meaning those that break the build or fail a test rather than overlapping textually, are harder to detect and resolve, and the available tools address mainly the textual kind",
            "grade": "moderate",
            "boundary": "208 open-source repositories, with 538 conflicts and their resolutions inspected by hand [116]. Developers resolved 64% of true textual conflicts by keeping one branch's edits complete, and resolved most higher-order conflicts by applying a similar edit at several program locations. A clean merge is not a correct merge, and that gap is what the tooling does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Characterization Study of Merge Conflicts in Java Projects",
                    "url": "https://consensus.app/papers/details/aa9480600d925ce4a8291d96ab236ed9/?utm_source=claude_desktop",
                    "authors": "Bowen Shen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What can still have changed?": [
        {
            "area": "devops",
            "claimId": "devops-91",
            "claim": "Rebasing is widely used in pull requests, and in 34.2% of rebase scenarios that produced no conflict the developer added new changes during the rebase itself, so the rewritten history is not the history that was reviewed",
            "grade": "moderate",
            "boundary": "GitHub pull request APIs, which is the first data able to see rebases at all: earlier studies identified merges by commits with more than one parent and therefore missed every rebase [121]. Conflict resolution strategies during a rebase resemble those for explicit merges, so the new finding is the silent editing rather than the conflicts",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Understanding Merge Conflicts and Resolutions in Git Rebases",
                    "url": "https://consensus.app/papers/details/8ed27df66a24526a8659e7ad49b2f114/?utm_source=claude_desktop",
                    "authors": "Tao Ji et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What can you compute immediately?": [
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What can you honestly guarantee?": [
        {
            "area": "devops",
            "claimId": "devops-40",
            "claim": "A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible",
            "grade": "moderate",
            "boundary": "A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "It's Not Just Timestamps: A Study on Docker Reproducibility",
                    "url": "https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop",
                    "authors": "Oreofe Solarin",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can you look at?": [
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What can you safely conclude?": [
        {
            "area": "devops",
            "claimId": "devops-47",
            "claim": "Orchestration configuration defects include categories no previously studied system exhibited, and the available static analysis tools miss more than half of them: 719 defects in 15 categories across 2,260 scripts, 7 categories new, and 8 publicly available tools detect only 8 of the 15",
            "grade": "moderate",
            "boundary": "Qualitative analysis over open-source repositories, with a purpose-built linter finding 26 previously unknown defects of which 19 were fixed by practitioners [80]. Precision and recall are highest for defects about data fields, which is where the tooling is strongest and the risk is lowest",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Configuration Defects in Kubernetes",
                    "url": "https://consensus.app/papers/details/830bd590638c5d6aa3fe3ed0e438cef2/?utm_source=claude_desktop",
                    "authors": "Yue Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What carried the most weight?": [
        {
            "area": "devops",
            "claimId": "devops-93",
            "claim": "Whether a pull request is accepted is explained by a small number of factors, and the most important of them is whether the integrator is the same person as the submitter",
            "grade": "moderate",
            "boundary": "3,347,937 pull requests with 95 features across 11,230 projects, modelled with mixed-effects logistic regression after a systematic review to select the factors [123]. The influence of a factor changes with project maturity: the hotness of the area a pull request touches matters early in a project and stops mattering as it matures",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Pull Request Decisions Explained: An Empirical Overview",
                    "url": "https://consensus.app/papers/details/a277299a8d6c5fafb1a759fe6abdd501/?utm_source=claude_desktop",
                    "authors": "Xunhui Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What carries most of the signal?": [
        {
            "area": "devops",
            "claimId": "devops-68",
            "claim": "The strongest single predictor of whether a build fails is the stability of the recent build history: for 10 of 14 projects, more than half of failed builds follow a previous failure, and the fail ratio of the last ten builds has a significant effect in every project studied",
            "grade": "strong",
            "boundary": "Repository commits linked to corresponding build data across 14 open-source Java projects, yielding 14 error categories [100]. Corroborated by build-outcome prediction work where the previous build is among the most influential features [110]. Test failures are the largest single error category at up to 80% of failures per project, but what that failure means is software testing's subject under ADR 0003, not this ledger's",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What carries the prediction?": [
        {
            "area": "devops",
            "claimId": "devops-68",
            "claim": "The strongest single predictor of whether a build fails is the stability of the recent build history: for 10 of 14 projects, more than half of failed builds follow a previous failure, and the fail ratio of the last ten builds has a significant effect in every project studied",
            "grade": "strong",
            "boundary": "Repository commits linked to corresponding build data across 14 open-source Java projects, yielding 14 error categories [100]. Corroborated by build-outcome prediction work where the previous build is among the most influential features [110]. Test failures are the largest single error category at up to 80% of failures per project, but what that failure means is software testing's subject under ADR 0003, not this ledger's",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What carries the relationship?": [
        {
            "area": "devops",
            "claimId": "devops-62",
            "claim": "The association between code review measures and post-release defects is unstable and mostly indirect: models without review predictors fit as well or better, and prior defects, module size and authorship carry the relationship instead",
            "grade": "moderate",
            "boundary": "A replication of devops-61 on Google Chrome, discussed with the original author, using Bayesian network models to expose the inter-relationships [93]. The indirect path it finds is real: a change with no review discussion tends to sit in a file with many prior defects, which is what raises post-release defects. So review still matters and not in the way the coverage measure implies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Do code review measures explain the incidence of post-release defects?",
                    "url": "https://consensus.app/papers/details/4a5dc9b4f3895ddeb190b7fc85fc18d3/?utm_source=claude_desktop",
                    "authors": "Andrey Krutauz et al.",
                    "year": 2020
                },
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What category is that?": [
        {
            "area": "devops",
            "claimId": "devops-69",
            "claim": "Build failure patterns in industry and in open source are partly shared and partly unrelated: a taxonomy over 34,182 failing builds finds some clusters common to both, such as few compilation failures against frequent testing failures, and others that appear in only one",
            "grade": "moderate",
            "boundary": "349 Java open-source projects against 418 projects at one financial organisation [101]. It is the first comparison of its kind, so the differences it reports are between one industrial setting and open source rather than between industry and open source in general",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Tale of CI Build Failures: An Open Source and a Financial Organization Perspective",
                    "url": "https://consensus.app/papers/details/bb5220430c9b5bbdadb5949842e9b6f0/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What changed most reliably?": [
        {
            "area": "devops",
            "claimId": "devops-41",
            "claim": "Container smells cost image size measurably: repairing 16,145 smells across 11,313 Dockerfiles removed 48.06 MB on average, about 4.6% of an image, and up to 89% of image size in specific cases",
            "grade": "moderate",
            "boundary": "The most impactful smells relate to package managers, are common, and are relatively easy to fix [74]. 26 of 34 pull requests offering the fix were merged, contributing a 3.46 GB saving, so the effect is real and accepted by maintainers",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Empirical Study of the Docker Smells Impact on the Image Size",
                    "url": "https://consensus.app/papers/details/d3f44a0d43d45aae864ff0ac1488e606/?utm_source=claude_desktop",
                    "authors": "Thomas Durieux",
                    "year": 2023
                }
            ]
        }
    ],
    "What changes for the user?": [
        {
            "area": "devops",
            "claimId": "devops-49",
            "claim": "Shortening the release cycle does not raise the proportion of post-release bugs users meet, and bugs are fixed faster, but users meet those bugs earlier in execution: the program crashes sooner",
            "grade": "strong",
            "boundary": "Firefox across its 2010 to 2011 transition, comparing crash rates, median uptime and the proportion of pre- and post-release bugs [81], extended with feedback from Mozilla project members [82]. Increased integration activity and the propagation of harder bugs to later versions account for part of it. The earlier-crash finding is the part practitioners do not anticipate: the same defect rate arrives sooner in a session",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Do faster releases improve software quality? An empirical case study of Mozilla Firefox",
                    "url": "https://consensus.app/papers/details/005f1b920d0853aabdb33b72ea1c2b6e/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2012
                },
                {
                    "n": 82,
                    "title": "Understanding the impact of rapid releases on software quality",
                    "url": "https://consensus.app/papers/details/d8acd07385be5951aba65790f84a1744/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What comes out on top?": [
        {
            "area": "devops",
            "claimId": "devops-101",
            "claim": "The developer-experience factors with the strongest positive influence on productivity are available resources, expertise relevant to the allocated task, and fewer interruptions, while code complexity, heterogeneous task contexts and non-adherence to standardisation harm both experience and productivity",
            "grade": "moderate",
            "boundary": "218 papers characterised against a grounded content analysis, yielding 33 factors and 41 practices across 10 themes [129]. The evidence strength per factor varies from merely mentioned to substantiated by positivist evaluation, and the article records which, so a question keyed here must not present all factors as equally established",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "A Systematic Literature Review on the Influence of Enhanced Developer Experience on Developers' Productivity: Factors, Practices, and Recommendations",
                    "url": "https://consensus.app/papers/details/b9cbfc9223ed5eb19bf578fef21f3d64/?utm_source=claude_desktop",
                    "authors": "Abdul Razzaq et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What conflict rate does the worst pairing carry?": [
        {
            "area": "devops",
            "claimId": "devops-88",
            "claim": "Who is working on a branch predicts conflict as well as what is on it: top contributors at project level and occasional contributors at merge-scenario level cause more conflicts than other roles, and when both work on the source branch the chance of a conflict is 32.31%",
            "grade": "moderate",
            "boundary": "66 real-world systems, comparing a social model, a technical model and a combined one [118]. The combined model reaches 0.92 accuracy with 1.00 recall. Developer role is a coordination lever rather than a code one, which is why this claim sits beside devops-20 rather than inside it",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Predicting merge conflicts considering social and technical assets",
                    "url": "https://consensus.app/papers/details/3554897246ad58668d033504c1bbbac9/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What converges across it?": [
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What converges across studies?": [
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What could explain that gap?": [
        {
            "area": "devops",
            "claimId": "devops-72",
            "claim": "A build marked successful is not proof the work was done: 11% of successful jobs are rerun, 35% of those reruns happen more than 24 hours later, and silently failing jobs that report success while skipping part of their tasks are a documented category",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects, modelled over 32 variables, plus analysis of 92 public issues yielding 11 categories of silent failure [103]. The most frequent are artifact operation errors, caching errors and ignored exit codes. Bounded to one industrial setting, and the rerun rate is a proxy for the silent failure rather than a direct count of it",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What debt has that created?": [
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What describes that?": [
        {
            "area": "devops",
            "claimId": "devops-89",
            "claim": "Developers monitor for merge conflicts reactively rather than continuously, and defer resolving one based on how complex they perceive the conflicting code to be, which affects the workflow of the whole team",
            "grade": "moderate",
            "boundary": "Semi-structured interviews with 10 developers across 7 open-source and commercial organisations, validated by surveys of 162 and 102 developers [119]. Developers also evaluate their own resolution visually for correctness, and those perceptions alter how much any preemptive tool actually helps",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The life-cycle of merge conflicts: processes, barriers, and strategies",
                    "url": "https://consensus.app/papers/details/12a774d62aac51cbb8bdc4c578cbbf77/?utm_source=claude_desktop",
                    "authors": "Nicholas Nelson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did a third of projects do?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a third of projects show?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did comparison find?": [
        {
            "area": "devops",
            "claimId": "devops-54",
            "claim": "Moving to a rapid release cycle did not raise the vulnerability rate, and it is the newly released and unfamiliar code that takes attackers time to exploit",
            "grade": "moderate",
            "boundary": "Reported vulnerabilities in rapid-release Firefox correlated against extended-release versions of the same code base, which removes most causes other than the release cycle [86]. It is a single product and the authors present it as provocative rather than settled",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Moving Targets: Security and Rapid-Release in Firefox",
                    "url": "https://consensus.app/papers/details/0123f003da2e5db182bec3a6046b2932/?utm_source=claude_desktop",
                    "authors": "Sandy Clark et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did developer intuition score?": [
        {
            "area": "devops",
            "claimId": "devops-81",
            "claim": "None of the seven indicators developers themselves proposed for predicting merge conflicts turned out to have any predictive power over the frequency of conflicts",
            "grade": "strong",
            "boundary": "Seven indicators were inferred from a survey of 41 developers, then tested against 163 open-source projects covering 21,488 merge scenarios and 49,449,773 lines of code [112]. The indicators included the number, size and scattering degree of commits in each branch. It is a negative result reported as one, which is why it is unusually reliable: the hypotheses came from practitioners and the data refused them",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Indicators for merge conflicts in the wild: survey and empirical study",
                    "url": "https://consensus.app/papers/details/f0e0e46b39975543963e34af8ab0b332/?utm_source=claude_desktop",
                    "authors": "Olaf Leßenich et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did eight years of data show?": [
        {
            "area": "devops",
            "claimId": "devops-74",
            "claim": "Compilation and testing consistently consume the largest share of build time across every kind of consumer, a median of 33%, while the remaining build actions vary sharply between heavy and typical users",
            "grade": "moderate",
            "boundary": "22.2 million builds spanning 7,795 open-source projects over eight years of one CI service [105]. Heavy and typical consumers differ significantly on seven of the nine build actions and not on these two, which is what makes the finding actionable: the shared cost is the one worth optimising",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Lessons from Eight Years of Operational Data from a Continuous Integration Service: An Exploratory Case Study of CircleCI",
                    "url": "https://consensus.app/papers/details/c6a98a36c48f505d9cdd97b91706b33e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did fault analysis find?": [
        {
            "area": "devops",
            "claimId": "devops-38",
            "claim": "Infrastructure code is not immune to ordinary programming faults: 360 catalogued bugs across Ansible, Puppet and Chef, many reproducible only under particular system state such as an operating-system version",
            "grade": "moderate",
            "boundary": "The first in-depth study of bug characteristics in these ecosystems, covering how the bugs manifest, their root causes, their reproduction requirements and their fixes [71]. The reproduction requirement is the practically important half: a declarative specification does not make a fault deterministic",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "When Your Infrastructure Is a Buggy Program: Understanding Faults in Infrastructure as Code Ecosystems",
                    "url": "https://consensus.app/papers/details/58a30dbe683d547f8f4a826de30cbbd3/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did leaders actually value them for?": [
        {
            "area": "devops",
            "claimId": "devops-99",
            "claim": "Code-based productivity metrics agree with team leaders' own rankings of their developers more closely than commit-based metrics do, and leaders will adopt the code-based ones",
            "grade": "moderate",
            "boundary": "A multi-case study in two organisations active for more than 18 years, with eight leaders ranking the developers on nine projects, triangulated by interviews [127]. The value the leaders named was not replacing their judgement but revealing productive developers they had underestimated. Bounded to two organisations",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Code and commit metrics of developer productivity: a study on team leaders perceptions",
                    "url": "https://consensus.app/papers/details/c779b4a3f0e4521b8e417840643d8386/?utm_source=claude_desktop",
                    "authors": "E. Oliveira et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did measurement establish?": [
        {
            "area": "devops",
            "claimId": "devops-77",
            "claim": "Smaller pull requests are more likely to pass the build than larger ones and most failed builds needed only a small change to fix, while a developer's experience of committing to the project showed no correlation with build success at all",
            "grade": "moderate",
            "boundary": "101,149 pull requests and 399,671 commits from 20,432 developers across 10 repositories [108]. The absence of an experience effect is the notable half, and it sits against devops-56 where developer experience does predict change risk. The two measure different outcomes: passing a build, and causing a failure in production",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Using Continuous Integration Techniques in Open Source Projects—An Exploratory Study",
                    "url": "https://consensus.app/papers/details/b6484dd4d63f55439d141287f289f678/?utm_source=claude_desktop",
                    "authors": "Michal R. Wróbel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did measurement say replaced it?": [
        {
            "area": "devops",
            "claimId": "devops-52",
            "claim": "Rapid releases narrow the test scope rather than shrinking testing: deeper investigation of the highest-risk features and regressions, more continuous testing and smaller spikes before a release, at the cost of test-suite diversity, a harder-to-sustain testing community and more deadline-oriented testing",
            "grade": "moderate",
            "boundary": "312,502 execution runs of 1,547 mostly manual system-level Firefox test cases from 2006 to 2012, across five traditional and nine rapid major releases, triangulated with a Mozilla QA engineer, plus a semi-systematic review of 24 papers [84]. That review also records that empirical studies of the claimed advantages of rapid releases are scarce, which bounds this whole category",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "On rapid releases and software testing: a case study and a semi-systematic literature review",
                    "url": "https://consensus.app/papers/details/ccaa00433623564ab077c7571b553da9/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did measurement show is possible?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did measurement support?": [
        {
            "area": "devops",
            "claimId": "devops-87",
            "claim": "What lengthens a conflict resolution is the merge scenario rather than the conflict: the size of the merge in chunks and lines, the developers involved and the complexity of the code correlate with resolution time more strongly than the size of the conflict itself",
            "grade": "moderate",
            "boundary": "66 projects, roughly 81,000 merge scenarios, 2 million files and over 10 million chunks, cross-validated with a survey of 140 developers from the same projects [117]. Committing in small chunks makes resolution faster with everything else held constant. The dependencies between conflicting and non-conflicting code are named as a main driver",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Challenges of Resolving Merge Conflicts: A Mining and Survey Study",
                    "url": "https://consensus.app/papers/details/f1314bcd9916562ca8d48bd4d2534287/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did seven years of data show?": [
        {
            "area": "devops",
            "claimId": "devops-09",
            "claim": "The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported",
            "grade": "moderate",
            "boundary": "A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "DevOps benefits: A systematic literature review",
                    "url": "https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop",
                    "authors": "J. Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did size analysis predict?": [
        {
            "area": "devops",
            "claimId": "devops-34",
            "claim": "Design-level configuration smells co-occur with each other about 9% more than implementation-level ones, and design smell density falls as a configuration system grows while implementation smell density does not track size at all",
            "grade": "moderate",
            "boundary": "4,621 Puppet repositories and 8.9 million lines [67]. The size relationship is the counter-intuitive half: bigger configuration systems are not proportionally worse designed. Bounded to Puppet and to one catalogue of 13 implementation and 11 design smells",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Does Your Configuration Code Smell?",
                    "url": "https://consensus.app/papers/details/a47678944ef559fa90f10d46a2f5ed64/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did testing that feeling show?": [
        {
            "area": "devops",
            "claimId": "devops-81",
            "claim": "None of the seven indicators developers themselves proposed for predicting merge conflicts turned out to have any predictive power over the frequency of conflicts",
            "grade": "strong",
            "boundary": "Seven indicators were inferred from a survey of 41 developers, then tested against 163 open-source projects covering 21,488 merge scenarios and 49,449,773 lines of code [112]. The indicators included the number, size and scattering degree of commits in each branch. It is a negative result reported as one, which is why it is unusually reliable: the hypotheses came from practitioners and the data refused them",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Indicators for merge conflicts in the wild: survey and empirical study",
                    "url": "https://consensus.app/papers/details/f0e0e46b39975543963e34af8ab0b332/?utm_source=claude_desktop",
                    "authors": "Olaf Leßenich et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did testing their list show?": [
        {
            "area": "devops",
            "claimId": "devops-81",
            "claim": "None of the seven indicators developers themselves proposed for predicting merge conflicts turned out to have any predictive power over the frequency of conflicts",
            "grade": "strong",
            "boundary": "Seven indicators were inferred from a survey of 41 developers, then tested against 163 open-source projects covering 21,488 merge scenarios and 49,449,773 lines of code [112]. The indicators included the number, size and scattering degree of commits in each branch. It is a negative result reported as one, which is why it is unusually reliable: the hypotheses came from practitioners and the data refused them",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Indicators for merge conflicts in the wild: survey and empirical study",
                    "url": "https://consensus.app/papers/details/f0e0e46b39975543963e34af8ab0b332/?utm_source=claude_desktop",
                    "authors": "Olaf Leßenich et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did testing them show?": [
        {
            "area": "devops",
            "claimId": "devops-81",
            "claim": "None of the seven indicators developers themselves proposed for predicting merge conflicts turned out to have any predictive power over the frequency of conflicts",
            "grade": "strong",
            "boundary": "Seven indicators were inferred from a survey of 41 developers, then tested against 163 open-source projects covering 21,488 merge scenarios and 49,449,773 lines of code [112]. The indicators included the number, size and scattering degree of commits in each branch. It is a negative result reported as one, which is why it is unusually reliable: the hypotheses came from practitioners and the data refused them",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Indicators for merge conflicts in the wild: survey and empirical study",
                    "url": "https://consensus.app/papers/details/f0e0e46b39975543963e34af8ab0b332/?utm_source=claude_desktop",
                    "authors": "Olaf Leßenich et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did that comparison establish?": [
        {
            "area": "devops",
            "claimId": "devops-54",
            "claim": "Moving to a rapid release cycle did not raise the vulnerability rate, and it is the newly released and unfamiliar code that takes attackers time to exploit",
            "grade": "moderate",
            "boundary": "Reported vulnerabilities in rapid-release Firefox correlated against extended-release versions of the same code base, which removes most causes other than the release cycle [86]. It is a single product and the authors present it as provocative rather than settled",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Moving Targets: Security and Rapid-Release in Firefox",
                    "url": "https://consensus.app/papers/details/0123f003da2e5db182bec3a6046b2932/?utm_source=claude_desktop",
                    "authors": "Sandy Clark et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did that review rank first?": [
        {
            "area": "devops",
            "claimId": "devops-27",
            "claim": "Deployment frequency does not by itself affect developer productivity or software quality; what improves is release and deployment automation, which in turn reduces developer workload",
            "grade": "moderate",
            "boundary": "Seven years of Facebook Android metrics as the release cadence went from every eight weeks to every week [19], alongside the Facebook and OANDA study [18]. The mechanism the authors propose is that raising the frequency forces the automation, so the automation is the cause and the frequency is the forcing function. A question keyed here must not promise that deploying more often is itself the benefit",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-24",
            "claim": "Deploying more often makes a team more productive",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the build data favour?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the case study also find?": [
        {
            "area": "devops",
            "claimId": "devops-30",
            "claim": "Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement",
            "grade": "moderate",
            "boundary": "Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation",
                    "url": "https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop",
                    "authors": "Callum Peacock et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the case study also record?": [
        {
            "area": "devops",
            "claimId": "devops-30",
            "claim": "Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement",
            "grade": "moderate",
            "boundary": "Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation",
                    "url": "https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop",
                    "authors": "Callum Peacock et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the case study observe?": [
        {
            "area": "devops",
            "claimId": "devops-30",
            "claim": "Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement",
            "grade": "moderate",
            "boundary": "Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation",
                    "url": "https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop",
                    "authors": "Callum Peacock et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the comparison support?": [
        {
            "area": "devops",
            "claimId": "devops-99",
            "claim": "Code-based productivity metrics agree with team leaders' own rankings of their developers more closely than commit-based metrics do, and leaders will adopt the code-based ones",
            "grade": "moderate",
            "boundary": "A multi-case study in two organisations active for more than 18 years, with eight leaders ranking the developers on nine projects, triangulated by interviews [127]. The value the leaders named was not replacing their judgement but revealing productive developers they had underestimated. Bounded to two organisations",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Code and commit metrics of developer productivity: a study on team leaders perceptions",
                    "url": "https://consensus.app/papers/details/c779b4a3f0e4521b8e417840643d8386/?utm_source=claude_desktop",
                    "authors": "E. Oliveira et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the conflict study measure?": [
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the crash data report?": [
        {
            "area": "devops",
            "claimId": "devops-49",
            "claim": "Shortening the release cycle does not raise the proportion of post-release bugs users meet, and bugs are fixed faster, but users meet those bugs earlier in execution: the program crashes sooner",
            "grade": "strong",
            "boundary": "Firefox across its 2010 to 2011 transition, comparing crash rates, median uptime and the proportion of pre- and post-release bugs [81], extended with feedback from Mozilla project members [82]. Increased integration activity and the propagation of harder bugs to later versions account for part of it. The earlier-crash finding is the part practitioners do not anticipate: the same defect rate arrives sooner in a session",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Do faster releases improve software quality? An empirical case study of Mozilla Firefox",
                    "url": "https://consensus.app/papers/details/005f1b920d0853aabdb33b72ea1c2b6e/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2012
                },
                {
                    "n": 82,
                    "title": "Understanding the impact of rapid releases on software quality",
                    "url": "https://consensus.app/papers/details/d8acd07385be5951aba65790f84a1744/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the crash data show?": [
        {
            "area": "devops",
            "claimId": "devops-49",
            "claim": "Shortening the release cycle does not raise the proportion of post-release bugs users meet, and bugs are fixed faster, but users meet those bugs earlier in execution: the program crashes sooner",
            "grade": "strong",
            "boundary": "Firefox across its 2010 to 2011 transition, comparing crash rates, median uptime and the proportion of pre- and post-release bugs [81], extended with feedback from Mozilla project members [82]. Increased integration activity and the propagation of harder bugs to later versions account for part of it. The earlier-crash finding is the part practitioners do not anticipate: the same defect rate arrives sooner in a session",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Do faster releases improve software quality? An empirical case study of Mozilla Firefox",
                    "url": "https://consensus.app/papers/details/005f1b920d0853aabdb33b72ea1c2b6e/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2012
                },
                {
                    "n": 82,
                    "title": "Understanding the impact of rapid releases on software quality",
                    "url": "https://consensus.app/papers/details/d8acd07385be5951aba65790f84a1744/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the density analysis find?": [
        {
            "area": "devops",
            "claimId": "devops-34",
            "claim": "Design-level configuration smells co-occur with each other about 9% more than implementation-level ones, and design smell density falls as a configuration system grows while implementation smell density does not track size at all",
            "grade": "moderate",
            "boundary": "4,621 Puppet repositories and 8.9 million lines [67]. The size relationship is the counter-intuitive half: bigger configuration systems are not proportionally worse designed. Bounded to Puppet and to one catalogue of 13 implementation and 11 design smells",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Does Your Configuration Code Smell?",
                    "url": "https://consensus.app/papers/details/a47678944ef559fa90f10d46a2f5ed64/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the freeze data favour?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the hybrid approach achieve?": [
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the industrial data support?": [
        {
            "area": "devops",
            "claimId": "devops-58",
            "claim": "Developers and teams each hold their own criteria for what makes a change risky, and a model fitted per developer beats a random model by 87% against 37% for a team model",
            "grade": "moderate",
            "boundary": "A year-long study with more than 450 developers across more than 60 teams in one large enterprise [90]. Also finds that when a change has many related changes, developers become measurably less reliable at marking it risky. Bounded to a single organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "An industrial study on the risk of software changes",
                    "url": "https://consensus.app/papers/details/4b94bf530b255a84b7f9353ffe39b0a6/?utm_source=claude_desktop",
                    "authors": "Emad Shihab et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did the industrial study find?": [
        {
            "area": "devops",
            "claimId": "devops-58",
            "claim": "Developers and teams each hold their own criteria for what makes a change risky, and a model fitted per developer beats a random model by 87% against 37% for a team model",
            "grade": "moderate",
            "boundary": "A year-long study with more than 450 developers across more than 60 teams in one large enterprise [90]. Also finds that when a change has many related changes, developers become measurably less reliable at marking it risky. Bounded to a single organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "An industrial study on the risk of software changes",
                    "url": "https://consensus.app/papers/details/4b94bf530b255a84b7f9353ffe39b0a6/?utm_source=claude_desktop",
                    "authors": "Emad Shihab et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What did the integration data show?": [
        {
            "area": "devops",
            "claimId": "devops-50",
            "claim": "Rapid releases deliver a fixed issue to users more slowly rather than faster: a median 54% longer, about 57 days, than traditional releases, and 98% of fixed issues had their integration delayed by at least one release",
            "grade": "strong",
            "boundary": "72,114 Firefox issue reports plus a qualitative study with 37 contributors from Firefox, Eclipse and ArgoUML [83]. The mechanism is prioritisation: traditional releases prioritise the backlog and rapid releases prioritise what was fixed in the current cycle. Shipping fixes faster is the main stated motivation for adopting rapid releases and it is the one thing the data does not support; the benefits that survive are stability and user feedback",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The impact of rapid release cycles on the integration delay of fixed issues",
                    "url": "https://consensus.app/papers/details/dd92e5bda84d53a3967708c92221077a/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the interviews reveal?": [
        {
            "area": "devops",
            "claimId": "devops-55",
            "claim": "Promoting a patch directly to a stabilization channel introduces regressions that correlate with patch size, and between 25% and 30% of those regressions were preventable because they were reproducible and found in widely used features",
            "grade": "moderate",
            "boundary": "Statistical and manual analysis of patch uplift at Mozilla, plus interviews with three release managers [87]. Most uplifts are requested for a wrong functionality or a crash, and release managers are measurably more inclined to accept requests for certain components and from certain developers, which is a governance finding rather than a technical one",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "An empirical study of patch uplift in rapid release development pipelines",
                    "url": "https://consensus.app/papers/details/3618ab7f1bf8544ebb1434622c1933bb/?utm_source=claude_desktop",
                    "authors": "M. Castelluccio et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the interviews yield?": [
        {
            "area": "devops",
            "claimId": "devops-102",
            "claim": "The reasons organisations give for adopting DevOps and the outcomes they expect form recognisable patterns and anti-patterns, and the anti-patterns are common enough to name",
            "grade": "moderate",
            "boundary": "In-depth semi-structured interviews with stakeholders at 30 multinational software-intensive companies, with industrial workshops and site observation for triangulation, and an inter-coder agreement analysis that qualitative software engineering studies usually omit [130]. It describes motivation and expectation rather than measuring outcome, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Why are many businesses instilling a DevOps culture into their organization?",
                    "url": "https://consensus.app/papers/details/afb38926904a594ea5b46559bf06b87e/?utm_source=claude_desktop",
                    "authors": "Jessica Díaz et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the long study find improved?": [
        {
            "area": "devops",
            "claimId": "devops-27",
            "claim": "Deployment frequency does not by itself affect developer productivity or software quality; what improves is release and deployment automation, which in turn reduces developer workload",
            "grade": "moderate",
            "boundary": "Seven years of Facebook Android metrics as the release cadence went from every eight weeks to every week [19], alongside the Facebook and OANDA study [18]. The mechanism the authors propose is that raising the frequency forces the automation, so the automation is the cause and the frequency is the forcing function. A question keyed here must not promise that deploying more often is itself the benefit",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the original study find?": [
        {
            "area": "devops",
            "claimId": "devops-61",
            "claim": "Code review coverage, participation and reviewer expertise each share a significant association with post-release defects",
            "grade": "moderate",
            "boundary": "Qt, VTK and ITK [92]. Bounded hard by devops-62, which failed to reproduce the effect as a direct one",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the original study support?": [
        {
            "area": "devops",
            "claimId": "devops-61",
            "claim": "Code review coverage, participation and reviewer expertise each share a significant association with post-release defects",
            "grade": "moderate",
            "boundary": "Qt, VTK and ITK [92]. Bounded hard by devops-62, which failed to reproduce the effect as a direct one",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the proportions show?": [
        {
            "area": "devops",
            "claimId": "devops-49",
            "claim": "Shortening the release cycle does not raise the proportion of post-release bugs users meet, and bugs are fixed faster, but users meet those bugs earlier in execution: the program crashes sooner",
            "grade": "strong",
            "boundary": "Firefox across its 2010 to 2011 transition, comparing crash rates, median uptime and the proportion of pre- and post-release bugs [81], extended with feedback from Mozilla project members [82]. Increased integration activity and the propagation of harder bugs to later versions account for part of it. The earlier-crash finding is the part practitioners do not anticipate: the same defect rate arrives sooner in a session",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Do faster releases improve software quality? An empirical case study of Mozilla Firefox",
                    "url": "https://consensus.app/papers/details/005f1b920d0853aabdb33b72ea1c2b6e/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2012
                },
                {
                    "n": 82,
                    "title": "Understanding the impact of rapid releases on software quality",
                    "url": "https://consensus.app/papers/details/d8acd07385be5951aba65790f84a1744/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the ranking comparison show?": [
        {
            "area": "devops",
            "claimId": "devops-99",
            "claim": "Code-based productivity metrics agree with team leaders' own rankings of their developers more closely than commit-based metrics do, and leaders will adopt the code-based ones",
            "grade": "moderate",
            "boundary": "A multi-case study in two organisations active for more than 18 years, with eight leaders ranking the developers on nine projects, triangulated by interviews [127]. The value the leaders named was not replacing their judgement but revealing productive developers they had underestimated. Bounded to two organisations",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Code and commit metrics of developer productivity: a study on team leaders perceptions",
                    "url": "https://consensus.app/papers/details/c779b4a3f0e4521b8e417840643d8386/?utm_source=claude_desktop",
                    "authors": "E. Oliveira et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the review put first?": [
        {
            "area": "devops",
            "claimId": "devops-101",
            "claim": "The developer-experience factors with the strongest positive influence on productivity are available resources, expertise relevant to the allocated task, and fewer interruptions, while code complexity, heterogeneous task contexts and non-adherence to standardisation harm both experience and productivity",
            "grade": "moderate",
            "boundary": "218 papers characterised against a grounded content analysis, yielding 33 factors and 41 practices across 10 themes [129]. The evidence strength per factor varies from merely mentioned to substantiated by positivist evaluation, and the article records which, so a question keyed here must not present all factors as equally established",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "A Systematic Literature Review on the Influence of Enhanced Developer Experience on Developers' Productivity: Factors, Practices, and Recommendations",
                    "url": "https://consensus.app/papers/details/b9cbfc9223ed5eb19bf578fef21f3d64/?utm_source=claude_desktop",
                    "authors": "Abdul Razzaq et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the role analysis find?": [
        {
            "area": "devops",
            "claimId": "devops-88",
            "claim": "Who is working on a branch predicts conflict as well as what is on it: top contributors at project level and occasional contributors at merge-scenario level cause more conflicts than other roles, and when both work on the source branch the chance of a conflict is 32.31%",
            "grade": "moderate",
            "boundary": "66 real-world systems, comparing a social model, a technical model and a combined one [118]. The combined model reaches 0.92 accuracy with 1.00 recall. Developer role is a coordination lever rather than a code one, which is why this claim sits beside devops-20 rather than inside it",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Predicting merge conflicts considering social and technical assets",
                    "url": "https://consensus.app/papers/details/3554897246ad58668d033504c1bbbac9/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the security comparison show?": [
        {
            "area": "devops",
            "claimId": "devops-54",
            "claim": "Moving to a rapid release cycle did not raise the vulnerability rate, and it is the newly released and unfamiliar code that takes attackers time to exploit",
            "grade": "moderate",
            "boundary": "Reported vulnerabilities in rapid-release Firefox correlated against extended-release versions of the same code base, which removes most causes other than the release cycle [86]. It is a single product and the authors present it as provocative rather than settled",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Moving Targets: Security and Rapid-Release in Firefox",
                    "url": "https://consensus.app/papers/details/0123f003da2e5db182bec3a6046b2932/?utm_source=claude_desktop",
                    "authors": "Sandy Clark et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did the size analysis find?": [
        {
            "area": "devops",
            "claimId": "devops-34",
            "claim": "Design-level configuration smells co-occur with each other about 9% more than implementation-level ones, and design smell density falls as a configuration system grows while implementation smell density does not track size at all",
            "grade": "moderate",
            "boundary": "4,621 Puppet repositories and 8.9 million lines [67]. The size relationship is the counter-intuitive half: bigger configuration systems are not proportionally worse designed. Bounded to Puppet and to one catalogue of 13 implementation and 11 design smells",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Does Your Configuration Code Smell?",
                    "url": "https://consensus.app/papers/details/a47678944ef559fa90f10d46a2f5ed64/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the smell study measure?": [
        {
            "area": "devops",
            "claimId": "devops-33",
            "claim": "Most infrastructure files carry a smell, and smelly ones change and break more: 74% of files are smelly, 52% of those carry two or more, and smelly files are modified 3.8 times more often, carry 3.1 times more churn, and are 3.3 times more defect-prone",
            "grade": "moderate",
            "boundary": "82 Puppet projects, 12 smell types across implementation and design [66]. Association and not causation: a file that is central enough to be edited constantly is also a file where smells accumulate, and the study does not separate the two",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "On the Prevalence, Co-occurrence, and Impact of Infrastructure-as-Code Smells",
                    "url": "https://consensus.app/papers/details/6fd5593daa165d47b563255fe33e06a4/?utm_source=claude_desktop",
                    "authors": "Narjes Bessghaier et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the source count show?": [
        {
            "area": "devops",
            "claimId": "devops-96",
            "claim": "No peer-reviewed empirical evidence exists for the effectiveness of scorecards, the primary governance mechanism inside internal developer platforms, despite their widespread commercial adoption",
            "grade": "moderate",
            "boundary": "Identified as the most striking gap in the same multivocal review [124]. It is a claim about an absence, and it is entered because the absence is measured rather than assumed: the review tiers its sources by provenance and assesses grey literature against a published framework",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-95",
            "claim": "The value of a dedicated platform team is established practice",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the source review find?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the studied project lose?": [
        {
            "area": "devops",
            "claimId": "devops-52",
            "claim": "Rapid releases narrow the test scope rather than shrinking testing: deeper investigation of the highest-risk features and regressions, more continuous testing and smaller spikes before a release, at the cost of test-suite diversity, a harder-to-sustain testing community and more deadline-oriented testing",
            "grade": "moderate",
            "boundary": "312,502 execution runs of 1,547 mostly manual system-level Firefox test cases from 2006 to 2012, across five traditional and nine rapid major releases, triangulated with a Mozilla QA engineer, plus a semi-systematic review of 24 papers [84]. That review also records that empirical studies of the claimed advantages of rapid releases are scarce, which bounds this whole category",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "On rapid releases and software testing: a case study and a semi-systematic literature review",
                    "url": "https://consensus.app/papers/details/ccaa00433623564ab077c7571b553da9/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did the study find drives it?": [
        {
            "area": "devops",
            "claimId": "devops-29",
            "claim": "Practitioners leave infrastructure provider dependencies far out of date: technical lag rose steadily to a monthly average of about nine months by 2025, and only 1.86% of Terraform commits update a provider",
            "grade": "moderate",
            "boundary": "23,404 Terraform commits across 194 open-source projects [59]. Bounded to the AWS provider and to open source, where nobody is paying for the upgrade. The review effort is the stated reason: a provider update touches a median of seven files across several directories",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Understanding AWS Provider Dependency Updates in Infrastructure-As-Code: Empirical Study, Taxonomy, and Insights",
                    "url": "https://consensus.app/papers/details/38abd3940b3e555e9b7c1d5959331b46/?utm_source=claude_desktop",
                    "authors": "Mahi Begoug et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the study find?": [
        {
            "area": "devops",
            "claimId": "devops-53",
            "claim": "The bug reopening rate was about 7% higher in rapidly released versions than in traditionally released ones",
            "grade": "moderate",
            "boundary": "Thousands of Firefox bug reports before and after the transition [85]. The authors report the finding with an explicit warning attached: three attempts to answer the same question, made with different degrees of knowledge about the release process, produced contradictory results. Any question keyed here must carry that caution rather than the number alone",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Do Rapid Releases Affect Bug Reopening? A Case Study of Firefox",
                    "url": "https://consensus.app/papers/details/8da79992b9f1556782e0f1146d60bb4f/?utm_source=claude_desktop",
                    "authors": "Rodrigo R. G. Souza et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did the study give as the reason?": [
        {
            "area": "devops",
            "claimId": "devops-29",
            "claim": "Practitioners leave infrastructure provider dependencies far out of date: technical lag rose steadily to a monthly average of about nine months by 2025, and only 1.86% of Terraform commits update a provider",
            "grade": "moderate",
            "boundary": "23,404 Terraform commits across 194 open-source projects [59]. Bounded to the AWS provider and to open source, where nobody is paying for the upgrade. The review effort is the stated reason: a provider update touches a median of seven files across several directories",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Understanding AWS Provider Dependency Updates in Infrastructure-As-Code: Empirical Study, Taxonomy, and Insights",
                    "url": "https://consensus.app/papers/details/38abd3940b3e555e9b7c1d5959331b46/?utm_source=claude_desktop",
                    "authors": "Mahi Begoug et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the study name?": [
        {
            "area": "devops",
            "claimId": "devops-64",
            "claim": "Continuous experimentation is practised on intuition rather than on statistics: many organisations run canary releases, gradual rollouts and dark launches without clear guidelines or robust statistics, and the main enabler is an architecture of independently deployable services",
            "grade": "moderate",
            "boundary": "31 interviews with developers and release engineers plus a survey with 187 complete responses [95]. It also finds that experiments require extensive monitoring, which pushes organisations into developer on-call policies and changes the skill set expected of a developer. This is the strongest measured evidence this category has about progressive delivery as actually practised",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "We're doing it live: A multi-method empirical study on continuous experimentation",
                    "url": "https://consensus.app/papers/details/990ad3a4a6cf5920a5908e9b69a23b3e/?utm_source=claude_desktop",
                    "authors": "Gerald Schermann et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-25",
            "claim": "Adopting the tooling is what makes a team DevOps",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the study say about those?": [
        {
            "area": "devops",
            "claimId": "devops-55",
            "claim": "Promoting a patch directly to a stabilization channel introduces regressions that correlate with patch size, and between 25% and 30% of those regressions were preventable because they were reproducible and found in widely used features",
            "grade": "moderate",
            "boundary": "Statistical and manual analysis of patch uplift at Mozilla, plus interviews with three release managers [87]. Most uplifts are requested for a wrong functionality or a crash, and release managers are measurably more inclined to accept requests for certain components and from certain developers, which is a governance finding rather than a technical one",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "An empirical study of patch uplift in rapid release development pipelines",
                    "url": "https://consensus.app/papers/details/3618ab7f1bf8544ebb1434622c1933bb/?utm_source=claude_desktop",
                    "authors": "M. Castelluccio et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did the survey find about that?": [
        {
            "area": "devops",
            "claimId": "devops-64",
            "claim": "Continuous experimentation is practised on intuition rather than on statistics: many organisations run canary releases, gradual rollouts and dark launches without clear guidelines or robust statistics, and the main enabler is an architecture of independently deployable services",
            "grade": "moderate",
            "boundary": "31 interviews with developers and release engineers plus a survey with 187 complete responses [95]. It also finds that experiments require extensive monitoring, which pushes organisations into developer on-call policies and changes the skill set expected of a developer. This is the strongest measured evidence this category has about progressive delivery as actually practised",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "We're doing it live: A multi-method empirical study on continuous experimentation",
                    "url": "https://consensus.app/papers/details/990ad3a4a6cf5920a5908e9b69a23b3e/?utm_source=claude_desktop",
                    "authors": "Gerald Schermann et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the trend analysis find?": [
        {
            "area": "devops",
            "claimId": "devops-37",
            "claim": "Variable smells in infrastructure code are introduced faster than they are fixed: 31,334 instances across 4,260 of 21,931 Ansible roles, trending upward over time, with code changes more often introducing new smells than fixing existing ones",
            "grade": "moderate",
            "boundary": "Program-dependence-graph analysis of six smells specific to Ansible variable precedence and lazy template evaluation [70]. Bounded to one language whose variable semantics are unusually intricate, which is also why the smells exist",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Smelly Variables in Ansible Infrastructure Code: Detection, Prevalence, and Lifetime",
                    "url": "https://consensus.app/papers/details/8fa8db83deeb5096adfa7159f4869814/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the trend data show?": [
        {
            "area": "devops",
            "claimId": "devops-37",
            "claim": "Variable smells in infrastructure code are introduced faster than they are fixed: 31,334 instances across 4,260 of 21,931 Ansible roles, trending upward over time, with code changes more often introducing new smells than fixing existing ones",
            "grade": "moderate",
            "boundary": "Program-dependence-graph analysis of six smells specific to Ansible variable precedence and lazy template evaluation [70]. Bounded to one language whose variable semantics are unusually intricate, which is also why the smells exist",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Smelly Variables in Ansible Infrastructure Code: Detection, Prevalence, and Lifetime",
                    "url": "https://consensus.app/papers/details/8fa8db83deeb5096adfa7159f4869814/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did twelve months show?": [
        {
            "area": "devops",
            "claimId": "devops-08",
            "claim": "DevOps adoption improves software delivery speed and software/code quality through more frequent releases",
            "grade": "strong",
            "boundary": "The product half holds and the source-code half does not. Rubert followed one company for 12 months: delivered product quality improved on defects reported by customers, demands delivered a month, and user satisfaction, while the number of bugs, security vulnerabilities, code smells, duplicated code and complexity did not [50]. So \"improves quality\" is supported for what the customer receives and unsupported for what the repository contains. Riungu-Kalliosaari also records that DevOps \"might not be suitable for all industries\", with dissimilar development and production environments as the technical barrier [53]",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop",
                    "authors": "Usman Hamza et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "DevOps and software quality: A systematic mapping",
                    "url": "https://consensus.app/papers/details/f987bba9fb5659fabf7bbf8b8ef0facf/?utm_source=claude_desktop",
                    "authors": "A. Mishra et al.",
                    "year": 2020
                },
                {
                    "n": 44,
                    "title": "DevOps in practice: A multiple case study of five companies",
                    "url": "https://consensus.app/papers/details/d82dea1c2229508c90466fae781df17e/?utm_source=claude_desktop",
                    "authors": "Lucy Ellen Lwakatare et al.",
                    "year": 2019
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                },
                {
                    "n": 50,
                    "title": "On the effects of continuous delivery on code quality: A case study in industry",
                    "url": "https://consensus.app/papers/details/abb2e61c1ebe5b79bde91b31358e05f7/?utm_source=claude_desktop",
                    "authors": "M. Rubert et al.",
                    "year": 2021
                },
                {
                    "n": 52,
                    "title": "A qualitative study of DevOps usage in practice",
                    "url": "https://consensus.app/papers/details/954cfe4e842b5932944f66c89c4fdc48/?utm_source=claude_desktop",
                    "authors": "Floris Erich et al.",
                    "year": 2017
                },
                {
                    "n": 53,
                    "title": "DevOps Adoption Benefits and Challenges in Practice: A Case Study",
                    "url": "https://consensus.app/papers/details/75c6502c14dd5b599bffd706061f3ea8/?utm_source=claude_desktop",
                    "authors": "Leah Riungu-Kalliosaari et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did users actually meet?": [
        {
            "area": "devops",
            "claimId": "devops-49",
            "claim": "Shortening the release cycle does not raise the proportion of post-release bugs users meet, and bugs are fixed faster, but users meet those bugs earlier in execution: the program crashes sooner",
            "grade": "strong",
            "boundary": "Firefox across its 2010 to 2011 transition, comparing crash rates, median uptime and the proportion of pre- and post-release bugs [81], extended with feedback from Mozilla project members [82]. Increased integration activity and the propagation of harder bugs to later versions account for part of it. The earlier-crash finding is the part practitioners do not anticipate: the same defect rate arrives sooner in a session",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Do faster releases improve software quality? An empirical case study of Mozilla Firefox",
                    "url": "https://consensus.app/papers/details/005f1b920d0853aabdb33b72ea1c2b6e/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2012
                },
                {
                    "n": 82,
                    "title": "Understanding the impact of rapid releases on software quality",
                    "url": "https://consensus.app/papers/details/d8acd07385be5951aba65790f84a1744/?utm_source=claude_desktop",
                    "authors": "F. Khomh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did you hit?": [
        {
            "area": "devops",
            "claimId": "devops-86",
            "claim": "Higher-order conflicts, meaning those that break the build or fail a test rather than overlapping textually, are harder to detect and resolve, and the available tools address mainly the textual kind",
            "grade": "moderate",
            "boundary": "208 open-source repositories, with 538 conflicts and their resolutions inspected by hand [116]. Developers resolved 64% of true textual conflicts by keeping one branch's edits complete, and resolved most higher-order conflicts by applying a similar edit at several program locations. A clean merge is not a correct merge, and that gap is what the tooling does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Characterization Study of Merge Conflicts in Java Projects",
                    "url": "https://consensus.app/papers/details/aa9480600d925ce4a8291d96ab236ed9/?utm_source=claude_desktop",
                    "authors": "Bowen Shen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What do delivery studies report?": [
        {
            "area": "devops",
            "claimId": "devops-01",
            "claim": "Continuous delivery practices reduce change failure rates and improve IT performance",
            "grade": "strong",
            "boundary": "Holds at the level of delivery outcomes and not uniformly. Klotins finds the benefits of CI/CD overstated in the literature \"without considering the contextual and domain complexities rendering some benefits infeasible\" [47], and the obstacle is usually the customer contract rather than the pipeline. Leppanen interviewed 15 companies and **none** ran a fully automatic deployment pipeline; several chose not to, on domain restrictions and customer desires [48]. Laukkanen shows that what is achievable differs between a startup and a large mature company holding a comparable product [49]. Huang reports that both the direction and the magnitude of a measured CI effect shift with the composition of the project sample [51]. Bounded further at the build level by devops-22",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "The Role of Continuous Delivery in IT and Organizational Performance",
                    "url": "https://consensus.app/papers/details/af1c68bc52ca57bc8f614ce818894e36/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2015
                },
                {
                    "n": 17,
                    "title": "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices",
                    "url": "https://consensus.app/papers/details/10f0a2f9123d5ea4ac5af9c8d85b1f43/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Towards cost-benefit evaluation for continuous software engineering activities",
                    "url": "https://consensus.app/papers/details/25508e45e1115e49bbd5f66a461e4779/?utm_source=claude_desktop",
                    "authors": "E. Klotins et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                },
                {
                    "n": 49,
                    "title": "Comparison of release engineering practices in a large mature company and a startup",
                    "url": "https://consensus.app/papers/details/0d384915c2d756b1b9ceb3ea41091942/?utm_source=claude_desktop",
                    "authors": "E. Laukkanen et al.",
                    "year": 2018
                },
                {
                    "n": 51,
                    "title": "A Taxonomy of Contextual Factors in Continuous Integration Processes",
                    "url": "https://consensus.app/papers/details/3911094fc0755b5aaa4e9896a60927ed/?utm_source=claude_desktop",
                    "authors": "Shujun Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do developers rely on instead?": [
        {
            "area": "devops",
            "claimId": "devops-89",
            "claim": "Developers monitor for merge conflicts reactively rather than continuously, and defer resolving one based on how complex they perceive the conflicting code to be, which affects the workflow of the whole team",
            "grade": "moderate",
            "boundary": "Semi-structured interviews with 10 developers across 7 open-source and commercial organisations, validated by surveys of 162 and 102 developers [119]. Developers also evaluate their own resolution visually for correctness, and those perceptions alter how much any preemptive tool actually helps",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The life-cycle of merge conflicts: processes, barriers, and strategies",
                    "url": "https://consensus.app/papers/details/12a774d62aac51cbb8bdc4c578cbbf77/?utm_source=claude_desktop",
                    "authors": "Nicholas Nelson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What do most resolutions do?": [
        {
            "area": "devops",
            "claimId": "devops-90",
            "claim": "Most merge conflicts are resolved in the simplest possible way: 99% of method-level conflicts were resolved by adopting one method directly, and 44% were caused by concurrent changes to the same position in a method",
            "grade": "moderate",
            "boundary": "10 open-source Java projects, 779 method-level conflicts [120]. Deleting a method caused 48% and renaming one caused 8%. Bounded to method granularity and to Java, where the unit of conflict is well defined",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we resolve conflict: an empirical study of method-level conflict resolution",
                    "url": "https://consensus.app/papers/details/5ed5ba892ecb514da01551958afd984b/?utm_source=claude_desktop",
                    "authors": "Ryohei Yuzuki et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What do the measurements report?": [
        {
            "area": "devops",
            "claimId": "devops-02",
            "claim": "Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate",
            "grade": "moderate",
            "boundary": "The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics",
                    "url": "https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop",
                    "authors": "Sugianto Universitas Jayabaya",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What do the studies support?": [
        {
            "area": "devops",
            "claimId": "devops-01",
            "claim": "Continuous delivery practices reduce change failure rates and improve IT performance",
            "grade": "strong",
            "boundary": "Holds at the level of delivery outcomes and not uniformly. Klotins finds the benefits of CI/CD overstated in the literature \"without considering the contextual and domain complexities rendering some benefits infeasible\" [47], and the obstacle is usually the customer contract rather than the pipeline. Leppanen interviewed 15 companies and **none** ran a fully automatic deployment pipeline; several chose not to, on domain restrictions and customer desires [48]. Laukkanen shows that what is achievable differs between a startup and a large mature company holding a comparable product [49]. Huang reports that both the direction and the magnitude of a measured CI effect shift with the composition of the project sample [51]. Bounded further at the build level by devops-22",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "The Role of Continuous Delivery in IT and Organizational Performance",
                    "url": "https://consensus.app/papers/details/af1c68bc52ca57bc8f614ce818894e36/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2015
                },
                {
                    "n": 17,
                    "title": "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices",
                    "url": "https://consensus.app/papers/details/10f0a2f9123d5ea4ac5af9c8d85b1f43/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Towards cost-benefit evaluation for continuous software engineering activities",
                    "url": "https://consensus.app/papers/details/25508e45e1115e49bbd5f66a461e4779/?utm_source=claude_desktop",
                    "authors": "E. Klotins et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                },
                {
                    "n": 49,
                    "title": "Comparison of release engineering practices in a large mature company and a startup",
                    "url": "https://consensus.app/papers/details/0d384915c2d756b1b9ceb3ea41091942/?utm_source=claude_desktop",
                    "authors": "E. Laukkanen et al.",
                    "year": 2018
                },
                {
                    "n": 51,
                    "title": "A Taxonomy of Contextual Factors in Continuous Integration Processes",
                    "url": "https://consensus.app/papers/details/3911094fc0755b5aaa4e9896a60927ed/?utm_source=claude_desktop",
                    "authors": "Shujun Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do toggles cost?": [
        {
            "area": "devops",
            "claimId": "devops-17",
            "claim": "Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects",
            "grade": "moderate",
            "boundary": "Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "How the adoption of feature toggles affects branch merges and defects in open-source projects?",
                    "url": "https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?",
                    "url": "https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "distractor",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does a capped build return?": [
        {
            "area": "devops",
            "claimId": "devops-73",
            "claim": "A build that times out is the worst outcome available: it consumes the maximum resource the service will give and returns no pass or fail signal at all, with a median duration of 19.7 minutes against 3.4 minutes for a build that resolves",
            "grade": "moderate",
            "boundary": "105,663 builds across 936 projects on one CI service [104]. 64.03% of timeout builds occur consecutively, and in those runs it takes a median of 24 hours before a build passes or fails. The timeout status of the most recent build carries the largest share of the explanatory power, which is the same history effect as devops-68",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Characterizing Timeout Builds in Continuous Integration",
                    "url": "https://consensus.app/papers/details/7c830978fb2f554491c49beb6a5d855e/?utm_source=claude_desktop",
                    "authors": "N. Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does a killed build leave you?": [
        {
            "area": "devops",
            "claimId": "devops-73",
            "claim": "A build that times out is the worst outcome available: it consumes the maximum resource the service will give and returns no pass or fail signal at all, with a median duration of 19.7 minutes against 3.4 minutes for a build that resolves",
            "grade": "moderate",
            "boundary": "105,663 builds across 936 projects on one CI service [104]. 64.03% of timeout builds occur consecutively, and in those runs it takes a median of 24 hours before a build passes or fails. The timeout status of the most recent build carries the largest share of the explanatory power, which is the same history effect as devops-68",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Characterizing Timeout Builds in Continuous Integration",
                    "url": "https://consensus.app/papers/details/7c830978fb2f554491c49beb6a5d855e/?utm_source=claude_desktop",
                    "authors": "N. Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does blocking preserve?": [
        {
            "area": "devops",
            "claimId": "devops-68",
            "claim": "The strongest single predictor of whether a build fails is the stability of the recent build history: for 10 of 14 projects, more than half of failed builds follow a previous failure, and the fail ratio of the last ten builds has a significant effect in every project studied",
            "grade": "strong",
            "boundary": "Repository commits linked to corresponding build data across 14 open-source Java projects, yielding 14 error categories [100]. Corroborated by build-outcome prediction work where the previous build is among the most influential features [110]. Test failures are the largest single error category at up to 80% of failures per project, but what that failure means is software testing's subject under ADR 0003, not this ledger's",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does comparison show?": [
        {
            "area": "devops",
            "claimId": "devops-69",
            "claim": "Build failure patterns in industry and in open source are partly shared and partly unrelated: a taxonomy over 34,182 failing builds finds some clusters common to both, such as few compilation failures against frequent testing failures, and others that appear in only one",
            "grade": "moderate",
            "boundary": "349 Java open-source projects against 418 projects at one financial organisation [101]. It is the first comparison of its kind, so the differences it reports are between one industrial setting and open source rather than between industry and open source in general",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Tale of CI Build Failures: An Open Source and a Financial Organization Perspective",
                    "url": "https://consensus.app/papers/details/bb5220430c9b5bbdadb5949842e9b6f0/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does cross-context comparison support?": [
        {
            "area": "devops",
            "claimId": "devops-69",
            "claim": "Build failure patterns in industry and in open source are partly shared and partly unrelated: a taxonomy over 34,182 failing builds finds some clusters common to both, such as few compilation failures against frequent testing failures, and others that appear in only one",
            "grade": "moderate",
            "boundary": "349 Java open-source projects against 418 projects at one financial organisation [101]. It is the first comparison of its kind, so the differences it reports are between one industrial setting and open source rather than between industry and open source in general",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Tale of CI Build Failures: An Open Source and a Financial Organization Perspective",
                    "url": "https://consensus.app/papers/details/bb5220430c9b5bbdadb5949842e9b6f0/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does eight years of data favour?": [
        {
            "area": "devops",
            "claimId": "devops-74",
            "claim": "Compilation and testing consistently consume the largest share of build time across every kind of consumer, a median of 33%, while the remaining build actions vary sharply between heavy and typical users",
            "grade": "moderate",
            "boundary": "22.2 million builds spanning 7,795 open-source projects over eight years of one CI service [105]. Heavy and typical consumers differ significantly on seven of the nine build actions and not on these two, which is what makes the finding actionable: the shared cost is the one worth optimising",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Lessons from Eight Years of Operational Data from a Continuous Integration Service: An Exploratory Case Study of CircleCI",
                    "url": "https://consensus.app/papers/details/c6a98a36c48f505d9cdd97b91706b33e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does grounded theory find?": [
        {
            "area": "devops",
            "claimId": "devops-11",
            "claim": "DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature",
            "grade": "strong",
            "boundary": "The number is a property of the literature and not of practice. Nearly a hundred distinct critical success factors are identified [11] because dozens of studies each name their own. Luz reaches the opposite conclusion from the same ground: collaboration is the core concern, \"contrasting with an existing wisdom that automation and tooling can be enough to achieve DevOps\" [54]. A question keyed here must ask what the literature reports and never which factor a team should act on. devops-12 is the claim about what actually converges",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 54,
                    "title": "Adopting DevOps in the real world: A theory, a model, and a case study",
                    "url": "https://consensus.app/papers/details/13bd21a75ed25d4391cc0e6c99a1e985/?utm_source=claude_desktop",
                    "authors": "W. Luz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-25",
            "claim": "Adopting the tooling is what makes a team DevOps",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does it make repeatable?": [
        {
            "area": "devops",
            "claimId": "devops-23",
            "claim": "Infrastructure as code eliminates configuration drift",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does it remove?": [
        {
            "area": "devops",
            "claimId": "devops-63",
            "claim": "Organisations practise continuous delivery far short of continuous deployment, and the reasons are mostly not technical: the leading confounding factors are a missing automated user-acceptance test, a manual quality check, deployment being a business decision, insufficient automated test coverage, and a highly bureaucratic deployment process",
            "grade": "strong",
            "boundary": "21 practitioner interviews followed by a survey of 98 respondents, identifying 11 confounding factors [94]. Corroborated from the other direction by the 15 companies where none had a fully automatic pipeline and several chose not to [48]. Two of the five leading factors are organisational rather than technical, which is why buying pipeline tooling does not close the gap",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Beyond Continuous Delivery: An Empirical Investigation of Continuous Deployment Challenges",
                    "url": "https://consensus.app/papers/details/00297d9cb73b5ddfa4cf500e4dad3516/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does it trade?": [
        {
            "area": "devops",
            "claimId": "devops-92",
            "claim": "Structured merge resolves more conflicts than line-based merge and causes measurably more test failures, while a combined strategy resolves as many conflicts as structured merge at significantly lower runtime",
            "grade": "moderate",
            "boundary": "7,727 merge commits replayed across 10 open-source projects, using each project's own test suite as the oracle and triangulating with manual analysis [122]. The increase in test failures is small, and it is the trade-off that automated conflict resolution asks a team to accept",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Leveraging Structure in Software Merge: An Empirical Study",
                    "url": "https://consensus.app/papers/details/1983108bdc1257d2a0813f77eee20f77/?utm_source=claude_desktop",
                    "authors": "Georg Seibt et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does mature delivery buy?": [
        {
            "area": "devops",
            "claimId": "devops-02",
            "claim": "Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate",
            "grade": "moderate",
            "boundary": "The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics",
                    "url": "https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop",
                    "authors": "Sugianto Universitas Jayabaya",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does measurement support?": [
        {
            "area": "devops",
            "claimId": "devops-17",
            "claim": "Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects",
            "grade": "moderate",
            "boundary": "Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "How the adoption of feature toggles affects branch merges and defects in open-source projects?",
                    "url": "https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?",
                    "url": "https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does modelling buy you?": [
        {
            "area": "devops",
            "claimId": "devops-57",
            "claim": "A change-risk model finds about 35% of all defect-inducing changes for 20% of the effort it would take to inspect every change",
            "grade": "moderate",
            "boundary": "The effort-aware evaluation of just-in-time quality assurance across eleven projects [89]. It is a claim about where to spend review attention, not about catching everything, and the remaining 65% is the accepted cost",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does ordering buy?": [
        {
            "area": "devops",
            "claimId": "devops-80",
            "claim": "The whole body of build optimisation research divides into exactly two problems, long build durations and build failures, and the most recent work adds a third category of flaky build failures caused by environmental issues rather than by code",
            "grade": "moderate",
            "boundary": "A systematic review of 97 studies published between 2006 and 2024, which also identifies eight publicly available datasets [111]. A claim about what the literature covers rather than about what a team should do, in the shape of devops-11",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Build Optimization: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/e1ade9c1fe575999a313d427517ea2fe/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does productivity research offer?": [
        {
            "area": "devops",
            "claimId": "devops-98",
            "claim": "Developer productivity cannot be captured by a single quantitative indicator, and every framework that has survived contact with practice is multidimensional",
            "grade": "moderate",
            "boundary": "Argued from the dimensions of satisfaction, performance, activity, communication and efficiency [62], operationalised through developer experience [126], and grounded in a systematic synthesis of 25 factors and 33 relationships over thirty years of literature. Bounded as a negative claim: it says what a measure cannot do, and does not establish which multidimensional framework is right",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                },
                {
                    "n": 126,
                    "title": "DevEx: What Actually Drives Productivity",
                    "url": "https://consensus.app/papers/details/d44ac5c837f35cd3ba1cbcabfceb5a3e/?utm_source=claude_desktop",
                    "authors": "Abi Noda et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does rebasing not remove?": [
        {
            "area": "devops",
            "claimId": "devops-91",
            "claim": "Rebasing is widely used in pull requests, and in 34.2% of rebase scenarios that produced no conflict the developer added new changes during the rebase itself, so the rewritten history is not the history that was reviewed",
            "grade": "moderate",
            "boundary": "GitHub pull request APIs, which is the first data able to see rebases at all: earlier studies identified merges by commits with more than one parent and therefore missed every rebase [121]. Conflict resolution strategies during a rebase resemble those for explicit merges, so the new finding is the silent editing rather than the conflicts",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Understanding Merge Conflicts and Resolutions in Git Rebases",
                    "url": "https://consensus.app/papers/details/8ed27df66a24526a8659e7ad49b2f114/?utm_source=claude_desktop",
                    "authors": "Tao Ji et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does replication show?": [
        {
            "area": "devops",
            "claimId": "devops-62",
            "claim": "The association between code review measures and post-release defects is unstable and mostly indirect: models without review predictors fit as well or better, and prior defects, module size and authorship carry the relationship instead",
            "grade": "moderate",
            "boundary": "A replication of devops-61 on Google Chrome, discussed with the original author, using Bayesian network models to expose the inter-relationships [93]. The indirect path it finds is real: a change with no review discussion tends to sit in a file with many prior defects, which is what raises post-release defects. So review still matters and not in the way the coverage measure implies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Do code review measures explain the incidence of post-release defects?",
                    "url": "https://consensus.app/papers/details/4a5dc9b4f3895ddeb190b7fc85fc18d3/?utm_source=claude_desktop",
                    "authors": "Andrey Krutauz et al.",
                    "year": 2020
                },
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does review coverage measure?": [
        {
            "area": "devops",
            "claimId": "devops-62",
            "claim": "The association between code review measures and post-release defects is unstable and mostly indirect: models without review predictors fit as well or better, and prior defects, module size and authorship carry the relationship instead",
            "grade": "moderate",
            "boundary": "A replication of devops-61 on Google Chrome, discussed with the original author, using Bayesian network models to expose the inter-relationships [93]. The indirect path it finds is real: a change with no review discussion tends to sit in a file with many prior defects, which is what raises post-release defects. So review still matters and not in the way the coverage measure implies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Do code review measures explain the incidence of post-release defects?",
                    "url": "https://consensus.app/papers/details/4a5dc9b4f3895ddeb190b7fc85fc18d3/?utm_source=claude_desktop",
                    "authors": "Andrey Krutauz et al.",
                    "year": 2020
                },
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does shortening it trade against?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does squashing not prevent?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that consistency mean?": [
        {
            "area": "devops",
            "claimId": "devops-32",
            "claim": "The same security smells appear at comparable rates across infrastructure languages: 46,600 occurrences in 50,323 Ansible and Chef scripts, including 7,849 hard-coded passwords",
            "grade": "strong",
            "boundary": "A replication of devops-31 on two different languages, plus two smells the original did not have: a missing default in a case statement, and no integrity check [65]. Agreement on 65 of 94 bug reports. The consistency across Puppet, Ansible and Chef is what makes the pair strong rather than either alone",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Security Smells in Ansible and Chef Scripts",
                    "url": "https://consensus.app/papers/details/01e01979328c5b0baa82f2b3dcadaa0c/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                },
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that count miss?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that count reflect?": [
        {
            "area": "devops",
            "claimId": "devops-11",
            "claim": "DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature",
            "grade": "strong",
            "boundary": "The number is a property of the literature and not of practice. Nearly a hundred distinct critical success factors are identified [11] because dozens of studies each name their own. Luz reaches the opposite conclusion from the same ground: collaboration is the core concern, \"contrasting with an existing wisdom that automation and tooling can be enough to achieve DevOps\" [54]. A question keyed here must ask what the literature reports and never which factor a team should act on. devops-12 is the claim about what actually converges",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 54,
                    "title": "Adopting DevOps in the real world: A theory, a model, and a case study",
                    "url": "https://consensus.app/papers/details/13bd21a75ed25d4391cc0e6c99a1e985/?utm_source=claude_desktop",
                    "authors": "W. Luz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that expose?": [
        {
            "area": "devops",
            "claimId": "devops-72",
            "claim": "A build marked successful is not proof the work was done: 11% of successful jobs are rerun, 35% of those reruns happen more than 24 hours later, and silently failing jobs that report success while skipping part of their tasks are a documented category",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects, modelled over 32 variables, plus analysis of 92 public issues yielding 11 categories of silent failure [103]. The most frequent are artifact operation errors, caching errors and ignored exit codes. Bounded to one industrial setting, and the rerun rate is a proxy for the silent failure rather than a direct count of it",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that gap count as?": [
        {
            "area": "devops",
            "claimId": "devops-50",
            "claim": "Rapid releases deliver a fixed issue to users more slowly rather than faster: a median 54% longer, about 57 days, than traditional releases, and 98% of fixed issues had their integration delayed by at least one release",
            "grade": "strong",
            "boundary": "72,114 Firefox issue reports plus a qualitative study with 37 contributors from Firefox, Eclipse and ArgoUML [83]. The mechanism is prioritisation: traditional releases prioritise the backlog and rapid releases prioritise what was fixed in the current cycle. Shipping fixes faster is the main stated motivation for adopting rapid releases and it is the one thing the data does not support; the benefits that survive are stability and user feedback",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The impact of rapid release cycles on the integration delay of fixed issues",
                    "url": "https://consensus.app/papers/details/dd92e5bda84d53a3967708c92221077a/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that guarantee?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that leave uncovered?": [
        {
            "area": "devops",
            "claimId": "devops-47",
            "claim": "Orchestration configuration defects include categories no previously studied system exhibited, and the available static analysis tools miss more than half of them: 719 defects in 15 categories across 2,260 scripts, 7 categories new, and 8 publicly available tools detect only 8 of the 15",
            "grade": "moderate",
            "boundary": "Qualitative analysis over open-source repositories, with a purpose-built linter finding 26 previously unknown defects of which 19 were fixed by practitioners [80]. Precision and recall are highest for defects about data fields, which is where the tooling is strongest and the risk is lowest",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Configuration Defects in Kubernetes",
                    "url": "https://consensus.app/papers/details/830bd590638c5d6aa3fe3ed0e438cef2/?utm_source=claude_desktop",
                    "authors": "Yue Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that list undercount?": [
        {
            "area": "devops",
            "claimId": "devops-36",
            "claim": "Detecting an infrastructure security smell accurately needs control and data flow rather than syntax: over 55% of security smells involve data-flow indirection and over 32% require a whole-project analysis to find at all",
            "grade": "moderate",
            "boundary": "Measured across more than 15,000 Ansible scripts, against an oracle of 243 real security smells [69]. This bounds every tool result above it, including devops-31 and devops-32, whose detectors are syntactic and therefore report a floor",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Control and Data Flow in Security Smell Detection for Infrastructure as Code: Is It Worth the Effort?",
                    "url": "https://consensus.app/papers/details/652a4b4d8ce45e5a8b9630dc6641dc5e/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that make harder?": [
        {
            "area": "devops",
            "claimId": "devops-68",
            "claim": "The strongest single predictor of whether a build fails is the stability of the recent build history: for 10 of 14 projects, more than half of failed builds follow a previous failure, and the fail ratio of the last ten builds has a significant effect in every project studied",
            "grade": "strong",
            "boundary": "Repository commits linked to corresponding build data across 14 open-source Java projects, yielding 14 error categories [100]. Corroborated by build-outcome prediction work where the previous build is among the most influential features [110]. Test failures are the largest single error category at up to 80% of failures per project, but what that failure means is software testing's subject under ADR 0003, not this ledger's",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that measure?": [
        {
            "area": "devops",
            "claimId": "devops-27",
            "claim": "Deployment frequency does not by itself affect developer productivity or software quality; what improves is release and deployment automation, which in turn reduces developer workload",
            "grade": "moderate",
            "boundary": "Seven years of Facebook Android metrics as the release cadence went from every eight weeks to every week [19], alongside the Facebook and OANDA study [18]. The mechanism the authors propose is that raising the frequency forces the automation, so the automation is the cause and the frequency is the forcing function. A question keyed here must not promise that deploying more often is itself the benefit",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-24",
            "claim": "Deploying more often makes a team more productive",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that number show?": [
        {
            "area": "devops",
            "claimId": "devops-11",
            "claim": "DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature",
            "grade": "strong",
            "boundary": "The number is a property of the literature and not of practice. Nearly a hundred distinct critical success factors are identified [11] because dozens of studies each name their own. Luz reaches the opposite conclusion from the same ground: collaboration is the core concern, \"contrasting with an existing wisdom that automation and tooling can be enough to achieve DevOps\" [54]. A question keyed here must ask what the literature reports and never which factor a team should act on. devops-12 is the claim about what actually converges",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 54,
                    "title": "Adopting DevOps in the real world: A theory, a model, and a case study",
                    "url": "https://consensus.app/papers/details/13bd21a75ed25d4391cc0e6c99a1e985/?utm_source=claude_desktop",
                    "authors": "W. Luz et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that overlap raise?": [
        {
            "area": "devops",
            "claimId": "devops-85",
            "claim": "Refactoring is involved in 22% of merge conflicts, certain refactoring types such as extract method disproportionately so, and conflicts involving refactored code are more complex than those without",
            "grade": "moderate",
            "boundary": "Nearly 3,000 well-engineered open-source Java repositories against 15 popular refactoring types [115]. 22% is a floor rather than a total, because only a subset of possible refactoring types was studied. It bounds any advice to refactor freely on a long-lived branch",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Are Refactorings to Blame? An Empirical Study of Refactorings in Merge Conflicts",
                    "url": "https://consensus.app/papers/details/b327eda116f656738dded73222bbc05d/?utm_source=claude_desktop",
                    "authors": "M. Mahmoudi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that pattern do to build times?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that pattern mean?": [
        {
            "area": "devops",
            "claimId": "devops-68",
            "claim": "The strongest single predictor of whether a build fails is the stability of the recent build history: for 10 of 14 projects, more than half of failed builds follow a previous failure, and the fail ratio of the last ten builds has a significant effect in every project studied",
            "grade": "strong",
            "boundary": "Repository commits linked to corresponding build data across 14 open-source Java projects, yielding 14 error categories [100]. Corroborated by build-outcome prediction work where the previous build is among the most influential features [110]. Test failures are the largest single error category at up to 80% of failures per project, but what that failure means is software testing's subject under ADR 0003, not this ledger's",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "An Empirical Analysis of Build Failures in the Continuous Integration Workflows of Java-Based Open-Source Software",
                    "url": "https://consensus.app/papers/details/1d626d46bfd4543d8edc43d754cf96b2/?utm_source=claude_desktop",
                    "authors": "T. Rausch et al.",
                    "year": 2017
                },
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that policy miss?": [
        {
            "area": "devops",
            "claimId": "devops-91",
            "claim": "Rebasing is widely used in pull requests, and in 34.2% of rebase scenarios that produced no conflict the developer added new changes during the rebase itself, so the rewritten history is not the history that was reviewed",
            "grade": "moderate",
            "boundary": "GitHub pull request APIs, which is the first data able to see rebases at all: earlier studies identified merges by commits with more than one parent and therefore missed every rebase [121]. Conflict resolution strategies during a rebase resemble those for explicit merges, so the new finding is the silent editing rather than the conflicts",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Understanding Merge Conflicts and Resolutions in Git Rebases",
                    "url": "https://consensus.app/papers/details/8ed27df66a24526a8659e7ad49b2f114/?utm_source=claude_desktop",
                    "authors": "Tao Ji et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that question fail to find?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that raise?": [
        {
            "area": "devops",
            "claimId": "devops-85",
            "claim": "Refactoring is involved in 22% of merge conflicts, certain refactoring types such as extract method disproportionately so, and conflicts involving refactored code are more complex than those without",
            "grade": "moderate",
            "boundary": "Nearly 3,000 well-engineered open-source Java repositories against 15 popular refactoring types [115]. 22% is a floor rather than a total, because only a subset of possible refactoring types was studied. It bounds any advice to refactor freely on a long-lived branch",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Are Refactorings to Blame? An Empirical Study of Refactorings in Merge Conflicts",
                    "url": "https://consensus.app/papers/details/b327eda116f656738dded73222bbc05d/?utm_source=claude_desktop",
                    "authors": "M. Mahmoudi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that reliably shrink?": [
        {
            "area": "devops",
            "claimId": "devops-41",
            "claim": "Container smells cost image size measurably: repairing 16,145 smells across 11,313 Dockerfiles removed 48.06 MB on average, about 4.6% of an image, and up to 89% of image size in specific cases",
            "grade": "moderate",
            "boundary": "The most impactful smells relate to package managers, are common, and are relatively easy to fix [74]. 26 of 34 pull requests offering the fix were merged, contributing a 3.46 GB saving, so the effect is real and accepted by maintainers",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Empirical Study of the Docker Smells Impact on the Image Size",
                    "url": "https://consensus.app/papers/details/d3f44a0d43d45aae864ff0ac1488e606/?utm_source=claude_desktop",
                    "authors": "Thomas Durieux",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that show?": [
        {
            "area": "devops",
            "claimId": "devops-92",
            "claim": "Structured merge resolves more conflicts than line-based merge and causes measurably more test failures, while a combined strategy resolves as many conflicts as structured merge at significantly lower runtime",
            "grade": "moderate",
            "boundary": "7,727 merge commits replayed across 10 open-source projects, using each project's own test suite as the oracle and triangulating with manual analysis [122]. The increase in test failures is small, and it is the trade-off that automated conflict resolution asks a team to accept",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Leveraging Structure in Software Merge: An Empirical Study",
                    "url": "https://consensus.app/papers/details/1983108bdc1257d2a0813f77eee20f77/?utm_source=claude_desktop",
                    "authors": "Georg Seibt et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that similarity suggest?": [
        {
            "area": "devops",
            "claimId": "devops-75",
            "claim": "Deciding whether a build failure has anything to do with your own change costs a median of four hours, and unrelated test failures account for 20% of the cases developers judge unrelated",
            "grade": "moderate",
            "boundary": "77,354 build failures from 7 open-source projects, with a document analysis of 371 sampled unrelated failures [106]. The indicators that predict an unrelated failure are the latency from patch to triggering push, similarity of the error message to recent failures, and the number of comments preceding it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that tag actually give?": [
        {
            "area": "devops",
            "claimId": "devops-39",
            "claim": "Missing version pinning is the single largest source of container definition quality issues at 28.6%, and about a third of Dockerfiles in a representative sample could not be built at all",
            "grade": "strong",
            "boundary": "Over 70,000 Dockerfiles, with the 34% build failure measured on a representative sample of 560 projects [72]. Corroborated at far greater scale by devops-40 and across 9.4 million Dockerfiles by the World of Code replication",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "An Empirical Analysis of the Docker Container Ecosystem on GitHub",
                    "url": "https://consensus.app/papers/details/68b456471a745afb8f8f27541f10f528/?utm_source=claude_desktop",
                    "authors": "Jürgen Cito et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the analysis show?": [
        {
            "area": "devops",
            "claimId": "devops-90",
            "claim": "Most merge conflicts are resolved in the simplest possible way: 99% of method-level conflicts were resolved by adopting one method directly, and 44% were caused by concurrent changes to the same position in a method",
            "grade": "moderate",
            "boundary": "10 open-source Java projects, 779 method-level conflicts [120]. Deleting a method caused 48% and renaming one caused 8%. Bounded to method granularity and to Java, where the unit of conflict is well defined",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "How we resolve conflict: an empirical study of method-level conflict resolution",
                    "url": "https://consensus.app/papers/details/5ed5ba892ecb514da01551958afd984b/?utm_source=claude_desktop",
                    "authors": "Ryohei Yuzuki et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the bug data say?": [
        {
            "area": "devops",
            "claimId": "devops-38",
            "claim": "Infrastructure code is not immune to ordinary programming faults: 360 catalogued bugs across Ansible, Puppet and Chef, many reproducible only under particular system state such as an operating-system version",
            "grade": "moderate",
            "boundary": "The first in-depth study of bug characteristics in these ecosystems, covering how the bugs manifest, their root causes, their reproduction requirements and their fixes [71]. The reproduction requirement is the practically important half: a declarative specification does not make a fault deterministic",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "When Your Infrastructure Is a Buggy Program: Understanding Faults in Infrastructure as Code Ecosystems",
                    "url": "https://consensus.app/papers/details/58a30dbe683d547f8f4a826de30cbbd3/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the cadence evidence show?": [
        {
            "area": "devops",
            "claimId": "devops-50",
            "claim": "Rapid releases deliver a fixed issue to users more slowly rather than faster: a median 54% longer, about 57 days, than traditional releases, and 98% of fixed issues had their integration delayed by at least one release",
            "grade": "strong",
            "boundary": "72,114 Firefox issue reports plus a qualitative study with 37 contributors from Firefox, Eclipse and ArgoUML [83]. The mechanism is prioritisation: traditional releases prioritise the backlog and rapid releases prioritise what was fixed in the current cycle. Shipping fixes faster is the main stated motivation for adopting rapid releases and it is the one thing the data does not support; the benefits that survive are stability and user feedback",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The impact of rapid release cycles on the integration delay of fixed issues",
                    "url": "https://consensus.app/papers/details/dd92e5bda84d53a3967708c92221077a/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the case study support?": [
        {
            "area": "devops",
            "claimId": "devops-08",
            "claim": "DevOps adoption improves software delivery speed and software/code quality through more frequent releases",
            "grade": "strong",
            "boundary": "The product half holds and the source-code half does not. Rubert followed one company for 12 months: delivered product quality improved on defects reported by customers, demands delivered a month, and user satisfaction, while the number of bugs, security vulnerabilities, code smells, duplicated code and complexity did not [50]. So \"improves quality\" is supported for what the customer receives and unsupported for what the repository contains. Riungu-Kalliosaari also records that DevOps \"might not be suitable for all industries\", with dissimilar development and production environments as the technical barrier [53]",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop",
                    "authors": "Usman Hamza et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "DevOps and software quality: A systematic mapping",
                    "url": "https://consensus.app/papers/details/f987bba9fb5659fabf7bbf8b8ef0facf/?utm_source=claude_desktop",
                    "authors": "A. Mishra et al.",
                    "year": 2020
                },
                {
                    "n": 44,
                    "title": "DevOps in practice: A multiple case study of five companies",
                    "url": "https://consensus.app/papers/details/d82dea1c2229508c90466fae781df17e/?utm_source=claude_desktop",
                    "authors": "Lucy Ellen Lwakatare et al.",
                    "year": 2019
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                },
                {
                    "n": 50,
                    "title": "On the effects of continuous delivery on code quality: A case study in industry",
                    "url": "https://consensus.app/papers/details/abb2e61c1ebe5b79bde91b31358e05f7/?utm_source=claude_desktop",
                    "authors": "M. Rubert et al.",
                    "year": 2021
                },
                {
                    "n": 52,
                    "title": "A qualitative study of DevOps usage in practice",
                    "url": "https://consensus.app/papers/details/954cfe4e842b5932944f66c89c4fdc48/?utm_source=claude_desktop",
                    "authors": "Floris Erich et al.",
                    "year": 2017
                },
                {
                    "n": 53,
                    "title": "DevOps Adoption Benefits and Challenges in Practice: A Case Study",
                    "url": "https://consensus.app/papers/details/75c6502c14dd5b599bffd706061f3ea8/?utm_source=claude_desktop",
                    "authors": "Leah Riungu-Kalliosaari et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the data say happens?": [
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the data support?": [
        {
            "area": "devops",
            "claimId": "devops-85",
            "claim": "Refactoring is involved in 22% of merge conflicts, certain refactoring types such as extract method disproportionately so, and conflicts involving refactored code are more complex than those without",
            "grade": "moderate",
            "boundary": "Nearly 3,000 well-engineered open-source Java repositories against 15 popular refactoring types [115]. 22% is a floor rather than a total, because only a subset of possible refactoring types was studied. It bounds any advice to refactor freely on a long-lived branch",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Are Refactorings to Blame? An Empirical Study of Refactorings in Merge Conflicts",
                    "url": "https://consensus.app/papers/details/b327eda116f656738dded73222bbc05d/?utm_source=claude_desktop",
                    "authors": "M. Mahmoudi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the defect data point at?": [
        {
            "area": "devops",
            "claimId": "devops-66",
            "claim": "Defects that escape testing concentrate in older, frequently modified, high-churn components and take longer and more complex fixes than defects caught before release",
            "grade": "moderate",
            "boundary": "Over 14,000 defects mined from open-source C, C++ and Java systems [97]. The authors conclude that residual defects arise from evolutionary and process dynamics rather than from code structure alone, which points release-gating attention at history rather than at complexity",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What Makes Software Bugs Escape Testing? Evidence from a Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/422a4f48a80752aea6f56d54d15cf458/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the evidence favour first?": [
        {
            "area": "devops",
            "claimId": "devops-78",
            "claim": "What correlates with outcomes is the continuous integration sub-practices a team upholds rather than the presence of the service: build activity and commit activity correlate with merged pull requests, and build activity, build health and time to fix broken builds correlate with the number of bug-related issues",
            "grade": "moderate",
            "boundary": "90 open-source projects tracked over two years with regression models, plus a qualitative document analysis [109]. Most earlier work measured adopting a CI service and not the sub-practices, which is why this claim and devops-70 belong together",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Investigating the Impact of Continuous Integration Practices on the Productivity and Quality of Open-Source Projects",
                    "url": "https://consensus.app/papers/details/4aad16d49ee15e7fb3a601733326d689/?utm_source=claude_desktop",
                    "authors": "Jadson Santos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence favour instead?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence prefer?": [
        {
            "area": "devops",
            "claimId": "devops-06",
            "claim": "Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows",
            "grade": "moderate",
            "boundary": "The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Branching Strategies for Developing New Features within the Context of Continuous Delivery",
                    "url": "https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop",
                    "authors": "K. Schneid",
                    "year": 2017
                },
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the fault catalogue show?": [
        {
            "area": "devops",
            "claimId": "devops-38",
            "claim": "Infrastructure code is not immune to ordinary programming faults: 360 catalogued bugs across Ansible, Puppet and Chef, many reproducible only under particular system state such as an operating-system version",
            "grade": "moderate",
            "boundary": "The first in-depth study of bug characteristics in these ecosystems, covering how the bugs manifest, their root causes, their reproduction requirements and their fixes [71]. The reproduction requirement is the practically important half: a declarative specification does not make a fault deterministic",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "When Your Infrastructure Is a Buggy Program: Understanding Faults in Infrastructure as Code Ecosystems",
                    "url": "https://consensus.app/papers/details/58a30dbe683d547f8f4a826de30cbbd3/?utm_source=claude_desktop",
                    "authors": "Georgios-Petros Drosos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the field divide into?": [
        {
            "area": "devops",
            "claimId": "devops-80",
            "claim": "The whole body of build optimisation research divides into exactly two problems, long build durations and build failures, and the most recent work adds a third category of flaky build failures caused by environmental issues rather than by code",
            "grade": "moderate",
            "boundary": "A systematic review of 97 studies published between 2006 and 2024, which also identifies eight publicly available datasets [111]. A claim about what the literature covers rather than about what a team should do, in the shape of devops-11",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Build Optimization: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/e1ade9c1fe575999a313d427517ea2fe/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the governance evidence support?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the large study say?": [
        {
            "area": "devops",
            "claimId": "devops-93",
            "claim": "Whether a pull request is accepted is explained by a small number of factors, and the most important of them is whether the integrator is the same person as the submitter",
            "grade": "moderate",
            "boundary": "3,347,937 pull requests with 95 features across 11,230 projects, modelled with mixed-effects logistic regression after a systematic review to select the factors [123]. The influence of a factor changes with project maturity: the hotness of the area a pull request touches matters early in a project and stops mattering as it matures",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Pull Request Decisions Explained: An Empirical Overview",
                    "url": "https://consensus.app/papers/details/a277299a8d6c5fafb1a759fe6abdd501/?utm_source=claude_desktop",
                    "authors": "Xunhui Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the literature hold?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-95",
            "claim": "The value of a dedicated platform team is established practice",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the mapping suggest?": [
        {
            "area": "devops",
            "claimId": "devops-100",
            "claim": "Developer experience research does not trace its own outcomes: of 160 empirical studies only 39 follow a full chain from an intervention through a software outcome to a business measure, and quality measures are affected more often than productivity ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of studies published between 2006 and 2024, identifying 146 unique interventions [128]. That quality is affected more often than productivity runs against the usual emphasis, and cognitive load and motivation remain the least explored intervention types",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Designing with Dev-X: A systematic mapping of Developer Experience interventions and their business impact",
                    "url": "https://consensus.app/papers/details/050151361a035841b5aaf228b4400fcf/?utm_source=claude_desktop",
                    "authors": "A. Qayum et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the measurement literature allow?": [
        {
            "area": "devops",
            "claimId": "devops-103",
            "claim": "Cognitive load in software work is measured mostly by proxy and mostly in the laboratory: 62% of studies combine sensors, 83% measure during programming tasks, and the precision of the techniques in realistic scenarios remains low",
            "grade": "moderate",
            "boundary": "A systematic mapping narrowing 4,175 articles to 63 primary studies across 11 search engines [131]. Read alongside devops-94: platform engineering claims to reduce cognitive load, and the field cannot yet measure cognitive load reliably outside a laboratory. The two gaps compound",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Measuring the cognitive load of software developers: An extended Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/daab8563c58e5391bdc93b0271a3f492/?utm_source=claude_desktop",
                    "authors": "L. Gonçales et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the measurement show?": [
        {
            "area": "devops",
            "claimId": "devops-17",
            "claim": "Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects",
            "grade": "moderate",
            "boundary": "Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "How the adoption of feature toggles affects branch merges and defects in open-source projects?",
                    "url": "https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?",
                    "url": "https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the model rank on?": [
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the operational data suggest?": [
        {
            "area": "devops",
            "claimId": "devops-74",
            "claim": "Compilation and testing consistently consume the largest share of build time across every kind of consumer, a median of 33%, while the remaining build actions vary sharply between heavy and typical users",
            "grade": "moderate",
            "boundary": "22.2 million builds spanning 7,795 open-source projects over eight years of one CI service [105]. Heavy and typical consumers differ significantly on seven of the nine build actions and not on these two, which is what makes the finding actionable: the shared cost is the one worth optimising",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Lessons from Eight Years of Operational Data from a Continuous Integration Service: An Exploratory Case Study of CircleCI",
                    "url": "https://consensus.app/papers/details/c6a98a36c48f505d9cdd97b91706b33e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the rebase data show?": [
        {
            "area": "devops",
            "claimId": "devops-91",
            "claim": "Rebasing is widely used in pull requests, and in 34.2% of rebase scenarios that produced no conflict the developer added new changes during the rebase itself, so the rewritten history is not the history that was reviewed",
            "grade": "moderate",
            "boundary": "GitHub pull request APIs, which is the first data able to see rebases at all: earlier studies identified merges by commits with more than one parent and therefore missed every rebase [121]. Conflict resolution strategies during a rebase resemble those for explicit merges, so the new finding is the silent editing rather than the conflicts",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Understanding Merge Conflicts and Resolutions in Git Rebases",
                    "url": "https://consensus.app/papers/details/8ed27df66a24526a8659e7ad49b2f114/?utm_source=claude_desktop",
                    "authors": "Tao Ji et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the removal data show?": [
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-23",
            "claim": "Infrastructure as code eliminates configuration drift",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the replication show?": [
        {
            "area": "devops",
            "claimId": "devops-62",
            "claim": "The association between code review measures and post-release defects is unstable and mostly indirect: models without review predictors fit as well or better, and prior defects, module size and authorship carry the relationship instead",
            "grade": "moderate",
            "boundary": "A replication of devops-61 on Google Chrome, discussed with the original author, using Bayesian network models to expose the inter-relationships [93]. The indirect path it finds is real: a change with no review discussion tends to sit in a file with many prior defects, which is what raises post-release defects. So review still matters and not in the way the coverage measure implies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Do code review measures explain the incidence of post-release defects?",
                    "url": "https://consensus.app/papers/details/4a5dc9b4f3895ddeb190b7fc85fc18d3/?utm_source=claude_desktop",
                    "authors": "Andrey Krutauz et al.",
                    "year": 2020
                },
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-61",
            "claim": "Code review coverage, participation and reviewer expertise each share a significant association with post-release defects",
            "grade": "moderate",
            "boundary": "Qt, VTK and ITK [92]. Bounded hard by devops-62, which failed to reproduce the effect as a direct one",
            "role": "distractor",
            "sources": [
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the research warn about?": [
        {
            "area": "devops",
            "claimId": "devops-98",
            "claim": "Developer productivity cannot be captured by a single quantitative indicator, and every framework that has survived contact with practice is multidimensional",
            "grade": "moderate",
            "boundary": "Argued from the dimensions of satisfaction, performance, activity, communication and efficiency [62], operationalised through developer experience [126], and grounded in a systematic synthesis of 25 factors and 33 relationships over thirty years of literature. Bounded as a negative claim: it says what a measure cannot do, and does not establish which multidimensional framework is right",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                },
                {
                    "n": 126,
                    "title": "DevEx: What Actually Drives Productivity",
                    "url": "https://consensus.app/papers/details/d44ac5c837f35cd3ba1cbcabfceb5a3e/?utm_source=claude_desktop",
                    "authors": "Abi Noda et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the review let you distinguish?": [
        {
            "area": "devops",
            "claimId": "devops-101",
            "claim": "The developer-experience factors with the strongest positive influence on productivity are available resources, expertise relevant to the allocated task, and fewer interruptions, while code complexity, heterogeneous task contexts and non-adherence to standardisation harm both experience and productivity",
            "grade": "moderate",
            "boundary": "218 papers characterised against a grounded content analysis, yielding 33 factors and 41 practices across 10 themes [129]. The evidence strength per factor varies from merely mentioned to substantiated by positivist evaluation, and the article records which, so a question keyed here must not present all factors as equally established",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "A Systematic Literature Review on the Influence of Enhanced Developer Experience on Developers' Productivity: Factors, Practices, and Recommendations",
                    "url": "https://consensus.app/papers/details/b9cbfc9223ed5eb19bf578fef21f3d64/?utm_source=claude_desktop",
                    "authors": "Abdul Razzaq et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the review provide?": [
        {
            "area": "devops",
            "claimId": "devops-101",
            "claim": "The developer-experience factors with the strongest positive influence on productivity are available resources, expertise relevant to the allocated task, and fewer interruptions, while code complexity, heterogeneous task contexts and non-adherence to standardisation harm both experience and productivity",
            "grade": "moderate",
            "boundary": "218 papers characterised against a grounded content analysis, yielding 33 factors and 41 practices across 10 themes [129]. The evidence strength per factor varies from merely mentioned to substantiated by positivist evaluation, and the article records which, so a question keyed here must not present all factors as equally established",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "A Systematic Literature Review on the Influence of Enhanced Developer Experience on Developers' Productivity: Factors, Practices, and Recommendations",
                    "url": "https://consensus.app/papers/details/b9cbfc9223ed5eb19bf578fef21f3d64/?utm_source=claude_desktop",
                    "authors": "Abdul Razzaq et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the review recommend?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the review say about that mechanism?": [
        {
            "area": "devops",
            "claimId": "devops-96",
            "claim": "No peer-reviewed empirical evidence exists for the effectiveness of scorecards, the primary governance mechanism inside internal developer platforms, despite their widespread commercial adoption",
            "grade": "moderate",
            "boundary": "Identified as the most striking gap in the same multivocal review [124]. It is a claim about an absence, and it is entered because the absence is measured rather than assumed: the review tiers its sources by provenance and assesses grey literature against a published framework",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the risk model say?": [
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the rule not catch?": [
        {
            "area": "devops",
            "claimId": "devops-91",
            "claim": "Rebasing is widely used in pull requests, and in 34.2% of rebase scenarios that produced no conflict the developer added new changes during the rebase itself, so the rewritten history is not the history that was reviewed",
            "grade": "moderate",
            "boundary": "GitHub pull request APIs, which is the first data able to see rebases at all: earlier studies identified merges by commits with more than one parent and therefore missed every rebase [121]. Conflict resolution strategies during a rebase resemble those for explicit merges, so the new finding is the silent editing rather than the conflicts",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Understanding Merge Conflicts and Resolutions in Git Rebases",
                    "url": "https://consensus.app/papers/details/8ed27df66a24526a8659e7ad49b2f114/?utm_source=claude_desktop",
                    "authors": "Tao Ji et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the shared number miss?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the source review advise?": [
        {
            "area": "devops",
            "claimId": "devops-98",
            "claim": "Developer productivity cannot be captured by a single quantitative indicator, and every framework that has survived contact with practice is multidimensional",
            "grade": "moderate",
            "boundary": "Argued from the dimensions of satisfaction, performance, activity, communication and efficiency [62], operationalised through developer experience [126], and grounded in a systematic synthesis of 25 factors and 33 relationships over thirty years of literature. Bounded as a negative claim: it says what a measure cannot do, and does not establish which multidimensional framework is right",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                },
                {
                    "n": 126,
                    "title": "DevEx: What Actually Drives Productivity",
                    "url": "https://consensus.app/papers/details/d44ac5c837f35cd3ba1cbcabfceb5a3e/?utm_source=claude_desktop",
                    "authors": "Abi Noda et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the theory point at?": [
        {
            "area": "devops",
            "claimId": "devops-10",
            "claim": "Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints",
            "grade": "strong",
            "boundary": "Consistent across a decade and five countries, and it is `strong` by convergence rather than on any one study: 11 impediments in one company [55], five inhibiting factors in South African organisations [56], ten critical challenges [25], a six-month diary study in a UK SME [26], and the same five categories again [10]. The boundary is what it does not say. This is a list of what practitioners report blocking them, not a measurement of which barrier costs most, and no study consulted ranks them by measured effect on delivery",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop",
                    "authors": "Akalanka Nayanajith et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Management challenges for DevOps adoption within UK SMEs",
                    "url": "https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop",
                    "authors": "Stephen D. Jones et al.",
                    "year": 2016
                },
                {
                    "n": 55,
                    "title": "DevOps: A Definition and Perceived Adoption Impediments",
                    "url": "https://consensus.app/papers/details/e2be54fd86785e04931088b29f51b826/?utm_source=claude_desktop",
                    "authors": "Jens Smeds et al.",
                    "year": 2015
                },
                {
                    "n": 56,
                    "title": "Factors inhibiting the adoption of DevOps in large organisations: South African context",
                    "url": "https://consensus.app/papers/details/6d6535c1dadc5164924e4bee9d57708d/?utm_source=claude_desktop",
                    "authors": "Morgan B. Kamuto et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the toggle research report?": [
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the tooling cover?": [
        {
            "area": "devops",
            "claimId": "devops-47",
            "claim": "Orchestration configuration defects include categories no previously studied system exhibited, and the available static analysis tools miss more than half of them: 719 defects in 15 categories across 2,260 scripts, 7 categories new, and 8 publicly available tools detect only 8 of the 15",
            "grade": "moderate",
            "boundary": "Qualitative analysis over open-source repositories, with a purpose-built linter finding 26 previously unknown defects of which 19 were fixed by practitioners [80]. Precision and recall are highest for defects about data fields, which is where the tooling is strongest and the risk is lowest",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Configuration Defects in Kubernetes",
                    "url": "https://consensus.app/papers/details/830bd590638c5d6aa3fe3ed0e438cef2/?utm_source=claude_desktop",
                    "authors": "Yue Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the wait add?": [
        {
            "area": "devops",
            "claimId": "devops-50",
            "claim": "Rapid releases deliver a fixed issue to users more slowly rather than faster: a median 54% longer, about 57 days, than traditional releases, and 98% of fixed issues had their integration delayed by at least one release",
            "grade": "strong",
            "boundary": "72,114 Firefox issue reports plus a qualitative study with 37 contributors from Firefox, Eclipse and ArgoUML [83]. The mechanism is prioritisation: traditional releases prioritise the backlog and rapid releases prioritise what was fixed in the current cycle. Shipping fixes faster is the main stated motivation for adopting rapid releases and it is the one thing the data does not support; the benefits that survive are stability and user feedback",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The impact of rapid release cycles on the integration delay of fixed issues",
                    "url": "https://consensus.app/papers/details/dd92e5bda84d53a3967708c92221077a/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does this one report that most omit?": [
        {
            "area": "devops",
            "claimId": "devops-102",
            "claim": "The reasons organisations give for adopting DevOps and the outcomes they expect form recognisable patterns and anti-patterns, and the anti-patterns are common enough to name",
            "grade": "moderate",
            "boundary": "In-depth semi-structured interviews with stakeholders at 30 multinational software-intensive companies, with industrial workshops and site observation for triangulation, and an inter-coder agreement analysis that qualitative software engineering studies usually omit [130]. It describes motivation and expectation rather than measuring outcome, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Why are many businesses instilling a DevOps culture into their organization?",
                    "url": "https://consensus.app/papers/details/afb38926904a594ea5b46559bf06b87e/?utm_source=claude_desktop",
                    "authors": "Jessica Díaz et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What dominates the methods?": [
        {
            "area": "devops",
            "claimId": "devops-103",
            "claim": "Cognitive load in software work is measured mostly by proxy and mostly in the laboratory: 62% of studies combine sensors, 83% measure during programming tasks, and the precision of the techniques in realistic scenarios remains low",
            "grade": "moderate",
            "boundary": "A systematic mapping narrowing 4,175 articles to 63 primary studies across 11 search engines [131]. Read alongside devops-94: platform engineering claims to reduce cognitive load, and the field cannot yet measure cognitive load reliably outside a laboratory. The two gaps compound",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Measuring the cognitive load of software developers: An extended Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/daab8563c58e5391bdc93b0271a3f492/?utm_source=claude_desktop",
                    "authors": "L. Gonçales et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What else does it buy?": [
        {
            "area": "devops",
            "claimId": "devops-77",
            "claim": "Smaller pull requests are more likely to pass the build than larger ones and most failed builds needed only a small change to fix, while a developer's experience of committing to the project showed no correlation with build success at all",
            "grade": "moderate",
            "boundary": "101,149 pull requests and 399,671 commits from 20,432 developers across 10 repositories [108]. The absence of an experience effect is the notable half, and it sits against devops-56 where developer experience does predict change risk. The two measure different outcomes: passing a build, and causing a failure in production",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Using Continuous Integration Techniques in Open Source Projects—An Exploratory Study",
                    "url": "https://consensus.app/papers/details/b6484dd4d63f55439d141287f289f678/?utm_source=claude_desktop",
                    "authors": "Michal R. Wróbel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What evidence backs scorecards?": [
        {
            "area": "devops",
            "claimId": "devops-96",
            "claim": "No peer-reviewed empirical evidence exists for the effectiveness of scorecards, the primary governance mechanism inside internal developer platforms, despite their widespread commercial adoption",
            "grade": "moderate",
            "boundary": "Identified as the most striking gap in the same multivocal review [124]. It is a claim about an absence, and it is entered because the absence is measured rather than assumed: the review tiers its sources by provenance and assesses grey literature against a published framework",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What evidence supports them?": [
        {
            "area": "devops",
            "claimId": "devops-96",
            "claim": "No peer-reviewed empirical evidence exists for the effectiveness of scorecards, the primary governance mechanism inside internal developer platforms, despite their widespread commercial adoption",
            "grade": "moderate",
            "boundary": "Identified as the most striking gap in the same multivocal review [124]. It is a claim about an absence, and it is entered because the absence is measured rather than assumed: the review tiers its sources by provenance and assesses grey literature against a published framework",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-95",
            "claim": "The value of a dedicated platform team is established practice",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What explains that?": [
        {
            "area": "devops",
            "claimId": "devops-37",
            "claim": "Variable smells in infrastructure code are introduced faster than they are fixed: 31,334 instances across 4,260 of 21,931 Ansible roles, trending upward over time, with code changes more often introducing new smells than fixing existing ones",
            "grade": "moderate",
            "boundary": "Program-dependence-graph analysis of six smells specific to Ansible variable precedence and lazy template evaluation [70]. Bounded to one language whose variable semantics are unusually intricate, which is also why the smells exist",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Smelly Variables in Ansible Infrastructure Code: Detection, Prevalence, and Lifetime",
                    "url": "https://consensus.app/papers/details/8fa8db83deeb5096adfa7159f4869814/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What explains the advantage?": [
        {
            "area": "devops",
            "claimId": "devops-65",
            "claim": "In a rapid release environment, prioritising manual test cases on recent historical failure knowledge substantially outperforms coverage-based and diversity-based alternatives, and it is the recency of that knowledge that explains the effect",
            "grade": "moderate",
            "boundary": "Four traditional and nine rapid desktop Firefox releases plus 28 rapid releases of mobile and tablet Firefox [96]. On the older traditional releases no technique dominated, so the effect is a property of the rapid environment rather than of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prioritizing manual test cases in rapid release environments",
                    "url": "https://consensus.app/papers/details/5e007ed930a35b3cbb5e7b1459c4ebd6/?utm_source=claude_desktop",
                    "authors": "H. Hemmati et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What explains the climb?": [
        {
            "area": "devops",
            "claimId": "devops-37",
            "claim": "Variable smells in infrastructure code are introduced faster than they are fixed: 31,334 instances across 4,260 of 21,931 Ansible roles, trending upward over time, with code changes more often introducing new smells than fixing existing ones",
            "grade": "moderate",
            "boundary": "Program-dependence-graph analysis of six smells specific to Ansible variable precedence and lazy template evaluation [70]. Bounded to one language whose variable semantics are unusually intricate, which is also why the smells exist",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Smelly Variables in Ansible Infrastructure Code: Detection, Prevalence, and Lifetime",
                    "url": "https://consensus.app/papers/details/8fa8db83deeb5096adfa7159f4869814/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What explains the fix gap?": [
        {
            "area": "devops",
            "claimId": "devops-76",
            "claim": "Compiler errors are among the most frequent causes of broken builds, and the effort to fix one varies sharply by error type rather than being uniform",
            "grade": "moderate",
            "boundary": "6,854,271 builds from 3,799 open-source Java projects, with 325 broken builds analysed by hand to derive fix patterns for the ten most common error types [107]. Bounded to Java, where the compiler is doing work that a dynamically typed project defers to its tests",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A large-scale empirical study of compiler errors in continuous integration",
                    "url": "https://consensus.app/papers/details/5f0028702abb504b90ac5dcb7b21e133/?utm_source=claude_desktop",
                    "authors": "Chen Zhang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What happened to delivery time?": [
        {
            "area": "devops",
            "claimId": "devops-50",
            "claim": "Rapid releases deliver a fixed issue to users more slowly rather than faster: a median 54% longer, about 57 days, than traditional releases, and 98% of fixed issues had their integration delayed by at least one release",
            "grade": "strong",
            "boundary": "72,114 Firefox issue reports plus a qualitative study with 37 contributors from Firefox, Eclipse and ArgoUML [83]. The mechanism is prioritisation: traditional releases prioritise the backlog and rapid releases prioritise what was fixed in the current cycle. Shipping fixes faster is the main stated motivation for adopting rapid releases and it is the one thing the data does not support; the benefits that survive are stability and user feedback",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "The impact of rapid release cycles on the integration delay of fixed issues",
                    "url": "https://consensus.app/papers/details/dd92e5bda84d53a3967708c92221077a/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2018
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-51",
            "claim": "Releasing more often gets a fix to users sooner",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What has certainly dropped?": [
        {
            "area": "devops",
            "claimId": "devops-36",
            "claim": "Detecting an infrastructure security smell accurately needs control and data flow rather than syntax: over 55% of security smells involve data-flow indirection and over 32% require a whole-project analysis to find at all",
            "grade": "moderate",
            "boundary": "Measured across more than 15,000 Ansible scripts, against an oracle of 243 real security smells [69]. This bounds every tool result above it, including devops-31 and devops-32, whose detectors are syntactic and therefore report a floor",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Control and Data Flow in Security Smell Detection for Infrastructure as Code: Is It Worth the Effort?",
                    "url": "https://consensus.app/papers/details/652a4b4d8ce45e5a8b9630dc6641dc5e/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What has it consumed?": [
        {
            "area": "devops",
            "claimId": "devops-73",
            "claim": "A build that times out is the worst outcome available: it consumes the maximum resource the service will give and returns no pass or fail signal at all, with a median duration of 19.7 minutes against 3.4 minutes for a build that resolves",
            "grade": "moderate",
            "boundary": "105,663 builds across 936 projects on one CI service [104]. 64.03% of timeout builds occur consecutively, and in those runs it takes a median of 24 hours before a build passes or fails. The timeout status of the most recent build carries the largest share of the explanatory power, which is the same history effect as devops-68",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Characterizing Timeout Builds in Continuous Integration",
                    "url": "https://consensus.app/papers/details/7c830978fb2f554491c49beb6a5d855e/?utm_source=claude_desktop",
                    "authors": "N. Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What has it not bought?": [
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-25",
            "claim": "Adopting the tooling is what makes a team DevOps",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What has not been shown to improve?": [
        {
            "area": "devops",
            "claimId": "devops-08",
            "claim": "DevOps adoption improves software delivery speed and software/code quality through more frequent releases",
            "grade": "strong",
            "boundary": "The product half holds and the source-code half does not. Rubert followed one company for 12 months: delivered product quality improved on defects reported by customers, demands delivered a month, and user satisfaction, while the number of bugs, security vulnerabilities, code smells, duplicated code and complexity did not [50]. So \"improves quality\" is supported for what the customer receives and unsupported for what the repository contains. Riungu-Kalliosaari also records that DevOps \"might not be suitable for all industries\", with dissimilar development and production environments as the technical barrier [53]",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop",
                    "authors": "Usman Hamza et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "DevOps and software quality: A systematic mapping",
                    "url": "https://consensus.app/papers/details/f987bba9fb5659fabf7bbf8b8ef0facf/?utm_source=claude_desktop",
                    "authors": "A. Mishra et al.",
                    "year": 2020
                },
                {
                    "n": 44,
                    "title": "DevOps in practice: A multiple case study of five companies",
                    "url": "https://consensus.app/papers/details/d82dea1c2229508c90466fae781df17e/?utm_source=claude_desktop",
                    "authors": "Lucy Ellen Lwakatare et al.",
                    "year": 2019
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                },
                {
                    "n": 50,
                    "title": "On the effects of continuous delivery on code quality: A case study in industry",
                    "url": "https://consensus.app/papers/details/abb2e61c1ebe5b79bde91b31358e05f7/?utm_source=claude_desktop",
                    "authors": "M. Rubert et al.",
                    "year": 2021
                },
                {
                    "n": 52,
                    "title": "A qualitative study of DevOps usage in practice",
                    "url": "https://consensus.app/papers/details/954cfe4e842b5932944f66c89c4fdc48/?utm_source=claude_desktop",
                    "authors": "Floris Erich et al.",
                    "year": 2017
                },
                {
                    "n": 53,
                    "title": "DevOps Adoption Benefits and Challenges in Practice: A Case Study",
                    "url": "https://consensus.app/papers/details/75c6502c14dd5b599bffd706061f3ea8/?utm_source=claude_desktop",
                    "authors": "Leah Riungu-Kalliosaari et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What has not been shown?": [
        {
            "area": "devops",
            "claimId": "devops-01",
            "claim": "Continuous delivery practices reduce change failure rates and improve IT performance",
            "grade": "strong",
            "boundary": "Holds at the level of delivery outcomes and not uniformly. Klotins finds the benefits of CI/CD overstated in the literature \"without considering the contextual and domain complexities rendering some benefits infeasible\" [47], and the obstacle is usually the customer contract rather than the pipeline. Leppanen interviewed 15 companies and **none** ran a fully automatic deployment pipeline; several chose not to, on domain restrictions and customer desires [48]. Laukkanen shows that what is achievable differs between a startup and a large mature company holding a comparable product [49]. Huang reports that both the direction and the magnitude of a measured CI effect shift with the composition of the project sample [51]. Bounded further at the build level by devops-22",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "The Role of Continuous Delivery in IT and Organizational Performance",
                    "url": "https://consensus.app/papers/details/af1c68bc52ca57bc8f614ce818894e36/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2015
                },
                {
                    "n": 17,
                    "title": "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices",
                    "url": "https://consensus.app/papers/details/10f0a2f9123d5ea4ac5af9c8d85b1f43/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 47,
                    "title": "Towards cost-benefit evaluation for continuous software engineering activities",
                    "url": "https://consensus.app/papers/details/25508e45e1115e49bbd5f66a461e4779/?utm_source=claude_desktop",
                    "authors": "E. Klotins et al.",
                    "year": 2022
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                },
                {
                    "n": 49,
                    "title": "Comparison of release engineering practices in a large mature company and a startup",
                    "url": "https://consensus.app/papers/details/0d384915c2d756b1b9ceb3ea41091942/?utm_source=claude_desktop",
                    "authors": "E. Laukkanen et al.",
                    "year": 2018
                },
                {
                    "n": 51,
                    "title": "A Taxonomy of Contextual Factors in Continuous Integration Processes",
                    "url": "https://consensus.app/papers/details/3911094fc0755b5aaa4e9896a60927ed/?utm_source=claude_desktop",
                    "authors": "Shujun Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has probably happened?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What has replaced it?": [
        {
            "area": "devops",
            "claimId": "devops-52",
            "claim": "Rapid releases narrow the test scope rather than shrinking testing: deeper investigation of the highest-risk features and regressions, more continuous testing and smaller spikes before a release, at the cost of test-suite diversity, a harder-to-sustain testing community and more deadline-oriented testing",
            "grade": "moderate",
            "boundary": "312,502 execution runs of 1,547 mostly manual system-level Firefox test cases from 2006 to 2012, across five traditional and nine rapid major releases, triangulated with a Mozilla QA engineer, plus a semi-systematic review of 24 papers [84]. That review also records that empirical studies of the claimed advantages of rapid releases are scarce, which bounds this whole category",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "On rapid releases and software testing: a case study and a semi-systematic literature review",
                    "url": "https://consensus.app/papers/details/ccaa00433623564ab077c7571b553da9/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What has that counted?": [
        {
            "area": "devops",
            "claimId": "devops-98",
            "claim": "Developer productivity cannot be captured by a single quantitative indicator, and every framework that has survived contact with practice is multidimensional",
            "grade": "moderate",
            "boundary": "Argued from the dimensions of satisfaction, performance, activity, communication and efficiency [62], operationalised through developer experience [126], and grounded in a systematic synthesis of 25 factors and 33 relationships over thirty years of literature. Bounded as a negative claim: it says what a measure cannot do, and does not establish which multidimensional framework is right",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                },
                {
                    "n": 126,
                    "title": "DevEx: What Actually Drives Productivity",
                    "url": "https://consensus.app/papers/details/d44ac5c837f35cd3ba1cbcabfceb5a3e/?utm_source=claude_desktop",
                    "authors": "Abi Noda et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-24",
            "claim": "Deploying more often makes a team more productive",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What has that hidden from you?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What has that measured?": [
        {
            "area": "devops",
            "claimId": "devops-27",
            "claim": "Deployment frequency does not by itself affect developer productivity or software quality; what improves is release and deployment automation, which in turn reduces developer workload",
            "grade": "moderate",
            "boundary": "Seven years of Facebook Android metrics as the release cadence went from every eight weeks to every week [19], alongside the Facebook and OANDA study [18]. The mechanism the authors propose is that raising the frequency forces the automation, so the automation is the cause and the frequency is the forcing function. A question keyed here must not promise that deploying more often is itself the benefit",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-24",
            "claim": "Deploying more often makes a team more productive",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What has that not established?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What have they avoided?": [
        {
            "area": "devops",
            "claimId": "devops-17",
            "claim": "Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects",
            "grade": "moderate",
            "boundary": "Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "How the adoption of feature toggles affects branch merges and defects in open-source projects?",
                    "url": "https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                },
                {
                    "n": 7,
                    "title": "How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?",
                    "url": "https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop",
                    "authors": "Eduardo Smil Prutchi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What have they skipped?": [
        {
            "area": "devops",
            "claimId": "devops-39",
            "claim": "Missing version pinning is the single largest source of container definition quality issues at 28.6%, and about a third of Dockerfiles in a representative sample could not be built at all",
            "grade": "strong",
            "boundary": "Over 70,000 Dockerfiles, with the 34% build failure measured on a representative sample of 560 projects [72]. Corroborated at far greater scale by devops-40 and across 9.4 million Dockerfiles by the World of Code replication",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "An Empirical Analysis of the Docker Container Ecosystem on GitHub",
                    "url": "https://consensus.app/papers/details/68b456471a745afb8f8f27541f10f528/?utm_source=claude_desktop",
                    "authors": "Jürgen Cito et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What have you established?": [
        {
            "area": "devops",
            "claimId": "devops-36",
            "claim": "Detecting an infrastructure security smell accurately needs control and data flow rather than syntax: over 55% of security smells involve data-flow indirection and over 32% require a whole-project analysis to find at all",
            "grade": "moderate",
            "boundary": "Measured across more than 15,000 Ansible scripts, against an oracle of 243 real security smells [69]. This bounds every tool result above it, including devops-31 and devops-32, whose detectors are syntactic and therefore report a floor",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Control and Data Flow in Security Smell Detection for Infrastructure as Code: Is It Worth the Effort?",
                    "url": "https://consensus.app/papers/details/652a4b4d8ce45e5a8b9630dc6641dc5e/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-23",
            "claim": "Infrastructure as code eliminates configuration drift",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What have you traded?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What improved measurably?": [
        {
            "area": "devops",
            "claimId": "devops-08",
            "claim": "DevOps adoption improves software delivery speed and software/code quality through more frequent releases",
            "grade": "strong",
            "boundary": "The product half holds and the source-code half does not. Rubert followed one company for 12 months: delivered product quality improved on defects reported by customers, demands delivered a month, and user satisfaction, while the number of bugs, security vulnerabilities, code smells, duplicated code and complexity did not [50]. So \"improves quality\" is supported for what the customer receives and unsupported for what the repository contains. Riungu-Kalliosaari also records that DevOps \"might not be suitable for all industries\", with dissimilar development and production environments as the technical barrier [53]",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop",
                    "authors": "Usman Hamza et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "DevOps and software quality: A systematic mapping",
                    "url": "https://consensus.app/papers/details/f987bba9fb5659fabf7bbf8b8ef0facf/?utm_source=claude_desktop",
                    "authors": "A. Mishra et al.",
                    "year": 2020
                },
                {
                    "n": 44,
                    "title": "DevOps in practice: A multiple case study of five companies",
                    "url": "https://consensus.app/papers/details/d82dea1c2229508c90466fae781df17e/?utm_source=claude_desktop",
                    "authors": "Lucy Ellen Lwakatare et al.",
                    "year": 2019
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                },
                {
                    "n": 50,
                    "title": "On the effects of continuous delivery on code quality: A case study in industry",
                    "url": "https://consensus.app/papers/details/abb2e61c1ebe5b79bde91b31358e05f7/?utm_source=claude_desktop",
                    "authors": "M. Rubert et al.",
                    "year": 2021
                },
                {
                    "n": 52,
                    "title": "A qualitative study of DevOps usage in practice",
                    "url": "https://consensus.app/papers/details/954cfe4e842b5932944f66c89c4fdc48/?utm_source=claude_desktop",
                    "authors": "Floris Erich et al.",
                    "year": 2017
                },
                {
                    "n": 53,
                    "title": "DevOps Adoption Benefits and Challenges in Practice: A Case Study",
                    "url": "https://consensus.app/papers/details/75c6502c14dd5b599bffd706061f3ea8/?utm_source=claude_desktop",
                    "authors": "Leah Riungu-Kalliosaari et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is available that early?": [
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is happening to your change?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is it now?": [
        {
            "area": "devops",
            "claimId": "devops-18",
            "claim": "Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent",
            "grade": "moderate",
            "boundary": "Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Feature Toggles: Practitioner Practices and a Case Study",
                    "url": "https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop",
                    "authors": "Md Tajmilur Rahman et al.",
                    "year": 2016
                },
                {
                    "n": 34,
                    "title": "On the Removal of Feature Toggles",
                    "url": "https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop",
                    "authors": "J. Hoyos et al.",
                    "year": 2021
                },
                {
                    "n": 35,
                    "title": "Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking",
                    "url": "https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop",
                    "authors": "Xhevahire Tërnava",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Feature toggles as code: Heuristics and metrics for structuring feature toggles",
                    "url": "https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop",
                    "authors": "Rezvan Mahdavi-Hezaveh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is missing from that citation?": [
        {
            "area": "devops",
            "claimId": "devops-53",
            "claim": "The bug reopening rate was about 7% higher in rapidly released versions than in traditionally released ones",
            "grade": "moderate",
            "boundary": "Thousands of Firefox bug reports before and after the transition [85]. The authors report the finding with an explicit warning attached: three attempts to answer the same question, made with different degrees of knowledge about the release process, produced contradictory results. Any question keyed here must carry that caution rather than the number alone",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Do Rapid Releases Affect Bug Reopening? A Case Study of Firefox",
                    "url": "https://consensus.app/papers/details/8da79992b9f1556782e0f1146d60bb4f/?utm_source=claude_desktop",
                    "authors": "Rodrigo R. G. Souza et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is still missing?": [
        {
            "area": "devops",
            "claimId": "devops-70",
            "claim": "Running a continuous integration service is not the same as practising continuous integration: 60% of projects using one commit infrequently, and 85% have at least one broken build left unfixed for more than four days",
            "grade": "moderate",
            "boundary": "1,270 open-source projects using the most widely adopted CI service [102]. The smallest projects, under a thousand lines, take the longest to fix a broken build, which is the opposite of what project size would predict. Most builds did run inside the ten-minute rule of thumb, so the unhealthy practice is not slowness",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Continuous Integration Theater",
                    "url": "https://consensus.app/papers/details/2dfb45589633500db144da3ba6f14283/?utm_source=claude_desktop",
                    "authors": "Wagner Felidré et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-71",
            "claim": "A project that runs a continuous integration service is practising continuous integration",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is that habit buying you?": [
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is that median cost?": [
        {
            "area": "devops",
            "claimId": "devops-75",
            "claim": "Deciding whether a build failure has anything to do with your own change costs a median of four hours, and unrelated test failures account for 20% of the cases developers judge unrelated",
            "grade": "moderate",
            "boundary": "77,354 build failures from 7 open-source projects, with a document analysis of 371 sampled unrelated failures [106]. The indicators that predict an unrelated failure are the latency from patch to triggering push, similarity of the error message to recent failures, and the number of comments preceding it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the decision?": [
        {
            "area": "devops",
            "claimId": "devops-64",
            "claim": "Continuous experimentation is practised on intuition rather than on statistics: many organisations run canary releases, gradual rollouts and dark launches without clear guidelines or robust statistics, and the main enabler is an architecture of independently deployable services",
            "grade": "moderate",
            "boundary": "31 interviews with developers and release engineers plus a survey with 187 complete responses [95]. It also finds that experiments require extensive monitoring, which pushes organisations into developer on-call policies and changes the skill set expected of a developer. This is the strongest measured evidence this category has about progressive delivery as actually practised",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "We're doing it live: A multi-method empirical study on continuous experimentation",
                    "url": "https://consensus.app/papers/details/990ad3a4a6cf5920a5908e9b69a23b3e/?utm_source=claude_desktop",
                    "authors": "Gerald Schermann et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the defensible answer?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the documented name?": [
        {
            "area": "devops",
            "claimId": "devops-72",
            "claim": "A build marked successful is not proof the work was done: 11% of successful jobs are rerun, 35% of those reruns happen more than 24 hours later, and silently failing jobs that report success while skipping part of their tasks are a documented category",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects, modelled over 32 variables, plus analysis of 92 public issues yielding 11 categories of silent failure [103]. The most frequent are artifact operation errors, caching errors and ignored exit codes. Bounded to one industrial setting, and the rerun rate is a proxy for the silent failure rather than a direct count of it",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the honest characterisation?": [
        {
            "area": "devops",
            "claimId": "devops-02",
            "claim": "Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate",
            "grade": "moderate",
            "boundary": "The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics",
                    "url": "https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop",
                    "authors": "Sugianto Universitas Jayabaya",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is the honest structural answer?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the likeliest cause?": [
        {
            "area": "devops",
            "claimId": "devops-40",
            "claim": "A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible",
            "grade": "moderate",
            "boundary": "A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "It's Not Just Timestamps: A Study on Docker Reproducibility",
                    "url": "https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop",
                    "authors": "Oreofe Solarin",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the likeliest difference?": [
        {
            "area": "devops",
            "claimId": "devops-45",
            "claim": "Misconfiguration is a dominant cause of system failure, and a large majority of it is mistakes in parameter values: 70.0% to 85.5% across 546 real cases, with 21.7% to 57.3% of misconfigurations involving configuration external to the system being examined",
            "grade": "strong",
            "boundary": "309 cases from a commercial storage system deployed at thousands of customers plus 237 from CentOS, MySQL, Apache and OpenLDAP [78]. The external-configuration figure is the one practitioners underestimate: over half of misconfigurations in some systems are not in the system at all. 38.1% to 53.7% of parameter mistakes violate a format or rule and could be caught automatically",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "An empirical study on configuration errors in commercial and open source systems",
                    "url": "https://consensus.app/papers/details/97ba38a7f7e058db97f4ecc805114236/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What is the likeliest driver?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the likely result?": [
        {
            "area": "devops",
            "claimId": "devops-40",
            "claim": "A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible",
            "grade": "moderate",
            "boundary": "A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "It's Not Just Timestamps: A Study on Docker Reproducibility",
                    "url": "https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop",
                    "authors": "Oreofe Solarin",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the measured consequence?": [
        {
            "area": "devops",
            "claimId": "devops-89",
            "claim": "Developers monitor for merge conflicts reactively rather than continuously, and defer resolving one based on how complex they perceive the conflicting code to be, which affects the workflow of the whole team",
            "grade": "moderate",
            "boundary": "Semi-structured interviews with 10 developers across 7 open-source and commercial organisations, validated by surveys of 162 and 102 developers [119]. Developers also evaluate their own resolution visually for correctness, and those perceptions alter how much any preemptive tool actually helps",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The life-cycle of merge conflicts: processes, barriers, and strategies",
                    "url": "https://consensus.app/papers/details/12a774d62aac51cbb8bdc4c578cbbf77/?utm_source=claude_desktop",
                    "authors": "Nicholas Nelson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the measured lag?": [
        {
            "area": "devops",
            "claimId": "devops-29",
            "claim": "Practitioners leave infrastructure provider dependencies far out of date: technical lag rose steadily to a monthly average of about nine months by 2025, and only 1.86% of Terraform commits update a provider",
            "grade": "moderate",
            "boundary": "23,404 Terraform commits across 194 open-source projects [59]. Bounded to the AWS provider and to open source, where nobody is paying for the upgrade. The review effort is the stated reason: a provider update touches a median of seven files across several directories",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Understanding AWS Provider Dependency Updates in Infrastructure-As-Code: Empirical Study, Taxonomy, and Insights",
                    "url": "https://consensus.app/papers/details/38abd3940b3e555e9b7c1d5959331b46/?utm_source=claude_desktop",
                    "authors": "Mahi Begoug et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the measured lifetime of that?": [
        {
            "area": "devops",
            "claimId": "devops-31",
            "claim": "Security smells are prevalent in infrastructure code and long-lived: 21,201 occurrences across 15,232 scripts, including 1,326 hard-coded passwords, with a hard-coded secret persisting as long as 98 months and a median of 20 months",
            "grade": "strong",
            "boundary": "Qualitative analysis of 1,726 scripts to derive the seven smells, then a static analyser over 15,232 scripts from 293 repositories [64]. 148 of 212 reported occurrences were accepted for fixing by the development teams, so this is not a tool artefact. Replicated on two further languages by devops-32",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the measured median?": [
        {
            "area": "devops",
            "claimId": "devops-75",
            "claim": "Deciding whether a build failure has anything to do with your own change costs a median of four hours, and unrelated test failures account for 20% of the cases developers judge unrelated",
            "grade": "moderate",
            "boundary": "77,354 build failures from 7 open-source projects, with a document analysis of 371 sampled unrelated failures [106]. The indicators that predict an unrelated failure are the latency from patch to triggering push, similarity of the error message to recent failures, and the number of comments preceding it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the measured rate?": [
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the measured trade?": [
        {
            "area": "devops",
            "claimId": "devops-92",
            "claim": "Structured merge resolves more conflicts than line-based merge and causes measurably more test failures, while a combined strategy resolves as many conflicts as structured merge at significantly lower runtime",
            "grade": "moderate",
            "boundary": "7,727 merge commits replayed across 10 open-source projects, using each project's own test suite as the oracle and triangulating with manual analysis [122]. The increase in test failures is small, and it is the trade-off that automated conflict resolution asks a team to accept",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Leveraging Structure in Software Merge: An Empirical Study",
                    "url": "https://consensus.app/papers/details/1983108bdc1257d2a0813f77eee20f77/?utm_source=claude_desktop",
                    "authors": "Georg Seibt et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the measured yield?": [
        {
            "area": "devops",
            "claimId": "devops-57",
            "claim": "A change-risk model finds about 35% of all defect-inducing changes for 20% of the effort it would take to inspect every change",
            "grade": "moderate",
            "boundary": "The effort-aware evaluation of just-in-time quality assurance across eleven projects [89]. It is a claim about where to spend review attention, not about catching everything, and the remaining 65% is the accepted cost",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is the model good at?": [
        {
            "area": "devops",
            "claimId": "devops-83",
            "claim": "Merge conflicts are predictable from lightweight repository features, and the prediction is far stronger for the safe cases than the conflicting ones: an f1 of 0.95 to 0.97 for safe merge scenarios against 0.57 to 0.68 for conflicting ones",
            "grade": "moderate",
            "boundary": "267,657 merge scenarios from 744 repositories in seven languages, using nine feature sets taken from version control alone [113]. The asymmetry is the useful half: this filters out merges that need no attention rather than finding the ones that do. It does not contradict devops-81, which tested indicators developers named rather than a fitted model",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Predicting Merge Conflicts in Collaborative Software Development",
                    "url": "https://consensus.app/papers/details/0fc6affdfbd559f5b3637556dfe28ede/?utm_source=claude_desktop",
                    "authors": "Moein Owhadi-Kareshk et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the modelling difficulty?": [
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the realistic saving?": [
        {
            "area": "devops",
            "claimId": "devops-41",
            "claim": "Container smells cost image size measurably: repairing 16,145 smells across 11,313 Dockerfiles removed 48.06 MB on average, about 4.6% of an image, and up to 89% of image size in specific cases",
            "grade": "moderate",
            "boundary": "The most impactful smells relate to package managers, are common, and are relatively easy to fix [74]. 26 of 34 pull requests offering the fix were merged, contributing a 3.46 GB saving, so the effect is real and accepted by maintainers",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Empirical Study of the Docker Smells Impact on the Image Size",
                    "url": "https://consensus.app/papers/details/d3f44a0d43d45aae864ff0ac1488e606/?utm_source=claude_desktop",
                    "authors": "Thomas Durieux",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the retrying doing?": [
        {
            "area": "devops",
            "claimId": "devops-67",
            "claim": "Long build durations are driven less by project size than by rerunning failed commands and by absent or misused caching, and about 40% of projects do not use or misuse the configurations that would make their builds faster",
            "grade": "moderate",
            "boundary": "104,442 builds across 67 GitHub projects, modelled with mixed-effects logistic regression [99]. Project size, team size, build configuration size and test density all matter and are not the strongest factors. Triggering builds on weekdays or in daytime also relates directly to long durations, which is a queueing effect and not a code one",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "An empirical study of the long duration of continuous integration builds",
                    "url": "https://consensus.app/papers/details/8f0d88e0dc3757b89c8220dfe0598d90/?utm_source=claude_desktop",
                    "authors": "Taher A. Ghaleb et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-22",
            "claim": "Reducing continuous-integration build duration and reducing build breakage can trade off against each other",
            "grade": "moderate",
            "boundary": "Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the \"speed and stability rise together\" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing",
            "role": "distractor",
            "sources": [
                {
                    "n": 23,
                    "title": "Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds",
                    "url": "https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop",
                    "authors": "T. A. Ghaleb et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Uncovering the Benefits and Challenges of Continuous Integration Practices",
                    "url": "https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop",
                    "authors": "Omar Elazhary et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the state of it?": [
        {
            "area": "devops",
            "claimId": "devops-103",
            "claim": "Cognitive load in software work is measured mostly by proxy and mostly in the laboratory: 62% of studies combine sensors, 83% measure during programming tasks, and the precision of the techniques in realistic scenarios remains low",
            "grade": "moderate",
            "boundary": "A systematic mapping narrowing 4,175 articles to 63 primary studies across 11 search engines [131]. Read alongside devops-94: platform engineering claims to reduce cognitive load, and the field cannot yet measure cognitive load reliably outside a laboratory. The two gaps compound",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Measuring the cognitive load of software developers: An extended Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/daab8563c58e5391bdc93b0271a3f492/?utm_source=claude_desktop",
                    "authors": "L. Gonçales et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the strongest measured case?": [
        {
            "area": "devops",
            "claimId": "devops-58",
            "claim": "Developers and teams each hold their own criteria for what makes a change risky, and a model fitted per developer beats a random model by 87% against 37% for a team model",
            "grade": "moderate",
            "boundary": "A year-long study with more than 450 developers across more than 60 teams in one large enterprise [90]. Also finds that when a change has many related changes, developers become measurably less reliable at marking it risky. Bounded to a single organisation",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "An industrial study on the risk of software changes",
                    "url": "https://consensus.app/papers/details/4b94bf530b255a84b7f9353ffe39b0a6/?utm_source=claude_desktop",
                    "authors": "Emad Shihab et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What is the typical cost of that?": [
        {
            "area": "devops",
            "claimId": "devops-75",
            "claim": "Deciding whether a build failure has anything to do with your own change costs a median of four hours, and unrelated test failures account for 20% of the cases developers judge unrelated",
            "grade": "moderate",
            "boundary": "77,354 build failures from 7 open-source projects, with a document analysis of 371 sampled unrelated failures [106]. The indicators that predict an unrelated failure are the latency from patch to triggering push, similarity of the error message to recent failures, and the number of comments preceding it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is weakest about that framing?": [
        {
            "area": "devops",
            "claimId": "devops-02",
            "claim": "Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate",
            "grade": "moderate",
            "boundary": "The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics",
                    "url": "https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop",
                    "authors": "Sugianto Universitas Jayabaya",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Continuous Deployment at Facebook and OANDA",
                    "url": "https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop",
                    "authors": "T. Savor et al.",
                    "year": 2016
                },
                {
                    "n": 19,
                    "title": "Continuous deployment of mobile software at facebook (showcase)",
                    "url": "https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop",
                    "authors": "Chuck Rossi et al.",
                    "year": 2016
                },
                {
                    "n": 20,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 21,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                },
                {
                    "n": 22,
                    "title": "DevOps Capabilities, Practices, and Challenges: Insights from a Case Study",
                    "url": "https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop",
                    "authors": "Mali Senapathi et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What kind of failure is that?": [
        {
            "area": "devops",
            "claimId": "devops-76",
            "claim": "Compiler errors are among the most frequent causes of broken builds, and the effort to fix one varies sharply by error type rather than being uniform",
            "grade": "moderate",
            "boundary": "6,854,271 builds from 3,799 open-source Java projects, with 325 broken builds analysed by hand to derive fix patterns for the ten most common error types [107]. Bounded to Java, where the compiler is doing work that a dynamically typed project defers to its tests",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A large-scale empirical study of compiler errors in continuous integration",
                    "url": "https://consensus.app/papers/details/5f0028702abb504b90ac5dcb7b21e133/?utm_source=claude_desktop",
                    "authors": "Chen Zhang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What kind of problem is that?": [
        {
            "area": "devops",
            "claimId": "devops-73",
            "claim": "A build that times out is the worst outcome available: it consumes the maximum resource the service will give and returns no pass or fail signal at all, with a median duration of 19.7 minutes against 3.4 minutes for a build that resolves",
            "grade": "moderate",
            "boundary": "105,663 builds across 936 projects on one CI service [104]. 64.03% of timeout builds occur consecutively, and in those runs it takes a median of 24 hours before a build passes or fails. The timeout status of the most recent build carries the largest share of the explanatory power, which is the same history effect as devops-68",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Characterizing Timeout Builds in Continuous Integration",
                    "url": "https://consensus.app/papers/details/7c830978fb2f554491c49beb6a5d855e/?utm_source=claude_desktop",
                    "authors": "N. Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What lever does the evidence give?": [
        {
            "area": "devops",
            "claimId": "devops-87",
            "claim": "What lengthens a conflict resolution is the merge scenario rather than the conflict: the size of the merge in chunks and lines, the developers involved and the complexity of the code correlate with resolution time more strongly than the size of the conflict itself",
            "grade": "moderate",
            "boundary": "66 projects, roughly 81,000 merge scenarios, 2 million files and over 10 million chunks, cross-validated with a survey of 140 developers from the same projects [117]. Committing in small chunks makes resolution faster with everything else held constant. The dependencies between conflicting and non-conflicting code are named as a main driver",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Challenges of Resolving Merge Conflicts: A Mining and Survey Study",
                    "url": "https://consensus.app/papers/details/f1314bcd9916562ca8d48bd4d2534287/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What limits the gain?": [
        {
            "area": "devops",
            "claimId": "devops-80",
            "claim": "The whole body of build optimisation research divides into exactly two problems, long build durations and build failures, and the most recent work adds a third category of flaky build failures caused by environmental issues rather than by code",
            "grade": "moderate",
            "boundary": "A systematic review of 97 studies published between 2006 and 2024, which also identifies eight publicly available datasets [111]. A claim about what the literature covers rather than about what a team should do, in the shape of devops-11",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Build Optimization: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/e1ade9c1fe575999a313d427517ea2fe/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What links to fewer bug issues?": [
        {
            "area": "devops",
            "claimId": "devops-78",
            "claim": "What correlates with outcomes is the continuous integration sub-practices a team upholds rather than the presence of the service: build activity and commit activity correlate with merged pull requests, and build activity, build health and time to fix broken builds correlate with the number of bug-related issues",
            "grade": "moderate",
            "boundary": "90 open-source projects tracked over two years with regression models, plus a qualitative document analysis [109]. Most earlier work measured adopting a CI service and not the sub-practices, which is why this claim and devops-70 belong together",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Investigating the Impact of Continuous Integration Practices on the Productivity and Quality of Open-Source Projects",
                    "url": "https://consensus.app/papers/details/4aad16d49ee15e7fb3a601733326d689/?utm_source=claude_desktop",
                    "authors": "Jadson Santos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What makes that unlikely?": [
        {
            "area": "devops",
            "claimId": "devops-39",
            "claim": "Missing version pinning is the single largest source of container definition quality issues at 28.6%, and about a third of Dockerfiles in a representative sample could not be built at all",
            "grade": "strong",
            "boundary": "Over 70,000 Dockerfiles, with the 34% build failure measured on a representative sample of 560 projects [72]. Corroborated at far greater scale by devops-40 and across 9.4 million Dockerfiles by the World of Code replication",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "An Empirical Analysis of the Docker Container Ecosystem on GitHub",
                    "url": "https://consensus.app/papers/details/68b456471a745afb8f8f27541f10f528/?utm_source=claude_desktop",
                    "authors": "Jürgen Cito et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What makes that unreliable?": [
        {
            "area": "devops",
            "claimId": "devops-39",
            "claim": "Missing version pinning is the single largest source of container definition quality issues at 28.6%, and about a third of Dockerfiles in a representative sample could not be built at all",
            "grade": "strong",
            "boundary": "Over 70,000 Dockerfiles, with the 34% build failure measured on a representative sample of 560 projects [72]. Corroborated at far greater scale by devops-40 and across 9.4 million Dockerfiles by the World of Code replication",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "An Empirical Analysis of the Docker Container Ecosystem on GitHub",
                    "url": "https://consensus.app/papers/details/68b456471a745afb8f8f27541f10f528/?utm_source=claude_desktop",
                    "authors": "Jürgen Cito et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What makes the reports incomparable?": [
        {
            "area": "devops",
            "claimId": "devops-30",
            "claim": "Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement",
            "grade": "moderate",
            "boundary": "Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation",
                    "url": "https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop",
                    "authors": "Callum Peacock et al.",
                    "year": 2026
                },
                {
                    "n": 62,
                    "title": "The SPACE of developer productivity",
                    "url": "https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop",
                    "authors": "Nicole Forsgren et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What matters most?": [
        {
            "area": "devops",
            "claimId": "devops-93",
            "claim": "Whether a pull request is accepted is explained by a small number of factors, and the most important of them is whether the integrator is the same person as the submitter",
            "grade": "moderate",
            "boundary": "3,347,937 pull requests with 95 features across 11,230 projects, modelled with mixed-effects logistic regression after a systematic review to select the factors [123]. The influence of a factor changes with project maturity: the hotness of the area a pull request touches matters early in a project and stops mattering as it matures",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Pull Request Decisions Explained: An Empirical Overview",
                    "url": "https://consensus.app/papers/details/a277299a8d6c5fafb1a759fe6abdd501/?utm_source=claude_desktop",
                    "authors": "Xunhui Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What might that hide?": [
        {
            "area": "devops",
            "claimId": "devops-72",
            "claim": "A build marked successful is not proof the work was done: 11% of successful jobs are rerun, 35% of those reruns happen more than 24 hours later, and silently failing jobs that report success while skipping part of their tasks are a documented category",
            "grade": "moderate",
            "boundary": "142,387 jobs across 81 industrial projects, modelled over 32 variables, plus analysis of 92 public issues yielding 11 categories of silent failure [103]. The most frequent are artifact operation errors, caching errors and ignored exit codes. Bounded to one industrial setting, and the rerun rate is a proxy for the silent failure rather than a direct count of it",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "On the Illusion of Success: An Empirical Study of Build Reruns and Silent Failures in Industrial CI",
                    "url": "https://consensus.app/papers/details/45ee35e31bb95ac295aabe662f345e7a/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-71",
            "claim": "A project that runs a continuous integration service is practising continuous integration",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What most commonly blocks adoption?": [
        {
            "area": "devops",
            "claimId": "devops-10",
            "claim": "Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints",
            "grade": "strong",
            "boundary": "Consistent across a decade and five countries, and it is `strong` by convergence rather than on any one study: 11 impediments in one company [55], five inhibiting factors in South African organisations [56], ten critical challenges [25], a six-month diary study in a UK SME [26], and the same five categories again [10]. The boundary is what it does not say. This is a list of what practitioners report blocking them, not a measurement of which barrier costs most, and no study consulted ranks them by measured effect on delivery",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop",
                    "authors": "Akalanka Nayanajith et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Management challenges for DevOps adoption within UK SMEs",
                    "url": "https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop",
                    "authors": "Stephen D. Jones et al.",
                    "year": 2016
                },
                {
                    "n": 55,
                    "title": "DevOps: A Definition and Perceived Adoption Impediments",
                    "url": "https://consensus.app/papers/details/e2be54fd86785e04931088b29f51b826/?utm_source=claude_desktop",
                    "authors": "Jens Smeds et al.",
                    "year": 2015
                },
                {
                    "n": 56,
                    "title": "Factors inhibiting the adoption of DevOps in large organisations: South African context",
                    "url": "https://consensus.app/papers/details/6d6535c1dadc5164924e4bee9d57708d/?utm_source=claude_desktop",
                    "authors": "Morgan B. Kamuto et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-11",
            "claim": "DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature",
            "grade": "strong",
            "boundary": "The number is a property of the literature and not of practice. Nearly a hundred distinct critical success factors are identified [11] because dozens of studies each name their own. Luz reaches the opposite conclusion from the same ground: collaboration is the core concern, \"contrasting with an existing wisdom that automation and tooling can be enough to achieve DevOps\" [54]. A question keyed here must ask what the literature reports and never which factor a team should act on. devops-12 is the claim about what actually converges",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 54,
                    "title": "Adopting DevOps in the real world: A theory, a model, and a case study",
                    "url": "https://consensus.app/papers/details/13bd21a75ed25d4391cc0e6c99a1e985/?utm_source=claude_desktop",
                    "authors": "W. Luz et al.",
                    "year": 2019
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What must accompany that number?": [
        {
            "area": "devops",
            "claimId": "devops-53",
            "claim": "The bug reopening rate was about 7% higher in rapidly released versions than in traditionally released ones",
            "grade": "moderate",
            "boundary": "Thousands of Firefox bug reports before and after the transition [85]. The authors report the finding with an explicit warning attached: three attempts to answer the same question, made with different degrees of knowledge about the release process, produced contradictory results. Any question keyed here must carry that caution rather than the number alone",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Do Rapid Releases Affect Bug Reopening? A Case Study of Firefox",
                    "url": "https://consensus.app/papers/details/8da79992b9f1556782e0f1146d60bb4f/?utm_source=claude_desktop",
                    "authors": "Rodrigo R. G. Souza et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What must be checked first?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What must it carry?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What must the answer include?": [
        {
            "area": "devops",
            "claimId": "devops-61",
            "claim": "Code review coverage, participation and reviewer expertise each share a significant association with post-release defects",
            "grade": "moderate",
            "boundary": "Qt, VTK and ITK [92]. Bounded hard by devops-62, which failed to reproduce the effect as a direct one",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What must the defence acknowledge?": [
        {
            "area": "devops",
            "claimId": "devops-62",
            "claim": "The association between code review measures and post-release defects is unstable and mostly indirect: models without review predictors fit as well or better, and prior defects, module size and authorship carry the relationship instead",
            "grade": "moderate",
            "boundary": "A replication of devops-61 on Google Chrome, discussed with the original author, using Bayesian network models to expose the inter-relationships [93]. The indirect path it finds is real: a change with no review discussion tends to sit in a file with many prior defects, which is what raises post-release defects. So review still matters and not in the way the coverage measure implies",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Do code review measures explain the incidence of post-release defects?",
                    "url": "https://consensus.app/papers/details/4a5dc9b4f3895ddeb190b7fc85fc18d3/?utm_source=claude_desktop",
                    "authors": "Andrey Krutauz et al.",
                    "year": 2020
                },
                {
                    "n": 92,
                    "title": "An empirical study of the impact of modern code review practices on software quality",
                    "url": "https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop",
                    "authors": "Shane McIntosh et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What must you watch alongside conflicts?": [
        {
            "area": "devops",
            "claimId": "devops-92",
            "claim": "Structured merge resolves more conflicts than line-based merge and causes measurably more test failures, while a combined strategy resolves as many conflicts as structured merge at significantly lower runtime",
            "grade": "moderate",
            "boundary": "7,727 merge commits replayed across 10 open-source projects, using each project's own test suite as the oracle and triangulating with manual analysis [122]. The increase in test failures is small, and it is the trade-off that automated conflict resolution asks a team to accept",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Leveraging Structure in Software Merge: An Empirical Study",
                    "url": "https://consensus.app/papers/details/1983108bdc1257d2a0813f77eee20f77/?utm_source=claude_desktop",
                    "authors": "Georg Seibt et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What order of magnitude should you expect?": [
        {
            "area": "devops",
            "claimId": "devops-46",
            "claim": "Orchestration manifests carry security misconfigurations at scale: 1,051 found across 2,039 open-source Kubernetes manifests in 11 categories, including absent resource limits and absent security contexts",
            "grade": "strong",
            "boundary": "92 open-source repositories, with a static analyser built for the study [79]. Practitioners agreed to fix 60% of the ten misconfigurations reported to them, which is the corroboration that these are real rather than stylistic",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Security Misconfigurations in Open Source Kubernetes Manifests: An Empirical Study",
                    "url": "https://consensus.app/papers/details/427cd35e1f5a54d5a19b7c7367a0f9d0/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What ordering does the evidence favour?": [
        {
            "area": "devops",
            "claimId": "devops-65",
            "claim": "In a rapid release environment, prioritising manual test cases on recent historical failure knowledge substantially outperforms coverage-based and diversity-based alternatives, and it is the recency of that knowledge that explains the effect",
            "grade": "moderate",
            "boundary": "Four traditional and nine rapid desktop Firefox releases plus 28 rapid releases of mobile and tablet Firefox [96]. On the older traditional releases no technique dominated, so the effect is a property of the rapid environment rather than of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prioritizing manual test cases in rapid release environments",
                    "url": "https://consensus.app/papers/details/5e007ed930a35b3cbb5e7b1459c4ebd6/?utm_source=claude_desktop",
                    "authors": "H. Hemmati et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What ordering finds most failures?": [
        {
            "area": "devops",
            "claimId": "devops-65",
            "claim": "In a rapid release environment, prioritising manual test cases on recent historical failure knowledge substantially outperforms coverage-based and diversity-based alternatives, and it is the recency of that knowledge that explains the effect",
            "grade": "moderate",
            "boundary": "Four traditional and nine rapid desktop Firefox releases plus 28 rapid releases of mobile and tablet Firefox [96]. On the older traditional releases no technique dominated, so the effect is a property of the rapid environment rather than of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prioritizing manual test cases in rapid release environments",
                    "url": "https://consensus.app/papers/details/5e007ed930a35b3cbb5e7b1459c4ebd6/?utm_source=claude_desktop",
                    "authors": "H. Hemmati et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What predicts a failure better?": [
        {
            "area": "devops",
            "claimId": "devops-56",
            "claim": "The risk that a change causes a failure is predictable from properties of the change itself: lines added and deleted, how far the change is diffused across files, modules and subsystems, and the experience of the developer making it",
            "grade": "strong",
            "boundary": "Established on 5ESS updates [88] and replicated across six open-source and five commercial projects with 68% accuracy and 64% recall [89]. Diffusion and developer experience are the two that matter most, and both are available before the change is reviewed",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Predicting risk of software changes",
                    "url": "https://consensus.app/papers/details/1026ddb7a55b5961ae57b258452516e8/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2000
                },
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What predicts the difference?": [
        {
            "area": "devops",
            "claimId": "devops-76",
            "claim": "Compiler errors are among the most frequent causes of broken builds, and the effort to fix one varies sharply by error type rather than being uniform",
            "grade": "moderate",
            "boundary": "6,854,271 builds from 3,799 open-source Java projects, with 325 broken builds analysed by hand to derive fix patterns for the ten most common error types [107]. Bounded to Java, where the compiler is doing work that a dynamically typed project defers to its tests",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A large-scale empirical study of compiler errors in continuous integration",
                    "url": "https://consensus.app/papers/details/5f0028702abb504b90ac5dcb7b21e133/?utm_source=claude_desktop",
                    "authors": "Chen Zhang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What predicts the time?": [
        {
            "area": "devops",
            "claimId": "devops-87",
            "claim": "What lengthens a conflict resolution is the merge scenario rather than the conflict: the size of the merge in chunks and lines, the developers involved and the complexity of the code correlate with resolution time more strongly than the size of the conflict itself",
            "grade": "moderate",
            "boundary": "66 projects, roughly 81,000 merge scenarios, 2 million files and over 10 million chunks, cross-validated with a survey of 140 developers from the same projects [117]. Committing in small chunks makes resolution faster with everything else held constant. The dependencies between conflicting and non-conflicting code are named as a main driver",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Challenges of Resolving Merge Conflicts: A Mining and Survey Study",
                    "url": "https://consensus.app/papers/details/f1314bcd9916562ca8d48bd4d2534287/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What proportion needs deeper analysis?": [
        {
            "area": "devops",
            "claimId": "devops-36",
            "claim": "Detecting an infrastructure security smell accurately needs control and data flow rather than syntax: over 55% of security smells involve data-flow indirection and over 32% require a whole-project analysis to find at all",
            "grade": "moderate",
            "boundary": "Measured across more than 15,000 Ansible scripts, against an oracle of 243 real security smells [69]. This bounds every tool result above it, including devops-31 and devops-32, whose detectors are syntactic and therefore report a floor",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Control and Data Flow in Security Smell Detection for Infrastructure as Code: Is It Worth the Effort?",
                    "url": "https://consensus.app/papers/details/652a4b4d8ce45e5a8b9630dc6641dc5e/?utm_source=claude_desktop",
                    "authors": "Ruben Opdebeeck et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What proportion of files will it flag?": [
        {
            "area": "devops",
            "claimId": "devops-33",
            "claim": "Most infrastructure files carry a smell, and smelly ones change and break more: 74% of files are smelly, 52% of those carry two or more, and smelly files are modified 3.8 times more often, carry 3.1 times more churn, and are 3.3 times more defect-prone",
            "grade": "moderate",
            "boundary": "82 Puppet projects, 12 smell types across implementation and design [66]. Association and not causation: a file that is central enough to be edited constantly is also a file where smells accumulate, and the study does not separate the two",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "On the Prevalence, Co-occurrence, and Impact of Infrastructure-as-Code Smells",
                    "url": "https://consensus.app/papers/details/6fd5593daa165d47b563255fe33e06a4/?utm_source=claude_desktop",
                    "authors": "Narjes Bessghaier et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What proportion traces it?": [
        {
            "area": "devops",
            "claimId": "devops-100",
            "claim": "Developer experience research does not trace its own outcomes: of 160 empirical studies only 39 follow a full chain from an intervention through a software outcome to a business measure, and quality measures are affected more often than productivity ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of studies published between 2006 and 2024, identifying 146 unique interventions [128]. That quality is affected more often than productivity runs against the usual emphasis, and cognitive load and motivation remain the least explored intervention types",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Designing with Dev-X: A systematic mapping of Developer Experience interventions and their business impact",
                    "url": "https://consensus.app/papers/details/050151361a035841b5aaf228b4400fcf/?utm_source=claude_desktop",
                    "authors": "A. Qayum et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What ranks them best?": [
        {
            "area": "devops",
            "claimId": "devops-65",
            "claim": "In a rapid release environment, prioritising manual test cases on recent historical failure knowledge substantially outperforms coverage-based and diversity-based alternatives, and it is the recency of that knowledge that explains the effect",
            "grade": "moderate",
            "boundary": "Four traditional and nine rapid desktop Firefox releases plus 28 rapid releases of mobile and tablet Firefox [96]. On the older traditional releases no technique dominated, so the effect is a property of the rapid environment rather than of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prioritizing manual test cases in rapid release environments",
                    "url": "https://consensus.app/papers/details/5e007ed930a35b3cbb5e7b1459c4ebd6/?utm_source=claude_desktop",
                    "authors": "H. Hemmati et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What rates should you expect?": [
        {
            "area": "devops",
            "claimId": "devops-32",
            "claim": "The same security smells appear at comparable rates across infrastructure languages: 46,600 occurrences in 50,323 Ansible and Chef scripts, including 7,849 hard-coded passwords",
            "grade": "strong",
            "boundary": "A replication of devops-31 on two different languages, plus two smells the original did not have: a missing default in a case statement, and no integrity check [65]. Agreement on 65 of 94 bug reports. The consistency across Puppet, Ansible and Chef is what makes the pair strong rather than either alone",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Security Smells in Ansible and Chef Scripts",
                    "url": "https://consensus.app/papers/details/01e01979328c5b0baa82f2b3dcadaa0c/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                },
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What rises with its size?": [
        {
            "area": "devops",
            "claimId": "devops-55",
            "claim": "Promoting a patch directly to a stabilization channel introduces regressions that correlate with patch size, and between 25% and 30% of those regressions were preventable because they were reproducible and found in widely used features",
            "grade": "moderate",
            "boundary": "Statistical and manual analysis of patch uplift at Mozilla, plus interviews with three release managers [87]. Most uplifts are requested for a wrong functionality or a crash, and release managers are measurably more inclined to accept requests for certain components and from certain developers, which is a governance finding rather than a technical one",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "An empirical study of patch uplift in rapid release development pipelines",
                    "url": "https://consensus.app/papers/details/3618ab7f1bf8544ebb1434622c1933bb/?utm_source=claude_desktop",
                    "authors": "M. Castelluccio et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What rises with that time?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What shape did the answers take?": [
        {
            "area": "devops",
            "claimId": "devops-102",
            "claim": "The reasons organisations give for adopting DevOps and the outcomes they expect form recognisable patterns and anti-patterns, and the anti-patterns are common enough to name",
            "grade": "moderate",
            "boundary": "In-depth semi-structured interviews with stakeholders at 30 multinational software-intensive companies, with industrial workshops and site observation for triangulation, and an inter-coder agreement analysis that qualitative software engineering studies usually omit [130]. It describes motivation and expectation rather than measuring outcome, which is the boundary",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Why are many businesses instilling a DevOps culture into their organization?",
                    "url": "https://consensus.app/papers/details/afb38926904a594ea5b46559bf06b87e/?utm_source=claude_desktop",
                    "authors": "Jessica Díaz et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of build time is that?": [
        {
            "area": "devops",
            "claimId": "devops-74",
            "claim": "Compilation and testing consistently consume the largest share of build time across every kind of consumer, a median of 33%, while the remaining build actions vary sharply between heavy and typical users",
            "grade": "moderate",
            "boundary": "22.2 million builds spanning 7,795 open-source projects over eight years of one CI service [105]. Heavy and typical consumers differ significantly on seven of the nine build actions and not on these two, which is what makes the finding actionable: the shared cost is the one worth optimising",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Lessons from Eight Years of Operational Data from a Continuous Integration Service: An Exploratory Case Study of CircleCI",
                    "url": "https://consensus.app/papers/details/c6a98a36c48f505d9cdd97b91706b33e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What share of conflicts involve refactoring?": [
        {
            "area": "devops",
            "claimId": "devops-85",
            "claim": "Refactoring is involved in 22% of merge conflicts, certain refactoring types such as extract method disproportionately so, and conflicts involving refactored code are more complex than those without",
            "grade": "moderate",
            "boundary": "Nearly 3,000 well-engineered open-source Java repositories against 15 popular refactoring types [115]. 22% is a floor rather than a total, because only a subset of possible refactoring types was studied. It bounds any advice to refactor freely on a long-lived branch",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "Are Refactorings to Blame? An Empirical Study of Refactorings in Merge Conflicts",
                    "url": "https://consensus.app/papers/details/b327eda116f656738dded73222bbc05d/?utm_source=claude_desktop",
                    "authors": "M. Mahmoudi et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What share of images match bitwise?": [
        {
            "area": "devops",
            "claimId": "devops-40",
            "claim": "A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible",
            "grade": "moderate",
            "boundary": "A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "It's Not Just Timestamps: A Study on Docker Reproducibility",
                    "url": "https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop",
                    "authors": "Oreofe Solarin",
                    "year": 2026
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of misconfigurations are that?": [
        {
            "area": "devops",
            "claimId": "devops-45",
            "claim": "Misconfiguration is a dominant cause of system failure, and a large majority of it is mistakes in parameter values: 70.0% to 85.5% across 546 real cases, with 21.7% to 57.3% of misconfigurations involving configuration external to the system being examined",
            "grade": "strong",
            "boundary": "309 cases from a commercial storage system deployed at thousands of customers plus 237 from CentOS, MySQL, Apache and OpenLDAP [78]. The external-configuration figure is the one practitioners underestimate: over half of misconfigurations in some systems are not in the system at all. 38.1% to 53.7% of parameter mistakes violate a format or rule and could be caught automatically",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "An empirical study on configuration errors in commercial and open source systems",
                    "url": "https://consensus.app/papers/details/97ba38a7f7e058db97f4ecc805114236/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What share was peer-reviewed?": [
        {
            "area": "devops",
            "claimId": "devops-94",
            "claim": "Platform engineering is almost entirely a practitioner literature: a multivocal review of 88 sources found only 2.3% came from top-tier venues with platform engineering as their primary topic, and academic work lags practice by two to three years",
            "grade": "moderate",
            "boundary": "A systematic search of five major databases identified fewer than a dozen peer-reviewed papers addressing platform engineering directly, against abundant vendor and foundation material [124]. Practitioner communities produced the authoritative definitions, frameworks and measurement instruments. This is why E20 rejected Platform Engineering as a sixth category: the subject is real and the evidence to key questions against is not there yet",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Platform engineering and internal developer portals: a multivocal literature review",
                    "url": "https://consensus.app/papers/details/43c86744ae1651fdb7aea02d081c14e4/?utm_source=claude_desktop",
                    "authors": "Mateen Ali Anjum",
                    "year": 2026
                }
            ]
        }
    ],
    "What should bound the policy?": [
        {
            "area": "devops",
            "claimId": "devops-55",
            "claim": "Promoting a patch directly to a stabilization channel introduces regressions that correlate with patch size, and between 25% and 30% of those regressions were preventable because they were reproducible and found in widely used features",
            "grade": "moderate",
            "boundary": "Statistical and manual analysis of patch uplift at Mozilla, plus interviews with three release managers [87]. Most uplifts are requested for a wrong functionality or a crash, and release managers are measurably more inclined to accept requests for certain components and from certain developers, which is a governance finding rather than a technical one",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "An empirical study of patch uplift in rapid release development pipelines",
                    "url": "https://consensus.app/papers/details/3618ab7f1bf8544ebb1434622c1933bb/?utm_source=claude_desktop",
                    "authors": "M. Castelluccio et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should drive the order?": [
        {
            "area": "devops",
            "claimId": "devops-65",
            "claim": "In a rapid release environment, prioritising manual test cases on recent historical failure knowledge substantially outperforms coverage-based and diversity-based alternatives, and it is the recency of that knowledge that explains the effect",
            "grade": "moderate",
            "boundary": "Four traditional and nine rapid desktop Firefox releases plus 28 rapid releases of mobile and tablet Firefox [96]. On the older traditional releases no technique dominated, so the effect is a property of the rapid environment rather than of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Prioritizing manual test cases in rapid release environments",
                    "url": "https://consensus.app/papers/details/5e007ed930a35b3cbb5e7b1459c4ebd6/?utm_source=claude_desktop",
                    "authors": "H. Hemmati et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What should replace the freeze?": [
        {
            "area": "devops",
            "claimId": "devops-59",
            "claim": "Gating changes on measured risk rather than on the calendar lets far more change land with fewer outages: 42% more changes landed against the prior year with a 52% decrease in outages, and only 16% of changes were gated",
            "grade": "strong",
            "boundary": "Meta production data across a winter code freeze, using a change-level risk model that is in production there [91]. Taking the risk of modifying individual files into account allowed two to two and a half times more changes to be unfrozen. This is the closest measured comparison the literature offers to the change-approval-board question in devops-21, and it is about freeze policy rather than about boards",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Leveraging Risk Models to Improve Productivity for Effective Code Un-Freeze at Scale",
                    "url": "https://consensus.app/papers/details/956916532a5153b4b72b1e109ab82250/?utm_source=claude_desktop",
                    "authors": "Audris Mockus et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-60",
            "claim": "A code freeze before a release is what protects the release",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What should the smell rates look like?": [
        {
            "area": "devops",
            "claimId": "devops-32",
            "claim": "The same security smells appear at comparable rates across infrastructure languages: 46,600 occurrences in 50,323 Ansible and Chef scripts, including 7,849 hard-coded passwords",
            "grade": "strong",
            "boundary": "A replication of devops-31 on two different languages, plus two smells the original did not have: a missing default in a case statement, and no integrity check [65]. Agreement on 65 of 94 bug reports. The consistency across Puppet, Ansible and Chef is what makes the pair strong rather than either alone",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Security Smells in Ansible and Chef Scripts",
                    "url": "https://consensus.app/papers/details/01e01979328c5b0baa82f2b3dcadaa0c/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                },
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you monitor?": [
        {
            "area": "devops",
            "claimId": "devops-92",
            "claim": "Structured merge resolves more conflicts than line-based merge and causes measurably more test failures, while a combined strategy resolves as many conflicts as structured merge at significantly lower runtime",
            "grade": "moderate",
            "boundary": "7,727 merge commits replayed across 10 open-source projects, using each project's own test suite as the oracle and triangulating with manual analysis [122]. The increase in test failures is small, and it is the trade-off that automated conflict resolution asks a team to accept",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Leveraging Structure in Software Merge: An Empirical Study",
                    "url": "https://consensus.app/papers/details/1983108bdc1257d2a0813f77eee20f77/?utm_source=claude_desktop",
                    "authors": "Georg Seibt et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should you promise it does?": [
        {
            "area": "devops",
            "claimId": "devops-83",
            "claim": "Merge conflicts are predictable from lightweight repository features, and the prediction is far stronger for the safe cases than the conflicting ones: an f1 of 0.95 to 0.97 for safe merge scenarios against 0.57 to 0.68 for conflicting ones",
            "grade": "moderate",
            "boundary": "267,657 merge scenarios from 744 repositories in seven languages, using nine feature sets taken from version control alone [113]. The asymmetry is the useful half: this filters out merges that need no attention rather than finding the ones that do. It does not contradict devops-81, which tested indicators developers named rather than a fitted model",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Predicting Merge Conflicts in Collaborative Software Development",
                    "url": "https://consensus.app/papers/details/0fc6affdfbd559f5b3637556dfe28ede/?utm_source=claude_desktop",
                    "authors": "Moein Owhadi-Kareshk et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What should you rank on?": [
        {
            "area": "devops",
            "claimId": "devops-57",
            "claim": "A change-risk model finds about 35% of all defect-inducing changes for 20% of the effort it would take to inspect every change",
            "grade": "moderate",
            "boundary": "The effort-aware evaluation of just-in-time quality assurance across eleven projects [89]. It is a claim about where to spend review attention, not about catching everything, and the remaining 65% is the accepted cost",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "A large-scale empirical study of just-in-time quality assurance",
                    "url": "https://consensus.app/papers/details/5c3a9d60312b5336990c15f604c3dc11/?utm_source=claude_desktop",
                    "authors": "Yasutaka Kamei et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What should you record it as?": [
        {
            "area": "devops",
            "claimId": "devops-80",
            "claim": "The whole body of build optimisation research divides into exactly two problems, long build durations and build failures, and the most recent work adds a third category of flaky build failures caused by environmental issues rather than by code",
            "grade": "moderate",
            "boundary": "A systematic review of 97 studies published between 2006 and 2024, which also identifies eight publicly available datasets [111]. A claim about what the literature covers rather than about what a team should do, in the shape of devops-11",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Build Optimization: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/e1ade9c1fe575999a313d427517ea2fe/?utm_source=claude_desktop",
                    "authors": "Henri Aïdasso et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you set expectations on?": [
        {
            "area": "devops",
            "claimId": "devops-52",
            "claim": "Rapid releases narrow the test scope rather than shrinking testing: deeper investigation of the highest-risk features and regressions, more continuous testing and smaller spikes before a release, at the cost of test-suite diversity, a harder-to-sustain testing community and more deadline-oriented testing",
            "grade": "moderate",
            "boundary": "312,502 execution runs of 1,547 mostly manual system-level Firefox test cases from 2006 to 2012, across five traditional and nine rapid major releases, triangulated with a Mozilla QA engineer, plus a semi-systematic review of 24 papers [84]. That review also records that empirical studies of the claimed advantages of rapid releases are scarce, which bounds this whole category",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "On rapid releases and software testing: a case study and a semi-systematic literature review",
                    "url": "https://consensus.app/papers/details/ccaa00433623564ab077c7571b553da9/?utm_source=claude_desktop",
                    "authors": "M. Mäntylä et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What stalls it most often?": [
        {
            "area": "devops",
            "claimId": "devops-10",
            "claim": "Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints",
            "grade": "strong",
            "boundary": "Consistent across a decade and five countries, and it is `strong` by convergence rather than on any one study: 11 impediments in one company [55], five inhibiting factors in South African organisations [56], ten critical challenges [25], a six-month diary study in a UK SME [26], and the same five categories again [10]. The boundary is what it does not say. This is a list of what practitioners report blocking them, not a measurement of which barrier costs most, and no study consulted ranks them by measured effect on delivery",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review",
                    "url": "https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop",
                    "authors": "Akalanka Nayanajith et al.",
                    "year": 2024
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Management challenges for DevOps adoption within UK SMEs",
                    "url": "https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop",
                    "authors": "Stephen D. Jones et al.",
                    "year": 2016
                },
                {
                    "n": 55,
                    "title": "DevOps: A Definition and Perceived Adoption Impediments",
                    "url": "https://consensus.app/papers/details/e2be54fd86785e04931088b29f51b826/?utm_source=claude_desktop",
                    "authors": "Jens Smeds et al.",
                    "year": 2015
                },
                {
                    "n": 56,
                    "title": "Factors inhibiting the adoption of DevOps in large organisations: South African context",
                    "url": "https://consensus.app/papers/details/6d6535c1dadc5164924e4bee9d57708d/?utm_source=claude_desktop",
                    "authors": "Morgan B. Kamuto et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-25",
            "claim": "Adopting the tooling is what makes a team DevOps",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "What standing does that have?": [
        {
            "area": "devops",
            "claimId": "devops-06",
            "claim": "Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows",
            "grade": "moderate",
            "boundary": "The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Branching Strategies for Developing New Features within the Context of Continuous Delivery",
                    "url": "https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop",
                    "authors": "K. Schneid",
                    "year": 2017
                },
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What still slips through?": [
        {
            "area": "devops",
            "claimId": "devops-06",
            "claim": "Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows",
            "grade": "moderate",
            "boundary": "The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Branching Strategies for Developing New Features within the Context of Continuous Delivery",
                    "url": "https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop",
                    "authors": "K. Schneid",
                    "year": 2017
                },
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What threshold does the evidence suggest?": [
        {
            "area": "devops",
            "claimId": "devops-70",
            "claim": "Running a continuous integration service is not the same as practising continuous integration: 60% of projects using one commit infrequently, and 85% have at least one broken build left unfixed for more than four days",
            "grade": "moderate",
            "boundary": "1,270 open-source projects using the most widely adopted CI service [102]. The smallest projects, under a thousand lines, take the longest to fix a broken build, which is the opposite of what project size would predict. Most builds did run inside the ten-minute rule of thumb, so the unhealthy practice is not slowness",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Continuous Integration Theater",
                    "url": "https://consensus.app/papers/details/2dfb45589633500db144da3ba6f14283/?utm_source=claude_desktop",
                    "authors": "Wagner Felidré et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What tops the reported list?": [
        {
            "area": "devops",
            "claimId": "devops-101",
            "claim": "The developer-experience factors with the strongest positive influence on productivity are available resources, expertise relevant to the allocated task, and fewer interruptions, while code complexity, heterogeneous task contexts and non-adherence to standardisation harm both experience and productivity",
            "grade": "moderate",
            "boundary": "218 papers characterised against a grounded content analysis, yielding 33 factors and 41 practices across 10 themes [129]. The evidence strength per factor varies from merely mentioned to substantiated by positivist evaluation, and the article records which, so a question keyed here must not present all factors as equally established",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "A Systematic Literature Review on the Influence of Enhanced Developer Experience on Developers' Productivity: Factors, Practices, and Recommendations",
                    "url": "https://consensus.app/papers/details/b9cbfc9223ed5eb19bf578fef21f3d64/?utm_source=claude_desktop",
                    "authors": "Abdul Razzaq et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What transfer should you expect?": [
        {
            "area": "devops",
            "claimId": "devops-69",
            "claim": "Build failure patterns in industry and in open source are partly shared and partly unrelated: a taxonomy over 34,182 failing builds finds some clusters common to both, such as few compilation failures against frequent testing failures, and others that appear in only one",
            "grade": "moderate",
            "boundary": "349 Java open-source projects against 418 projects at one financial organisation [101]. It is the first comparison of its kind, so the differences it reports are between one industrial setting and open source rather than between industry and open source in general",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "A Tale of CI Build Failures: An Open Source and a Financial Organization Perspective",
                    "url": "https://consensus.app/papers/details/bb5220430c9b5bbdadb5949842e9b6f0/?utm_source=claude_desktop",
                    "authors": "Carmine Vassallo et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What usually stops the automation?": [
        {
            "area": "devops",
            "claimId": "devops-63",
            "claim": "Organisations practise continuous delivery far short of continuous deployment, and the reasons are mostly not technical: the leading confounding factors are a missing automated user-acceptance test, a manual quality check, deployment being a business decision, insufficient automated test coverage, and a highly bureaucratic deployment process",
            "grade": "strong",
            "boundary": "21 practitioner interviews followed by a survey of 98 respondents, identifying 11 confounding factors [94]. Corroborated from the other direction by the 15 companies where none had a fully automatic pipeline and several chose not to [48]. Two of the five leading factors are organisational rather than technical, which is why buying pipeline tooling does not close the gap",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Beyond Continuous Delivery: An Empirical Investigation of Continuous Deployment Challenges",
                    "url": "https://consensus.app/papers/details/00297d9cb73b5ddfa4cf500e4dad3516/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What was the build not checking?": [
        {
            "area": "devops",
            "claimId": "devops-45",
            "claim": "Misconfiguration is a dominant cause of system failure, and a large majority of it is mistakes in parameter values: 70.0% to 85.5% across 546 real cases, with 21.7% to 57.3% of misconfigurations involving configuration external to the system being examined",
            "grade": "strong",
            "boundary": "309 cases from a commercial storage system deployed at thousands of customers plus 237 from CentOS, MySQL, Apache and OpenLDAP [78]. The external-configuration figure is the one practitioners underestimate: over half of misconfigurations in some systems are not in the system at all. 38.1% to 53.7% of parameter mistakes violate a format or rule and could be caught automatically",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "An empirical study on configuration errors in commercial and open source systems",
                    "url": "https://consensus.app/papers/details/97ba38a7f7e058db97f4ecc805114236/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What was the preventable share?": [
        {
            "area": "devops",
            "claimId": "devops-55",
            "claim": "Promoting a patch directly to a stabilization channel introduces regressions that correlate with patch size, and between 25% and 30% of those regressions were preventable because they were reproducible and found in widely used features",
            "grade": "moderate",
            "boundary": "Statistical and manual analysis of patch uplift at Mozilla, plus interviews with three release managers [87]. Most uplifts are requested for a wrong functionality or a crash, and release managers are measurably more inclined to accept requests for certain components and from certain developers, which is a governance finding rather than a technical one",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "An empirical study of patch uplift in rapid release development pipelines",
                    "url": "https://consensus.app/papers/details/3618ab7f1bf8544ebb1434622c1933bb/?utm_source=claude_desktop",
                    "authors": "M. Castelluccio et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What went the wrong way?": [
        {
            "area": "devops",
            "claimId": "devops-44",
            "claim": "The container ecosystem is improving on the measures practitioners were told to watch and worsening on one they were not: image sizes and smell counts trend downward across 3.36 million images, while the use of obsolete operating-system base images trends upward",
            "grade": "moderate",
            "boundary": "Data from Docker Hub, GitHub and Bitbucket covering 3,364,529 images and 378,615 repositories [77]. Also finds problematic use of the latest tag, including version lagging. The divergence is the finding: a linted measure improves and an unlinted security measure degrades underneath it",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "A Large-scale Data Set and an Empirical Study of Docker Images Hosted on Docker Hub",
                    "url": "https://consensus.app/papers/details/d15aba1a0634548aaf6fb982e5286765/?utm_source=claude_desktop",
                    "authors": "Chang-Yang Lin et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What will an audit mostly find?": [
        {
            "area": "devops",
            "claimId": "devops-46",
            "claim": "Orchestration manifests carry security misconfigurations at scale: 1,051 found across 2,039 open-source Kubernetes manifests in 11 categories, including absent resource limits and absent security contexts",
            "grade": "strong",
            "boundary": "92 open-source repositories, with a static analyser built for the study [79]. Practitioners agreed to fix 60% of the ten misconfigurations reported to them, which is the corroboration that these are real rather than stylistic",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Security Misconfigurations in Open Source Kubernetes Manifests: An Empirical Study",
                    "url": "https://consensus.app/papers/details/427cd35e1f5a54d5a19b7c7367a0f9d0/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What will that search return?": [
        {
            "area": "devops",
            "claimId": "devops-100",
            "claim": "Developer experience research does not trace its own outcomes: of 160 empirical studies only 39 follow a full chain from an intervention through a software outcome to a business measure, and quality measures are affected more often than productivity ones",
            "grade": "moderate",
            "boundary": "A systematic mapping of studies published between 2006 and 2024, identifying 146 unique interventions [128]. That quality is affected more often than productivity runs against the usual emphasis, and cognitive load and motivation remain the least explored intervention types",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Designing with Dev-X: A systematic mapping of Developer Experience interventions and their business impact",
                    "url": "https://consensus.app/papers/details/050151361a035841b5aaf228b4400fcf/?utm_source=claude_desktop",
                    "authors": "A. Qayum et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will you probably find?": [
        {
            "area": "devops",
            "claimId": "devops-29",
            "claim": "Practitioners leave infrastructure provider dependencies far out of date: technical lag rose steadily to a monthly average of about nine months by 2025, and only 1.86% of Terraform commits update a provider",
            "grade": "moderate",
            "boundary": "23,404 Terraform commits across 194 open-source projects [59]. Bounded to the AWS provider and to open source, where nobody is paying for the upgrade. The review effort is the stated reason: a provider update touches a median of seven files across several directories",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Understanding AWS Provider Dependency Updates in Infrastructure-As-Code: Empirical Study, Taxonomy, and Insights",
                    "url": "https://consensus.app/papers/details/38abd3940b3e555e9b7c1d5959331b46/?utm_source=claude_desktop",
                    "authors": "Mahi Begoug et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do escaped defects sit?": [
        {
            "area": "devops",
            "claimId": "devops-66",
            "claim": "Defects that escape testing concentrate in older, frequently modified, high-churn components and take longer and more complex fixes than defects caught before release",
            "grade": "moderate",
            "boundary": "Over 14,000 defects mined from open-source C, C++ and Java systems [97]. The authors conclude that residual defects arise from evolutionary and process dynamics rather than from code structure alone, which points release-gating attention at history rather than at complexity",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What Makes Software Bugs Escape Testing? Evidence from a Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/422a4f48a80752aea6f56d54d15cf458/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where is prediction strongest?": [
        {
            "area": "devops",
            "claimId": "devops-83",
            "claim": "Merge conflicts are predictable from lightweight repository features, and the prediction is far stronger for the safe cases than the conflicting ones: an f1 of 0.95 to 0.97 for safe merge scenarios against 0.57 to 0.68 for conflicting ones",
            "grade": "moderate",
            "boundary": "267,657 merge scenarios from 744 repositories in seven languages, using nine feature sets taken from version control alone [113]. The asymmetry is the useful half: this filters out merges that need no attention rather than finding the ones that do. It does not contradict devops-81, which tested indicators developers named rather than a fitted model",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Predicting Merge Conflicts in Collaborative Software Development",
                    "url": "https://consensus.app/papers/details/0fc6affdfbd559f5b3637556dfe28ede/?utm_source=claude_desktop",
                    "authors": "Moein Owhadi-Kareshk et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Where should the gating attention go?": [
        {
            "area": "devops",
            "claimId": "devops-66",
            "claim": "Defects that escape testing concentrate in older, frequently modified, high-churn components and take longer and more complex fixes than defects caught before release",
            "grade": "moderate",
            "boundary": "Over 14,000 defects mined from open-source C, C++ and Java systems [97]. The authors conclude that residual defects arise from evolutionary and process dynamics rather than from code structure alone, which points release-gating attention at history rather than at complexity",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What Makes Software Bugs Escape Testing? Evidence from a Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/422a4f48a80752aea6f56d54d15cf458/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agrees more closely?": [
        {
            "area": "devops",
            "claimId": "devops-99",
            "claim": "Code-based productivity metrics agree with team leaders' own rankings of their developers more closely than commit-based metrics do, and leaders will adopt the code-based ones",
            "grade": "moderate",
            "boundary": "A multi-case study in two organisations active for more than 18 years, with eight leaders ranking the developers on nine projects, triangulated by interviews [127]. The value the leaders named was not replacing their judgement but revealing productive developers they had underestimated. Bounded to two organisations",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Code and commit metrics of developer productivity: a study on team leaders perceptions",
                    "url": "https://consensus.app/papers/details/c779b4a3f0e4521b8e417840643d8386/?utm_source=claude_desktop",
                    "authors": "E. Oliveira et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which appears least in the reviews?": [
        {
            "area": "devops",
            "claimId": "devops-09",
            "claim": "The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported",
            "grade": "moderate",
            "boundary": "A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "DevOps benefits: A systematic literature review",
                    "url": "https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop",
                    "authors": "J. Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which are reported least?": [
        {
            "area": "devops",
            "claimId": "devops-09",
            "claim": "The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported",
            "grade": "moderate",
            "boundary": "A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "DevOps benefits: A systematic literature review",
                    "url": "https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop",
                    "authors": "J. Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which are reported most often?": [
        {
            "area": "devops",
            "claimId": "devops-09",
            "claim": "The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported",
            "grade": "moderate",
            "boundary": "A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "DevOps benefits: A systematic literature review",
                    "url": "https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop",
                    "authors": "J. Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which benefit tops the list?": [
        {
            "area": "devops",
            "claimId": "devops-09",
            "claim": "The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported",
            "grade": "moderate",
            "boundary": "A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "DevOps benefits: A systematic literature review",
                    "url": "https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop",
                    "authors": "J. Faustino et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which branch drives conflict?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which category lags everywhere?": [
        {
            "area": "devops",
            "claimId": "devops-48",
            "claim": "Encryption at rest is the most neglected infrastructure security policy across the three major cloud providers, while access policy is the most widely adopted, and repository popularity correlates positively with adopting these policies at all",
            "grade": "moderate",
            "boundary": "812 open-source projects scanned with two static analysers, covering AWS, Azure and Google Cloud [63]. AWS and Azure behave similarly on which policies are attended and which are neglected. The popularity correlation is association, not a mechanism: a widely starred project is also a widely reviewed one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Assessing the adoption of security policies by developers in terraform across different cloud providers",
                    "url": "https://consensus.app/papers/details/364bcf1779ac5e649dee0a45792aae6a/?utm_source=claude_desktop",
                    "authors": "Alexandre Verdet et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which combination conflicts most?": [
        {
            "area": "devops",
            "claimId": "devops-88",
            "claim": "Who is working on a branch predicts conflict as well as what is on it: top contributors at project level and occasional contributors at merge-scenario level cause more conflicts than other roles, and when both work on the source branch the chance of a conflict is 32.31%",
            "grade": "moderate",
            "boundary": "66 real-world systems, comparing a social model, a technical model and a combined one [118]. The combined model reaches 0.92 accuracy with 1.00 recall. Developer role is a coordination lever rather than a code one, which is why this claim sits beside devops-20 rather than inside it",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Predicting merge conflicts considering social and technical assets",
                    "url": "https://consensus.app/papers/details/3554897246ad58668d033504c1bbbac9/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which components hold escaped defects?": [
        {
            "area": "devops",
            "claimId": "devops-66",
            "claim": "Defects that escape testing concentrate in older, frequently modified, high-churn components and take longer and more complex fixes than defects caught before release",
            "grade": "moderate",
            "boundary": "Over 14,000 defects mined from open-source C, C++ and Java systems [97]. The authors conclude that residual defects arise from evolutionary and process dynamics rather than from code structure alone, which points release-gating attention at history rather than at complexity",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "What Makes Software Bugs Escape Testing? Evidence from a Large-Scale Empirical Study",
                    "url": "https://consensus.app/papers/details/422a4f48a80752aea6f56d54d15cf458/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor is measured?": [
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which fixes do developers accept?": [
        {
            "area": "devops",
            "claimId": "devops-42",
            "claim": "Developers accept container fixes aimed at image size and build time far more readily than fixes aimed at other quality attributes, and resist some common ones outright",
            "grade": "moderate",
            "boundary": "Survivability analysis of smells across 53,456 unique Dockerfiles, with a manually validated sample of smell-removing commits, followed by pull requests monitored for seven months [75]. Missing version pinning for operating-system packages is the named exception developers decline, which sits directly against devops-39",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Fixing Dockerfile smells: an empirical study",
                    "url": "https://consensus.app/papers/details/88959c18bda95038a6c9d80bef46a6a3/?utm_source=claude_desktop",
                    "authors": "Giovanni Rosa et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which is likelier to pass?": [
        {
            "area": "devops",
            "claimId": "devops-77",
            "claim": "Smaller pull requests are more likely to pass the build than larger ones and most failed builds needed only a small change to fix, while a developer's experience of committing to the project showed no correlation with build success at all",
            "grade": "moderate",
            "boundary": "101,149 pull requests and 399,671 commits from 20,432 developers across 10 repositories [108]. The absence of an experience effect is the notable half, and it sits against devops-56 where developer experience does predict change risk. The two measure different outcomes: passing a build, and causing a failure in production",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Using Continuous Integration Techniques in Open Source Projects—An Exploratory Study",
                    "url": "https://consensus.app/papers/details/b6484dd4d63f55439d141287f289f678/?utm_source=claude_desktop",
                    "authors": "Michal R. Wróbel et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which is most neglected?": [
        {
            "area": "devops",
            "claimId": "devops-48",
            "claim": "Encryption at rest is the most neglected infrastructure security policy across the three major cloud providers, while access policy is the most widely adopted, and repository popularity correlates positively with adopting these policies at all",
            "grade": "moderate",
            "boundary": "812 open-source projects scanned with two static analysers, covering AWS, Azure and Google Cloud [63]. AWS and Azure behave similarly on which policies are attended and which are neglected. The popularity correlation is association, not a mechanism: a widely starred project is also a widely reviewed one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Assessing the adoption of security policies by developers in terraform across different cloud providers",
                    "url": "https://consensus.app/papers/details/364bcf1779ac5e649dee0a45792aae6a/?utm_source=claude_desktop",
                    "authors": "Alexandre Verdet et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind agreed with them more?": [
        {
            "area": "devops",
            "claimId": "devops-99",
            "claim": "Code-based productivity metrics agree with team leaders' own rankings of their developers more closely than commit-based metrics do, and leaders will adopt the code-based ones",
            "grade": "moderate",
            "boundary": "A multi-case study in two organisations active for more than 18 years, with eight leaders ranking the developers on nine projects, triangulated by interviews [127]. The value the leaders named was not replacing their judgement but revealing productive developers they had underestimated. Bounded to two organisations",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Code and commit metrics of developer productivity: a study on team leaders perceptions",
                    "url": "https://consensus.app/papers/details/c779b4a3f0e4521b8e417840643d8386/?utm_source=claude_desktop",
                    "authors": "E. Oliveira et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which kind does it miss?": [
        {
            "area": "devops",
            "claimId": "devops-86",
            "claim": "Higher-order conflicts, meaning those that break the build or fail a test rather than overlapping textually, are harder to detect and resolve, and the available tools address mainly the textual kind",
            "grade": "moderate",
            "boundary": "208 open-source repositories, with 538 conflicts and their resolutions inspected by hand [116]. Developers resolved 64% of true textual conflicts by keeping one branch's edits complete, and resolved most higher-order conflicts by applying a similar edit at several program locations. A clean merge is not a correct merge, and that gap is what the tooling does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Characterization Study of Merge Conflicts in Java Projects",
                    "url": "https://consensus.app/papers/details/aa9480600d925ce4a8291d96ab236ed9/?utm_source=claude_desktop",
                    "authors": "Bowen Shen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which kind stays hidden?": [
        {
            "area": "devops",
            "claimId": "devops-86",
            "claim": "Higher-order conflicts, meaning those that break the build or fail a test rather than overlapping textually, are harder to detect and resolve, and the available tools address mainly the textual kind",
            "grade": "moderate",
            "boundary": "208 open-source repositories, with 538 conflicts and their resolutions inspected by hand [116]. Developers resolved 64% of true textual conflicts by keeping one branch's edits complete, and resolved most higher-order conflicts by applying a similar edit at several program locations. A clean merge is not a correct merge, and that gap is what the tooling does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "A Characterization Study of Merge Conflicts in Java Projects",
                    "url": "https://consensus.app/papers/details/aa9480600d925ce4a8291d96ab236ed9/?utm_source=claude_desktop",
                    "authors": "Bowen Shen et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which measure moved the wrong way?": [
        {
            "area": "devops",
            "claimId": "devops-44",
            "claim": "The container ecosystem is improving on the measures practitioners were told to watch and worsening on one they were not: image sizes and smell counts trend downward across 3.36 million images, while the use of obsolete operating-system base images trends upward",
            "grade": "moderate",
            "boundary": "Data from Docker Hub, GitHub and Bitbucket covering 3,364,529 images and 378,615 repositories [77]. Also finds problematic use of the latest tag, including version lagging. The divergence is the finding: a linted measure improves and an unlinted security measure degrades underneath it",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "A Large-scale Data Set and an Empirical Study of Docker Images Hosted on Docker Hub",
                    "url": "https://consensus.app/papers/details/d15aba1a0634548aaf6fb982e5286765/?utm_source=claude_desktop",
                    "authors": "Chang-Yang Lin et al.",
                    "year": 2020
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "grade": "folklore",
            "boundary": "",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which one converges across studies?": [
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which one converges?": [
        {
            "area": "devops",
            "claimId": "devops-12",
            "claim": "Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature",
            "grade": "strong",
            "boundary": "Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "DevOps critical success factors - A systematic literature review",
                    "url": "https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop",
                    "authors": "Nasreen Azad et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Capabilities and Practices in DevOps: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2023
                },
                {
                    "n": 25,
                    "title": "Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review",
                    "url": "https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Shoaib Khan et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which outcome breaks that promise?": [
        {
            "area": "devops",
            "claimId": "devops-73",
            "claim": "A build that times out is the worst outcome available: it consumes the maximum resource the service will give and returns no pass or fail signal at all, with a median duration of 19.7 minutes against 3.4 minutes for a build that resolves",
            "grade": "moderate",
            "boundary": "105,663 builds across 936 projects on one CI service [104]. 64.03% of timeout builds occur consecutively, and in those runs it takes a median of 24 hours before a build passes or fails. The timeout status of the most recent build carries the largest share of the explanatory power, which is the same history effect as devops-68",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Characterizing Timeout Builds in Continuous Integration",
                    "url": "https://consensus.app/papers/details/7c830978fb2f554491c49beb6a5d855e/?utm_source=claude_desktop",
                    "authors": "N. Weeraddana et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which pairing conflicts most?": [
        {
            "area": "devops",
            "claimId": "devops-88",
            "claim": "Who is working on a branch predicts conflict as well as what is on it: top contributors at project level and occasional contributors at merge-scenario level cause more conflicts than other roles, and when both work on the source branch the chance of a conflict is 32.31%",
            "grade": "moderate",
            "boundary": "66 real-world systems, comparing a social model, a technical model and a combined one [118]. The combined model reaches 0.92 accuracy with 1.00 recall. Developer role is a coordination lever rather than a code one, which is why this claim sits beside devops-20 rather than inside it",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Predicting merge conflicts considering social and technical assets",
                    "url": "https://consensus.app/papers/details/3554897246ad58668d033504c1bbbac9/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which pairing should you watch?": [
        {
            "area": "devops",
            "claimId": "devops-88",
            "claim": "Who is working on a branch predicts conflict as well as what is on it: top contributors at project level and occasional contributors at merge-scenario level cause more conflicts than other roles, and when both work on the source branch the chance of a conflict is 32.31%",
            "grade": "moderate",
            "boundary": "66 real-world systems, comparing a social model, a technical model and a combined one [118]. The combined model reaches 0.92 accuracy with 1.00 recall. Developer role is a coordination lever rather than a code one, which is why this claim sits beside devops-20 rather than inside it",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Predicting merge conflicts considering social and technical assets",
                    "url": "https://consensus.app/papers/details/3554897246ad58668d033504c1bbbac9/?utm_source=claude_desktop",
                    "authors": "Gustavo Vale et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which persists longest?": [
        {
            "area": "devops",
            "claimId": "devops-31",
            "claim": "Security smells are prevalent in infrastructure code and long-lived: 21,201 occurrences across 15,232 scripts, including 1,326 hard-coded passwords, with a hard-coded secret persisting as long as 98 months and a median of 20 months",
            "grade": "strong",
            "boundary": "Qualitative analysis of 1,726 scripts to derive the seven smells, then a static analyser over 15,232 scripts from 293 repositories [64]. 148 of 212 reported occurrences were accepted for fixing by the development teams, so this is not a tool artefact. Replicated on two further languages by devops-32",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "The Seven Sins: Security Smells in Infrastructure as Code Scripts",
                    "url": "https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop",
                    "authors": "A. Rahman et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which policy is most neglected?": [
        {
            "area": "devops",
            "claimId": "devops-48",
            "claim": "Encryption at rest is the most neglected infrastructure security policy across the three major cloud providers, while access policy is the most widely adopted, and repository popularity correlates positively with adopting these policies at all",
            "grade": "moderate",
            "boundary": "812 open-source projects scanned with two static analysers, covering AWS, Azure and Google Cloud [63]. AWS and Azure behave similarly on which policies are attended and which are neglected. The popularity correlation is association, not a mechanism: a widely starred project is also a widely reviewed one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Assessing the adoption of security policies by developers in terraform across different cloud providers",
                    "url": "https://consensus.app/papers/details/364bcf1779ac5e649dee0a45792aae6a/?utm_source=claude_desktop",
                    "authors": "Alexandre Verdet et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which practice does that describe?": [
        {
            "area": "devops",
            "claimId": "devops-63",
            "claim": "Organisations practise continuous delivery far short of continuous deployment, and the reasons are mostly not technical: the leading confounding factors are a missing automated user-acceptance test, a manual quality check, deployment being a business decision, insufficient automated test coverage, and a highly bureaucratic deployment process",
            "grade": "strong",
            "boundary": "21 practitioner interviews followed by a survey of 98 respondents, identifying 11 confounding factors [94]. Corroborated from the other direction by the 15 companies where none had a fully automatic pipeline and several chose not to [48]. Two of the five leading factors are organisational rather than technical, which is why buying pipeline tooling does not close the gap",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Beyond Continuous Delivery: An Empirical Investigation of Continuous Deployment Challenges",
                    "url": "https://consensus.app/papers/details/00297d9cb73b5ddfa4cf500e4dad3516/?utm_source=claude_desktop",
                    "authors": "Mojtaba Shahin et al.",
                    "year": 2017
                },
                {
                    "n": 48,
                    "title": "The highways and country roads to continuous deployment",
                    "url": "https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop",
                    "authors": "Marko Leppänen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which side carries more signal?": [
        {
            "area": "devops",
            "claimId": "devops-84",
            "claim": "Attributes of the branch being integrated influence whether a merge conflicts more than the same attributes of the receiving branch, and both branch duration and the overlap of developers between branches correlate positively with conflict",
            "grade": "moderate",
            "boundary": "182,273 merge scenarios from 80 projects in eight languages [114]. Changed files, commits, changed lines and committers carry the strongest influence. The asymmetry between the two branches is not something version control surfaces, and it is the finding a practitioner is least likely to hold",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Attributes that may raise the occurrence of merge conflicts",
                    "url": "https://consensus.app/papers/details/17e2a953f96a5e41836d5ff01f51aaca/?utm_source=claude_desktop",
                    "authors": "José William Menezes et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which signal dominates?": [
        {
            "area": "devops",
            "claimId": "devops-79",
            "claim": "Build outcome is predictable before the build runs, and the features that carry the prediction are project statistics such as team size, the information from the last build, and the types of files changed",
            "grade": "moderate",
            "boundary": "56,019 builds from 10 large and long-lived projects, using multi-objective genetic programming that outperformed machine-learning baselines on the imbalance between passing and failing builds [110]. The imbalance is the practical difficulty: passing builds vastly outnumber failing ones",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Predicting continuous integration build failures using evolutionary search",
                    "url": "https://consensus.app/papers/details/7eb1006aa66f52bca50f4286323045b5/?utm_source=claude_desktop",
                    "authors": "Islem Saidani et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which signal helps most?": [
        {
            "area": "devops",
            "claimId": "devops-75",
            "claim": "Deciding whether a build failure has anything to do with your own change costs a median of four hours, and unrelated test failures account for 20% of the cases developers judge unrelated",
            "grade": "moderate",
            "boundary": "77,354 build failures from 7 open-source projects, with a document analysis of 371 sampled unrelated failures [106]. The indicators that predict an unrelated failure are the latency from patch to triggering push, similarity of the error message to recent failures, and the number of comments preceding it",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "Is this build failure related to my patch? An empirical study of unrelated build failures in continuous integration",
                    "url": "https://consensus.app/papers/details/aa3a52cd1f6f5343af257276e9549e57/?utm_source=claude_desktop",
                    "authors": "Yonghui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which stages are shared?": [
        {
            "area": "devops",
            "claimId": "devops-74",
            "claim": "Compilation and testing consistently consume the largest share of build time across every kind of consumer, a median of 33%, while the remaining build actions vary sharply between heavy and typical users",
            "grade": "moderate",
            "boundary": "22.2 million builds spanning 7,795 open-source projects over eight years of one CI service [105]. Heavy and typical consumers differ significantly on seven of the nine build actions and not on these two, which is what makes the finding actionable: the shared cost is the one worth optimising",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Lessons from Eight Years of Operational Data from a Continuous Integration Service: An Exploratory Case Study of CircleCI",
                    "url": "https://consensus.app/papers/details/c6a98a36c48f505d9cdd97b91706b33e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which sub-practice should you check?": [
        {
            "area": "devops",
            "claimId": "devops-78",
            "claim": "What correlates with outcomes is the continuous integration sub-practices a team upholds rather than the presence of the service: build activity and commit activity correlate with merged pull requests, and build activity, build health and time to fix broken builds correlate with the number of bug-related issues",
            "grade": "moderate",
            "boundary": "90 open-source projects tracked over two years with regression models, plus a qualitative document analysis [109]. Most earlier work measured adopting a CI service and not the sub-practices, which is why this claim and devops-70 belong together",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Investigating the Impact of Continuous Integration Practices on the Productivity and Quality of Open-Source Projects",
                    "url": "https://consensus.app/papers/details/4aad16d49ee15e7fb3a601733326d689/?utm_source=claude_desktop",
                    "authors": "Jadson Santos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which sub-practice tracks bug issues?": [
        {
            "area": "devops",
            "claimId": "devops-78",
            "claim": "What correlates with outcomes is the continuous integration sub-practices a team upholds rather than the presence of the service: build activity and commit activity correlate with merged pull requests, and build activity, build health and time to fix broken builds correlate with the number of bug-related issues",
            "grade": "moderate",
            "boundary": "90 open-source projects tracked over two years with regression models, plus a qualitative document analysis [109]. Most earlier work measured adopting a CI service and not the sub-practices, which is why this claim and devops-70 belong together",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "Investigating the Impact of Continuous Integration Practices on the Productivity and Quality of Open-Source Projects",
                    "url": "https://consensus.app/papers/details/4aad16d49ee15e7fb3a601733326d689/?utm_source=claude_desktop",
                    "authors": "Jadson Santos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which workflow does evidence favour?": [
        {
            "area": "devops",
            "claimId": "devops-06",
            "claim": "Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows",
            "grade": "moderate",
            "boundary": "The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Branching Strategies for Developing New Features within the Context of Continuous Delivery",
                    "url": "https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop",
                    "authors": "K. Schneid",
                    "year": 2017
                },
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "devops",
            "claimId": "devops-20",
            "claim": "Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts",
            "grade": "strong",
            "boundary": "Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39]",
            "role": "distractor",
            "sources": [
                {
                    "n": 37,
                    "title": "An empirical investigation into merge conflicts and their effect on software quality",
                    "url": "https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop",
                    "authors": "Caius Brindescu et al.",
                    "year": 2019
                },
                {
                    "n": 38,
                    "title": "On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub",
                    "url": "https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop",
                    "authors": "Gleiph Ghiotto et al.",
                    "year": 2020
                },
                {
                    "n": 39,
                    "title": "Factors that Affect Merge Conflicts: A Software Developers’ Perspective",
                    "url": "https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop",
                    "authors": "Catarina Costa et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Who does that delay affect?": [
        {
            "area": "devops",
            "claimId": "devops-89",
            "claim": "Developers monitor for merge conflicts reactively rather than continuously, and defer resolving one based on how complex they perceive the conflicting code to be, which affects the workflow of the whole team",
            "grade": "moderate",
            "boundary": "Semi-structured interviews with 10 developers across 7 open-source and commercial organisations, validated by surveys of 162 and 102 developers [119]. Developers also evaluate their own resolution visually for correctness, and those perceptions alter how much any preemptive tool actually helps",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "The life-cycle of merge conflicts: processes, barriers, and strategies",
                    "url": "https://consensus.app/papers/details/12a774d62aac51cbb8bdc4c578cbbf77/?utm_source=claude_desktop",
                    "authors": "Nicholas Nelson et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Why are they not?": [
        {
            "area": "devops",
            "claimId": "devops-97",
            "claim": "The metrics used to judge a DevOps adoption are numerous and inconsistently defined: a multivocal review of 139 documents yields 22 main metrics with no agreed definition across the community",
            "grade": "moderate",
            "boundary": "Books, scientific articles, white papers and conference material gathered across the community [125]. The inconsistency is the finding, not the count: two organisations reporting the same metric are frequently not measuring the same thing, which bounds every cross-organisation comparison including the four-key-metric framing in devops-02",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "DevOps Metrics and KPIs: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/ade0ba7944355994b6b208272db2c573/?utm_source=claude_desktop",
                    "authors": "Ricardo Amaro et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why is that description wrong?": [
        {
            "area": "devops",
            "claimId": "devops-76",
            "claim": "Compiler errors are among the most frequent causes of broken builds, and the effort to fix one varies sharply by error type rather than being uniform",
            "grade": "moderate",
            "boundary": "6,854,271 builds from 3,799 open-source Java projects, with 325 broken builds analysed by hand to derive fix patterns for the ten most common error types [107]. Bounded to Java, where the compiler is doing work that a dynamically typed project defers to its tests",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A large-scale empirical study of compiler errors in continuous integration",
                    "url": "https://consensus.app/papers/details/5f0028702abb504b90ac5dcb7b21e133/?utm_source=claude_desktop",
                    "authors": "Chen Zhang et al.",
                    "year": 2019
                }
            ]
        }
    ],
};
