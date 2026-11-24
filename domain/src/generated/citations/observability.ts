// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: observability

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "How common is that gap in knowledge?": [
        {
            "area": "observability",
            "claimId": "observability-55",
            "claim": "Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded",
            "grade": "moderate",
            "boundary": "30 incidents, fifteen from interviews and fifteen from public reports",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How common is that?": [
        {
            "area": "observability",
            "claimId": "observability-07",
            "claim": "Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree",
            "grade": "strong",
            "boundary": "28 top open-source projects. Density and level vary; the choice of context does not",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Is Logging Practice Implemented in Open Source Software Projects? A Preliminary Exploration",
                    "url": "https://consensus.app/papers/details/7d5cd50fbc4d5c378e383a3285df33d6/",
                    "authors": "Rong et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How do developers decide how much to log?": [
        {
            "area": "observability",
            "claimId": "observability-11",
            "claim": "Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy",
            "grade": "moderate",
            "boundary": "66 developers surveyed and 223 issue reports. What developers weigh, not what is optimal",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How do engineers usually work through trace data?": [
        {
            "area": "observability",
            "claimId": "observability-27",
            "claim": "Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used",
            "grade": "moderate",
            "boundary": "The same ten companies, as of 2021",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How do you check an objective is achievable beforehand?": [
        {
            "area": "observability",
            "claimId": "observability-91",
            "claim": "Queueing-theoretic models bound what a system targeting tail latency can achieve, so a proposed objective can be checked against the model before it is promised",
            "grade": "moderate",
            "boundary": "Systems whose service-time distribution can be modelled. A bound, not a prediction",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Amdahl's law for tail latency",
                    "url": "https://consensus.app/papers/details/b958fbe1a50c5094b81c95c2507080ed/",
                    "authors": "Delimitrou et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How does that constraint change the choice?": [
        {
            "area": "observability",
            "claimId": "observability-92",
            "claim": "Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced",
            "grade": "moderate",
            "boundary": "Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI",
                    "url": "https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/",
                    "authors": "Heydari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How is trace data actually analysed in industry?": [
        {
            "area": "observability",
            "claimId": "observability-27",
            "claim": "Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used",
            "grade": "moderate",
            "boundary": "The same ten companies, as of 2021",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How long should you keep application logs?": [
        {
            "area": "observability",
            "claimId": "observability-101",
            "claim": "Longer log retention gives diminishing operational returns: cutting a 90-day window to 14 days reduced storage cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during debugging",
            "grade": "moderate",
            "boundary": "Synthetic log datasets modelled on small cloud deployments. The shape of the curve is the finding, not the exact percentages",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Cost-Aware Logging: Measuring the Financial Impact of Excessive Log Retention in Small-Scale Cloud Deployments",
                    "url": "https://consensus.app/papers/details/5e332cf486305d0e888f02bfb800cab7/",
                    "authors": "Putra",
                    "year": 2026
                }
            ]
        }
    ],
    "How many false alerts should you expect?": [
        {
            "area": "observability",
            "claimId": "observability-97",
            "claim": "False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity",
            "grade": "moderate",
            "boundary": "Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring",
                    "url": "https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/",
                    "authors": "Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "How many published cloud quality metrics have been empirically validated?": [
        {
            "area": "observability",
            "claimId": "observability-33",
            "claim": "Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities",
            "grade": "strong",
            "boundary": "84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Taxonomy of Quality Metrics for Cloud Services",
                    "url": "https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/",
                    "authors": "Guerron et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How much of a large codebase is typically logging code?": [
        {
            "area": "observability",
            "claimId": "observability-16",
            "claim": "In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3",
            "grade": "moderate",
            "boundary": "The Linux kernel between v4.3 and v5.3. A kernel is not an application, and the decline is that window only",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "The sense of logging in the Linux kernel",
                    "url": "https://consensus.app/papers/details/f788071085f552c096a663a198b44566/",
                    "authors": "Patel et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much of that transfers to a software paging rota?": [
        {
            "area": "observability",
            "claimId": "observability-38",
            "claim": "Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance",
            "grade": "moderate",
            "boundary": "The same clinical cohort. Repetition rather than elapsed time is what the study isolates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How much of the code will that touch?": [
        {
            "area": "observability",
            "claimId": "observability-16",
            "claim": "In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3",
            "grade": "moderate",
            "boundary": "The Linux kernel between v4.3 and v5.3. A kernel is not an application, and the decline is that window only",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "The sense of logging in the Linux kernel",
                    "url": "https://consensus.app/papers/details/f788071085f552c096a663a198b44566/",
                    "authors": "Patel et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How much weight should it carry?": [
        {
            "area": "observability",
            "claimId": "observability-87",
            "claim": "Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions",
            "grade": "moderate",
            "boundary": "Server workload evaluation. About how the tail is measured, not about any system's actual tail",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference",
                    "url": "https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/",
                    "authors": "Zhang et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "How should a reviewer treat it?": [
        {
            "area": "observability",
            "claimId": "observability-09",
            "claim": "A higher proportion of logging-code changes are quality edits, meaning formatting, style and spelling, than are co-changes with the feature the log describes",
            "grade": "moderate",
            "boundary": "Apache Java projects, measured on log-statement diffs",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Characterizing logging practices in Java-based open source software projects – a replication study in Apache Software Foundation",
                    "url": "https://consensus.app/papers/details/ecbb27b352b75252901fc1a4c9cadd6e/",
                    "authors": "Jiang",
                    "year": 2016
                }
            ]
        }
    ],
    "How should that argument be weighted?": [
        {
            "area": "observability",
            "claimId": "observability-81",
            "claim": "Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work",
            "grade": "moderate",
            "boundary": "Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "What disconnects Practitioner Belief and Empirical Evidence?",
                    "url": "https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/",
                    "authors": "Shrikanth et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How should the comparison be run?": [
        {
            "area": "observability",
            "claimId": "observability-92",
            "claim": "Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced",
            "grade": "moderate",
            "boundary": "Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI",
                    "url": "https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/",
                    "authors": "Heydari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should the on-call engineer use it?": [
        {
            "area": "observability",
            "claimId": "observability-106",
            "claim": "Automated root-cause analysis over a year of production incidents reaches an accuracy of about 0.77, which is useful for triage and is not a substitute for diagnosis",
            "grade": "moderate",
            "boundary": "One Microsoft service's incident corpus. Accuracy is against the recorded root-cause category, which `-56` says is itself a simplification",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How should the proposal describe its evidence?": [
        {
            "area": "observability",
            "claimId": "observability-66",
            "claim": "The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against",
            "grade": "moderate",
            "boundary": "Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Burnout in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/",
                    "authors": "Tulili et al.",
                    "year": 2022
                },
                {
                    "n": 56,
                    "title": "The well-being of software engineers: a systematic literature review and a theory",
                    "url": "https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/",
                    "authors": "Godliauskas et al.",
                    "year": 2024
                },
                {
                    "n": 57,
                    "title": "Occupational burnout in information technology workers",
                    "url": "https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/",
                    "authors": "Garcia Colato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should the trial be judged?": [
        {
            "area": "observability",
            "claimId": "observability-92",
            "claim": "Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced",
            "grade": "moderate",
            "boundary": "Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI",
                    "url": "https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/",
                    "authors": "Heydari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you interpret that gap?": [
        {
            "area": "observability",
            "claimId": "observability-78",
            "claim": "Industrial monitoring is commonly done with crude tooling rather than with the capable tools the market offers, and the investment required is the reported reason",
            "grade": "moderate",
            "boundary": "The same survey. Tool choice as of 2020, which moves faster than the finding",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How should you read that disagreement?": [
        {
            "area": "observability",
            "claimId": "observability-30",
            "claim": "There is a discrepancy in how important observability is judged to be between management and developers, which practitioners name as a barrier",
            "grade": "moderate",
            "boundary": "The same interviews. A perception gap, reported by practitioners rather than measured on both sides",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How should you read that ratio?": [
        {
            "area": "observability",
            "claimId": "observability-09",
            "claim": "A higher proportion of logging-code changes are quality edits, meaning formatting, style and spelling, than are co-changes with the feature the log describes",
            "grade": "moderate",
            "boundary": "Apache Java projects, measured on log-statement diffs",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Characterizing logging practices in Java-based open source software projects – a replication study in Apache Software Foundation",
                    "url": "https://consensus.app/papers/details/ecbb27b352b75252901fc1a4c9cadd6e/",
                    "authors": "Jiang",
                    "year": 2016
                }
            ]
        }
    ],
    "How should you read the overall effect?": [
        {
            "area": "observability",
            "claimId": "observability-43",
            "claim": "Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk",
            "grade": "moderate",
            "boundary": "On-call work across occupations, from a systematic review of 17 studies. Hours limits, not paging volume",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you treat that number?": [
        {
            "area": "observability",
            "claimId": "observability-31",
            "claim": "Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above",
            "grade": "moderate",
            "boundary": "75 SLOs mined from published web documents. What is published, which need not be what is promised in a contract",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Characterizing Service Level Objectives for Cloud Services: Realities and Myths",
                    "url": "https://consensus.app/papers/details/a2b528cc3c3253e3968552300249a59b/",
                    "authors": "Ding et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "How should you weigh that against its availability?": [
        {
            "area": "observability",
            "claimId": "observability-48",
            "claim": "A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures",
            "grade": "moderate",
            "boundary": "A deliberate design choice in one system, which is available only where the recent window matters more than completeness",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How unusual is that in industry?": [
        {
            "area": "observability",
            "claimId": "observability-78",
            "claim": "Industrial monitoring is commonly done with crude tooling rather than with the capable tools the market offers, and the investment required is the reported reason",
            "grade": "moderate",
            "boundary": "The same survey. Tool choice as of 2020, which moves faster than the finding",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How unusual is that situation?": [
        {
            "area": "observability",
            "claimId": "observability-77",
            "claim": "Incidents are commonly discovered by clients rather than by the owners of the application",
            "grade": "moderate",
            "boundary": "The same industrial survey. What practitioners report, not a measured detection rate",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How unusual is that?": [
        {
            "area": "observability",
            "claimId": "observability-59",
            "claim": "Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists",
            "grade": "moderate",
            "boundary": "10 interviews at a national space research centre plus 5 at other high-reliability organisations. Small, and deliberately at the reliable end",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning From Software Failures: A Case Study at a National Space Research Center",
                    "url": "https://consensus.app/papers/details/b1dcd0888d4d5d96917e4a2c99cabeac/",
                    "authors": "Anandayuvaraj et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well can alert fatigue actually be measured?": [
        {
            "area": "observability",
            "claimId": "observability-40",
            "claim": "Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate",
            "grade": "strong",
            "boundary": "A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Alert fatigue measurement in clinical decision support: a systematic review",
                    "url": "https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/",
                    "authors": "Ray et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well can alert fatigue be defined and measured?": [
        {
            "area": "observability",
            "claimId": "observability-40",
            "claim": "Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate",
            "grade": "strong",
            "boundary": "A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Alert fatigue measurement in clinical decision support: a systematic review",
                    "url": "https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/",
                    "authors": "Ray et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well documented is that problem?": [
        {
            "area": "observability",
            "claimId": "observability-41",
            "claim": "Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres",
            "grade": "strong",
            "boundary": "Security operations centres. A different alert economy from an application on-call rota, though closer to it than the clinical setting",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Alert Fatigue in Security Operations Centres: Research Challenges and Opportunities",
                    "url": "https://consensus.app/papers/details/06ddd59e15b15bc28aaab11d748c5d1c/",
                    "authors": "Tariq et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How well does that routing work?": [
        {
            "area": "observability",
            "claimId": "observability-14",
            "claim": "The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it",
            "grade": "moderate",
            "boundary": "The same two systems. Ownership at the time of the fix, not authorship of the defect",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How well supported is that intervention?": [
        {
            "area": "observability",
            "claimId": "observability-44",
            "claim": "Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence",
            "grade": "strong",
            "boundary": "The same review. A statement about the evidence base, and the strongest reason to bound `-37` to `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Is that a defect?": [
        {
            "area": "observability",
            "claimId": "observability-48",
            "claim": "A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures",
            "grade": "moderate",
            "boundary": "A deliberate design choice in one system, which is available only where the recent window matters more than completeness",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Is that a waste of effort?": [
        {
            "area": "observability",
            "claimId": "observability-09",
            "claim": "A higher proportion of logging-code changes are quality edits, meaning formatting, style and spelling, than are co-changes with the feature the log describes",
            "grade": "moderate",
            "boundary": "Apache Java projects, measured on log-statement diffs",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Characterizing logging practices in Java-based open source software projects – a replication study in Apache Software Foundation",
                    "url": "https://consensus.app/papers/details/ecbb27b352b75252901fc1a4c9cadd6e/",
                    "authors": "Jiang",
                    "year": 2016
                }
            ]
        }
    ],
    "Is that expected?": [
        {
            "area": "observability",
            "claimId": "observability-21",
            "claim": "Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment",
            "grade": "moderate",
            "boundary": "OpenTelemetry and Elastic APM on microservice and serverless workloads. The range is across configurations, so no single figure is the cost",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Is that plausible?": [
        {
            "area": "observability",
            "claimId": "observability-46",
            "claim": "Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable",
            "grade": "strong",
            "boundary": "Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                },
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Is that unusual?": [
        {
            "area": "observability",
            "claimId": "observability-14",
            "claim": "The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it",
            "grade": "moderate",
            "boundary": "The same two systems. Ownership at the time of the fix, not authorship of the defect",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What are they really asking for?": [
        {
            "area": "observability",
            "claimId": "observability-02",
            "claim": "Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days",
            "grade": "moderate",
            "boundary": "Four open-source Java applications. The range is across projects, not a rate any one project shows",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What are they trading away?": [
        {
            "area": "observability",
            "claimId": "observability-88",
            "claim": "The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions",
            "grade": "moderate",
            "boundary": "Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/",
                    "authors": "Bocchi et al.",
                    "year": null
                }
            ]
        }
    ],
    "What bounds how often it is worth sampling a metric?": [
        {
            "area": "observability",
            "claimId": "observability-52",
            "claim": "Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort",
            "grade": "moderate",
            "boundary": "Datacenter network measurement systems. Savings are shown to be possible, not realised in production",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Towards a Cost vs. Quality Sweet Spot for Monitoring Networks",
                    "url": "https://consensus.app/papers/details/9664ee6ba732508298d7289add93e4da/",
                    "authors": "Yaseen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can go wrong with that alone?": [
        {
            "area": "observability",
            "claimId": "observability-43",
            "claim": "Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk",
            "grade": "moderate",
            "boundary": "On-call work across occupations, from a systematic review of 17 studies. Hours limits, not paging volume",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can that tell you?": [
        {
            "area": "observability",
            "claimId": "observability-05",
            "claim": "Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics",
            "grade": "moderate",
            "boundary": "The same two platform systems. Explanatory power over a defect model, not a causal contribution",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What can tracing without code changes still tell you?": [
        {
            "area": "observability",
            "claimId": "observability-105",
            "claim": "Network-level tracing that requires no code changes located critical performance anomalies across dozens of companies and cut troubleshooting from hours to minutes, which bounds how much of the instrumentation burden is essential",
            "grade": "moderate",
            "boundary": "Over 71 anomalies across more than 26 companies, with one framework. What it cannot see is application-internal state",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code",
                    "url": "https://consensus.app/papers/details/f0e2180639375735bae338b9469f4207/",
                    "authors": "Shen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What can you check before running anything?": [
        {
            "area": "observability",
            "claimId": "observability-91",
            "claim": "Queueing-theoretic models bound what a system targeting tail latency can achieve, so a proposed objective can be checked against the model before it is promised",
            "grade": "moderate",
            "boundary": "Systems whose service-time distribution can be modelled. A bound, not a prediction",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Amdahl's law for tail latency",
                    "url": "https://consensus.app/papers/details/b958fbe1a50c5094b81c95c2507080ed/",
                    "authors": "Delimitrou et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What can you honestly cite?": [
        {
            "area": "observability",
            "claimId": "observability-66",
            "claim": "The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against",
            "grade": "moderate",
            "boundary": "Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Burnout in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/",
                    "authors": "Tulili et al.",
                    "year": 2022
                },
                {
                    "n": 56,
                    "title": "The well-being of software engineers: a systematic literature review and a theory",
                    "url": "https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/",
                    "authors": "Godliauskas et al.",
                    "year": 2024
                },
                {
                    "n": 57,
                    "title": "Occupational burnout in information technology workers",
                    "url": "https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/",
                    "authors": "Garcia Colato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can you honestly claim is evidence-based?": [
        {
            "area": "observability",
            "claimId": "observability-43",
            "claim": "Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk",
            "grade": "moderate",
            "boundary": "On-call work across occupations, from a systematic review of 17 studies. Hours limits, not paging volume",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can you say from the evidence?": [
        {
            "area": "observability",
            "claimId": "observability-101",
            "claim": "Longer log retention gives diminishing operational returns: cutting a 90-day window to 14 days reduced storage cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during debugging",
            "grade": "moderate",
            "boundary": "Synthetic log datasets modelled on small cloud deployments. The shape of the curve is the finding, not the exact percentages",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Cost-Aware Logging: Measuring the Financial Impact of Excessive Log Retention in Small-Scale Cloud Deployments",
                    "url": "https://consensus.app/papers/details/5e332cf486305d0e888f02bfb800cab7/",
                    "authors": "Putra",
                    "year": 2026
                }
            ]
        }
    ],
    "What can you still get?": [
        {
            "area": "observability",
            "claimId": "observability-105",
            "claim": "Network-level tracing that requires no code changes located critical performance anomalies across dozens of companies and cut troubleshooting from hours to minutes, which bounds how much of the instrumentation burden is essential",
            "grade": "moderate",
            "boundary": "Over 71 anomalies across more than 26 companies, with one framework. What it cannot see is application-internal state",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code",
                    "url": "https://consensus.app/papers/details/f0e2180639375735bae338b9469f4207/",
                    "authors": "Shen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What conclusion does that data not support?": [
        {
            "area": "observability",
            "claimId": "observability-65",
            "claim": "Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses",
            "grade": "moderate",
            "boundary": "Over 10,000 incidents across 30+ cloud services at one provider, deployed for six months",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "FaultProfIT: Hierarchical Fault Profiling of Incident Tickets in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/44c31564e21f59ae82167e74372c013a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What context explains their reaction?": [
        {
            "area": "observability",
            "claimId": "observability-27",
            "claim": "Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used",
            "grade": "moderate",
            "boundary": "The same ten companies, as of 2021",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do large microservice organisations tend to build for tracing?": [
        {
            "area": "observability",
            "claimId": "observability-26",
            "claim": "Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels",
            "grade": "moderate",
            "boundary": "Ten companies running large microservice systems. Convergence on a pipeline, not on its contents",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What do most organisations actually monitor with?": [
        {
            "area": "observability",
            "claimId": "observability-78",
            "claim": "Industrial monitoring is commonly done with crude tooling rather than with the capable tools the market offers, and the investment required is the reported reason",
            "grade": "moderate",
            "boundary": "The same survey. Tool choice as of 2020, which moves faster than the finding",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What do tail-based trace samplers typically fail to optimise?": [
        {
            "area": "observability",
            "claimId": "observability-104",
            "claim": "Tail-based samplers judge each trace on its own and neglect whether the retained set is comprehensive, balanced and consistent, which is a property of the sample rather than of any trace in it",
            "grade": "moderate",
            "boundary": "Microservice tracing. About what a sampler optimises, not about any sampling rate",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "TracePicker: Optimization-Based Trace Sampling for Microservice-Based Systems",
                    "url": "https://consensus.app/papers/details/9b4d54002f1259ddb9466057fcc503d2/",
                    "authors": "Xie et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the comparative studies predict here?": [
        {
            "area": "observability",
            "claimId": "observability-95",
            "claim": "There is no single best anomaly-detection algorithm across workloads: large comparative evaluations find strengths and weaknesses that depend on the data, the anomaly type and the threshold",
            "grade": "strong",
            "boundary": "71 algorithms over 976 datasets, and a second study of 17 algorithms. Time-series anomaly detection specifically",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Anomaly Detection in Time Series: A Comprehensive Evaluation",
                    "url": "https://consensus.app/papers/details/37fd4988ab1d514b96e42fbe1b56f93c/",
                    "authors": "Schmidl et al.",
                    "year": 2022
                },
                {
                    "n": 77,
                    "title": "An Experimental Evaluation of Anomaly Detection in Time Series",
                    "url": "https://consensus.app/papers/details/bdc7b0e3761051edb7a34d7202ce0d98/",
                    "authors": "Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do you actually have?": [
        {
            "area": "observability",
            "claimId": "observability-25",
            "claim": "Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing",
            "grade": "moderate",
            "boundary": "Offered as the motivation for instrumentation-free tracing. Adoption is observed, the causal share is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "TraceWeaver: Distributed Request Tracing for Microservices Without Application Modification",
                    "url": "https://consensus.app/papers/details/8900299321bc5cecbaecf70b11940d1d/",
                    "authors": "Ashok et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do you give up by tightening a tail objective?": [
        {
            "area": "observability",
            "claimId": "observability-85",
            "claim": "Throughput, energy and tail latency trade against one another, so a tail objective is paid for with one of the other two",
            "grade": "moderate",
            "boundary": "The same multi-core server measurements. A trade-off shown, not quantified for every workload",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does a page-load objective cover?": [
        {
            "area": "observability",
            "claimId": "observability-89",
            "claim": "A user's experience of an interactive application is a series of waiting times rather than one page load, and perceived quality follows a logarithmic relationship with interactive load time",
            "grade": "moderate",
            "boundary": "Web map applications in a subjective study. The logarithmic shape is that use case",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/",
                    "authors": "Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does a postmortem teach that a trace cannot?": [
        {
            "area": "observability",
            "claimId": "observability-64",
            "claim": "What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system",
            "grade": "moderate",
            "boundary": "89 failures documented in 70 incident reports, analysed qualitatively",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Failing and Learning: A Study of What is Learned About Reliability From Software Incidents",
                    "url": "https://consensus.app/papers/details/ab18f249c2975b40a41a0adb0ccb5f38/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does a tighter tail latency objective usually cost?": [
        {
            "area": "observability",
            "claimId": "observability-85",
            "claim": "Throughput, energy and tail latency trade against one another, so a tail objective is paid for with one of the other two",
            "grade": "moderate",
            "boundary": "The same multi-core server measurements. A trade-off shown, not quantified for every workload",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does industrial practice suggest about that shift?": [
        {
            "area": "observability",
            "claimId": "observability-27",
            "claim": "Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used",
            "grade": "moderate",
            "boundary": "The same ten companies, as of 2021",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does industrial practice suggest about the gap?": [
        {
            "area": "observability",
            "claimId": "observability-27",
            "claim": "Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used",
            "grade": "moderate",
            "boundary": "The same ten companies, as of 2021",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does industrial practice suggest as a starting point?": [
        {
            "area": "observability",
            "claimId": "observability-26",
            "claim": "Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels",
            "grade": "moderate",
            "boundary": "Ten companies running large microservice systems. Convergence on a pipeline, not on its contents",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does it miss?": [
        {
            "area": "observability",
            "claimId": "observability-89",
            "claim": "A user's experience of an interactive application is a series of waiting times rather than one page load, and perceived quality follows a logarithmic relationship with interactive load time",
            "grade": "moderate",
            "boundary": "Web map applications in a subjective study. The logarithmic shape is that use case",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/",
                    "authors": "Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does its accuracy rest on?": [
        {
            "area": "observability",
            "claimId": "observability-20",
            "claim": "Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state",
            "grade": "moderate",
            "boundary": "Two Microsoft systems of 2.5M and 10.4M lines, validated with 54 developers. Predictability is not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Where do developers log? an empirical study on logging practices in industry",
                    "url": "https://consensus.app/papers/details/20fdff3944695b5ca29453ff606c318a/",
                    "authors": "Fu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does published practice indicate?": [
        {
            "area": "observability",
            "claimId": "observability-31",
            "claim": "Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above",
            "grade": "moderate",
            "boundary": "75 SLOs mined from published web documents. What is published, which need not be what is promised in a contract",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Characterizing Service Level Objectives for Cloud Services: Realities and Myths",
                    "url": "https://consensus.app/papers/details/a2b528cc3c3253e3968552300249a59b/",
                    "authors": "Ding et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does published practice say about such numbers?": [
        {
            "area": "observability",
            "claimId": "observability-31",
            "claim": "Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above",
            "grade": "moderate",
            "boundary": "75 SLOs mined from published web documents. What is published, which need not be what is promised in a contract",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Characterizing Service Level Objectives for Cloud Services: Realities and Myths",
                    "url": "https://consensus.app/papers/details/a2b528cc3c3253e3968552300249a59b/",
                    "authors": "Ding et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does published practice suggest?": [
        {
            "area": "observability",
            "claimId": "observability-31",
            "claim": "Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above",
            "grade": "moderate",
            "boundary": "75 SLOs mined from published web documents. What is published, which need not be what is promised in a contract",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Characterizing Service Level Objectives for Cloud Services: Realities and Myths",
                    "url": "https://consensus.app/papers/details/a2b528cc3c3253e3968552300249a59b/",
                    "authors": "Ding et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does queueing behaviour do to that assumption?": [
        {
            "area": "observability",
            "claimId": "observability-82",
            "claim": "Most of the latency tail is not made of rare slow requests but of ordinary requests queued behind them, so head-of-line blocking magnifies rare hiccups even at modest load",
            "grade": "moderate",
            "boundary": "Interactive services with high service-time disparity. The magnification depends on that disparity",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does research find about how teams learn from failure?": [
        {
            "area": "observability",
            "claimId": "observability-59",
            "claim": "Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists",
            "grade": "moderate",
            "boundary": "10 interviews at a national space research centre plus 5 at other high-reliability organisations. Small, and deliberately at the reliable end",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning From Software Failures: A Case Study at a National Space Research Center",
                    "url": "https://consensus.app/papers/details/b1dcd0888d4d5d96917e4a2c99cabeac/",
                    "authors": "Anandayuvaraj et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does research say about paging volume and engineer burnout?": [
        {
            "area": "observability",
            "claimId": "observability-66",
            "claim": "The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against",
            "grade": "moderate",
            "boundary": "Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Burnout in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/",
                    "authors": "Tulili et al.",
                    "year": 2022
                },
                {
                    "n": 56,
                    "title": "The well-being of software engineers: a systematic literature review and a theory",
                    "url": "https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/",
                    "authors": "Godliauskas et al.",
                    "year": 2024
                },
                {
                    "n": 57,
                    "title": "Occupational burnout in information technology workers",
                    "url": "https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/",
                    "authors": "Garcia Colato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does sampling theory say about that?": [
        {
            "area": "observability",
            "claimId": "observability-52",
            "claim": "Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort",
            "grade": "moderate",
            "boundary": "Datacenter network measurement systems. Savings are shown to be possible, not realised in production",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Towards a Cost vs. Quality Sweet Spot for Monitoring Networks",
                    "url": "https://consensus.app/papers/details/9664ee6ba732508298d7289add93e4da/",
                    "authors": "Yaseen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does span-level sampling buy over deciding per trace?": [
        {
            "area": "observability",
            "claimId": "observability-103",
            "claim": "Keeping or discarding whole traces balances the storage trade-off badly: parsing traces into common patterns and variable parameters kept every request while cutting trace storage to about 3 percent",
            "grade": "moderate",
            "boundary": "Production traces with high commonality. Traces that share few patterns compress far less",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Mint: Cost-Efficient Tracing with All Requests Collection via Commonality and Variability Analysis",
                    "url": "https://consensus.app/papers/details/e409582f2146583cb6f4a7e82d24d31a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that accuracy actually demonstrate?": [
        {
            "area": "observability",
            "claimId": "observability-20",
            "claim": "Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state",
            "grade": "moderate",
            "boundary": "Two Microsoft systems of 2.5M and 10.4M lines, validated with 54 developers. Predictability is not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Where do developers log? an empirical study on logging practices in industry",
                    "url": "https://consensus.app/papers/details/20fdff3944695b5ca29453ff606c318a/",
                    "authors": "Fu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does that bound about your availability?": [
        {
            "area": "observability",
            "claimId": "observability-35",
            "claim": "High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/",
                    "authors": "Talluri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that correction cost?": [
        {
            "area": "observability",
            "claimId": "observability-97",
            "claim": "False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity",
            "grade": "moderate",
            "boundary": "Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring",
                    "url": "https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/",
                    "authors": "Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that cost you during an incident?": [
        {
            "area": "observability",
            "claimId": "observability-15",
            "claim": "Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss",
            "grade": "moderate",
            "boundary": "Five large open-source systems, over 4K duplicate statements manually studied",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Studying Duplicate Logging Statements and Their Relationships With Code Clones",
                    "url": "https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that dismissal rate tell you?": [
        {
            "area": "observability",
            "claimId": "observability-39",
            "claim": "Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume",
            "grade": "strong",
            "boundary": "A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies",
                    "url": "https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/",
                    "authors": "Michels et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that do to the traces?": [
        {
            "area": "observability",
            "claimId": "observability-25",
            "claim": "Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing",
            "grade": "moderate",
            "boundary": "Offered as the motivation for instrumentation-free tracing. Adoption is observed, the causal share is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "TraceWeaver: Distributed Request Tracing for Microservices Without Application Modification",
                    "url": "https://consensus.app/papers/details/8900299321bc5cecbaecf70b11940d1d/",
                    "authors": "Ashok et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that do to your queries?": [
        {
            "area": "observability",
            "claimId": "observability-45",
            "claim": "Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable",
            "grade": "moderate",
            "boundary": "Large-scale network monitoring in 2012. The mechanism holds; the absolute limits are that era's hardware",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "tsdb: A Compressed Database for Time Series",
                    "url": "https://consensus.app/papers/details/5d5f5007bdc55c29a7e3b54f8d01050b/",
                    "authors": "Deri et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does that do to your view of failure?": [
        {
            "area": "observability",
            "claimId": "observability-65",
            "claim": "Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses",
            "grade": "moderate",
            "boundary": "Over 10,000 incidents across 30+ cloud services at one provider, deployed for six months",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "FaultProfIT: Hierarchical Fault Profiling of Incident Tickets in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/44c31564e21f59ae82167e74372c013a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that gap consist of?": [
        {
            "area": "observability",
            "claimId": "observability-19",
            "claim": "Most logging research addresses log preprocessing and analysis rather than the act of writing log statements, and several problems practitioners actually ask about are not covered by the literature at all",
            "grade": "strong",
            "boundary": "A review of 204 papers and 20,766 StackOverflow questions. The uncovered topics are the ones users ask about",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A literature review and existing challenges on software logging practices",
                    "url": "https://consensus.app/papers/details/e772d301c1405276a2e8102de57804cd/",
                    "authors": "Batoun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that improvement tell you?": [
        {
            "area": "observability",
            "claimId": "observability-05",
            "claim": "Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics",
            "grade": "moderate",
            "boundary": "The same two platform systems. Explanatory power over a defect model, not a causal contribution",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does that make impossible?": [
        {
            "area": "observability",
            "claimId": "observability-24",
            "claim": "Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent",
            "grade": "moderate",
            "boundary": "Two open-source microservice benchmarks. The 81 percent is those systems, not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing",
                    "url": "https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/",
                    "authors": "Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that most likely reflect?": [
        {
            "area": "observability",
            "claimId": "observability-07",
            "claim": "Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree",
            "grade": "strong",
            "boundary": "28 top open-source projects. Density and level vary; the choice of context does not",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Is Logging Practice Implemented in Open Source Software Projects? A Preliminary Exploration",
                    "url": "https://consensus.app/papers/details/7d5cd50fbc4d5c378e383a3285df33d6/",
                    "authors": "Rong et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that ordering buy?": [
        {
            "area": "observability",
            "claimId": "observability-102",
            "claim": "Sampling before analysis discards data before its diagnostic value is known, and deciding after a lightweight analysis retains far more of the critical material at the same sampling rate",
            "grade": "moderate",
            "boundary": "Three microservice datasets at a 2.5 percent sampling rate. The gap over sample-first methods is large there and is not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "UniSage: A Unified and Post-Analysis-Aware Sampling for Microservices",
                    "url": "https://consensus.app/papers/details/8c847fb17320589495c2b4a181c7c7e5/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that pattern indicate?": [
        {
            "area": "observability",
            "claimId": "observability-15",
            "claim": "Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss",
            "grade": "moderate",
            "boundary": "Five large open-source systems, over 4K duplicate statements manually studied",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Studying Duplicate Logging Statements and Their Relationships With Code Clones",
                    "url": "https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does that pattern suggest trying?": [
        {
            "area": "observability",
            "claimId": "observability-50",
            "claim": "Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead",
            "grade": "moderate",
            "boundary": "The same dataset. Near-optimal within 2 percent there, not everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that pattern usually indicate?": [
        {
            "area": "observability",
            "claimId": "observability-82",
            "claim": "Most of the latency tail is not made of rare slow requests but of ordinary requests queued behind them, so head-of-line blocking magnifies rare hiccups even at modest load",
            "grade": "moderate",
            "boundary": "Interactive services with high service-time disparity. The magnification depends on that disparity",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does that predictability tell you?": [
        {
            "area": "observability",
            "claimId": "observability-20",
            "claim": "Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state",
            "grade": "moderate",
            "boundary": "Two Microsoft systems of 2.5M and 10.4M lines, validated with 54 developers. Predictability is not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Where do developers log? an empirical study on logging practices in industry",
                    "url": "https://consensus.app/papers/details/20fdff3944695b5ca29453ff606c318a/",
                    "authors": "Fu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does that record support?": [
        {
            "area": "observability",
            "claimId": "observability-65",
            "claim": "Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses",
            "grade": "moderate",
            "boundary": "Over 10,000 incidents across 30+ cloud services at one provider, deployed for six months",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "FaultProfIT: Hierarchical Fault Profiling of Incident Tickets in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/44c31564e21f59ae82167e74372c013a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that reflect?": [
        {
            "area": "observability",
            "claimId": "observability-11",
            "claim": "Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy",
            "grade": "moderate",
            "boundary": "66 developers surveyed and 223 issue reports. What developers weigh, not what is optimal",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that say about logging in the codebase?": [
        {
            "area": "observability",
            "claimId": "observability-14",
            "claim": "The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it",
            "grade": "moderate",
            "boundary": "The same two systems. Ownership at the time of the fix, not authorship of the defect",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that say about runbooks?": [
        {
            "area": "observability",
            "claimId": "observability-42",
            "claim": "Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured",
            "grade": "moderate",
            "boundary": "Over 4K troubleshooting guides mapped to incidents at Microsoft, with feedback from 400 on-call engineers",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "AutoTSG: learning and synthesis for incident troubleshooting",
                    "url": "https://consensus.app/papers/details/3f1255276ce65f2384ba874a24834322/",
                    "authors": "Shetty et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does that suggest about log defects generally?": [
        {
            "area": "observability",
            "claimId": "observability-13",
            "claim": "Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days",
            "grade": "moderate",
            "boundary": "Two large open-source systems. Median unreported time, so the tail is much longer",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does that suggest about logging?": [
        {
            "area": "observability",
            "claimId": "observability-01",
            "claim": "Logging is pervasive in production codebases and developers do not get log messages right on the first attempt, spending significant later effort modifying them",
            "grade": "strong",
            "boundary": "Four C/C++ server projects, replicated across 21 Apache Java projects. Says logging is maintained, not that it is maintained well",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Characterizing logging practices in open-source software",
                    "url": "https://consensus.app/papers/details/6978b01bbc105e15af2e801e03670c1b/",
                    "authors": "Yuan et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does that suggest doing?": [
        {
            "area": "observability",
            "claimId": "observability-50",
            "claim": "Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead",
            "grade": "moderate",
            "boundary": "The same dataset. Near-optimal within 2 percent there, not everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that tell you about the process?": [
        {
            "area": "observability",
            "claimId": "observability-60",
            "claim": "Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it",
            "grade": "moderate",
            "boundary": "Preliminary findings from 13 incident reports and 7 interviews. Directionally consistent with `-59`, and thinner",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Learning From Lessons Learned: Preliminary Findings From a Study of Learning From Failure",
                    "url": "https://consensus.app/papers/details/b9f2d0314c935446b651b182fee6e6b7/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that tell you about your codebase?": [
        {
            "area": "observability",
            "claimId": "observability-20",
            "claim": "Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state",
            "grade": "moderate",
            "boundary": "Two Microsoft systems of 2.5M and 10.4M lines, validated with 54 developers. Predictability is not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Where do developers log? an empirical study on logging practices in industry",
                    "url": "https://consensus.app/papers/details/20fdff3944695b5ca29453ff606c318a/",
                    "authors": "Fu et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What does that tell you?": [
        {
            "area": "observability",
            "claimId": "observability-60",
            "claim": "Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it",
            "grade": "moderate",
            "boundary": "Preliminary findings from 13 incident reports and 7 interviews. Directionally consistent with `-59`, and thinner",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Learning From Lessons Learned: Preliminary Findings From a Study of Learning From Failure",
                    "url": "https://consensus.app/papers/details/b9f2d0314c935446b651b182fee6e6b7/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that usually mean?": [
        {
            "area": "observability",
            "claimId": "observability-15",
            "claim": "Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss",
            "grade": "moderate",
            "boundary": "Five large open-source systems, over 4K duplicate statements manually studied",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Studying Duplicate Logging Statements and Their Relationships With Code Clones",
                    "url": "https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the benchmark evidence suggest?": [
        {
            "area": "observability",
            "claimId": "observability-28",
            "claim": "Existing industrial microservice debugging practice measurably improves when tracing and visualisation are introduced, rather than being replaced by them",
            "grade": "strong",
            "boundary": "A benchmark system with 22 replicated industrial fault cases. Improvement over the practices those teams had",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Fault Analysis and Debugging of Microservice Systems: Industrial Survey, Benchmark System, and Empirical Study",
                    "url": "https://consensus.app/papers/details/3944085b10ed520eaabf1f58d3678796/",
                    "authors": "Zhou et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the code usually show?": [
        {
            "area": "observability",
            "claimId": "observability-10",
            "claim": "Developers' stated intentions about what they log are frequently not realised in the source code, with code containing no log statements the same developers claimed to have inserted",
            "grade": "moderate",
            "boundary": "One big-data company, interviews plus source analysis. A gap between stated intent and code, not a measure of log quality",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Can You Capture Information As You Intend To? A Case Study on Logging Practice in Industry",
                    "url": "https://consensus.app/papers/details/288b3fa7d4bd5988a8c3f4786dd89d65/",
                    "authors": "Rong et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the comparative evidence predict?": [
        {
            "area": "observability",
            "claimId": "observability-95",
            "claim": "There is no single best anomaly-detection algorithm across workloads: large comparative evaluations find strengths and weaknesses that depend on the data, the anomaly type and the threshold",
            "grade": "strong",
            "boundary": "71 algorithms over 976 datasets, and a second study of 17 algorithms. Time-series anomaly detection specifically",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Anomaly Detection in Time Series: A Comprehensive Evaluation",
                    "url": "https://consensus.app/papers/details/37fd4988ab1d514b96e42fbe1b56f93c/",
                    "authors": "Schmidl et al.",
                    "year": 2022
                },
                {
                    "n": 77,
                    "title": "An Experimental Evaluation of Anomaly Detection in Time Series",
                    "url": "https://consensus.app/papers/details/bdc7b0e3761051edb7a34d7202ce0d98/",
                    "authors": "Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the correlational evidence support?": [
        {
            "area": "observability",
            "claimId": "observability-04",
            "claim": "Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases",
            "grade": "moderate",
            "boundary": "Hadoop and JBoss, 8 releases. Correlational, and the direction is not established. See `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the cost evidence suggest checking?": [
        {
            "area": "observability",
            "claimId": "observability-101",
            "claim": "Longer log retention gives diminishing operational returns: cutting a 90-day window to 14 days reduced storage cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during debugging",
            "grade": "moderate",
            "boundary": "Synthetic log datasets modelled on small cloud deployments. The shape of the curve is the finding, not the exact percentages",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Cost-Aware Logging: Measuring the Financial Impact of Excessive Log Retention in Small-Scale Cloud Deployments",
                    "url": "https://consensus.app/papers/details/5e332cf486305d0e888f02bfb800cab7/",
                    "authors": "Putra",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the defect research offer as a proxy?": [
        {
            "area": "observability",
            "claimId": "observability-05",
            "claim": "Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics",
            "grade": "moderate",
            "boundary": "The same two platform systems. Explanatory power over a defect model, not a causal contribution",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the disagreement usually reveal?": [
        {
            "area": "observability",
            "claimId": "observability-32",
            "claim": "Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread",
            "grade": "moderate",
            "boundary": "An argued position at a workshop, not a measurement. Treat the reasoning as the evidence and do not key a number to it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Nines are Not Enough: Meaningful Metrics for Clouds",
                    "url": "https://consensus.app/papers/details/bd0f9b94bd94536c828bd9b8504eb07c/",
                    "authors": "Mogul et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the evidence predict about responses?": [
        {
            "area": "observability",
            "claimId": "observability-38",
            "claim": "Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance",
            "grade": "moderate",
            "boundary": "The same clinical cohort. Repetition rather than elapsed time is what the study isolates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the evidence predict about your response?": [
        {
            "area": "observability",
            "claimId": "observability-37",
            "claim": "Clinician acceptance of a decision-support alert falls by about 30 percent for each additional alert received in the same encounter, and by about 10 percent for each five-percentage-point rise in repeated alerts",
            "grade": "strong",
            "boundary": "112 ambulatory primary care clinicians over 3.5 years, in clinical decision support. **Not measured on a software paging rota**, and `-66` says why that gap matters",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the evidence predict will happen?": [
        {
            "area": "observability",
            "claimId": "observability-38",
            "claim": "Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance",
            "grade": "moderate",
            "boundary": "The same clinical cohort. Repetition rather than elapsed time is what the study isolates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the evidence predict?": [
        {
            "area": "observability",
            "claimId": "observability-28",
            "claim": "Existing industrial microservice debugging practice measurably improves when tracing and visualisation are introduced, rather than being replaced by them",
            "grade": "strong",
            "boundary": "A benchmark system with 22 replicated industrial fault cases. Improvement over the practices those teams had",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Fault Analysis and Debugging of Microservice Systems: Industrial Survey, Benchmark System, and Empirical Study",
                    "url": "https://consensus.app/papers/details/3944085b10ed520eaabf1f58d3678796/",
                    "authors": "Zhou et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the evidence say about such reasoning?": [
        {
            "area": "observability",
            "claimId": "observability-81",
            "claim": "Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work",
            "grade": "moderate",
            "boundary": "Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "What disconnects Practitioner Belief and Empirical Evidence?",
                    "url": "https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/",
                    "authors": "Shrikanth et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the evidence say about that budget?": [
        {
            "area": "observability",
            "claimId": "observability-01",
            "claim": "Logging is pervasive in production codebases and developers do not get log messages right on the first attempt, spending significant later effort modifying them",
            "grade": "strong",
            "boundary": "Four C/C++ server projects, replicated across 21 Apache Java projects. Says logging is maintained, not that it is maintained well",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Characterizing logging practices in open-source software",
                    "url": "https://consensus.app/papers/details/6978b01bbc105e15af2e801e03670c1b/",
                    "authors": "Yuan et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What does the evidence say about that position?": [
        {
            "area": "observability",
            "claimId": "observability-100",
            "claim": "Operations teams collect observability data indiscriminately out of fear of missing out, and collecting selectively by real-time need cut log volume by as much as 95 percent while preserving quality for downstream diagnosis",
            "grade": "moderate",
            "boundary": "Cloud-native microservice deployments, evaluated on post-hoc diagnosis tasks. The 95 percent is that setting",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Self Adjusting Log Observability for Cloud Native Applications",
                    "url": "https://consensus.app/papers/details/11eacbb667725c76a0fa5d402eb3b3b9/",
                    "authors": "Pathak et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Demonstration of Dynamic Logging Framework for Cloud Native Environments",
                    "url": "https://consensus.app/papers/details/f0e0a27e405a5e2e93ff5d2a283d0de1/",
                    "authors": "Pathak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence say about that?": [
        {
            "area": "observability",
            "claimId": "observability-06",
            "claim": "Removing logging is not a way to improve code quality: developers log where they are concerned, so heavily logged files deserve more inspection rather than fewer logs",
            "grade": "moderate",
            "boundary": "The authors' own reading of `-04` and `-05`. It bounds the inference, it is not a separate measurement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the evidence say developers currently balance?": [
        {
            "area": "observability",
            "claimId": "observability-11",
            "claim": "Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy",
            "grade": "moderate",
            "boundary": "66 developers surveyed and 223 issue reports. What developers weigh, not what is optimal",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the evidence say drives burnout in software?": [
        {
            "area": "observability",
            "claimId": "observability-67",
            "claim": "The measured drivers of developer burnout are organisational rather than tooling: culture, climate for learning, belonging and inclusiveness predict work satisfaction, which predicts reduced burnout",
            "grade": "strong",
            "boundary": "3,281 developers at one multinational, with a 13,000-respondent replication of the attrition half. Organisational factors, measured without any on-call variable",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Model for Understanding and Reducing Developer Burnout",
                    "url": "https://consensus.app/papers/details/5e223bc6ae3e58d995c024d8d96cbe7c/",
                    "authors": "Trinkenreich et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "Predicting Attrition among Software Professionals: Antecedents and Consequences of Burnout and Engagement",
                    "url": "https://consensus.app/papers/details/0ba3b555c78054b8a875c4dc5a87f398/",
                    "authors": "Trinkenreich et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the evidence say the proposal would do?": [
        {
            "area": "observability",
            "claimId": "observability-06",
            "claim": "Removing logging is not a way to improve code quality: developers log where they are concerned, so heavily logged files deserve more inspection rather than fewer logs",
            "grade": "moderate",
            "boundary": "The authors' own reading of `-04` and `-05`. It bounds the inference, it is not a separate measurement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the evidence say?": [
        {
            "area": "observability",
            "claimId": "observability-80",
            "claim": "Electronic monitoring of workers shows no evidence of improving performance and is associated with increased stress, while monitoring that is more transparent and less invasive produces more positive attitudes",
            "grade": "strong",
            "boundary": "A meta-analysis of 94 samples and 23,461 workers, about monitoring **people** rather than systems. It bounds what a dashboard of engineer activity can be expected to achieve, and says nothing about monitoring a service",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "A meta-analysis of the effects of electronic performance monitoring on work outcomes",
                    "url": "https://consensus.app/papers/details/c7184ed13f8b5cc9abce0fc8c43f2601/",
                    "authors": "Ravid et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the evidence suggest is the constraint?": [
        {
            "area": "observability",
            "claimId": "observability-13",
            "claim": "Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days",
            "grade": "moderate",
            "boundary": "Two large open-source systems. Median unreported time, so the tail is much longer",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the evidence suggest they will find?": [
        {
            "area": "observability",
            "claimId": "observability-10",
            "claim": "Developers' stated intentions about what they log are frequently not realised in the source code, with code containing no log statements the same developers claimed to have inserted",
            "grade": "moderate",
            "boundary": "One big-data company, interviews plus source analysis. A gap between stated intent and code, not a measure of log quality",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Can You Capture Information As You Intend To? A Case Study on Logging Practice in Industry",
                    "url": "https://consensus.app/papers/details/288b3fa7d4bd5988a8c3f4786dd89d65/",
                    "authors": "Rong et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the incident research say about that surprise?": [
        {
            "area": "observability",
            "claimId": "observability-55",
            "claim": "Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded",
            "grade": "moderate",
            "boundary": "30 incidents, fifteen from interviews and fifteen from public reports",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the industrial survey evidence offer?": [
        {
            "area": "observability",
            "claimId": "observability-76",
            "claim": "Industrial decision-makers do not perceive monitoring as a key asset, even though application downtime correlates with the automation and responsiveness that monitoring enables",
            "grade": "moderate",
            "boundary": "Interviews and a survey of 140+ practitioners across 70+ organisations, as of 2020. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the interview evidence point to?": [
        {
            "area": "observability",
            "claimId": "observability-29",
            "claim": "Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling",
            "grade": "moderate",
            "boundary": "28 semi-structured interviews with practitioners. What they report needing, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the interview evidence recommend?": [
        {
            "area": "observability",
            "claimId": "observability-29",
            "claim": "Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling",
            "grade": "moderate",
            "boundary": "28 semi-structured interviews with practitioners. What they report needing, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What does the large-scale evidence support?": [
        {
            "area": "observability",
            "claimId": "observability-42",
            "claim": "Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured",
            "grade": "moderate",
            "boundary": "Over 4K troubleshooting guides mapped to incidents at Microsoft, with feedback from 400 on-call engineers",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "AutoTSG: learning and synthesis for incident troubleshooting",
                    "url": "https://consensus.app/papers/details/3f1255276ce65f2384ba874a24834322/",
                    "authors": "Shetty et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the literature offer them?": [
        {
            "area": "observability",
            "claimId": "observability-19",
            "claim": "Most logging research addresses log preprocessing and analysis rather than the act of writing log statements, and several problems practitioners actually ask about are not covered by the literature at all",
            "grade": "strong",
            "boundary": "A review of 204 papers and 20,766 StackOverflow questions. The uncovered topics are the ones users ask about",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "A literature review and existing challenges on software logging practices",
                    "url": "https://consensus.app/papers/details/e772d301c1405276a2e8102de57804cd/",
                    "authors": "Batoun et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the literature say about that assumption?": [
        {
            "area": "observability",
            "claimId": "observability-53",
            "claim": "Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once",
            "grade": "moderate",
            "boundary": "Massive active metric counts and multi-metric queries. Both systems are their authors' own, so the comparison is not independent",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Lindorm TSDB: A Cloud-native Time-series Database for Large-scale Monitoring Systems",
                    "url": "https://consensus.app/papers/details/f72e8dde8f0a556b926af94ee0182b4d/",
                    "authors": "Shen et al.",
                    "year": 2023
                },
                {
                    "n": 44,
                    "title": "Mach: A Pluggable Metrics Storage Engine for the Age of Observability",
                    "url": "https://consensus.app/papers/details/ccb509c7b6115e4fbb8000c7c5354ca5/",
                    "authors": "Solleza et al.",
                    "year": null
                }
            ]
        }
    ],
    "What does the logging data contribute?": [
        {
            "area": "observability",
            "claimId": "observability-05",
            "claim": "Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics",
            "grade": "moderate",
            "boundary": "The same two platform systems. Explanatory power over a defect model, not a causal contribution",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What does the measured evidence show?": [
        {
            "area": "observability",
            "claimId": "observability-38",
            "claim": "Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance",
            "grade": "moderate",
            "boundary": "The same clinical cohort. Repetition rather than elapsed time is what the study isolates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the measured evidence support?": [
        {
            "area": "observability",
            "claimId": "observability-67",
            "claim": "The measured drivers of developer burnout are organisational rather than tooling: culture, climate for learning, belonging and inclusiveness predict work satisfaction, which predicts reduced burnout",
            "grade": "strong",
            "boundary": "3,281 developers at one multinational, with a 13,000-respondent replication of the attrition half. Organisational factors, measured without any on-call variable",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "A Model for Understanding and Reducing Developer Burnout",
                    "url": "https://consensus.app/papers/details/5e223bc6ae3e58d995c024d8d96cbe7c/",
                    "authors": "Trinkenreich et al.",
                    "year": 2023
                },
                {
                    "n": 59,
                    "title": "Predicting Attrition among Software Professionals: Antecedents and Consequences of Burnout and Engagement",
                    "url": "https://consensus.app/papers/details/0ba3b555c78054b8a875c4dc5a87f398/",
                    "authors": "Trinkenreich et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the measured variation suggest about that?": [
        {
            "area": "observability",
            "claimId": "observability-07",
            "claim": "Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree",
            "grade": "strong",
            "boundary": "28 top open-source projects. Density and level vary; the choice of context does not",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Is Logging Practice Implemented in Open Source Software Projects? A Preliminary Exploration",
                    "url": "https://consensus.app/papers/details/7d5cd50fbc4d5c378e383a3285df33d6/",
                    "authors": "Rong et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does the meta-analytic evidence say?": [
        {
            "area": "observability",
            "claimId": "observability-80",
            "claim": "Electronic monitoring of workers shows no evidence of improving performance and is associated with increased stress, while monitoring that is more transparent and less invasive produces more positive attitudes",
            "grade": "strong",
            "boundary": "A meta-analysis of 94 samples and 23,461 workers, about monitoring **people** rather than systems. It bounds what a dashboard of engineer activity can be expected to achieve, and says nothing about monitoring a service",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "A meta-analysis of the effects of electronic performance monitoring on work outcomes",
                    "url": "https://consensus.app/papers/details/c7184ed13f8b5cc9abce0fc8c43f2601/",
                    "authors": "Ravid et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the reported experience suggest?": [
        {
            "area": "observability",
            "claimId": "observability-96",
            "claim": "Static thresholds produced overwhelming alert fatigue in one production support setting while machine-learning detectors proved uninterpretable, and simple interpretable rules against a seasonal baseline restored operator trust",
            "grade": "moderate",
            "boundary": "One organisation's experience report. Trust is reported by operators, not measured",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "From Alert Fatigue to Trusted Insights: A Simple Non-ML Anomaly Detection Experience",
                    "url": "https://consensus.app/papers/details/1702fa054d775f56a3f5c78d55244e0b/",
                    "authors": "Illouz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the research base offer you?": [
        {
            "area": "observability",
            "claimId": "observability-34",
            "claim": "Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce",
            "grade": "strong",
            "boundary": "328 primary studies. About where SLA research is done, not about whether SLAs work",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Management of Service Level Agreements for Cloud Services in IoT: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/db15aaa49eb85b62a2e3b5b9a93216b3/",
                    "authors": "Mubeen et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does the research base say about that split?": [
        {
            "area": "observability",
            "claimId": "observability-18",
            "claim": "Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied",
            "grade": "strong",
            "boundary": "A mapping study of 56 primary studies. A statement about the research, not about any team",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Logging Practices in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/49552968ef9e5839bebddbef9a4111fd/",
                    "authors": "Gu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the research identify as the gap?": [
        {
            "area": "observability",
            "claimId": "observability-58",
            "claim": "Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure",
            "grade": "moderate",
            "boundary": "359 action items from 75 public incident reports. What is proposed, not what is done: see `-59`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Characterizing the System Evolution That is Proposed After a Software Incident",
                    "url": "https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/",
                    "authors": "Pope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the research offer?": [
        {
            "area": "observability",
            "claimId": "observability-99",
            "claim": "Logging can be run to a budget, deciding what to emit against a maximum volume per interval rather than against a level, and doing so controls overhead while preserving diagnostic value",
            "grade": "moderate",
            "boundary": "An open-source system and one Microsoft online service. A mechanism shown to work, not a default",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Log2: A Cost-Aware Logging Mechanism for Performance Diagnosis",
                    "url": "https://consensus.app/papers/details/548fa73105725e7789f11b8d1be0122d/",
                    "authors": "Ding et al.",
                    "year": null
                }
            ]
        }
    ],
    "What does the research on monitoring people say?": [
        {
            "area": "observability",
            "claimId": "observability-80",
            "claim": "Electronic monitoring of workers shows no evidence of improving performance and is associated with increased stress, while monitoring that is more transparent and less invasive produces more positive attitudes",
            "grade": "strong",
            "boundary": "A meta-analysis of 94 samples and 23,461 workers, about monitoring **people** rather than systems. It bounds what a dashboard of engineer activity can be expected to achieve, and says nothing about monitoring a service",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "A meta-analysis of the effects of electronic performance monitoring on work outcomes",
                    "url": "https://consensus.app/papers/details/c7184ed13f8b5cc9abce0fc8c43f2601/",
                    "authors": "Ravid et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the research predict?": [
        {
            "area": "observability",
            "claimId": "observability-59",
            "claim": "Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists",
            "grade": "moderate",
            "boundary": "10 interviews at a national space research centre plus 5 at other high-reliability organisations. Small, and deliberately at the reliable end",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning From Software Failures: A Case Study at a National Space Research Center",
                    "url": "https://consensus.app/papers/details/b1dcd0888d4d5d96917e4a2c99cabeac/",
                    "authors": "Anandayuvaraj et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the research say about that combination?": [
        {
            "area": "observability",
            "claimId": "observability-60",
            "claim": "Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it",
            "grade": "moderate",
            "boundary": "Preliminary findings from 13 incident reports and 7 interviews. Directionally consistent with `-59`, and thinner",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Learning From Lessons Learned: Preliminary Findings From a Study of Learning From Failure",
                    "url": "https://consensus.app/papers/details/b9f2d0314c935446b651b182fee6e6b7/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the research say that costs you?": [
        {
            "area": "observability",
            "claimId": "observability-59",
            "claim": "Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists",
            "grade": "moderate",
            "boundary": "10 interviews at a national space research centre plus 5 at other high-reliability organisations. Small, and deliberately at the reliable end",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Learning From Software Failures: A Case Study at a National Space Research Center",
                    "url": "https://consensus.app/papers/details/b1dcd0888d4d5d96917e4a2c99cabeac/",
                    "authors": "Anandayuvaraj et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the research say they weigh today?": [
        {
            "area": "observability",
            "claimId": "observability-11",
            "claim": "Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy",
            "grade": "moderate",
            "boundary": "66 developers surveyed and 223 issue reports. What developers weigh, not what is optimal",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the research suggest was wrong?": [
        {
            "area": "observability",
            "claimId": "observability-58",
            "claim": "Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure",
            "grade": "moderate",
            "boundary": "359 action items from 75 public incident reports. What is proposed, not what is done: see `-59`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Characterizing the System Evolution That is Proposed After a Software Incident",
                    "url": "https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/",
                    "authors": "Pope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the review evidence suggest?": [
        {
            "area": "observability",
            "claimId": "observability-43",
            "claim": "Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk",
            "grade": "moderate",
            "boundary": "On-call work across occupations, from a systematic review of 17 studies. Hours limits, not paging volume",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the study evidence point at?": [
        {
            "area": "observability",
            "claimId": "observability-62",
            "claim": "High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone",
            "grade": "moderate",
            "boundary": "Hundreds of high-severity incidents in Microsoft Teams. One service, one company",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How to fight production incidents?: an empirical study on a large-scale cloud service",
                    "url": "https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/",
                    "authors": "Ghosh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does the survey evidence say about that judgement?": [
        {
            "area": "observability",
            "claimId": "observability-76",
            "claim": "Industrial decision-makers do not perceive monitoring as a key asset, even though application downtime correlates with the automation and responsiveness that monitoring enables",
            "grade": "moderate",
            "boundary": "Interviews and a survey of 140+ practitioners across 70+ organisations, as of 2020. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the survey evidence say?": [
        {
            "area": "observability",
            "claimId": "observability-78",
            "claim": "Industrial monitoring is commonly done with crude tooling rather than with the capable tools the market offers, and the investment required is the reported reason",
            "grade": "moderate",
            "boundary": "The same survey. Tool choice as of 2020, which moves faster than the finding",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the survey evidence show about that stance?": [
        {
            "area": "observability",
            "claimId": "observability-76",
            "claim": "Industrial decision-makers do not perceive monitoring as a key asset, even though application downtime correlates with the automation and responsiveness that monitoring enables",
            "grade": "moderate",
            "boundary": "Interviews and a survey of 140+ practitioners across 70+ organisations, as of 2020. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the survey evidence suggest that means?": [
        {
            "area": "observability",
            "claimId": "observability-26",
            "claim": "Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels",
            "grade": "moderate",
            "boundary": "Ten companies running large microservice systems. Convergence on a pipeline, not on its contents",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What drives the size of that job?": [
        {
            "area": "observability",
            "claimId": "observability-16",
            "claim": "In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3",
            "grade": "moderate",
            "boundary": "The Linux kernel between v4.3 and v5.3. A kernel is not an application, and the decline is that window only",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "The sense of logging in the Linux kernel",
                    "url": "https://consensus.app/papers/details/f788071085f552c096a663a198b44566/",
                    "authors": "Patel et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What else is worth looking at?": [
        {
            "area": "observability",
            "claimId": "observability-22",
            "claim": "The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans",
            "grade": "moderate",
            "boundary": "The same two frameworks. Holds where trace data is exported off-host",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains the drop in trust?": [
        {
            "area": "observability",
            "claimId": "observability-96",
            "claim": "Static thresholds produced overwhelming alert fatigue in one production support setting while machine-learning detectors proved uninterpretable, and simple interpretable rules against a seasonal baseline restored operator trust",
            "grade": "moderate",
            "boundary": "One organisation's experience report. Trust is reported by operators, not measured",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "From Alert Fatigue to Trusted Insights: A Simple Non-ML Anomaly Detection Experience",
                    "url": "https://consensus.app/papers/details/1702fa054d775f56a3f5c78d55244e0b/",
                    "authors": "Illouz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What failure does chaos engineering address that testing does not?": [
        {
            "area": "observability",
            "claimId": "observability-55",
            "claim": "Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded",
            "grade": "moderate",
            "boundary": "30 incidents, fifteen from interviews and fifteen from public reports",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What follows from operators caring about aggregates, not points?": [
        {
            "area": "observability",
            "claimId": "observability-48",
            "claim": "A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures",
            "grade": "moderate",
            "boundary": "A deliberate design choice in one system, which is available only where the recent window matters more than completeness",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What forced that trade?": [
        {
            "area": "observability",
            "claimId": "observability-45",
            "claim": "Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable",
            "grade": "moderate",
            "boundary": "Large-scale network monitoring in 2012. The mechanism holds; the absolute limits are that era's hardware",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "tsdb: A Compressed Database for Time Series",
                    "url": "https://consensus.app/papers/details/5d5f5007bdc55c29a7e3b54f8d01050b/",
                    "authors": "Deri et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What happens to the practices they already had?": [
        {
            "area": "observability",
            "claimId": "observability-28",
            "claim": "Existing industrial microservice debugging practice measurably improves when tracing and visualisation are introduced, rather than being replaced by them",
            "grade": "strong",
            "boundary": "A benchmark system with 22 replicated industrial fault cases. Improvement over the practices those teams had",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Fault Analysis and Debugging of Microservice Systems: Industrial Survey, Benchmark System, and Empirical Study",
                    "url": "https://consensus.app/papers/details/3944085b10ed520eaabf1f58d3678796/",
                    "authors": "Zhou et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What happens to their acceptance of it?": [
        {
            "area": "observability",
            "claimId": "observability-37",
            "claim": "Clinician acceptance of a decision-support alert falls by about 30 percent for each additional alert received in the same encounter, and by about 10 percent for each five-percentage-point rise in repeated alerts",
            "grade": "strong",
            "boundary": "112 ambulatory primary care clinicians over 3.5 years, in clinical decision support. **Not measured on a software paging rota**, and `-66` says why that gap matters",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system",
                    "url": "https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/",
                    "authors": "Ancker et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What has been reported to restore trust?": [
        {
            "area": "observability",
            "claimId": "observability-96",
            "claim": "Static thresholds produced overwhelming alert fatigue in one production support setting while machine-learning detectors proved uninterpretable, and simple interpretable rules against a seasonal baseline restored operator trust",
            "grade": "moderate",
            "boundary": "One organisation's experience report. Trust is reported by operators, not measured",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "From Alert Fatigue to Trusted Insights: A Simple Non-ML Anomaly Detection Experience",
                    "url": "https://consensus.app/papers/details/1702fa054d775f56a3f5c78d55244e0b/",
                    "authors": "Illouz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has been shown to achieve that?": [
        {
            "area": "observability",
            "claimId": "observability-24",
            "claim": "Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent",
            "grade": "moderate",
            "boundary": "Two open-source microservice benchmarks. The 81 percent is those systems, not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing",
                    "url": "https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/",
                    "authors": "Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has been shown to work without code changes?": [
        {
            "area": "observability",
            "claimId": "observability-105",
            "claim": "Network-level tracing that requires no code changes located critical performance anomalies across dozens of companies and cut troubleshooting from hours to minutes, which bounds how much of the instrumentation burden is essential",
            "grade": "moderate",
            "boundary": "Over 71 anomalies across more than 26 companies, with one framework. What it cannot see is application-internal state",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code",
                    "url": "https://consensus.app/papers/details/f0e2180639375735bae338b9469f4207/",
                    "authors": "Shen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What has most likely happened?": [
        {
            "area": "observability",
            "claimId": "observability-55",
            "claim": "Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded",
            "grade": "moderate",
            "boundary": "30 incidents, fifteen from interviews and fifteen from public reports",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What has probably not been tested?": [
        {
            "area": "observability",
            "claimId": "observability-107",
            "claim": "Few studies address the efficient persistence of log data, and log-analysis techniques are rarely evaluated in a DevOps context, so operational claims made for them rest on thin ground",
            "grade": "moderate",
            "boundary": "A mapping study of 108 papers across machine learning, software engineering and systems venues",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Log-based software monitoring: a systematic mapping study",
                    "url": "https://consensus.app/papers/details/e8fdef61beb65b9a9f05ad36f22759bd/",
                    "authors": "Cândido et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What has that approach achieved in practice?": [
        {
            "area": "observability",
            "claimId": "observability-100",
            "claim": "Operations teams collect observability data indiscriminately out of fear of missing out, and collecting selectively by real-time need cut log volume by as much as 95 percent while preserving quality for downstream diagnosis",
            "grade": "moderate",
            "boundary": "Cloud-native microservice deployments, evaluated on post-hoc diagnosis tasks. The 95 percent is that setting",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Self Adjusting Log Observability for Cloud Native Applications",
                    "url": "https://consensus.app/papers/details/11eacbb667725c76a0fa5d402eb3b3b9/",
                    "authors": "Pathak et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Demonstration of Dynamic Logging Framework for Cloud Native Environments",
                    "url": "https://consensus.app/papers/details/f0e0a27e405a5e2e93ff5d2a283d0de1/",
                    "authors": "Pathak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has that made harder?": [
        {
            "area": "observability",
            "claimId": "observability-32",
            "claim": "Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread",
            "grade": "moderate",
            "boundary": "An argued position at a workshop, not a measurement. Treat the reasoning as the evidence and do not key a number to it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Nines are Not Enough: Meaningful Metrics for Clouds",
                    "url": "https://consensus.app/papers/details/bd0f9b94bd94536c828bd9b8504eb07c/",
                    "authors": "Mogul et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What has that report lost?": [
        {
            "area": "observability",
            "claimId": "observability-64",
            "claim": "What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system",
            "grade": "moderate",
            "boundary": "89 failures documented in 70 incident reports, analysed qualitatively",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Failing and Learning: A Study of What is Learned About Reliability From Software Incidents",
                    "url": "https://consensus.app/papers/details/ab18f249c2975b40a41a0adb0ccb5f38/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What has that tuning likely optimised for?": [
        {
            "area": "observability",
            "claimId": "observability-93",
            "claim": "Point-level detection scores do not imply event-level detection, and threshold choice with minimum-duration filtering substantially changes what is alerted on",
            "grade": "moderate",
            "boundary": "Seven methods on two industrial benchmarks. Event-level against point-level evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Unified Reproduction and Event-Level Evaluation of Industrial Multivariate Time-Series Anomaly Detection Methods",
                    "url": "https://consensus.app/papers/details/7ee19796f1f450d48f385ed7ccf6c7cd/",
                    "authors": "Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the comparison left out?": [
        {
            "area": "observability",
            "claimId": "observability-92",
            "claim": "Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced",
            "grade": "moderate",
            "boundary": "Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI",
                    "url": "https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/",
                    "authors": "Heydari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the review probably not addressed?": [
        {
            "area": "observability",
            "claimId": "observability-58",
            "claim": "Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure",
            "grade": "moderate",
            "boundary": "359 action items from 75 public incident reports. What is proposed, not what is done: see `-59`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Characterizing the System Evolution That is Proposed After a Software Incident",
                    "url": "https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/",
                    "authors": "Pope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has to be in that answer beyond storage?": [
        {
            "area": "observability",
            "claimId": "observability-21",
            "claim": "Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment",
            "grade": "moderate",
            "boundary": "OpenTelemetry and Elastic APM on microservice and serverless workloads. The range is across configurations, so no single figure is the cost",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has to be planned before it goes live?": [
        {
            "area": "observability",
            "claimId": "observability-97",
            "claim": "False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity",
            "grade": "moderate",
            "boundary": "Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring",
                    "url": "https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/",
                    "authors": "Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What has to exist before that report is meaningful?": [
        {
            "area": "observability",
            "claimId": "observability-40",
            "claim": "Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate",
            "grade": "strong",
            "boundary": "A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Alert fatigue measurement in clinical decision support: a systematic review",
                    "url": "https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/",
                    "authors": "Ray et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has to happen to that token?": [
        {
            "area": "observability",
            "claimId": "observability-12",
            "claim": "Exposing users' sensitive information is one of the costs developers name for logging",
            "grade": "moderate",
            "boundary": "Named by developers as a cost. The frequency of actual leaks is not measured here",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What have they accepted by doing so?": [
        {
            "area": "observability",
            "claimId": "observability-88",
            "claim": "The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions",
            "grade": "moderate",
            "boundary": "Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/",
                    "authors": "Bocchi et al.",
                    "year": null
                }
            ]
        }
    ],
    "What have you done?": [
        {
            "area": "observability",
            "claimId": "observability-45",
            "claim": "Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable",
            "grade": "moderate",
            "boundary": "Large-scale network monitoring in 2012. The mechanism holds; the absolute limits are that era's hardware",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "tsdb: A Compressed Database for Time Series",
                    "url": "https://consensus.app/papers/details/5d5f5007bdc55c29a7e3b54f8d01050b/",
                    "authors": "Deri et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What is a logging budget, as against a log level?": [
        {
            "area": "observability",
            "claimId": "observability-99",
            "claim": "Logging can be run to a budget, deciding what to emit against a maximum volume per interval rather than against a level, and doing so controls overhead while preserving diagnostic value",
            "grade": "moderate",
            "boundary": "An open-source system and one Microsoft online service. A mechanism shown to work, not a default",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Log2: A Cost-Aware Logging Mechanism for Performance Diagnosis",
                    "url": "https://consensus.app/papers/details/548fa73105725e7789f11b8d1be0122d/",
                    "authors": "Ding et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is a runbook for?": [
        {
            "area": "observability",
            "claimId": "observability-42",
            "claim": "Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured",
            "grade": "moderate",
            "boundary": "Over 4K troubleshooting guides mapped to incidents at Microsoft, with feedback from 400 on-call engineers",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "AutoTSG: learning and synthesis for incident troubleshooting",
                    "url": "https://consensus.app/papers/details/3f1255276ce65f2384ba874a24834322/",
                    "authors": "Shetty et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is actually known to work for managing on-call fatigue?": [
        {
            "area": "observability",
            "claimId": "observability-44",
            "claim": "Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence",
            "grade": "strong",
            "boundary": "The same review. A statement about the evidence base, and the strongest reason to bound `-37` to `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is another way to frame the decision?": [
        {
            "area": "observability",
            "claimId": "observability-99",
            "claim": "Logging can be run to a budget, deciding what to emit against a maximum volume per interval rather than against a level, and doing so controls overhead while preserving diagnostic value",
            "grade": "moderate",
            "boundary": "An open-source system and one Microsoft online service. A mechanism shown to work, not a default",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Log2: A Cost-Aware Logging Mechanism for Performance Diagnosis",
                    "url": "https://consensus.app/papers/details/548fa73105725e7789f11b8d1be0122d/",
                    "authors": "Ding et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is available in the meantime?": [
        {
            "area": "observability",
            "claimId": "observability-105",
            "claim": "Network-level tracing that requires no code changes located critical performance anomalies across dozens of companies and cut troubleshooting from hours to minutes, which bounds how much of the instrumentation burden is essential",
            "grade": "moderate",
            "boundary": "Over 71 anomalies across more than 26 companies, with one framework. What it cannot see is application-internal state",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code",
                    "url": "https://consensus.app/papers/details/f0e2180639375735bae338b9469f4207/",
                    "authors": "Shen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is being left on the table?": [
        {
            "area": "observability",
            "claimId": "observability-50",
            "claim": "Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead",
            "grade": "moderate",
            "boundary": "The same dataset. Near-optimal within 2 percent there, not everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is it likely trading for that?": [
        {
            "area": "observability",
            "claimId": "observability-48",
            "claim": "A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures",
            "grade": "moderate",
            "boundary": "A deliberate design choice in one system, which is available only where the recent window matters more than completeness",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is known about which on-call fatigue strategies actually work?": [
        {
            "area": "observability",
            "claimId": "observability-44",
            "claim": "Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence",
            "grade": "strong",
            "boundary": "The same review. A statement about the evidence base, and the strongest reason to bound `-37` to `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is likely to be missing from that conclusion?": [
        {
            "area": "observability",
            "claimId": "observability-56",
            "claim": "A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it",
            "grade": "strong",
            "boundary": "Over 2000 incidents across 450+ Azure services, with 30 incidents corroborating. About contributing factors, not about blame",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                },
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is missing from the retained set?": [
        {
            "area": "observability",
            "claimId": "observability-104",
            "claim": "Tail-based samplers judge each trace on its own and neglect whether the retained set is comprehensive, balanced and consistent, which is a property of the sample rather than of any trace in it",
            "grade": "moderate",
            "boundary": "Microservice tracing. About what a sampler optimises, not about any sampling rate",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "TracePicker: Optimization-Based Trace Sampling for Microservice-Based Systems",
                    "url": "https://consensus.app/papers/details/9b4d54002f1259ddb9466057fcc503d2/",
                    "authors": "Xie et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is missing?": [
        {
            "area": "observability",
            "claimId": "observability-01",
            "claim": "Logging is pervasive in production codebases and developers do not get log messages right on the first attempt, spending significant later effort modifying them",
            "grade": "strong",
            "boundary": "Four C/C++ server projects, replicated across 21 Apache Java projects. Says logging is maintained, not that it is maintained well",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Characterizing logging practices in open-source software",
                    "url": "https://consensus.app/papers/details/6978b01bbc105e15af2e801e03670c1b/",
                    "authors": "Yuan et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What is that design assuming?": [
        {
            "area": "observability",
            "claimId": "observability-47",
            "claim": "Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem",
            "grade": "moderate",
            "boundary": "Users of one production monitoring system. A statement about how monitoring data is read, not about all time series",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is that good for?": [
        {
            "area": "observability",
            "claimId": "observability-106",
            "claim": "Automated root-cause analysis over a year of production incidents reaches an accuracy of about 0.77, which is useful for triage and is not a substitute for diagnosis",
            "grade": "moderate",
            "boundary": "One Microsoft service's incident corpus. Accuracy is against the recorded root-cause category, which `-56` says is itself a simplification",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is that omission costing you?": [
        {
            "area": "observability",
            "claimId": "observability-64",
            "claim": "What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system",
            "grade": "moderate",
            "boundary": "89 failures documented in 70 incident reports, analysed qualitatively",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Failing and Learning: A Study of What is Learned About Reliability From Software Incidents",
                    "url": "https://consensus.app/papers/details/ab18f249c2975b40a41a0adb0ccb5f38/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is that ranking actually showing?": [
        {
            "area": "observability",
            "claimId": "observability-04",
            "claim": "Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases",
            "grade": "moderate",
            "boundary": "Hadoop and JBoss, 8 releases. Correlational, and the direction is not established. See `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is the argument for doing so?": [
        {
            "area": "observability",
            "claimId": "observability-88",
            "claim": "The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions",
            "grade": "moderate",
            "boundary": "Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/",
                    "authors": "Bocchi et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the collection interval costing you?": [
        {
            "area": "observability",
            "claimId": "observability-52",
            "claim": "Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort",
            "grade": "moderate",
            "boundary": "Datacenter network measurement systems. Savings are shown to be possible, not realised in production",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Towards a Cost vs. Quality Sweet Spot for Monitoring Networks",
                    "url": "https://consensus.app/papers/details/9664ee6ba732508298d7289add93e4da/",
                    "authors": "Yaseen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the danger in an always comfortably met SLO?": [
        {
            "area": "observability",
            "claimId": "observability-32",
            "claim": "Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread",
            "grade": "moderate",
            "boundary": "An argued position at a workshop, not a measurement. Treat the reasoning as the evidence and do not key a number to it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Nines are Not Enough: Meaningful Metrics for Clouds",
                    "url": "https://consensus.app/papers/details/bd0f9b94bd94536c828bd9b8504eb07c/",
                    "authors": "Mogul et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the disciplined way to cut it?": [
        {
            "area": "observability",
            "claimId": "observability-52",
            "claim": "Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort",
            "grade": "moderate",
            "boundary": "Datacenter network measurement systems. Savings are shown to be possible, not realised in production",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "Towards a Cost vs. Quality Sweet Spot for Monitoring Networks",
                    "url": "https://consensus.app/papers/details/9664ee6ba732508298d7289add93e4da/",
                    "authors": "Yaseen et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the first thing to establish?": [
        {
            "area": "observability",
            "claimId": "observability-35",
            "claim": "High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/",
                    "authors": "Talluri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the fix?": [
        {
            "area": "observability",
            "claimId": "observability-79",
            "claim": "Observability design decisions are typically made on professional intuition rather than by any systematic method, although fault observability can be turned into a testable and quantifiable property",
            "grade": "moderate",
            "boundary": "Cloud-native microservice applications. The testable framing is demonstrated on one open-source application",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Informed and Assessable Observability Design Decisions in Cloud-Native Microservice Applications",
                    "url": "https://consensus.app/papers/details/885795bb084b5d30806d52e3b67df843/",
                    "authors": "Borges et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "OXN - Automated Observability Assessments for Cloud-Native Applications",
                    "url": "https://consensus.app/papers/details/eea84c2528e053ecbe37cf00302d7e70/",
                    "authors": "Borges et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the honest first step?": [
        {
            "area": "observability",
            "claimId": "observability-40",
            "claim": "Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate",
            "grade": "strong",
            "boundary": "A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Alert fatigue measurement in clinical decision support: a systematic review",
                    "url": "https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/",
                    "authors": "Ray et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the honest framing of that request?": [
        {
            "area": "observability",
            "claimId": "observability-86",
            "claim": "Strict tail-latency requirements limit utilisation and efficiency in datacenters, which is why latency-critical workloads are provisioned differently from throughput ones",
            "grade": "moderate",
            "boundary": "Latency-critical datacenter applications. The limit is on how hard the fleet can be packed",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Tailbench: a benchmark suite and evaluation methodology for latency-critical applications",
                    "url": "https://consensus.app/papers/details/c574cf5763b8535f95c791b81465f08d/",
                    "authors": "Kasture et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is the honest weight of that evidence?": [
        {
            "area": "observability",
            "claimId": "observability-81",
            "claim": "Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work",
            "grade": "moderate",
            "boundary": "Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "What disconnects Practitioner Belief and Empirical Evidence?",
                    "url": "https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/",
                    "authors": "Shrikanth et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the largest risk in the number itself?": [
        {
            "area": "observability",
            "claimId": "observability-87",
            "claim": "Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions",
            "grade": "moderate",
            "boundary": "Server workload evaluation. About how the tail is measured, not about any system's actual tail",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference",
                    "url": "https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/",
                    "authors": "Zhang et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is the likely cause of the slowdown?": [
        {
            "area": "observability",
            "claimId": "observability-53",
            "claim": "Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once",
            "grade": "moderate",
            "boundary": "Massive active metric counts and multi-metric queries. Both systems are their authors' own, so the comparison is not independent",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Lindorm TSDB: A Cloud-native Time-series Database for Large-scale Monitoring Systems",
                    "url": "https://consensus.app/papers/details/f72e8dde8f0a556b926af94ee0182b4d/",
                    "authors": "Shen et al.",
                    "year": 2023
                },
                {
                    "n": 44,
                    "title": "Mach: A Pluggable Metrics Storage Engine for the Age of Observability",
                    "url": "https://consensus.app/papers/details/ccb509c7b6115e4fbb8000c7c5354ca5/",
                    "authors": "Solleza et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the likely cause worth checking first?": [
        {
            "area": "observability",
            "claimId": "observability-98",
            "claim": "Most logging overhead comes from a small number of log templates, so reducing a few hotspots cuts a large share of the cost: one industrial system fell from 19.7 PB a day to 12.0 PB, about 39 percent",
            "grade": "moderate",
            "boundary": "WeChat, over two months. The proportion is that system's; the hotspot shape is what generalises",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "LogReducer: Identify and Reduce Log Hotspots in Kernel on the Fly",
                    "url": "https://consensus.app/papers/details/0dcf5d9d3be156a5942081b8ba91c6c6/",
                    "authors": "Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the likely consequence?": [
        {
            "area": "observability",
            "claimId": "observability-50",
            "claim": "Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead",
            "grade": "moderate",
            "boundary": "The same dataset. Near-optimal within 2 percent there, not everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the likely effect on debugging?": [
        {
            "area": "observability",
            "claimId": "observability-101",
            "claim": "Longer log retention gives diminishing operational returns: cutting a 90-day window to 14 days reduced storage cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during debugging",
            "grade": "moderate",
            "boundary": "Synthetic log datasets modelled on small cloud deployments. The shape of the curve is the finding, not the exact percentages",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Cost-Aware Logging: Measuring the Financial Impact of Excessive Log Retention in Small-Scale Cloud Deployments",
                    "url": "https://consensus.app/papers/details/5e332cf486305d0e888f02bfb800cab7/",
                    "authors": "Putra",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the likely explanation?": [
        {
            "area": "observability",
            "claimId": "observability-82",
            "claim": "Most of the latency tail is not made of rare slow requests but of ordinary requests queued behind them, so head-of-line blocking magnifies rare hiccups even at modest load",
            "grade": "moderate",
            "boundary": "Interactive services with high service-time disparity. The magnification depends on that disparity",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the likely missing piece?": [
        {
            "area": "observability",
            "claimId": "observability-29",
            "claim": "Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling",
            "grade": "moderate",
            "boundary": "28 semi-structured interviews with practitioners. What they report needing, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the likely problem with it?": [
        {
            "area": "observability",
            "claimId": "observability-57",
            "claim": "Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents",
            "grade": "moderate",
            "boundary": "The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the likely reason?": [
        {
            "area": "observability",
            "claimId": "observability-49",
            "claim": "Application monitoring data is far more repetitive than the finance and meteorology benchmarks that compression algorithms are evaluated on, so published compression results do not transfer to it unchanged",
            "grade": "moderate",
            "boundary": "A large-scale application monitoring dataset against finance and meteorology benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the measured alternative?": [
        {
            "area": "observability",
            "claimId": "observability-100",
            "claim": "Operations teams collect observability data indiscriminately out of fear of missing out, and collecting selectively by real-time need cut log volume by as much as 95 percent while preserving quality for downstream diagnosis",
            "grade": "moderate",
            "boundary": "Cloud-native microservice deployments, evaluated on post-hoc diagnosis tasks. The 95 percent is that setting",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Self Adjusting Log Observability for Cloud Native Applications",
                    "url": "https://consensus.app/papers/details/11eacbb667725c76a0fa5d402eb3b3b9/",
                    "authors": "Pathak et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Demonstration of Dynamic Logging Framework for Cloud Native Environments",
                    "url": "https://consensus.app/papers/details/f0e0a27e405a5e2e93ff5d2a283d0de1/",
                    "authors": "Pathak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the measured effect of that approach?": [
        {
            "area": "observability",
            "claimId": "observability-100",
            "claim": "Operations teams collect observability data indiscriminately out of fear of missing out, and collecting selectively by real-time need cut log volume by as much as 95 percent while preserving quality for downstream diagnosis",
            "grade": "moderate",
            "boundary": "Cloud-native microservice deployments, evaluated on post-hoc diagnosis tasks. The 95 percent is that setting",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Self Adjusting Log Observability for Cloud Native Applications",
                    "url": "https://consensus.app/papers/details/11eacbb667725c76a0fa5d402eb3b3b9/",
                    "authors": "Pathak et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Demonstration of Dynamic Logging Framework for Cloud Native Environments",
                    "url": "https://consensus.app/papers/details/f0e0a27e405a5e2e93ff5d2a283d0de1/",
                    "authors": "Pathak et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the mechanism most likely at work?": [
        {
            "area": "observability",
            "claimId": "observability-82",
            "claim": "Most of the latency tail is not made of rare slow requests but of ordinary requests queued behind them, so head-of-line blocking magnifies rare hiccups even at modest load",
            "grade": "moderate",
            "boundary": "Interactive services with high service-time disparity. The magnification depends on that disparity",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the most likely cause?": [
        {
            "area": "observability",
            "claimId": "observability-53",
            "claim": "Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once",
            "grade": "moderate",
            "boundary": "Massive active metric counts and multi-metric queries. Both systems are their authors' own, so the comparison is not independent",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Lindorm TSDB: A Cloud-native Time-series Database for Large-scale Monitoring Systems",
                    "url": "https://consensus.app/papers/details/f72e8dde8f0a556b926af94ee0182b4d/",
                    "authors": "Shen et al.",
                    "year": 2023
                },
                {
                    "n": 44,
                    "title": "Mach: A Pluggable Metrics Storage Engine for the Age of Observability",
                    "url": "https://consensus.app/papers/details/ccb509c7b6115e4fbb8000c7c5354ca5/",
                    "authors": "Solleza et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the most likely explanation?": [
        {
            "area": "observability",
            "claimId": "observability-36",
            "claim": "Few published cloud performance studies follow established methodological principles for reproducible measurement",
            "grade": "strong",
            "boundary": "Top cloud conferences and journals, 2012 to 2017, against eight named principles",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Methodological Principles for Reproducible Performance Evaluation in Cloud Computing",
                    "url": "https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/",
                    "authors": "Papadopoulos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the most likely mismatch?": [
        {
            "area": "observability",
            "claimId": "observability-93",
            "claim": "Point-level detection scores do not imply event-level detection, and threshold choice with minimum-duration filtering substantially changes what is alerted on",
            "grade": "moderate",
            "boundary": "Seven methods on two industrial benchmarks. Event-level against point-level evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Unified Reproduction and Event-Level Evaluation of Industrial Multivariate Time-Series Anomaly Detection Methods",
                    "url": "https://consensus.app/papers/details/7ee19796f1f450d48f385ed7ccf6c7cd/",
                    "authors": "Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely obstacle?": [
        {
            "area": "observability",
            "claimId": "observability-36",
            "claim": "Few published cloud performance studies follow established methodological principles for reproducible measurement",
            "grade": "strong",
            "boundary": "Top cloud conferences and journals, 2012 to 2017, against eight named principles",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Methodological Principles for Reproducible Performance Evaluation in Cloud Computing",
                    "url": "https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/",
                    "authors": "Papadopoulos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the most likely reason?": [
        {
            "area": "observability",
            "claimId": "observability-25",
            "claim": "Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing",
            "grade": "moderate",
            "boundary": "Offered as the motivation for instrumentation-free tracing. Adoption is observed, the causal share is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "TraceWeaver: Distributed Request Tracing for Microservices Without Application Modification",
                    "url": "https://consensus.app/papers/details/8900299321bc5cecbaecf70b11940d1d/",
                    "authors": "Ashok et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the most useful action item?": [
        {
            "area": "observability",
            "claimId": "observability-62",
            "claim": "High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone",
            "grade": "moderate",
            "boundary": "Hundreds of high-severity incidents in Microsoft Teams. One service, one company",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How to fight production incidents?: an empirical study on a large-scale cloud service",
                    "url": "https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/",
                    "authors": "Ghosh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What is the most useful way to read that?": [
        {
            "area": "observability",
            "claimId": "observability-30",
            "claim": "There is a discrepancy in how important observability is judged to be between management and developers, which practitioners name as a barrier",
            "grade": "moderate",
            "boundary": "The same interviews. A perception gap, reported by practitioners rather than measured on both sides",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What is the objection from the ingest side?": [
        {
            "area": "observability",
            "claimId": "observability-51",
            "claim": "General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate",
            "grade": "moderate",
            "boundary": "Time-series ingest paths. The overhead is a problem at ingest rate, not for archived data",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "Time Series Compression Survey",
                    "url": "https://consensus.app/papers/details/cc4a7f482ed55f168180fe84e953e3d6/",
                    "authors": "Chiarot et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the objection?": [
        {
            "area": "observability",
            "claimId": "observability-51",
            "claim": "General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate",
            "grade": "moderate",
            "boundary": "Time-series ingest paths. The overhead is a problem at ingest rate, not for archived data",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "Time Series Compression Survey",
                    "url": "https://consensus.app/papers/details/cc4a7f482ed55f168180fe84e953e3d6/",
                    "authors": "Chiarot et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What is the objective failing to capture?": [
        {
            "area": "observability",
            "claimId": "observability-89",
            "claim": "A user's experience of an interactive application is a series of waiting times rather than one page load, and perceived quality follows a logarithmic relationship with interactive load time",
            "grade": "moderate",
            "boundary": "Web map applications in a subjective study. The logarithmic shape is that use case",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/",
                    "authors": "Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the only way that promise holds?": [
        {
            "area": "observability",
            "claimId": "observability-35",
            "claim": "High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/",
                    "authors": "Talluri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the problem with that finding?": [
        {
            "area": "observability",
            "claimId": "observability-56",
            "claim": "A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it",
            "grade": "strong",
            "boundary": "Over 2000 incidents across 450+ Azure services, with 30 incidents corroborating. About contributing factors, not about blame",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                },
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the problem with the threshold?": [
        {
            "area": "observability",
            "claimId": "observability-96",
            "claim": "Static thresholds produced overwhelming alert fatigue in one production support setting while machine-learning detectors proved uninterpretable, and simple interpretable rules against a seasonal baseline restored operator trust",
            "grade": "moderate",
            "boundary": "One organisation's experience report. Trust is reported by operators, not measured",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "From Alert Fatigue to Trusted Insights: A Simple Non-ML Anomaly Detection Experience",
                    "url": "https://consensus.app/papers/details/1702fa054d775f56a3f5c78d55244e0b/",
                    "authors": "Illouz et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the problem, and the usual answer?": [
        {
            "area": "observability",
            "claimId": "observability-23",
            "claim": "Uniform trace sampling does not preserve observability, because traces follow a long-tail distribution and the rare traces that matter are the ones a uniform sample drops",
            "grade": "moderate",
            "boundary": "Traces with a long-tail distribution, which is the common case rather than a guarantee",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "STEAM: Observability-Preserving Trace Sampling",
                    "url": "https://consensus.app/papers/details/717a3ddfe4095a16a9138879259fd6cb/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the realistic answer for most systems?": [
        {
            "area": "observability",
            "claimId": "observability-12",
            "claim": "Exposing users' sensitive information is one of the costs developers name for logging",
            "grade": "moderate",
            "boundary": "Named by developers as a cost. The frequency of actual leaks is not measured here",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the right response?": [
        {
            "area": "observability",
            "claimId": "observability-06",
            "claim": "Removing logging is not a way to improve code quality: developers log where they are concerned, so heavily logged files deserve more inspection rather than fewer logs",
            "grade": "moderate",
            "boundary": "The authors' own reading of `-04` and `-05`. It bounds the inference, it is not a separate measurement",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is the risk of closing it there?": [
        {
            "area": "observability",
            "claimId": "observability-56",
            "claim": "A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it",
            "grade": "strong",
            "boundary": "Over 2000 incidents across 450+ Azure services, with 30 incidents corroborating. About contributing factors, not about blame",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                },
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the risk you have taken on?": [
        {
            "area": "observability",
            "claimId": "observability-02",
            "claim": "Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days",
            "grade": "moderate",
            "boundary": "Four open-source Java applications. The range is across projects, not a rate any one project shows",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is the safest reading of that score?": [
        {
            "area": "observability",
            "claimId": "observability-33",
            "claim": "Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities",
            "grade": "strong",
            "boundary": "84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Taxonomy of Quality Metrics for Cloud Services",
                    "url": "https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/",
                    "authors": "Guerron et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the specific weakness in that reasoning?": [
        {
            "area": "observability",
            "claimId": "observability-81",
            "claim": "Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work",
            "grade": "moderate",
            "boundary": "Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "What disconnects Practitioner Belief and Empirical Evidence?",
                    "url": "https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/",
                    "authors": "Shrikanth et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the specific weakness there?": [
        {
            "area": "observability",
            "claimId": "observability-81",
            "claim": "Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work",
            "grade": "moderate",
            "boundary": "Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "What disconnects Practitioner Belief and Empirical Evidence?",
                    "url": "https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/",
                    "authors": "Shrikanth et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the strongest argument?": [
        {
            "area": "observability",
            "claimId": "observability-47",
            "claim": "Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem",
            "grade": "moderate",
            "boundary": "Users of one production monitoring system. A statement about how monitoring data is read, not about all time series",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What is the strongest honest basis for the number?": [
        {
            "area": "observability",
            "claimId": "observability-66",
            "claim": "The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against",
            "grade": "moderate",
            "boundary": "Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Burnout in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/",
                    "authors": "Tulili et al.",
                    "year": 2022
                },
                {
                    "n": 56,
                    "title": "The well-being of software engineers: a systematic literature review and a theory",
                    "url": "https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/",
                    "authors": "Godliauskas et al.",
                    "year": 2024
                },
                {
                    "n": 57,
                    "title": "Occupational burnout in information technology workers",
                    "url": "https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/",
                    "authors": "Garcia Colato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the strongest objection to it?": [
        {
            "area": "observability",
            "claimId": "observability-90",
            "claim": "Even in steady state, 38 percent of Java microbenchmarks show a 99th-percentile execution time more than 30 percent above their median, and the worst observed case is 659 times the median",
            "grade": "moderate",
            "boundary": "586 microbenchmarks from 30 Java systems. Microbenchmarks, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Study of Java Microbenchmark Tail Latencies",
                    "url": "https://consensus.app/papers/details/1e44418b1ea95648abff04dfc1bb7f41/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the structural answer?": [
        {
            "area": "observability",
            "claimId": "observability-24",
            "claim": "Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent",
            "grade": "moderate",
            "boundary": "Two open-source microservice benchmarks. The 81 percent is those systems, not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing",
                    "url": "https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/",
                    "authors": "Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the structural reason?": [
        {
            "area": "observability",
            "claimId": "observability-25",
            "claim": "Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing",
            "grade": "moderate",
            "boundary": "Offered as the motivation for instrumentation-free tracing. Adoption is observed, the causal share is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "TraceWeaver: Distributed Request Tracing for Microservices Without Application Modification",
                    "url": "https://consensus.app/papers/details/8900299321bc5cecbaecf70b11940d1d/",
                    "authors": "Ashok et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the structural weakness?": [
        {
            "area": "observability",
            "claimId": "observability-102",
            "claim": "Sampling before analysis discards data before its diagnostic value is known, and deciding after a lightweight analysis retains far more of the critical material at the same sampling rate",
            "grade": "moderate",
            "boundary": "Three microservice datasets at a 2.5 percent sampling rate. The gap over sample-first methods is large there and is not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "UniSage: A Unified and Post-Analysis-Aware Sampling for Microservices",
                    "url": "https://consensus.app/papers/details/8c847fb17320589495c2b4a181c7c7e5/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the systemic risk in that?": [
        {
            "area": "observability",
            "claimId": "observability-58",
            "claim": "Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure",
            "grade": "moderate",
            "boundary": "359 action items from 75 public incident reports. What is proposed, not what is done: see `-59`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Characterizing the System Evolution That is Proposed After a Software Incident",
                    "url": "https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/",
                    "authors": "Pope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the test worth applying?": [
        {
            "area": "observability",
            "claimId": "observability-57",
            "claim": "Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents",
            "grade": "moderate",
            "boundary": "The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the trade-off you are making?": [
        {
            "area": "observability",
            "claimId": "observability-88",
            "claim": "The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions",
            "grade": "moderate",
            "boundary": "Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/",
                    "authors": "Bocchi et al.",
                    "year": null
                }
            ]
        }
    ],
    "What is the usual explanation?": [
        {
            "area": "observability",
            "claimId": "observability-35",
            "claim": "High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/",
                    "authors": "Talluri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the way out without dropping any requests?": [
        {
            "area": "observability",
            "claimId": "observability-103",
            "claim": "Keeping or discarding whole traces balances the storage trade-off badly: parsing traces into common patterns and variable parameters kept every request while cutting trace storage to about 3 percent",
            "grade": "moderate",
            "boundary": "Production traces with high commonality. Traces that share few patterns compress far less",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Mint: Cost-Efficient Tracing with All Requests Collection via Commonality and Variability Analysis",
                    "url": "https://consensus.app/papers/details/e409582f2146583cb6f4a7e82d24d31a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the weakest part of that claim?": [
        {
            "area": "observability",
            "claimId": "observability-90",
            "claim": "Even in steady state, 38 percent of Java microbenchmarks show a 99th-percentile execution time more than 30 percent above their median, and the worst observed case is 659 times the median",
            "grade": "moderate",
            "boundary": "586 microbenchmarks from 30 Java systems. Microbenchmarks, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Study of Java Microbenchmark Tail Latencies",
                    "url": "https://consensus.app/papers/details/1e44418b1ea95648abff04dfc1bb7f41/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is the weakness in that set?": [
        {
            "area": "observability",
            "claimId": "observability-58",
            "claim": "Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure",
            "grade": "moderate",
            "boundary": "359 action items from 75 public incident reports. What is proposed, not what is done: see `-59`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Characterizing the System Evolution That is Proposed After a Software Incident",
                    "url": "https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/",
                    "authors": "Pope et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is weak about that claim?": [
        {
            "area": "observability",
            "claimId": "observability-40",
            "claim": "Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate",
            "grade": "strong",
            "boundary": "A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Alert fatigue measurement in clinical decision support: a systematic review",
                    "url": "https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/",
                    "authors": "Ray et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is worth asking about the metric?": [
        {
            "area": "observability",
            "claimId": "observability-33",
            "claim": "Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities",
            "grade": "strong",
            "boundary": "84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Taxonomy of Quality Metrics for Cloud Services",
                    "url": "https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/",
                    "authors": "Guerron et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is worth checking about that metric?": [
        {
            "area": "observability",
            "claimId": "observability-94",
            "claim": "Several widely used anomaly-detection evaluation metrics resist random-score inflation poorly, so a strong reported score need not mean the detector found anything real",
            "grade": "moderate",
            "boundary": "Over twenty metrics compared under genuine, random and oracle detection. About the metrics, not the detectors",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "A Problem-Oriented Taxonomy of Evaluation Metrics for Time Series Anomaly Detection",
                    "url": "https://consensus.app/papers/details/9da9c90db8b655c6998012fcde37581f/",
                    "authors": "Yang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is worth checking about the metric itself?": [
        {
            "area": "observability",
            "claimId": "observability-33",
            "claim": "Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities",
            "grade": "strong",
            "boundary": "84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Taxonomy of Quality Metrics for Cloud Services",
                    "url": "https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/",
                    "authors": "Guerron et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is worth checking beyond your code?": [
        {
            "area": "observability",
            "claimId": "observability-84",
            "claim": "Tail latency has hardware, operating-system and application sources together — background interference, request reordering, interrupt routing, power saving and NUMA effects — and removing them moved one server's 99.9th percentile from about 5 ms to about 32 microseconds",
            "grade": "moderate",
            "boundary": "Memcached, nginx and a null RPC service on Linux at 80 percent utilisation. The magnitudes are that setup",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What is worth knowing about that metric?": [
        {
            "area": "observability",
            "claimId": "observability-33",
            "claim": "Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities",
            "grade": "strong",
            "boundary": "84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Taxonomy of Quality Metrics for Cloud Services",
                    "url": "https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/",
                    "authors": "Guerron et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is wrong with that alert?": [
        {
            "area": "observability",
            "claimId": "observability-39",
            "claim": "Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume",
            "grade": "strong",
            "boundary": "A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies",
                    "url": "https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/",
                    "authors": "Michels et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is wrong with that inference?": [
        {
            "area": "observability",
            "claimId": "observability-14",
            "claim": "The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it",
            "grade": "moderate",
            "boundary": "The same two systems. Ownership at the time of the fix, not authorship of the defect",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What is wrong with that ordering?": [
        {
            "area": "observability",
            "claimId": "observability-102",
            "claim": "Sampling before analysis discards data before its diagnostic value is known, and deciding after a lightweight analysis retains far more of the critical material at the same sampling rate",
            "grade": "moderate",
            "boundary": "Three microservice datasets at a 2.5 percent sampling rate. The gap over sample-first methods is large there and is not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "UniSage: A Unified and Post-Analysis-Aware Sampling for Microservices",
                    "url": "https://consensus.app/papers/details/8c847fb17320589495c2b4a181c7c7e5/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is wrong with that plan?": [
        {
            "area": "observability",
            "claimId": "observability-04",
            "claim": "Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases",
            "grade": "moderate",
            "boundary": "Hadoop and JBoss, 8 releases. Correlational, and the direction is not established. See `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What is wrong with the question as asked?": [
        {
            "area": "observability",
            "claimId": "observability-56",
            "claim": "A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it",
            "grade": "strong",
            "boundary": "Over 2000 incidents across 450+ Azure services, with 30 incidents corroborating. About contributing factors, not about blame",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                },
                {
                    "n": 45,
                    "title": "Failures and Fixes: A Study of Software System Incident Response",
                    "url": "https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/",
                    "authors": "Sillito et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What kind of error does that introduce?": [
        {
            "area": "observability",
            "claimId": "observability-65",
            "claim": "Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses",
            "grade": "moderate",
            "boundary": "Over 10,000 incidents across 30+ cloud services at one provider, deployed for six months",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "FaultProfIT: Hierarchical Fault Profiling of Incident Tickets in Large-Scale Cloud Systems",
                    "url": "https://consensus.app/papers/details/44c31564e21f59ae82167e74372c013a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of fault is that likely to be?": [
        {
            "area": "observability",
            "claimId": "observability-63",
            "claim": "Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics",
            "grade": "moderate",
            "boundary": "772 real-world misconfiguration issues. A classification, not a frequency ranking",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Rethinking software misconfigurations in the real world: an empirical study and literature analysis",
                    "url": "https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/",
                    "authors": "Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of misconfiguration is that?": [
        {
            "area": "observability",
            "claimId": "observability-63",
            "claim": "Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics",
            "grade": "moderate",
            "boundary": "772 real-world misconfiguration issues. A classification, not a frequency ranking",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Rethinking software misconfigurations in the real world: an empirical study and literature analysis",
                    "url": "https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/",
                    "authors": "Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What layer is worth measuring next?": [
        {
            "area": "observability",
            "claimId": "observability-84",
            "claim": "Tail latency has hardware, operating-system and application sources together — background interference, request reordering, interrupt routing, power saving and NUMA effects — and removing them moved one server's 99.9th percentile from about 5 ms to about 32 microseconds",
            "grade": "moderate",
            "boundary": "Memcached, nginx and a null RPC service on Linux at 80 percent utilisation. The magnitudes are that setup",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What lets a monitoring system answer queries in milliseconds?": [
        {
            "area": "observability",
            "claimId": "observability-46",
            "claim": "Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable",
            "grade": "strong",
            "boundary": "Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                },
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What likely explains the repetition?": [
        {
            "area": "observability",
            "claimId": "observability-15",
            "claim": "Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss",
            "grade": "moderate",
            "boundary": "Five large open-source systems, over 4K duplicate statements manually studied",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Studying Duplicate Logging Statements and Their Relationships With Code Clones",
                    "url": "https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What made keeping recent monitoring data in memory practical?": [
        {
            "area": "observability",
            "claimId": "observability-46",
            "claim": "Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable",
            "grade": "strong",
            "boundary": "Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                },
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What makes an alert more likely to be ignored?": [
        {
            "area": "observability",
            "claimId": "observability-39",
            "claim": "Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume",
            "grade": "strong",
            "boundary": "A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies",
                    "url": "https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/",
                    "authors": "Michels et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What makes an in-memory monitoring store affordable?": [
        {
            "area": "observability",
            "claimId": "observability-46",
            "claim": "Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable",
            "grade": "strong",
            "boundary": "Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                },
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What makes log output safe to depend on?": [
        {
            "area": "observability",
            "claimId": "observability-03",
            "claim": "Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on",
            "grade": "moderate",
            "boundary": "Tools that key on statement text. A tool keying on a stable event id is not exposed this way",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What makes that hard to hold?": [
        {
            "area": "observability",
            "claimId": "observability-02",
            "claim": "Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days",
            "grade": "moderate",
            "boundary": "Four open-source Java applications. The range is across projects, not a rate any one project shows",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What makes that hard?": [
        {
            "area": "observability",
            "claimId": "observability-45",
            "claim": "Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable",
            "grade": "moderate",
            "boundary": "Large-scale network monitoring in 2012. The mechanism holds; the absolute limits are that era's hardware",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "tsdb: A Compressed Database for Time Series",
                    "url": "https://consensus.app/papers/details/5d5f5007bdc55c29a7e3b54f8d01050b/",
                    "authors": "Deri et al.",
                    "year": 2012
                }
            ]
        }
    ],
    "What makes that possible?": [
        {
            "area": "observability",
            "claimId": "observability-103",
            "claim": "Keeping or discarding whole traces balances the storage trade-off badly: parsing traces into common patterns and variable parameters kept every request while cutting trace storage to about 3 percent",
            "grade": "moderate",
            "boundary": "Production traces with high commonality. Traces that share few patterns compress far less",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Mint: Cost-Efficient Tracing with All Requests Collection via Commonality and Variability Analysis",
                    "url": "https://consensus.app/papers/details/e409582f2146583cb6f4a7e82d24d31a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What mechanism does that?": [
        {
            "area": "observability",
            "claimId": "observability-99",
            "claim": "Logging can be run to a budget, deciding what to emit against a maximum volume per interval rather than against a level, and doing so controls overhead while preserving diagnostic value",
            "grade": "moderate",
            "boundary": "An open-source system and one Microsoft online service. A mechanism shown to work, not a default",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Log2: A Cost-Aware Logging Mechanism for Performance Diagnosis",
                    "url": "https://consensus.app/papers/details/548fa73105725e7789f11b8d1be0122d/",
                    "authors": "Ding et al.",
                    "year": null
                }
            ]
        }
    ],
    "What might it still be missing about your logs?": [
        {
            "area": "observability",
            "claimId": "observability-15",
            "claim": "Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss",
            "grade": "moderate",
            "boundary": "Five large open-source systems, over 4K duplicate statements manually studied",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Studying Duplicate Logging Statements and Their Relationships With Code Clones",
                    "url": "https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What might that ranking be hiding?": [
        {
            "area": "observability",
            "claimId": "observability-92",
            "claim": "Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced",
            "grade": "moderate",
            "boundary": "Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI",
                    "url": "https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/",
                    "authors": "Heydari et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely broke it?": [
        {
            "area": "observability",
            "claimId": "observability-02",
            "claim": "Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days",
            "grade": "moderate",
            "boundary": "Four open-source Java applications. The range is across projects, not a rate any one project shows",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What most likely explains both being true?": [
        {
            "area": "observability",
            "claimId": "observability-93",
            "claim": "Point-level detection scores do not imply event-level detection, and threshold choice with minimum-duration filtering substantially changes what is alerted on",
            "grade": "moderate",
            "boundary": "Seven methods on two industrial benchmarks. Event-level against point-level evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Unified Reproduction and Event-Level Evaluation of Industrial Multivariate Time-Series Anomaly Detection Methods",
                    "url": "https://consensus.app/papers/details/7ee19796f1f450d48f385ed7ccf6c7cd/",
                    "authors": "Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely explains that?": [
        {
            "area": "observability",
            "claimId": "observability-49",
            "claim": "Application monitoring data is far more repetitive than the finance and meteorology benchmarks that compression algorithms are evaluated on, so published compression results do not transfer to it unchanged",
            "grade": "moderate",
            "boundary": "A large-scale application monitoring dataset against finance and meteorology benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely explains the disagreement?": [
        {
            "area": "observability",
            "claimId": "observability-36",
            "claim": "Few published cloud performance studies follow established methodological principles for reproducible measurement",
            "grade": "strong",
            "boundary": "Top cloud conferences and journals, 2012 to 2017, against eight named principles",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Methodological Principles for Reproducible Performance Evaluation in Cloud Computing",
                    "url": "https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/",
                    "authors": "Papadopoulos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What most likely explains the gap?": [
        {
            "area": "observability",
            "claimId": "observability-36",
            "claim": "Few published cloud performance studies follow established methodological principles for reproducible measurement",
            "grade": "strong",
            "boundary": "Top cloud conferences and journals, 2012 to 2017, against eight named principles",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Methodological Principles for Reproducible Performance Evaluation in Cloud Computing",
                    "url": "https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/",
                    "authors": "Papadopoulos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What most often makes a severe incident last longer?": [
        {
            "area": "observability",
            "claimId": "observability-62",
            "claim": "High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone",
            "grade": "moderate",
            "boundary": "Hundreds of high-severity incidents in Microsoft Teams. One service, one company",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How to fight production incidents?: an empirical study on a large-scale cloud service",
                    "url": "https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/",
                    "authors": "Ghosh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What must survive that reduction?": [
        {
            "area": "observability",
            "claimId": "observability-24",
            "claim": "Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent",
            "grade": "moderate",
            "boundary": "Two open-source microservice benchmarks. The 81 percent is those systems, not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing",
                    "url": "https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/",
                    "authors": "Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must the write-up state to be usable?": [
        {
            "area": "observability",
            "claimId": "observability-94",
            "claim": "Several widely used anomaly-detection evaluation metrics resist random-score inflation poorly, so a strong reported score need not mean the detector found anything real",
            "grade": "moderate",
            "boundary": "Over twenty metrics compared under genuine, random and oracle detection. About the metrics, not the detectors",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "A Problem-Oriented Taxonomy of Evaluation Metrics for Time Series Anomaly Detection",
                    "url": "https://consensus.app/papers/details/9da9c90db8b655c6998012fcde37581f/",
                    "authors": "Yang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What property of a sampled set do samplers ignore?": [
        {
            "area": "observability",
            "claimId": "observability-104",
            "claim": "Tail-based samplers judge each trace on its own and neglect whether the retained set is comprehensive, balanced and consistent, which is a property of the sample rather than of any trace in it",
            "grade": "moderate",
            "boundary": "Microservice tracing. About what a sampler optimises, not about any sampling rate",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "TracePicker: Optimization-Based Trace Sampling for Microservice-Based Systems",
                    "url": "https://consensus.app/papers/details/9b4d54002f1259ddb9466057fcc503d2/",
                    "authors": "Xie et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What property of traces makes that a poor fit?": [
        {
            "area": "observability",
            "claimId": "observability-23",
            "claim": "Uniform trace sampling does not preserve observability, because traces follow a long-tail distribution and the rare traces that matter are the ones a uniform sample drops",
            "grade": "moderate",
            "boundary": "Traces with a long-tail distribution, which is the common case rather than a guarantee",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "STEAM: Observability-Preserving Trace Sampling",
                    "url": "https://consensus.app/papers/details/717a3ddfe4095a16a9138879259fd6cb/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What replaces professional intuition in observability configuration?": [
        {
            "area": "observability",
            "claimId": "observability-79",
            "claim": "Observability design decisions are typically made on professional intuition rather than by any systematic method, although fault observability can be turned into a testable and quantifiable property",
            "grade": "moderate",
            "boundary": "Cloud-native microservice applications. The testable framing is demonstrated on one open-source application",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Informed and Assessable Observability Design Decisions in Cloud-Native Microservice Applications",
                    "url": "https://consensus.app/papers/details/885795bb084b5d30806d52e3b67df843/",
                    "authors": "Borges et al.",
                    "year": 2024
                },
                {
                    "n": 62,
                    "title": "OXN - Automated Observability Assessments for Cloud-Native Applications",
                    "url": "https://consensus.app/papers/details/eea84c2528e053ecbe37cf00302d7e70/",
                    "authors": "Borges et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should a log-processing tool key on to keep working?": [
        {
            "area": "observability",
            "claimId": "observability-03",
            "claim": "Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on",
            "grade": "moderate",
            "boundary": "Tools that key on statement text. A tool keying on a stable event id is not exposed this way",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What should an alert match on instead of log wording?": [
        {
            "area": "observability",
            "claimId": "observability-03",
            "claim": "Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on",
            "grade": "moderate",
            "boundary": "Tools that key on statement text. A tool keying on a stable event id is not exposed this way",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What should an incident write-up say about the people involved?": [
        {
            "area": "observability",
            "claimId": "observability-64",
            "claim": "What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system",
            "grade": "moderate",
            "boundary": "89 failures documented in 70 incident reports, analysed qualitatively",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Failing and Learning: A Study of What is Learned About Reliability From Software Incidents",
                    "url": "https://consensus.app/papers/details/ab18f249c2975b40a41a0adb0ccb5f38/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What should drive that decision?": [
        {
            "area": "observability",
            "claimId": "observability-47",
            "claim": "Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem",
            "grade": "moderate",
            "boundary": "Users of one production monitoring system. A statement about how monitoring data is read, not about all time series",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What should happen to it?": [
        {
            "area": "observability",
            "claimId": "observability-39",
            "claim": "Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume",
            "grade": "strong",
            "boundary": "A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies",
                    "url": "https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/",
                    "authors": "Michels et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should temper that ambition?": [
        {
            "area": "observability",
            "claimId": "observability-95",
            "claim": "There is no single best anomaly-detection algorithm across workloads: large comparative evaluations find strengths and weaknesses that depend on the data, the anomaly type and the threshold",
            "grade": "strong",
            "boundary": "71 algorithms over 976 datasets, and a second study of 17 algorithms. Time-series anomaly detection specifically",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Anomaly Detection in Time Series: A Comprehensive Evaluation",
                    "url": "https://consensus.app/papers/details/37fd4988ab1d514b96e42fbe1b56f93c/",
                    "authors": "Schmidl et al.",
                    "year": 2022
                },
                {
                    "n": 77,
                    "title": "An Experimental Evaluation of Anomaly Detection in Time Series",
                    "url": "https://consensus.app/papers/details/bdc7b0e3761051edb7a34d7202ce0d98/",
                    "authors": "Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should the audit conclude?": [
        {
            "area": "observability",
            "claimId": "observability-07",
            "claim": "Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree",
            "grade": "strong",
            "boundary": "28 top open-source projects. Density and level vary; the choice of context does not",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "How Is Logging Practice Implemented in Open Source Software Projects? A Preliminary Exploration",
                    "url": "https://consensus.app/papers/details/7d5cd50fbc4d5c378e383a3285df33d6/",
                    "authors": "Rong et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What should the design account for before launch?": [
        {
            "area": "observability",
            "claimId": "observability-97",
            "claim": "False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity",
            "grade": "moderate",
            "boundary": "Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring",
                    "url": "https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/",
                    "authors": "Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the policy say about its own basis?": [
        {
            "area": "observability",
            "claimId": "observability-66",
            "claim": "The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against",
            "grade": "moderate",
            "boundary": "Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Burnout in software engineering: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/",
                    "authors": "Tulili et al.",
                    "year": 2022
                },
                {
                    "n": 56,
                    "title": "The well-being of software engineers: a systematic literature review and a theory",
                    "url": "https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/",
                    "authors": "Godliauskas et al.",
                    "year": 2024
                },
                {
                    "n": 57,
                    "title": "Occupational burnout in information technology workers",
                    "url": "https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/",
                    "authors": "Garcia Colato et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should they check about their store first?": [
        {
            "area": "observability",
            "claimId": "observability-53",
            "claim": "Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once",
            "grade": "moderate",
            "boundary": "Massive active metric counts and multi-metric queries. Both systems are their authors' own, so the comparison is not independent",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Lindorm TSDB: A Cloud-native Time-series Database for Large-scale Monitoring Systems",
                    "url": "https://consensus.app/papers/details/f72e8dde8f0a556b926af94ee0182b4d/",
                    "authors": "Shen et al.",
                    "year": 2023
                },
                {
                    "n": 44,
                    "title": "Mach: A Pluggable Metrics Storage Engine for the Age of Observability",
                    "url": "https://consensus.app/papers/details/ccb509c7b6115e4fbb8000c7c5354ca5/",
                    "authors": "Solleza et al.",
                    "year": null
                }
            ]
        }
    ],
    "What should they measure to know the cost?": [
        {
            "area": "observability",
            "claimId": "observability-21",
            "claim": "Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment",
            "grade": "moderate",
            "boundary": "OpenTelemetry and Elastic APM on microservice and serverless workloads. The range is across configurations, so no single figure is the cost",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should those categories be derived from?": [
        {
            "area": "observability",
            "claimId": "observability-57",
            "claim": "Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents",
            "grade": "moderate",
            "boundary": "The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                }
            ]
        }
    ],
    "What should worry you about that report?": [
        {
            "area": "observability",
            "claimId": "observability-39",
            "claim": "Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume",
            "grade": "strong",
            "boundary": "A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies",
                    "url": "https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/",
                    "authors": "Michels et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you ask for first?": [
        {
            "area": "observability",
            "claimId": "observability-87",
            "claim": "Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions",
            "grade": "moderate",
            "boundary": "Server workload evaluation. About how the tail is measured, not about any system's actual tail",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference",
                    "url": "https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/",
                    "authors": "Zhang et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What should you check about those results?": [
        {
            "area": "observability",
            "claimId": "observability-107",
            "claim": "Few studies address the efficient persistence of log data, and log-analysis techniques are rarely evaluated in a DevOps context, so operational claims made for them rest on thin ground",
            "grade": "moderate",
            "boundary": "A mapping study of 108 papers across machine learning, software engineering and systems venues",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Log-based software monitoring: a systematic mapping study",
                    "url": "https://consensus.app/papers/details/e8fdef61beb65b9a9f05ad36f22759bd/",
                    "authors": "Cândido et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should you check before believing it applies?": [
        {
            "area": "observability",
            "claimId": "observability-49",
            "claim": "Application monitoring data is far more repetitive than the finance and meteorology benchmarks that compression algorithms are evaluated on, so published compression results do not transfer to it unchanged",
            "grade": "moderate",
            "boundary": "A large-scale application monitoring dataset against finance and meteorology benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check first?": [
        {
            "area": "observability",
            "claimId": "observability-94",
            "claim": "Several widely used anomaly-detection evaluation metrics resist random-score inflation poorly, so a strong reported score need not mean the detector found anything real",
            "grade": "moderate",
            "boundary": "Over twenty metrics compared under genuine, random and oracle detection. About the metrics, not the detectors",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "A Problem-Oriented Taxonomy of Evaluation Metrics for Time Series Anomaly Detection",
                    "url": "https://consensus.app/papers/details/9da9c90db8b655c6998012fcde37581f/",
                    "authors": "Yang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you conclude about the project?": [
        {
            "area": "observability",
            "claimId": "observability-17",
            "claim": "Logging density and log-level choice vary across subsystems with no apparent reason, which indicates developers apply different criteria rather than a shared convention",
            "grade": "strong",
            "boundary": "Linux subsystems, and corroborated across 28 projects by `-07`. Absence of a stated reason is not proof of no reason",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "The sense of logging in the Linux kernel",
                    "url": "https://consensus.app/papers/details/f788071085f552c096a663a198b44566/",
                    "authors": "Patel et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should you conclude?": [
        {
            "area": "observability",
            "claimId": "observability-90",
            "claim": "Even in steady state, 38 percent of Java microbenchmarks show a 99th-percentile execution time more than 30 percent above their median, and the worst observed case is 659 times the median",
            "grade": "moderate",
            "boundary": "586 microbenchmarks from 30 Java systems. Microbenchmarks, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Study of Java Microbenchmark Tail Latencies",
                    "url": "https://consensus.app/papers/details/1e44418b1ea95648abff04dfc1bb7f41/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you do before believing it?": [
        {
            "area": "observability",
            "claimId": "observability-10",
            "claim": "Developers' stated intentions about what they log are frequently not realised in the source code, with code containing no log statements the same developers claimed to have inserted",
            "grade": "moderate",
            "boundary": "One big-data company, interviews plus source analysis. A gap between stated intent and code, not a measure of log quality",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Can You Capture Information As You Intend To? A Case Study on Logging Practice in Industry",
                    "url": "https://consensus.app/papers/details/288b3fa7d4bd5988a8c3f4786dd89d65/",
                    "authors": "Rong et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What should you do with those numbers?": [
        {
            "area": "observability",
            "claimId": "observability-90",
            "claim": "Even in steady state, 38 percent of Java microbenchmarks show a 99th-percentile execution time more than 30 percent above their median, and the worst observed case is 659 times the median",
            "grade": "moderate",
            "boundary": "586 microbenchmarks from 30 Java systems. Microbenchmarks, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "A Study of Java Microbenchmark Tail Latencies",
                    "url": "https://consensus.app/papers/details/1e44418b1ea95648abff04dfc1bb7f41/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you examine first?": [
        {
            "area": "observability",
            "claimId": "observability-87",
            "claim": "Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions",
            "grade": "moderate",
            "boundary": "Server workload evaluation. About how the tail is measured, not about any system's actual tail",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference",
                    "url": "https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/",
                    "authors": "Zhang et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What should you expect from them?": [
        {
            "area": "observability",
            "claimId": "observability-42",
            "claim": "Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured",
            "grade": "moderate",
            "boundary": "Over 4K troubleshooting guides mapped to incidents at Microsoft, with feedback from 400 on-call engineers",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "AutoTSG: learning and synthesis for incident troubleshooting",
                    "url": "https://consensus.app/papers/details/3f1255276ce65f2384ba874a24834322/",
                    "authors": "Shetty et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What should you expect the differences to be?": [
        {
            "area": "observability",
            "claimId": "observability-26",
            "claim": "Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels",
            "grade": "moderate",
            "boundary": "Ten companies running large microservice systems. Convergence on a pipeline, not on its contents",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Enjoy your observability: an industrial survey of microservice tracing and analysis",
                    "url": "https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/",
                    "authors": "Li et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What should you not conclude from it?": [
        {
            "area": "observability",
            "claimId": "observability-04",
            "claim": "Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases",
            "grade": "moderate",
            "boundary": "Hadoop and JBoss, 8 releases. Correlational, and the direction is not established. See `-06`",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Studying the relationship between logging characteristics and the code quality of platform software",
                    "url": "https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/",
                    "authors": "Shang et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What should you not do with it?": [
        {
            "area": "observability",
            "claimId": "observability-61",
            "claim": "Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation",
            "grade": "moderate",
            "boundary": "Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What should you plan for?": [
        {
            "area": "observability",
            "claimId": "observability-97",
            "claim": "False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity",
            "grade": "moderate",
            "boundary": "Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring",
                    "url": "https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/",
                    "authors": "Singh",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you say about the cost?": [
        {
            "area": "observability",
            "claimId": "observability-21",
            "claim": "Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment",
            "grade": "moderate",
            "boundary": "OpenTelemetry and Elastic APM on microservice and serverless workloads. The range is across configurations, so no single figure is the cost",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you tell them?": [
        {
            "area": "observability",
            "claimId": "observability-85",
            "claim": "Throughput, energy and tail latency trade against one another, so a tail objective is paid for with one of the other two",
            "grade": "moderate",
            "boundary": "The same multi-core server measurements. A trade-off shown, not quantified for every workload",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What should you want to see instead?": [
        {
            "area": "observability",
            "claimId": "observability-34",
            "claim": "Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce",
            "grade": "strong",
            "boundary": "328 primary studies. About where SLA research is done, not about whether SLAs work",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Management of Service Level Agreements for Cloud Services in IoT: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/db15aaa49eb85b62a2e3b5b9a93216b3/",
                    "authors": "Mubeen et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What structural move makes that possible?": [
        {
            "area": "observability",
            "claimId": "observability-103",
            "claim": "Keeping or discarding whole traces balances the storage trade-off badly: parsing traces into common patterns and variable parameters kept every request while cutting trace storage to about 3 percent",
            "grade": "moderate",
            "boundary": "Production traces with high commonality. Traces that share few patterns compress far less",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Mint: Cost-Efficient Tracing with All Requests Collection via Commonality and Variability Analysis",
                    "url": "https://consensus.app/papers/details/e409582f2146583cb6f4a7e82d24d31a/",
                    "authors": "Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What unit should the decision work on?": [
        {
            "area": "observability",
            "claimId": "observability-24",
            "claim": "Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent",
            "grade": "moderate",
            "boundary": "Two open-source microservice benchmarks. The 81 percent is those systems, not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing",
                    "url": "https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/",
                    "authors": "Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will eventually break it?": [
        {
            "area": "observability",
            "claimId": "observability-03",
            "claim": "Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on",
            "grade": "moderate",
            "boundary": "Tools that key on statement text. A tool keying on a stable event id is not exposed this way",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Examining the stability of logging statements",
                    "url": "https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/",
                    "authors": "Kabinna et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What will that cost them?": [
        {
            "area": "observability",
            "claimId": "observability-85",
            "claim": "Throughput, energy and tail latency trade against one another, so a tail objective is paid for with one of the other two",
            "grade": "moderate",
            "boundary": "The same multi-core server measurements. A trade-off shown, not quantified for every workload",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What will the defect data not tell you?": [
        {
            "area": "observability",
            "claimId": "observability-13",
            "claim": "Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days",
            "grade": "moderate",
            "boundary": "Two large open-source systems. Median unreported time, so the tail is much longer",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What will they tend to miss?": [
        {
            "area": "observability",
            "claimId": "observability-57",
            "claim": "Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents",
            "grade": "moderate",
            "boundary": "The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                }
            ]
        }
    ],
    "What will you mostly find?": [
        {
            "area": "observability",
            "claimId": "observability-34",
            "claim": "Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce",
            "grade": "strong",
            "boundary": "328 primary studies. About where SLA research is done, not about whether SLAs work",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Management of Service Level Agreements for Cloud Services in IoT: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/db15aaa49eb85b62a2e3b5b9a93216b3/",
                    "authors": "Mubeen et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What will you struggle to find?": [
        {
            "area": "observability",
            "claimId": "observability-23",
            "claim": "Uniform trace sampling does not preserve observability, because traces follow a long-tail distribution and the rare traces that matter are the ones a uniform sample drops",
            "grade": "moderate",
            "boundary": "Traces with a long-tail distribution, which is the common case rather than a guarantee",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "STEAM: Observability-Preserving Trace Sampling",
                    "url": "https://consensus.app/papers/details/717a3ddfe4095a16a9138879259fd6cb/",
                    "authors": "He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What would deciding later buy you?": [
        {
            "area": "observability",
            "claimId": "observability-102",
            "claim": "Sampling before analysis discards data before its diagnostic value is known, and deciding after a lightweight analysis retains far more of the critical material at the same sampling rate",
            "grade": "moderate",
            "boundary": "Three microservice datasets at a 2.5 percent sampling rate. The gap over sample-first methods is large there and is not a constant",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "UniSage: A Unified and Post-Analysis-Aware Sampling for Microservices",
                    "url": "https://consensus.app/papers/details/8c847fb17320589495c2b4a181c7c7e5/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would make that score meaningless?": [
        {
            "area": "observability",
            "claimId": "observability-94",
            "claim": "Several widely used anomaly-detection evaluation metrics resist random-score inflation poorly, so a strong reported score need not mean the detector found anything real",
            "grade": "moderate",
            "boundary": "Over twenty metrics compared under genuine, random and oracle detection. About the metrics, not the detectors",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "A Problem-Oriented Taxonomy of Evaluation Metrics for Time Series Anomaly Detection",
                    "url": "https://consensus.app/papers/details/9da9c90db8b655c6998012fcde37581f/",
                    "authors": "Yang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When is a dashboard the wrong artefact for a concern?": [
        {
            "area": "observability",
            "claimId": "observability-77",
            "claim": "Incidents are commonly discovered by clients rather than by the owners of the application",
            "grade": "moderate",
            "boundary": "The same industrial survey. What practitioners report, not a measured detection rate",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Where do you look first?": [
        {
            "area": "observability",
            "claimId": "observability-98",
            "claim": "Most logging overhead comes from a small number of log templates, so reducing a few hotspots cuts a large share of the cost: one industrial system fell from 19.7 PB a day to 12.0 PB, about 39 percent",
            "grade": "moderate",
            "boundary": "WeChat, over two months. The proportion is that system's; the hotspot shape is what generalises",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "LogReducer: Identify and Reduce Log Hotspots in Kernel on the Fly",
                    "url": "https://consensus.app/papers/details/0dcf5d9d3be156a5942081b8ba91c6c6/",
                    "authors": "Yu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does that extra time actually go?": [
        {
            "area": "observability",
            "claimId": "observability-62",
            "claim": "High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone",
            "grade": "moderate",
            "boundary": "Hundreds of high-severity incidents in Microsoft Teams. One service, one company",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How to fight production incidents?: an empirical study on a large-scale cloud service",
                    "url": "https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/",
                    "authors": "Ghosh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where does the closest evidence come from?": [
        {
            "area": "observability",
            "claimId": "observability-41",
            "claim": "Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres",
            "grade": "strong",
            "boundary": "Security operations centres. A different alert economy from an application on-call rota, though closer to it than the clinical setting",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Alert Fatigue in Security Operations Centres: Research Challenges and Opportunities",
                    "url": "https://consensus.app/papers/details/06ddd59e15b15bc28aaab11d748c5d1c/",
                    "authors": "Tariq et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does the evidence say the time goes?": [
        {
            "area": "observability",
            "claimId": "observability-62",
            "claim": "High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone",
            "grade": "moderate",
            "boundary": "Hundreds of high-severity incidents in Microsoft Teams. One service, one company",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How to fight production incidents?: an empirical study on a large-scale cloud service",
                    "url": "https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/",
                    "authors": "Ghosh et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where else should you look?": [
        {
            "area": "observability",
            "claimId": "observability-84",
            "claim": "Tail latency has hardware, operating-system and application sources together — background interference, request reordering, interrupt routing, power saving and NUMA effects — and removing them moved one server's 99.9th percentile from about 5 ms to about 32 microseconds",
            "grade": "moderate",
            "boundary": "Memcached, nginx and a null RPC service on Linux at 80 percent utilisation. The magnitudes are that setup",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency",
                    "url": "https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/",
                    "authors": "Li et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Where has most service level agreement research been conducted?": [
        {
            "area": "observability",
            "claimId": "observability-34",
            "claim": "Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce",
            "grade": "strong",
            "boundary": "328 primary studies. About where SLA research is done, not about whether SLAs work",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Management of Service Level Agreements for Cloud Services in IoT: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/db15aaa49eb85b62a2e3b5b9a93216b3/",
                    "authors": "Mubeen et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where in a codebase would you expect to find logging?": [
        {
            "area": "observability",
            "claimId": "observability-16",
            "claim": "In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3",
            "grade": "moderate",
            "boundary": "The Linux kernel between v4.3 and v5.3. A kernel is not an application, and the decline is that window only",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "The sense of logging in the Linux kernel",
                    "url": "https://consensus.app/papers/details/f788071085f552c096a663a198b44566/",
                    "authors": "Patel et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where is alert fatigue documented as causing missed critical signals?": [
        {
            "area": "observability",
            "claimId": "observability-41",
            "claim": "Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres",
            "grade": "strong",
            "boundary": "Security operations centres. A different alert economy from an application on-call rota, though closer to it than the clinical setting",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Alert Fatigue in Security Operations Centres: Research Challenges and Opportunities",
                    "url": "https://consensus.app/papers/details/06ddd59e15b15bc28aaab11d748c5d1c/",
                    "authors": "Tariq et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where is the extra time going?": [
        {
            "area": "observability",
            "claimId": "observability-22",
            "claim": "The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans",
            "grade": "moderate",
            "boundary": "The same two frameworks. Holds where trace data is exported off-host",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where should the work go?": [
        {
            "area": "observability",
            "claimId": "observability-22",
            "claim": "The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans",
            "grade": "moderate",
            "boundary": "The same two frameworks. Holds where trace data is exported off-host",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where should you look for savings?": [
        {
            "area": "observability",
            "claimId": "observability-54",
            "claim": "Rule queries over telemetry are expensive because of raw ingestion, repeated computation and storage together, not because of any one of the three",
            "grade": "moderate",
            "boundary": "Prometheus-style rule queries. A demonstration rather than a production evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Rearchitecting Approximation-First Cloud Telemetry",
                    "url": "https://consensus.app/papers/details/8260da3fa0325527b93143d1882c43db/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where should you look for the gap?": [
        {
            "area": "observability",
            "claimId": "observability-60",
            "claim": "Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it",
            "grade": "moderate",
            "boundary": "Preliminary findings from 13 incident reports and 7 interviews. Directionally consistent with `-59`, and thinner",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Learning From Lessons Learned: Preliminary Findings From a Study of Learning From Failure",
                    "url": "https://consensus.app/papers/details/b9f2d0314c935446b651b182fee6e6b7/",
                    "authors": "Sillito et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where should you look next?": [
        {
            "area": "observability",
            "claimId": "observability-63",
            "claim": "Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics",
            "grade": "moderate",
            "boundary": "772 real-world misconfiguration issues. A classification, not a frequency ranking",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Rethinking software misconfigurations in the real world: an empirical study and literature analysis",
                    "url": "https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/",
                    "authors": "Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which anomaly detection algorithm should you reach for first?": [
        {
            "area": "observability",
            "claimId": "observability-95",
            "claim": "There is no single best anomaly-detection algorithm across workloads: large comparative evaluations find strengths and weaknesses that depend on the data, the anomaly type and the threshold",
            "grade": "strong",
            "boundary": "71 algorithms over 976 datasets, and a second study of 17 algorithms. Time-series anomaly detection specifically",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Anomaly Detection in Time Series: A Comprehensive Evaluation",
                    "url": "https://consensus.app/papers/details/37fd4988ab1d514b96e42fbe1b56f93c/",
                    "authors": "Schmidl et al.",
                    "year": 2022
                },
                {
                    "n": 77,
                    "title": "An Experimental Evaluation of Anomaly Detection in Time Series",
                    "url": "https://consensus.app/papers/details/bdc7b0e3761051edb7a34d7202ce0d98/",
                    "authors": "Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which area has the least existing work to build on?": [
        {
            "area": "observability",
            "claimId": "observability-107",
            "claim": "Few studies address the efficient persistence of log data, and log-analysis techniques are rarely evaluated in a DevOps context, so operational claims made for them rest on thin ground",
            "grade": "moderate",
            "boundary": "A mapping study of 108 papers across machine learning, software engineering and systems venues",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Log-based software monitoring: a systematic mapping study",
                    "url": "https://consensus.app/papers/details/e8fdef61beb65b9a9f05ad36f22759bd/",
                    "authors": "Cândido et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which class of misconfiguration is that?": [
        {
            "area": "observability",
            "claimId": "observability-63",
            "claim": "Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics",
            "grade": "moderate",
            "boundary": "772 real-world misconfiguration issues. A classification, not a frequency ranking",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Rethinking software misconfigurations in the real world: an empirical study and literature analysis",
                    "url": "https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/",
                    "authors": "Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which direction has the stronger general argument?": [
        {
            "area": "observability",
            "claimId": "observability-83",
            "claim": "Improving a system's queueing behaviour often yields more tail-latency benefit than mitigating the individual hiccups that lengthen service time",
            "grade": "moderate",
            "boundary": "The same class of interactive services. A comparison of where effort pays, not a claim that hiccups do not matter",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which fails more often, a service or its infrastructure?": [
        {
            "area": "observability",
            "claimId": "observability-35",
            "claim": "High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer",
            "grade": "moderate",
            "boundary": "Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services",
                    "url": "https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/",
                    "authors": "Talluri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which failure class will validation not catch?": [
        {
            "area": "observability",
            "claimId": "observability-63",
            "claim": "Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics",
            "grade": "moderate",
            "boundary": "772 real-world misconfiguration issues. A classification, not a frequency ranking",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Rethinking software misconfigurations in the real world: an empirical study and literature analysis",
                    "url": "https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/",
                    "authors": "Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which is the better bet for the tail?": [
        {
            "area": "observability",
            "claimId": "observability-83",
            "claim": "Improving a system's queueing behaviour often yields more tail-latency benefit than mitigating the individual hiccups that lengthen service time",
            "grade": "moderate",
            "boundary": "The same class of interactive services. A comparison of where effort pays, not a claim that hiccups do not matter",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which logging question does the research base answer least well?": [
        {
            "area": "observability",
            "claimId": "observability-18",
            "claim": "Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied",
            "grade": "strong",
            "boundary": "A mapping study of 56 primary studies. A statement about the research, not about any team",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Logging Practices in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/49552968ef9e5839bebddbef9a4111fd/",
                    "authors": "Gu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which logging question has the research answered least?": [
        {
            "area": "observability",
            "claimId": "observability-18",
            "claim": "Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied",
            "grade": "strong",
            "boundary": "A mapping study of 56 primary studies. A statement about the research, not about any team",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Logging Practices in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/49552968ef9e5839bebddbef9a4111fd/",
                    "authors": "Gu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which more often helps the tail?": [
        {
            "area": "observability",
            "claimId": "observability-83",
            "claim": "Improving a system's queueing behaviour often yields more tail-latency benefit than mitigating the individual hiccups that lengthen service time",
            "grade": "moderate",
            "boundary": "The same class of interactive services. A comparison of where effort pays, not a claim that hiccups do not matter",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which more reliably improves the tail?": [
        {
            "area": "observability",
            "claimId": "observability-83",
            "claim": "Improving a system's queueing behaviour often yields more tail-latency benefit than mitigating the individual hiccups that lengthen service time",
            "grade": "moderate",
            "boundary": "The same class of interactive services. A comparison of where effort pays, not a claim that hiccups do not matter",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "The Queuing-First Approach for Tail Management of Interactive Services",
                    "url": "https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/",
                    "authors": "Mirhosseini et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which of the two is better supported by research?": [
        {
            "area": "observability",
            "claimId": "observability-57",
            "claim": "Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents",
            "grade": "moderate",
            "boundary": "The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure",
                    "url": "https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/",
                    "authors": "Dogga et al.",
                    "year": null
                }
            ]
        }
    ],
    "Which on-call practice has some supporting evidence behind it?": [
        {
            "area": "observability",
            "claimId": "observability-44",
            "claim": "Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence",
            "grade": "strong",
            "boundary": "The same review. A statement about the evidence base, and the strongest reason to bound `-37` to `-41`",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base",
                    "url": "https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/",
                    "authors": "Bumpstead et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which question is least well served by existing work?": [
        {
            "area": "observability",
            "claimId": "observability-18",
            "claim": "Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied",
            "grade": "strong",
            "boundary": "A mapping study of 56 primary studies. A statement about the research, not about any team",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "Logging Practices in Software Engineering: A Systematic Mapping Study",
                    "url": "https://consensus.app/papers/details/49552968ef9e5839bebddbef9a4111fd/",
                    "authors": "Gu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which services should be exempted, and why?": [
        {
            "area": "observability",
            "claimId": "observability-86",
            "claim": "Strict tail-latency requirements limit utilisation and efficiency in datacenters, which is why latency-critical workloads are provisioned differently from throughput ones",
            "grade": "moderate",
            "boundary": "Latency-critical datacenter applications. The limit is on how hard the fleet can be packed",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Tailbench: a benchmark suite and evaluation methodology for latency-critical applications",
                    "url": "https://consensus.app/papers/details/c574cf5763b8535f95c791b81465f08d/",
                    "authors": "Kasture et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which setting has the closest documented case?": [
        {
            "area": "observability",
            "claimId": "observability-41",
            "claim": "Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres",
            "grade": "strong",
            "boundary": "Security operations centres. A different alert economy from an application on-call rota, though closer to it than the clinical setting",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Alert Fatigue in Security Operations Centres: Research Challenges and Opportunities",
                    "url": "https://consensus.app/papers/details/06ddd59e15b15bc28aaab11d748c5d1c/",
                    "authors": "Tariq et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which should you believe about how the product feels?": [
        {
            "area": "observability",
            "claimId": "observability-89",
            "claim": "A user's experience of an interactive application is a series of waiting times rather than one page load, and perceived quality follows a logarithmic relationship with interactive load time",
            "grade": "moderate",
            "boundary": "Web map applications in a subjective study. The logarithmic shape is that use case",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications",
                    "url": "https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/",
                    "authors": "Jahromi et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which stage do practitioners report as most costly by hand?": [
        {
            "area": "observability",
            "claimId": "observability-61",
            "claim": "Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation",
            "grade": "moderate",
            "boundary": "Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which stage should you attack?": [
        {
            "area": "observability",
            "claimId": "observability-22",
            "claim": "The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans",
            "grade": "moderate",
            "boundary": "The same two frameworks. Holds where trace data is exported off-host",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems",
                    "url": "https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/",
                    "authors": "Nõu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which step do practitioners find most costly by hand?": [
        {
            "area": "observability",
            "claimId": "observability-61",
            "claim": "Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation",
            "grade": "moderate",
            "boundary": "Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Who should own observability for a service?": [
        {
            "area": "observability",
            "claimId": "observability-29",
            "claim": "Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling",
            "grade": "moderate",
            "boundary": "28 semi-structured interviews with practitioners. What they report needing, not a measured effect",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "On Observability and Monitoring of Distributed Systems: An Industry Interview Study",
                    "url": "https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/",
                    "authors": "Niedermaier et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Who usually notices an outage first?": [
        {
            "area": "observability",
            "claimId": "observability-77",
            "claim": "Incidents are commonly discovered by clients rather than by the owners of the application",
            "grade": "moderate",
            "boundary": "The same industrial survey. What practitioners report, not a measured detection rate",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Why avoid a strong general-purpose compressor for time series?": [
        {
            "area": "observability",
            "claimId": "observability-51",
            "claim": "General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate",
            "grade": "moderate",
            "boundary": "Time-series ingest paths. The overhead is a problem at ingest rate, not for archived data",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "Time Series Compression Survey",
                    "url": "https://consensus.app/papers/details/cc4a7f482ed55f168180fe84e953e3d6/",
                    "authors": "Chiarot et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why be cautious about published log analysis claims?": [
        {
            "area": "observability",
            "claimId": "observability-107",
            "claim": "Few studies address the efficient persistence of log data, and log-analysis techniques are rarely evaluated in a DevOps context, so operational claims made for them rest on thin ground",
            "grade": "moderate",
            "boundary": "A mapping study of 108 papers across machine learning, software engineering and systems venues",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Log-based software monitoring: a systematic mapping study",
                    "url": "https://consensus.app/papers/details/e8fdef61beb65b9a9f05ad36f22759bd/",
                    "authors": "Cândido et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why can a detector score well and still alert badly?": [
        {
            "area": "observability",
            "claimId": "observability-93",
            "claim": "Point-level detection scores do not imply event-level detection, and threshold choice with minimum-duration filtering substantially changes what is alerted on",
            "grade": "moderate",
            "boundary": "Seven methods on two industrial benchmarks. Event-level against point-level evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Unified Reproduction and Event-Level Evaluation of Industrial Multivariate Time-Series Anomaly Detection Methods",
                    "url": "https://consensus.app/papers/details/7ee19796f1f450d48f385ed7ccf6c7cd/",
                    "authors": "Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can a monitoring store hold recent data in memory?": [
        {
            "area": "observability",
            "claimId": "observability-46",
            "claim": "Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable",
            "grade": "strong",
            "boundary": "Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                },
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Why did nobody report it sooner?": [
        {
            "area": "observability",
            "claimId": "observability-13",
            "claim": "Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days",
            "grade": "moderate",
            "boundary": "Two large open-source systems. Median unreported time, so the tail is much longer",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why distrust a tail latency number from a load test?": [
        {
            "area": "observability",
            "claimId": "observability-87",
            "claim": "Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions",
            "grade": "moderate",
            "boundary": "Server workload evaluation. About how the tail is measured, not about any system's actual tail",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference",
                    "url": "https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/",
                    "authors": "Zhang et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Why do latency-sensitive services run with spare capacity?": [
        {
            "area": "observability",
            "claimId": "observability-86",
            "claim": "Strict tail-latency requirements limit utilisation and efficiency in datacenters, which is why latency-critical workloads are provisioned differently from throughput ones",
            "grade": "moderate",
            "boundary": "Latency-critical datacenter applications. The limit is on how hard the fleet can be packed",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Tailbench: a benchmark suite and evaluation methodology for latency-critical applications",
                    "url": "https://consensus.app/papers/details/c574cf5763b8535f95c791b81465f08d/",
                    "authors": "Kasture et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Why does no single compression algorithm win on monitoring data?": [
        {
            "area": "observability",
            "claimId": "observability-50",
            "claim": "Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead",
            "grade": "moderate",
            "boundary": "The same dataset. Near-optimal within 2 percent there, not everywhere",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series",
                    "url": "https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/",
                    "authors": "Urbanides et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why instrument a service before it has a problem?": [
        {
            "area": "observability",
            "claimId": "observability-76",
            "claim": "Industrial decision-makers do not perceive monitoring as a key asset, even though application downtime correlates with the automation and responsiveness that monitoring enables",
            "grade": "moderate",
            "boundary": "Interviews and a survey of 140+ practitioners across 70+ organisations, as of 2020. Correlational",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Cloud applications monitoring: An industrial study",
                    "url": "https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/",
                    "authors": "Tamburri et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Why is a dashboard query over raw telemetry expensive?": [
        {
            "area": "observability",
            "claimId": "observability-54",
            "claim": "Rule queries over telemetry are expensive because of raw ingestion, repeated computation and storage together, not because of any one of the three",
            "grade": "moderate",
            "boundary": "Prometheus-style rule queries. A demonstration rather than a production evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Rearchitecting Approximation-First Cloud Telemetry",
                    "url": "https://consensus.app/papers/details/8260da3fa0325527b93143d1882c43db/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why is availability a poor SLI on its own?": [
        {
            "area": "observability",
            "claimId": "observability-32",
            "claim": "Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread",
            "grade": "moderate",
            "boundary": "An argued position at a workshop, not a measurement. Treat the reasoning as the evidence and do not key a number to it",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Nines are Not Enough: Meaningful Metrics for Clouds",
                    "url": "https://consensus.app/papers/details/bd0f9b94bd94536c828bd9b8504eb07c/",
                    "authors": "Mogul et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Why is older monitoring data kept at lower resolution?": [
        {
            "area": "observability",
            "claimId": "observability-47",
            "claim": "Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem",
            "grade": "moderate",
            "boundary": "Users of one production monitoring system. A statement about how monitoring data is read, not about all time series",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Gorilla: A Fast, Scalable, In-Memory Time Series Database",
                    "url": "https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/",
                    "authors": "Pelkonen et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Why is root cause analysis the most automated step?": [
        {
            "area": "observability",
            "claimId": "observability-61",
            "claim": "Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation",
            "grade": "moderate",
            "boundary": "Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why is that a weak first ten minutes?": [
        {
            "area": "observability",
            "claimId": "observability-61",
            "claim": "Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation",
            "grade": "moderate",
            "boundary": "Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Automatic Root Cause Analysis via Large Language Models for Cloud Incidents",
                    "url": "https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/",
                    "authors": "Chen et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Why is that a weak measure of perceived speed?": [
        {
            "area": "observability",
            "claimId": "observability-88",
            "claim": "The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions",
            "grade": "moderate",
            "boundary": "Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Measuring the Quality of Experience of Web users",
                    "url": "https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/",
                    "authors": "Bocchi et al.",
                    "year": null
                }
            ]
        }
    ],
    "Why is the first one not packed tighter?": [
        {
            "area": "observability",
            "claimId": "observability-86",
            "claim": "Strict tail-latency requirements limit utilisation and efficiency in datacenters, which is why latency-critical workloads are provisioned differently from throughput ones",
            "grade": "moderate",
            "boundary": "Latency-critical datacenter applications. The limit is on how hard the fleet can be packed",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Tailbench: a benchmark suite and evaluation methodology for latency-critical applications",
                    "url": "https://consensus.app/papers/details/c574cf5763b8535f95c791b81465f08d/",
                    "authors": "Kasture et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Why is the reported count a poor basis?": [
        {
            "area": "observability",
            "claimId": "observability-13",
            "claim": "Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days",
            "grade": "moderate",
            "boundary": "Two large open-source systems. Median unreported time, so the tail is much longer",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Studying and detecting log-related issues",
                    "url": "https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/",
                    "authors": "Hassani et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why might that be?": [
        {
            "area": "observability",
            "claimId": "observability-54",
            "claim": "Rule queries over telemetry are expensive because of raw ingestion, repeated computation and storage together, not because of any one of the three",
            "grade": "moderate",
            "boundary": "Prometheus-style rule queries. A demonstration rather than a production evaluation",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Rearchitecting Approximation-First Cloud Telemetry",
                    "url": "https://consensus.app/papers/details/8260da3fa0325527b93143d1882c43db/",
                    "authors": "Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why not simply compress time-series data harder?": [
        {
            "area": "observability",
            "claimId": "observability-51",
            "claim": "General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate",
            "grade": "moderate",
            "boundary": "Time-series ingest paths. The overhead is a problem at ingest rate, not for archived data",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Chimp: Efficient Lossless Floating Point Compression for Time Series Databases",
                    "url": "https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/",
                    "authors": "Liakos et al.",
                    "year": 2022
                },
                {
                    "n": 39,
                    "title": "Time Series Compression Survey",
                    "url": "https://consensus.app/papers/details/cc4a7f482ed55f168180fe84e953e3d6/",
                    "authors": "Chiarot et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Why should a published cloud performance comparison be read sceptically?": [
        {
            "area": "observability",
            "claimId": "observability-36",
            "claim": "Few published cloud performance studies follow established methodological principles for reproducible measurement",
            "grade": "strong",
            "boundary": "Top cloud conferences and journals, 2012 to 2017, against eight named principles",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Methodological Principles for Reproducible Performance Evaluation in Cloud Computing",
                    "url": "https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/",
                    "authors": "Papadopoulos et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Why should logs never contain credentials or tokens?": [
        {
            "area": "observability",
            "claimId": "observability-12",
            "claim": "Exposing users' sensitive information is one of the costs developers name for logging",
            "grade": "moderate",
            "boundary": "Named by developers as a cost. The frequency of actual leaks is not measured here",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives",
                    "url": "https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/",
                    "authors": "Li et al.",
                    "year": 2020
                }
            ]
        }
    ],
};
