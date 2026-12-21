// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: concurrency

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many of those records matched?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-116",
            "claim": "Mainstream fuzzing barely exercises concurrency: the drivers on Google's OSS-Fuzz platform all run single-threaded, and only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords",
            "grade": "moderate",
            "boundary": "Keyword match on the MITRE CVE database, so the count is a rough floor, not a classification. Reported in a preprint [158]",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                }
            ]
        }
    ],
    "About how many of those reports were real deadlocks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-65",
            "claim": "Most potential deadlocks that analysis tools report are not real, so each report needs confirmation before a developer acts on it",
            "grade": "moderate",
            "boundary": "Of 1,275 deadlock candidates in 4.5 million lines of Java, 146 were real deadlocks [97]. Static analyzers such as Chord and RacerX produce many false positives [96]. Existing dynamic analyses are imprecise, and replay classified 74 percent of reports automatically [98]. Java programs, research tools",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                },
                {
                    "n": 96,
                    "title": "Sound deadlock prediction",
                    "url": "https://consensus.app/papers/details/w:a3924a76-859f-4f2c-8eb6-e4b45a3deeb4/?utm_source=claude_desktop",
                    "authors": "Christian Gram Kalhauge and Jens Palsberg",
                    "year": 2018
                },
                {
                    "n": 98,
                    "title": "Trace driven dynamic deadlock detection and reproduction",
                    "url": "https://consensus.app/papers/details/w:5e8da7ea-81e8-4297-b2f9-fcea79aa9feb/?utm_source=claude_desktop",
                    "authors": "Malavika Samak and Murali Krishna Ramanathan",
                    "year": 2014
                }
            ]
        }
    ],
    "About how many races arrived in that time?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-31",
            "claim": "Data races keep arriving in a large codebase, and a tool that pairs program analysis with a language model produced accepted fixes for about half of them",
            "grade": "moderate",
            "boundary": "404 races at one company over 18 months: patches for 224, of which 193 were accepted",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "DR.FIX: Automatically Fixing Data Races at Industry Scale",
                    "url": "https://consensus.app/papers/details/w:70d2cee6-2cec-4021-9c49-4cf2da97cd41/?utm_source=claude_desktop",
                    "authors": "Farnaz Behrang",
                    "year": 2025
                }
            ]
        }
    ],
    "About how many times was Coyote downloaded?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-114",
            "claim": "Controlled concurrency testing has reached routine industrial use in at least one large setting: the Coyote tool was downloaded about a million times and is used routinely to test Azure infrastructure services",
            "grade": "moderate",
            "boundary": "C# services at Microsoft [23][150]. Reported by the tool builders, not by an independent survey. It does not contradict concurrency-18, which says rerun and stress testing remain the usual practice elsewhere. A5 is already ledger source [23]",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "At what stage did most of those teams use TLA+?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-120",
            "claim": "In industrial use, TLA+ model checking is applied mostly at early design and in debugging, and practitioners report that it finds subtle bugs such as race conditions and deadlocks, but a steep learning curve hinders adoption",
            "grade": "moderate",
            "boundary": "16 industrial papers over a decade: early design in 81 percent, debugging in 44 percent, implementation in 38 percent. Only 3 papers (19 percent) linked the model to the code automatically [157]. Self-reported benefits, not measured against a control",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "A Systematic Literature Review on a Decade of Industrial TLA+ Practice",
                    "url": "https://consensus.app/papers/details/w:b43c4e9e-4db0-4804-b13e-2f040a89e216/?utm_source=claude_desktop",
                    "authors": "Roman Bögli",
                    "year": 2024
                }
            ]
        }
    ],
    "At which point in the workflow did it run?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-25",
            "claim": "Static deadlock detection at code review is practical at industrial scale: about 54 percent of its reports were fixed",
            "grade": "moderate",
            "boundary": "Android Java applications at one company, over two years",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Compositional Deadlock Detector for Android Java",
                    "url": "https://consensus.app/papers/details/w:2bd06c9b-aec1-4270-b200-48a5ff832a24/?utm_source=claude_desktop",
                    "authors": "James Brotherston",
                    "year": 2021
                }
            ]
        }
    ],
    "Before one recent library, what gap to epoch-based reclamation remained?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-96",
            "claim": "Automatic reference counting for lock-free code, long argued to be too slow, now matches hazard pointers and in many cases the fastest manual reclamation schemes",
            "grade": "moderate",
            "boundary": "Recent work closed the gap to hazard pointers, and a gap of up to 2x to epoch-based reclamation remained until this C++ library [124]. Benchmarks by the authors of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Turning manual concurrent memory reclamation into automatic reference counting",
                    "url": "https://consensus.app/papers/details/w:6b21a346-b1c4-4579-a5da-47db9762e0df/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2022
                }
            ]
        }
    ],
    "Besides deadlocks, which actor bug did a taxonomy list?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-84",
            "claim": "Actor programs show message order violations and communication deadlocks, and current analysis and testing tools do not address livelocks and behavioral deadlocks",
            "grade": "moderate",
            "boundary": "A taxonomy of actor concurrency bugs reported in the literature. Process-actor languages such as Erlang and Scala show communication deadlocks, message order violations and memory inconsistencies. Tools focus on communication deadlocks and message protocol violations [109]. Literature taxonomy, not a bug-frequency count",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "A Study of Concurrency Bugs and Advanced Development Support for Actor-based Programs",
                    "url": "https://consensus.app/papers/details/w:4aab95d9-2ad4-4ae9-8e5e-defb2459e15f/?utm_source=claude_desktop",
                    "authors": "Carmen Torres Lopez",
                    "year": 2018
                }
            ]
        }
    ],
    "Besides fire-and-forget calls, which misuse did they find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-41",
            "claim": "Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock",
            "grade": "moderate",
            "boundary": "1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51]",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "A study and toolkit for asynchronous programming in c#",
                    "url": "https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2014
                },
                {
                    "n": 51,
                    "title": "Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks",
                    "url": "https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop",
                    "authors": "Abhinav Tarigoppula",
                    "year": 2026
                }
            ]
        }
    ],
    "Besides more cores, what else triggered such a collapse?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-125",
            "claim": "Under heavy lock contention, adding cores or threads can lower total throughput, a scalability collapse that changes to the lock admission or wait policy can remove",
            "grade": "moderate",
            "boundary": "Linux kernel locks on AMD 32-core and Intel 40-core machines, where new lock schemes removed the collapse for four of five collapsing workloads [177] and for most applications [179]. Overthreaded applications with contended locks [178]. Mostly kernel and microbenchmark code. Narrower than concurrency-45, which covers slowdown in general",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Towards scalability collapse behavior on multicores",
                    "url": "https://consensus.app/papers/details/w:2c64e4cb-dd2c-4c2c-a212-f4c548475ca4/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2012
                },
                {
                    "n": 179,
                    "title": "Requester-Based Spin Lock: A Scalable and Energy Efficient Locking Scheme on Multicore Systems",
                    "url": "https://consensus.app/papers/details/w:0fcb3515-547e-4b5b-8da4-0d222516a8ea/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2013
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "Besides oversubscription, where else did lock-free structures win?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-20",
            "claim": "Lock-free data structures are not uniformly faster: with one thread a core, lock-based ones are as fast or slightly faster, and lock-free ones win under oversubscription or high contention",
            "grade": "strong",
            "boundary": "Tree, list and big-atomic benchmarks on 72 to 192 cores [25][26][27]. Highly contentious workloads [28]. Search structures [29]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Lock-free locks revisited",
                    "url": "https://consensus.app/papers/details/w:52fd73ca-d0dd-409d-896a-f215f52e090f/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "Big Atomics: Non-Blocking Algorithms with a Direct Fast Path",
                    "url": "https://consensus.app/papers/details/w:57899571-58f2-4b7c-a5c0-96988d9a0e53/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Characterizing the Performance and Energy Efficiency of Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:b76c87c2-2d1e-444e-ad61-6f33ba727219/?utm_source=claude_desktop",
                    "authors": "Nicholas Hunt",
                    "year": 2011
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        }
    ],
    "Besides sequential thinking, what did they misunderstand?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-81",
            "claim": "Kotlin coroutines bring their own concurrency bug patterns beyond data races and deadlocks, rooted in misconceptions about coroutine semantics",
            "grade": "moderate",
            "boundary": "55 concurrency bugs from 7 open-source repositories that use Kotlin coroutines, including IntelliJ IDEA, Firefox and Ktor [102]. Novice Kotlin programmers showed misconceptions about sequential thinking, launching coroutines, synchronisation and thread safety in a think-aloud study [101]. [101] is a thesis",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Understanding Concurrency Bugs in Real-World Programs with Kotlin Coroutines",
                    "url": "https://consensus.app/papers/details/w:778b06fa-7edf-4722-8ba3-bd9287f02033/?utm_source=claude_desktop",
                    "authors": "Bob Brockbernd",
                    "year": 2024
                },
                {
                    "n": 101,
                    "title": "A Qualitative Exploration of Concurrency Misconceptions Among Novice Kotlin Programmers",
                    "url": "https://consensus.app/papers/details/w:570dfd32-7ae4-48f0-b5e1-cce48616f932/?utm_source=claude_desktop",
                    "authors": "Hatzke",
                    "year": 2025
                }
            ]
        }
    ],
    "Besides some deadlocks, what else did it leave unfixed in one study?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-24",
            "claim": "Transactional memory would not have fixed 29 percent of the studied concurrency bugs, especially long critical sections and deadlocks with condition variables and I/O",
            "grade": "moderate",
            "boundary": "Bugs from three concurrent programs",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "Besides the read-write mix, what decided the faster lock?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-69",
            "claim": "In Java, ReentrantLock is not uniformly faster than synchronized, and ReentrantReadWriteLock is often slower than both: the winner depends on the data structure and the read and write thread mix",
            "grade": "moderate",
            "boundary": "Collection benchmarks with 10 to 100 threads: synchronized won some read-write mixes and ReentrantLock others [110]. ReentrantReadWriteLock took more time than the other two locks in most ArrayList situations [111]. A small cross-OS test found ReentrantLock fastest on average but most variable [112]. Microbenchmarks and SPECjbb2005, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Automated Refactoring from Synchronized Locks to Reentrant Locks",
                    "url": "https://consensus.app/papers/details/w:f3215f96-0313-4d59-81d3-1e33b264c6cc/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2016
                },
                {
                    "n": 111,
                    "title": "Refactoring Java Programs for Customizable Locks Based on Bytecode Transformation",
                    "url": "https://consensus.app/papers/details/w:35e3db12-b82d-4e82-8248-81d5a27a0a39/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2019
                },
                {
                    "n": 112,
                    "title": "Analysis of Synchronization Mechanisms in Operating Systems",
                    "url": "https://consensus.app/papers/details/w:ff44d73e-dda5-43c1-a44b-56e588ebf97a/?utm_source=claude_desktop",
                    "authors": "Oluwatoyin Kode and Temitope Oyemade",
                    "year": 2024
                }
            ]
        }
    ],
    "Besides throughput, what did they measure?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-60",
            "claim": "No single mutex algorithm is best for real applications, and every optimized lock harms some of them",
            "grade": "moderate",
            "boundary": "19 lock algorithms on 36 realistic applications: no lock was best for more than 50 percent of workloads, and every lock was harmful for several applications [82]. A follow-up with 28 locks on 40 applications and four multicore machines found that no lock is systematically the best and that choosing one is difficult [84]. Same research group. Throughput, energy and tail latency on NUMA multicore machines",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Multicore Locks: The Case Is Not Closed Yet",
                    "url": "https://consensus.app/papers/details/w:56ee5c08-6cc3-48a0-b9e3-c88e92b5aa4a/?utm_source=claude_desktop",
                    "authors": "Hugo Guiroux",
                    "year": 2016
                },
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "For how long was the UI thread blocked at worst?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-68",
            "claim": "Priority inversion is not only a real-time problem: on Android, low-priority threads often block the UI thread long enough to drop frames, and priority inheritance does not remove the long blockings",
            "grade": "moderate",
            "boundary": "UI thread blocked for up to 210 ms, with priority inversions strongly correlated with janky frames (Pearson r = 0.79) on Android phones [106]. Ada real-time experiments showed priority inversion as a principal obstacle and that inversion control improved results [105]. [106] is a preprint, measured on a Google Pixel 8",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "SuperPass: Fast-Tracking Blocking Threads to Mitigate Priority Inversion on Mobile Devices",
                    "url": "https://consensus.app/papers/details/w:67a60d47-126f-4f47-a4e3-a616a9ce2f99/?utm_source=claude_desktop",
                    "authors": "Lei Li",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Priority inversion and its control: An experimental investigation",
                    "url": "https://consensus.app/papers/details/w:add460c8-c2cc-44bf-9490-5b9fd6d924f8/?utm_source=claude_desktop",
                    "authors": "Douglass Locke",
                    "year": 1988
                }
            ]
        }
    ],
    "For how many did new lock schemes remove the collapse?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-125",
            "claim": "Under heavy lock contention, adding cores or threads can lower total throughput, a scalability collapse that changes to the lock admission or wait policy can remove",
            "grade": "moderate",
            "boundary": "Linux kernel locks on AMD 32-core and Intel 40-core machines, where new lock schemes removed the collapse for four of five collapsing workloads [177] and for most applications [179]. Overthreaded applications with contended locks [178]. Mostly kernel and microbenchmark code. Narrower than concurrency-45, which covers slowdown in general",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Towards scalability collapse behavior on multicores",
                    "url": "https://consensus.app/papers/details/w:2c64e4cb-dd2c-4c2c-a212-f4c548475ca4/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2012
                },
                {
                    "n": 179,
                    "title": "Requester-Based Spin Lock: A Scalable and Energy Efficient Locking Scheme on Multicore Systems",
                    "url": "https://consensus.app/papers/details/w:0fcb3515-547e-4b5b-8da4-0d222516a8ea/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2013
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "How closely did inversions track janky frames?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-68",
            "claim": "Priority inversion is not only a real-time problem: on Android, low-priority threads often block the UI thread long enough to drop frames, and priority inheritance does not remove the long blockings",
            "grade": "moderate",
            "boundary": "UI thread blocked for up to 210 ms, with priority inversions strongly correlated with janky frames (Pearson r = 0.79) on Android phones [106]. Ada real-time experiments showed priority inversion as a principal obstacle and that inversion control improved results [105]. [106] is a preprint, measured on a Google Pixel 8",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "SuperPass: Fast-Tracking Blocking Threads to Mitigate Priority Inversion on Mobile Devices",
                    "url": "https://consensus.app/papers/details/w:67a60d47-126f-4f47-a4e3-a616a9ce2f99/?utm_source=claude_desktop",
                    "authors": "Lei Li",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Priority inversion and its control: An experimental investigation",
                    "url": "https://consensus.app/papers/details/w:add460c8-c2cc-44bf-9490-5b9fd6d924f8/?utm_source=claude_desktop",
                    "authors": "Douglass Locke",
                    "year": 1988
                }
            ]
        }
    ],
    "How common did that survey find concurrent code to be?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-09",
            "claim": "Most Java projects use concurrency, but only a minority use the higher-level java.util.concurrent library",
            "grade": "moderate",
            "boundary": "77 percent of 2,227 open-source Java projects create threads or use concurrency control, and 23 percent of those use java.util.concurrent [9]. A 2007 Microsoft survey of 684 staff also found concurrency widespread [10]",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "A large-scale study on the usage of Java's concurrent programming constructs",
                    "url": "https://consensus.app/papers/details/w:30626db5-c1ce-4a72-8659-ad4367de8b9c/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto",
                    "year": 2015
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "How common were data races in those apps?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-78",
            "claim": "An event loop on one main thread does not prevent races in mobile apps: event-based races are the main source of concurrency errors in Android apps",
            "grade": "moderate",
            "boundary": "Data races were prevalent in 15 Android apps, including Facebook, Twitter and K-9 Mail [92]. Event-based races are named the main source of Android concurrency errors, and a static tool found an average of 29.5 true races per app in 20 apps [93]",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Race detection for Android applications",
                    "url": "https://consensus.app/papers/details/w:3aafb51a-a26d-427e-b3c7-f65119bff93b/?utm_source=claude_desktop",
                    "authors": "Pallavi Maiya",
                    "year": 2014
                },
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "How common were they against lock-only deadlocks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-64",
            "claim": "Deadlocks are not only lock-order cycles: deadlocks that involve condition variables occur in real programs, and detectors that model only locks miss them",
            "grade": "moderate",
            "boundary": "A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real-world multithreaded Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones [95]. One study, Java",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An effective dynamic analysis for detecting generalized deadlocks",
                    "url": "https://consensus.app/papers/details/w:e045cf40-23c8-4a67-ae60-a5330e004247/?utm_source=claude_desktop",
                    "authors": "Pallavi Joshi",
                    "year": 2010
                }
            ]
        }
    ],
    "How did Castor's authors judge that replay gap?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-121",
            "claim": "Record and replay for multithreaded programs can now run with low enough overhead to stay on in production, where older systems cost more than 10x",
            "grade": "moderate",
            "boundary": "iReplayer averaged 3 percent overhead on C and C++ programs [162]. Castor ran in production in a commercial Go memcached and could not replay every data race deterministically, which its authors found unimportant in practice [163]. Tool authors' own benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "iReplayer: in-situ and identical record-and-replay for multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:28229964-41a6-4f86-8f5b-b9b12460ab6e/?utm_source=claude_desktop",
                    "authors": "Hongyu Liu",
                    "year": 2018
                },
                {
                    "n": 163,
                    "title": "Towards Practical Default-On Multi-Core Record/Replay",
                    "url": "https://consensus.app/papers/details/w:edb6f8fe-6f02-4519-9fa6-51a4522149ce/?utm_source=claude_desktop",
                    "authors": "Ali José Mashtizadeh",
                    "year": 2017
                }
            ]
        }
    ],
    "How did concurrency fixes rank for correctness?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-05",
            "claim": "Concurrency bug fixes are wrong more often than other fixes, and a fix often needs several attempts or introduces a new concurrency bug",
            "grade": "strong",
            "boundary": "39 percent of concurrency fixes in Linux, OpenSolaris, FreeBSD and a commercial OS were incorrect, the worst of the common bug types [3]. Fix attempts in open-source bug databases [1][4]",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "How do fixes become bugs?",
                    "url": "https://consensus.app/papers/details/w:821712f5-146b-4f8e-836c-d42fbf1610b3/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin",
                    "year": 2011
                },
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "How did controlled testing compare with the other two?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-16",
            "claim": "Controlled concurrency testing finds more bugs than chaos scheduling or a model checker: one platform found 87 percent of 53 known bugs against 49 to 51 percent, and 18 new bugs in Kafka, Lucene and Guava",
            "grade": "moderate",
            "boundary": "Two Java benchmark suites and 2,664 tests from three mature projects",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "How did it compare with a static detector there?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-79",
            "claim": "Dynamic race detectors miss most event-based races in Android apps, because they see only the events that a run triggers",
            "grade": "moderate",
            "boundary": "Across 20 Android apps, a static detector found an average of 29.5 true races with 3.5 false positives per app, where the dynamic detector found 4, missing 25.5 races per app [93]. One study by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "How did it compare with naive random exploration?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-117",
            "claim": "Depth-bounded random schedulers such as PCT and its successors find bugs in message-passing systems that naive random exploration misses, and their measured hit rate exceeds the guaranteed lower bound",
            "grade": "moderate",
            "boundary": "Zookeeper, Cassandra and P# benchmarks [156][155]. The measured probability was higher than the guarantee, partly because some benchmarks had more than one bug [156]. These are distributed message-passing programs, so a question must say so. The design of distributed systems stays with system_design",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Randomized testing of distributed systems with probabilistic guarantees",
                    "url": "https://consensus.app/papers/details/w:67b0acdb-abeb-419e-a3da-7e2a68f8d92d/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2018
                },
                {
                    "n": 155,
                    "title": "Trace aware random testing for distributed systems",
                    "url": "https://consensus.app/papers/details/w:9ad0bd73-a42c-4bc3-accc-d1fc395ab4b0/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2019
                }
            ]
        }
    ],
    "How did it do on 49 benchmark concurrency bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-17",
            "claim": "Even a naive controlled random scheduler finds most benchmark concurrency bugs, close to the schedule-bounding techniques",
            "grade": "moderate",
            "boundary": "49 benchmark programs. The probabilistic technique with depth three found the most",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "How did its measured hit rate compare with the bound?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-117",
            "claim": "Depth-bounded random schedulers such as PCT and its successors find bugs in message-passing systems that naive random exploration misses, and their measured hit rate exceeds the guaranteed lower bound",
            "grade": "moderate",
            "boundary": "Zookeeper, Cassandra and P# benchmarks [156][155]. The measured probability was higher than the guarantee, partly because some benchmarks had more than one bug [156]. These are distributed message-passing programs, so a question must say so. The design of distributed systems stays with system_design",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Randomized testing of distributed systems with probabilistic guarantees",
                    "url": "https://consensus.app/papers/details/w:67b0acdb-abeb-419e-a3da-7e2a68f8d92d/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2018
                },
                {
                    "n": 155,
                    "title": "Trace aware random testing for distributed systems",
                    "url": "https://consensus.app/papers/details/w:9ad0bd73-a42c-4bc3-accc-d1fc395ab4b0/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2019
                }
            ]
        }
    ],
    "How did lock-free structures do with one thread a core?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-20",
            "claim": "Lock-free data structures are not uniformly faster: with one thread a core, lock-based ones are as fast or slightly faster, and lock-free ones win under oversubscription or high contention",
            "grade": "strong",
            "boundary": "Tree, list and big-atomic benchmarks on 72 to 192 cores [25][26][27]. Highly contentious workloads [28]. Search structures [29]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Lock-free locks revisited",
                    "url": "https://consensus.app/papers/details/w:52fd73ca-d0dd-409d-896a-f215f52e090f/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "Big Atomics: Non-Blocking Algorithms with a Direct Fast Path",
                    "url": "https://consensus.app/papers/details/w:57899571-58f2-4b7c-a5c0-96988d9a0e53/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Characterizing the Performance and Energy Efficiency of Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:b76c87c2-2d1e-444e-ad61-6f33ba727219/?utm_source=claude_desktop",
                    "authors": "Nicholas Hunt",
                    "year": 2011
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-50",
            "claim": "Lock-free code is always faster than lock-based code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [26] and [27], where lock-based code was as fast or faster with one thread a core",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did measured speedup compare with that prediction?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-45",
            "claim": "Synchronisation, communication and shared hardware cut parallel speedup below what Amdahl's law predicts, and more threads can even run slower",
            "grade": "moderate",
            "boundary": "A model with simulation [55], repeatable multicore experiments [56], and a cross-language benchmark [57]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "The effect of communication and synchronization on Amdahl's law in multicore systems",
                    "url": "https://consensus.app/papers/details/w:ec43458a-4515-4265-a575-b12d68fd7192/?utm_source=claude_desktop",
                    "authors": "Leonid Yavits",
                    "year": 2013
                },
                {
                    "n": 56,
                    "title": "Empirical study of Amdahl's law on multicore processors",
                    "url": "https://consensus.app/papers/details/w:0ae65220-3769-4293-9b7c-2c77fbfdd71d/?utm_source=claude_desktop",
                    "authors": "Carsten Bruns and Sid Ahmed Ali Touati",
                    "year": 2019
                },
                {
                    "n": 57,
                    "title": "Investigating Parallel Scaling Bottlenecks Across Rust, Julia, Haskell, and Python: Workload–Runtime Signatures",
                    "url": "https://consensus.app/papers/details/w:757433be-8223-47cd-9303-64d5d91b83d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Hassam Aslam khan",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-46",
            "claim": "Adding threads or cores always makes a parallel program faster",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [56], where resource sharing caused slowdowns, and by [55]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did RCU bugs fare against that suite?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-93",
            "claim": "The Linux RCU implementation kept concurrency bugs that survived its torture test suite, and a stateless model checker reproduced reported safety and liveness bugs within seconds",
            "grade": "moderate",
            "boundary": "Tree RCU modelled under sequential consistency and weak memory [123]. The checker also found the real cause of some failures seen in production. One subsystem",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Stateless model checking of the Linux kernel’s read–copy update (RCU)",
                    "url": "https://consensus.app/papers/details/w:b1814820-b1a7-410f-ad45-4a00c1c45389/?utm_source=claude_desktop",
                    "authors": "Michalis Kokologiannakis and Konstantinos Sagonas",
                    "year": 2019
                }
            ]
        }
    ],
    "How did ReentrantLock do in that test?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-69",
            "claim": "In Java, ReentrantLock is not uniformly faster than synchronized, and ReentrantReadWriteLock is often slower than both: the winner depends on the data structure and the read and write thread mix",
            "grade": "moderate",
            "boundary": "Collection benchmarks with 10 to 100 threads: synchronized won some read-write mixes and ReentrantLock others [110]. ReentrantReadWriteLock took more time than the other two locks in most ArrayList situations [111]. A small cross-OS test found ReentrantLock fastest on average but most variable [112]. Microbenchmarks and SPECjbb2005, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Automated Refactoring from Synchronized Locks to Reentrant Locks",
                    "url": "https://consensus.app/papers/details/w:f3215f96-0313-4d59-81d3-1e33b264c6cc/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2016
                },
                {
                    "n": 111,
                    "title": "Refactoring Java Programs for Customizable Locks Based on Bytecode Transformation",
                    "url": "https://consensus.app/papers/details/w:35e3db12-b82d-4e82-8248-81d5a27a0a39/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2019
                },
                {
                    "n": 112,
                    "title": "Analysis of Synchronization Mechanisms in Operating Systems",
                    "url": "https://consensus.app/papers/details/w:ff44d73e-dda5-43c1-a44b-56e588ebf97a/?utm_source=claude_desktop",
                    "authors": "Oluwatoyin Kode and Temitope Oyemade",
                    "year": 2024
                }
            ]
        }
    ],
    "How did ReentrantReadWriteLock compare in ArrayList benchmarks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-69",
            "claim": "In Java, ReentrantLock is not uniformly faster than synchronized, and ReentrantReadWriteLock is often slower than both: the winner depends on the data structure and the read and write thread mix",
            "grade": "moderate",
            "boundary": "Collection benchmarks with 10 to 100 threads: synchronized won some read-write mixes and ReentrantLock others [110]. ReentrantReadWriteLock took more time than the other two locks in most ArrayList situations [111]. A small cross-OS test found ReentrantLock fastest on average but most variable [112]. Microbenchmarks and SPECjbb2005, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Automated Refactoring from Synchronized Locks to Reentrant Locks",
                    "url": "https://consensus.app/papers/details/w:f3215f96-0313-4d59-81d3-1e33b264c6cc/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2016
                },
                {
                    "n": 111,
                    "title": "Refactoring Java Programs for Customizable Locks Based on Bytecode Transformation",
                    "url": "https://consensus.app/papers/details/w:35e3db12-b82d-4e82-8248-81d5a27a0a39/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2019
                },
                {
                    "n": 112,
                    "title": "Analysis of Synchronization Mechanisms in Operating Systems",
                    "url": "https://consensus.app/papers/details/w:ff44d73e-dda5-43c1-a44b-56e588ebf97a/?utm_source=claude_desktop",
                    "authors": "Oluwatoyin Kode and Temitope Oyemade",
                    "year": 2024
                }
            ]
        }
    ],
    "How did that simple scheduler compare with smarter techniques?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-17",
            "claim": "Even a naive controlled random scheduler finds most benchmark concurrency bugs, close to the schedule-bounding techniques",
            "grade": "moderate",
            "boundary": "49 benchmark programs. The probabilistic technique with depth three found the most",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "How did the authors of a 12-program Java study rate them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-64",
            "claim": "Deadlocks are not only lock-order cycles: deadlocks that involve condition variables occur in real programs, and detectors that model only locks miss them",
            "grade": "moderate",
            "boundary": "A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real-world multithreaded Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones [95]. One study, Java",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An effective dynamic analysis for detecting generalized deadlocks",
                    "url": "https://consensus.app/papers/details/w:e045cf40-23c8-4a67-ae60-a5330e004247/?utm_source=claude_desktop",
                    "authors": "Pallavi Joshi",
                    "year": 2010
                }
            ]
        }
    ],
    "How did the concurrency bugs in that survey compare?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-57",
            "claim": "Concurrency bugs are a minority of bugs, but they take the longest to reproduce and locate, often several days",
            "grade": "moderate",
            "boundary": "102 programmers reporting a recent bug: 8.8 percent were concurrency bugs, with the longest times to reproduce and locate [74]. 684 Microsoft engineers in 2007, more than 60 percent of whom met concurrency issues monthly [10]",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "What we can learn from how programmers debug their code",
                    "url": "https://consensus.app/papers/details/w:8f56a4df-f670-4e24-bacb-8d00c9c8693a/?utm_source=claude_desktop",
                    "authors": "Thomas Hirsch and Birgit Hofer",
                    "year": 2021
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "How did the lock-based trees compare in those benchmarks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-20",
            "claim": "Lock-free data structures are not uniformly faster: with one thread a core, lock-based ones are as fast or slightly faster, and lock-free ones win under oversubscription or high contention",
            "grade": "strong",
            "boundary": "Tree, list and big-atomic benchmarks on 72 to 192 cores [25][26][27]. Highly contentious workloads [28]. Search structures [29]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Lock-free locks revisited",
                    "url": "https://consensus.app/papers/details/w:52fd73ca-d0dd-409d-896a-f215f52e090f/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "Big Atomics: Non-Blocking Algorithms with a Direct Fast Path",
                    "url": "https://consensus.app/papers/details/w:57899571-58f2-4b7c-a5c0-96988d9a0e53/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Characterizing the Performance and Energy Efficiency of Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:b76c87c2-2d1e-444e-ad61-6f33ba727219/?utm_source=claude_desktop",
                    "authors": "Nicholas Hunt",
                    "year": 2011
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-50",
            "claim": "Lock-free code is always faster than lock-based code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [26] and [27], where lock-based code was as fast or faster with one thread a core",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the NUMA-aware lock compare with MCS?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-127",
            "claim": "On multi-socket machines, locks that keep ownership on one NUMA node outperform NUMA-oblivious locks under contention and can speed up real applications",
            "grade": "moderate",
            "boundary": "Linux kernel mutex and read-write semaphore variants gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations on 120 cores [182]. A compact NUMA-aware lock matched MCS on one thread and beat it under contention [181]. Lock designers' own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Scalable NUMA-aware Blocking Synchronization Primitives.",
                    "url": "https://consensus.app/papers/details/w:7c223360-6055-47e0-b3b4-98479d990579/?utm_source=claude_desktop",
                    "authors": "Sanidhya Kashyap",
                    "year": 2017
                },
                {
                    "n": 181,
                    "title": "Compact NUMA-aware Locks",
                    "url": "https://consensus.app/papers/details/w:c20dab56-0a56-4fdd-a7e5-1cb92112cb57/?utm_source=claude_desktop",
                    "authors": "Dave Dice and Alex Kogan",
                    "year": 2019
                }
            ]
        }
    ],
    "How did the reordering bugs among 58 real ones show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-51",
            "claim": "Concurrent code that works on x86 can fail on a weaker memory model: in 58 real bugs, 55 percent were instruction-level reorderings that show as stale reads or missed signals",
            "grade": "moderate",
            "boundary": "58 bugs from Linux and open-source systems [61]. Compiler transformations do the same at source level [34]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-52",
            "claim": "Concurrent code that passes its tests on x86 is correct on other architectures",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [61]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How did the tuned counts compare?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-128",
            "claim": "An oversized thread pool lowers throughput: past an optimum, more threads give less work done and higher tail latency",
            "grade": "moderate",
            "boundary": "A Python pool lost 40.2 percent of peak throughput at 2,048 threads against an optimum of 32, with P99 latency 2.0x to 4.8x higher, and a queue-depth autoscaler settled at 254 threads for lower throughput [173]. Tuned thread counts beat maximum threads by up to 16.0 percent geometric-mean runtime over 20 OpenMP applications on five platforms [174]. Oversubscribed inference on a laptop degraded latency [188]. The Python result involves the GIL",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Optimizing Deep Learning Inference on Multi-Core Laptop CPUs with Scheduling and Thread Affinity Strategies",
                    "url": "https://consensus.app/papers/details/w:5d022434-8f58-46f9-b83b-1859a7e246a1/?utm_source=claude_desktop",
                    "authors": "Mohammod Akib Khan and Sahidul Islam",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-137",
            "claim": "A bigger thread pool gives more throughput",
            "grade": "folklore",
            "boundary": "Documented as common by [189], where oversubscription was moderately common in real programs but not well recognized by developers as a performance problem. Contradicted by [173], where throughput fell 40.2 percent at 2,048 threads against an optimum of 32 and a queue-depth autoscaler overscaled, by [174], where tuned thread counts beat maximum threads by up to 16.0 percent, and by [178], where excess threads caused scalability collapse",
            "role": "distractor",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                },
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "How did their single-instruction latencies compare?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-98",
            "claim": "Compare-and-swap and fetch-and-add have comparable latency as single instructions, but inside a concurrent data structure CAS costs more because its retry loop wastes work",
            "grade": "moderate",
            "boundary": "Instruction-level benchmarks on Haswell, Xeon Phi, Ivy Bridge and Bulldozer, where atomics also allowed no instruction-level parallelism [129]. Counter, stack and queue models on 72-core and 14-core Xeons [131]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the Cost of Atomic Operations on Modern Architectures",
                    "url": "https://consensus.app/papers/details/w:2c966180-3ee0-4167-945c-0c2dc6c36562/?utm_source=claude_desktop",
                    "authors": "Hermann Schweizer",
                    "year": 2015
                },
                {
                    "n": 131,
                    "title": "Performance Analysis and Modelling of Concurrent Multi-access Data Structures",
                    "url": "https://consensus.app/papers/details/w:febbf117-b235-49ab-a83b-5bed9baee68e/?utm_source=claude_desktop",
                    "authors": "Adones Rukundo",
                    "year": 2022
                }
            ]
        }
    ],
    "How did they rate transactions against coarse locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-22",
            "claim": "Programmers make far fewer synchronisation errors with transactions than with fine-grained locks, though they rate transactions harder to use than coarse locks",
            "grade": "moderate",
            "boundary": "237 undergraduates: more than 70 percent made errors with fine-grained locks, less than 10 percent with transactions [30]. Six student teams over fifteen weeks [31]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Is transactional programming actually easier?",
                    "url": "https://consensus.app/papers/details/w:4745a140-8b46-4161-8bbb-888d458d1b53/?utm_source=claude_desktop",
                    "authors": "Christopher J. Rossbach",
                    "year": 2010
                },
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "How did those tools do on the injected bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-122",
            "claim": "Existing concurrency bug discovery tools still miss most bugs in a benchmark of injected bugs, so a clean run of one tool says little",
            "grade": "moderate",
            "boundary": "1,500 bugs injected into 15 real C and C++ programs, evaluated with four concurrency tools including TSan and a thread-aware fuzzer, and AFL++ [80]. The abstract states the tools are at an early stage and gives no single detection rate. The bugs are synthetic, modeled on 122 real bugs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "RaceBench: A Triggerable and Observable Concurrency Bug Benchmark",
                    "url": "https://consensus.app/papers/details/w:e4d5633d-e160-4fbc-9cf6-96aa396f20eb/?utm_source=claude_desktop",
                    "authors": "Jiashuo Liang",
                    "year": 2023
                }
            ]
        }
    ],
    "How did virtual threads do on the prime count?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-132",
            "claim": "Java virtual threads help blocking, I/O-bound thread-per-request work, and the evidence for CPU-bound parallel work is mixed: one benchmark matched platform threads and a parallel prime count ran slightly slower",
            "grade": "moderate",
            "boundary": "I/O-bound benchmark: 60.79 percent more throughput and 28.8 percent lower latency, with similar results on CPU-bound work [165]. A Spring Boot portal at 2,000 users: platform threads hit an 81.22 percent error rate from pool exhaustion, virtual threads 0 percent and 3x throughput [167]. A parallel prime count ran slightly slower on virtual threads [166]. A bounded platform pool degraded past its pool size, a preprint [168]. Small single benchmarks, mostly student or practitioner work",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Benchmarking the Performance of Java Virtual Threads in High-Throughput Workloads",
                    "url": "https://consensus.app/papers/details/w:fa0e5b3b-083e-454e-8b90-c1167aad038b/?utm_source=claude_desktop",
                    "authors": "Pandita",
                    "year": 2024
                },
                {
                    "n": 167,
                    "title": "Evaluating the Sustainability and Scalability of Java Virtual Threads and R2DBC in High Concurrency Web Portal Architecture",
                    "url": "https://consensus.app/papers/details/w:85bdb291-55b7-4af8-8b37-b2b1a880ac85/?utm_source=claude_desktop",
                    "authors": "E N Sirisha",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "Comparison of Java Virtual and Non-Virtual Threads in Parallel Programming",
                    "url": "https://consensus.app/papers/details/w:796284b4-7682-4616-beee-c34f355d7486/?utm_source=claude_desktop",
                    "authors": "Zlatko Sirotić",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "Choosing a Concurrency Model for Agentic AI Orchestration in Java: A Benchmarked Comparison of Platform Threads, Virtual Threads, and Reactive Pipelines Under Retry Storms",
                    "url": "https://consensus.app/papers/details/w:296cf247-0306-4520-b4c4-0d59cd5b20d2/?utm_source=claude_desktop",
                    "authors": "Raghavendra Venkateshappa",
                    "year": 2026
                }
            ]
        }
    ],
    "How do lock-free library designers rate that design work?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-21",
            "claim": "Lock-free algorithms are significantly more complex to design correctly than lock-based ones",
            "grade": "moderate",
            "boundary": "Stated by the designers of lock-free libraries, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        }
    ],
    "How does a recent library compare with the fastest manual schemes?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-96",
            "claim": "Automatic reference counting for lock-free code, long argued to be too slow, now matches hazard pointers and in many cases the fastest manual reclamation schemes",
            "grade": "moderate",
            "boundary": "Recent work closed the gap to hazard pointers, and a gap of up to 2x to epoch-based reclamation remained until this C++ library [124]. Benchmarks by the authors of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Turning manual concurrent memory reclamation into automatic reference counting",
                    "url": "https://consensus.app/papers/details/w:6b21a346-b1c4-4579-a5da-47db9762e0df/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2022
                }
            ]
        }
    ],
    "How does a recent reference counting library now compare?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-96",
            "claim": "Automatic reference counting for lock-free code, long argued to be too slow, now matches hazard pointers and in many cases the fastest manual reclamation schemes",
            "grade": "moderate",
            "boundary": "Recent work closed the gap to hazard pointers, and a gap of up to 2x to epoch-based reclamation remained until this C++ library [124]. Benchmarks by the authors of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Turning manual concurrent memory reclamation into automatic reference counting",
                    "url": "https://consensus.app/papers/details/w:6b21a346-b1c4-4579-a5da-47db9762e0df/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2022
                }
            ]
        }
    ],
    "How does Java treat a racy program instead?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-26",
            "claim": "A source-level data race has no defined meaning in C and C++, and every kind of \"benign\" race in the literature can break under legal compiler transformations or on other hardware",
            "grade": "moderate",
            "boundary": "C and C++, with Java's weak racy semantics as the contrast [33]. Demonstrated by construction, not measured across programs [34]",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                },
                {
                    "n": 33,
                    "title": "Data races are evil with no exceptions",
                    "url": "https://consensus.app/papers/details/w:fee90a58-72ff-45e1-ab53-67c2d5440cc4/?utm_source=claude_desktop",
                    "authors": "Sarita V. Adve",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Position paper",
                    "url": "https://consensus.app/papers/details/w:f173b527-3355-4f76-98a4-e0b6df910ca0/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2012
                }
            ]
        }
    ],
    "How easily does transactional memory express that intended order?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-01",
            "claim": "About one third of non-deadlock concurrency bugs are order violations, which locks and transactional memory do not express easily",
            "grade": "moderate",
            "boundary": "105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, published in 2008",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        }
    ],
    "How far had RCU spread in Linux eighteen years later?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-91",
            "claim": "Read-copy-update spread from a specialised technique to most subsystems of the Linux kernel within eighteen years",
            "grade": "moderate",
            "boundary": "RCU entered Linux in 2002 [121]. Widespread use was already documented in Linux 2.6 [122]. Kernel code only, written by the inventors of RCU",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "RCU Usage In the Linux Kernel: Eighteen Years Later",
                    "url": "https://consensus.app/papers/details/w:6071b369-e0c8-4d4f-8dc7-4c92ed556524/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2020
                },
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "How fast did SegFuzz reach known kernel concurrency bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-115",
            "claim": "General coverage-guided fuzzers miss interleaving-dependent bugs, and fuzzers that track thread interleavings find new concurrency bugs faster",
            "grade": "moderate",
            "boundary": "MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint [158]. SegFuzz found 21 new Linux kernel concurrency bugs and known bugs 4.1 times faster [159]. SECT gave an 11.4x speed-up in bug exposure and 8 new kernel bugs [160]. Mostly C and kernel code, measured by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "SegFuzz: Segmentizing Thread Interleaving to Discover Kernel Concurrency Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:67d52c4a-1942-4f00-9590-7bb2776a9736/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "Concurrency Testing in the Linux Kernel via eBPF",
                    "url": "https://consensus.app/papers/details/w:ab9da6ab-199d-495f-8575-28ef4c6c7971/?utm_source=claude_desktop",
                    "authors": "Jiacheng Xu",
                    "year": 2026
                }
            ]
        }
    ],
    "How fast did the checker reproduce known RCU bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-93",
            "claim": "The Linux RCU implementation kept concurrency bugs that survived its torture test suite, and a stateless model checker reproduced reported safety and liveness bugs within seconds",
            "grade": "moderate",
            "boundary": "Tree RCU modelled under sequential consistency and weak memory [123]. The checker also found the real cause of some failures seen in production. One subsystem",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Stateless model checking of the Linux kernel’s read–copy update (RCU)",
                    "url": "https://consensus.app/papers/details/w:b1814820-b1a7-410f-ad45-4a00c1c45389/?utm_source=claude_desktop",
                    "authors": "Michalis Kokologiannakis and Konstantinos Sagonas",
                    "year": 2019
                }
            ]
        }
    ],
    "How large a slowdown can that sharing cause?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-34",
            "claim": "False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected programs",
            "grade": "strong",
            "boundary": "Benchmark and research programs. Mature programs often pad against it already [43]",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                },
                {
                    "n": 44,
                    "title": "Featherlight on-the-fly false-sharing detection",
                    "url": "https://consensus.app/papers/details/w:b4ef61f6-b5a0-48b7-9a40-abf67b9367cc/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                }
            ]
        }
    ],
    "How long did confirmed lock misuses stay hidden on average?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-08",
            "claim": "Concurrency defects stay latent for years and can corrupt data silently before any user sees a symptom",
            "grade": "moderate",
            "boundary": "Confirmed lock misuses had hidden for 7.4 years on average [6], interrupt deadlocks in Linux for 9.9 years [7]. The silent corruption finding is from MySQL [8]",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "A study of the internal and external effects of concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:4e0d340d-242b-4526-a0ec-8b9a71208973/?utm_source=claude_desktop",
                    "authors": "Pedro Fonseca",
                    "year": 2010
                }
            ]
        }
    ],
    "How long did Dirty COW go unnoticed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-109",
            "claim": "Kernel races are a recurring source of exploitable security vulnerabilities, including privilege escalation",
            "grade": "strong",
            "boundary": "101 race-condition CVEs in Linux from 2007 to 2017, and Dirty COW went unnoticed for years [151], a preprint. LR-Miner found 200 harmful races and 10 received CVE IDs [140]. Razzer found 30 new races, 16 patched, with use-after-free writes that can escalate privilege [152]. KERAT bugs received 10 CVE IDs [153]. Kernel code only",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Understanding Concurrency Vulnerabilities in Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:3c19012c-1489-4cb1-af1b-4cf927b58598/?utm_source=claude_desktop",
                    "authors": "Zunchen Huang",
                    "year": 2022
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                },
                {
                    "n": 152,
                    "title": "Razzer: Finding Kernel Race Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:9f1a19c2-f3ab-43b1-83ac-f0d7d6b578e4/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2019
                },
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "How long did locating those concurrency bugs often take?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-57",
            "claim": "Concurrency bugs are a minority of bugs, but they take the longest to reproduce and locate, often several days",
            "grade": "moderate",
            "boundary": "102 programmers reporting a recent bug: 8.8 percent were concurrency bugs, with the longest times to reproduce and locate [74]. 684 Microsoft engineers in 2007, more than 60 percent of whom met concurrency issues monthly [10]",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "What we can learn from how programmers debug their code",
                    "url": "https://consensus.app/papers/details/w:8f56a4df-f670-4e24-bacb-8d00c9c8693a/?utm_source=claude_desktop",
                    "authors": "Thomas Hirsch and Birgit Hofer",
                    "year": 2021
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "How long had those interrupt deadlocks stayed hidden on average?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-08",
            "claim": "Concurrency defects stay latent for years and can corrupt data silently before any user sees a symptom",
            "grade": "moderate",
            "boundary": "Confirmed lock misuses had hidden for 7.4 years on average [6], interrupt deadlocks in Linux for 9.9 years [7]. The silent corruption finding is from MySQL [8]",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "A study of the internal and external effects of concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:4e0d340d-242b-4526-a0ec-8b9a71208973/?utm_source=claude_desktop",
                    "authors": "Pedro Fonseca",
                    "year": 2010
                }
            ]
        }
    ],
    "How long has research on controlled testing existed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-18",
            "claim": "The usual industrial practice for concurrency testing is still to rerun tests or stress the system, despite decades of research on controlled testing",
            "grade": "moderate",
            "boundary": "Stated by tool builders at a university and at Microsoft, with mature Java projects as the example",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "How many accesses did most of 105 real bugs need?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-03",
            "claim": "Almost all concurrency bugs can be triggered by forcing an order among a few memory accesses or scheduling points, so a small interleaving bound exposes most of them",
            "grade": "strong",
            "boundary": "About 92 percent of 105 real bugs needed an order among no more than four memory accesses [1]. Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "How many anti-pattern instances did that scan find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-74",
            "claim": "Anti-patterns in promise and async/await code are pervasive in popular JavaScript projects, and removing them can make the code faster",
            "grade": "moderate",
            "boundary": "2.6K static instances of 8 anti-patterns in 20 popular repositories, executed 24K times, such as redundant await and await inside loops. Most examined instances could be refactored away, and in a few cases the refactoring reduced execution time [103]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "DrAsync: identifying and visualizing anti-patterns in asynchronous JavaScript",
                    "url": "https://consensus.app/papers/details/w:9933cf69-551a-414a-9fd4-a2dd84b26ea8/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte",
                    "year": 2022
                }
            ]
        }
    ],
    "How many applications benefited on the SPARC machine?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-126",
            "claim": "Locks stop many multithreaded applications from scaling: on a 48-thread machine, 8 of 18 benchmark applications could not scale because of locks, and a faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB",
            "grade": "moderate",
            "boundary": "SPLASH-2, Phoenix 2, Memcached and Berkeley DB with TPC-C on AMD Opteron. On a 128-thread SPARC machine only three applications benefited [180]. The other 10 of 18 were not lock-bound on that machine",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Fast and Portable Locking for Multicore Architectures",
                    "url": "https://consensus.app/papers/details/w:bdcb8593-9692-414c-902a-20e348e21d41/?utm_source=claude_desktop",
                    "authors": "Jean-Pierre Lozi",
                    "year": 2016
                }
            ]
        }
    ],
    "How many calls did the minimal counterexamples need?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-118",
            "claim": "Bounded model checking of concurrent libraries finds linearizability bugs that need only a few operations: data structures known to be linearizable under sequential consistency failed under weak memory with minimal counterexamples of 4 to 7 calls",
            "grade": "moderate",
            "boundary": "C and C++ concurrent library benchmarks, plus an unknown bug in libcds, a library with more than 2.5k GitHub stars [161]. Bounded clients of up to 7 to 9 method calls. One tool, one study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RELINCHE: Automatically Checking Linearizability under Relaxed Memory Consistency",
                    "url": "https://consensus.app/papers/details/w:deebbfd5-24a0-48bb-8975-14826f8f9d70/?utm_source=claude_desktop",
                    "authors": "Pavel Golovin",
                    "year": 2025
                }
            ]
        }
    ],
    "How many could not scale because of locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-126",
            "claim": "Locks stop many multithreaded applications from scaling: on a 48-thread machine, 8 of 18 benchmark applications could not scale because of locks, and a faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB",
            "grade": "moderate",
            "boundary": "SPLASH-2, Phoenix 2, Memcached and Berkeley DB with TPC-C on AMD Opteron. On a 128-thread SPARC machine only three applications benefited [180]. The other 10 of 18 were not lock-bound on that machine",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Fast and Portable Locking for Multicore Architectures",
                    "url": "https://consensus.app/papers/details/w:bdcb8593-9692-414c-902a-20e348e21d41/?utm_source=claude_desktop",
                    "authors": "Jean-Pierre Lozi",
                    "year": 2016
                }
            ]
        }
    ],
    "How many CVE IDs, public vulnerability records, did they receive?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-67",
            "claim": "Lock misuse is a security problem as well as a correctness one: misplaced or missing locks cause denial of service and memory corruption and receive CVE IDs",
            "grade": "moderate",
            "boundary": "203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, with 16 CVE IDs assigned [6]. 76 previously unknown interrupt-based deadlocks in the Linux kernel, 53 confirmed, 46 fixed and 2 CVE IDs [7]. C systems code",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                }
            ]
        }
    ],
    "How many did developers confirm at once?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-29",
            "claim": "Developers often misjudge reported data races and find them hard to fix: of 75 harmful races, 10 were confirmed at once and 34 more only after explanation, and many confirmed races stayed unfixed",
            "grade": "moderate",
            "boundary": "Eight applications and four kernel file systems [36]. Fixing races without new bugs is time-consuming [37]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context-Sensitive and Directional Concurrency Fuzzing for Data-Race Detection",
                    "url": "https://consensus.app/papers/details/w:84134509-7b29-4de5-be58-b1b522cac1b6/?utm_source=claude_desktop",
                    "authors": "Zu-Ming Jiang",
                    "year": 2022
                },
                {
                    "n": 37,
                    "title": "Automated Classification of Data Races Under Both Strong and Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:74c77148-c09b-4a15-9351-a4bc324ef18c/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2015
                }
            ]
        }
    ],
    "How many examined instances could be refactored away?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-74",
            "claim": "Anti-patterns in promise and async/await code are pervasive in popular JavaScript projects, and removing them can make the code faster",
            "grade": "moderate",
            "boundary": "2.6K static instances of 8 anti-patterns in 20 popular repositories, executed 24K times, such as redundant await and await inside loops. Most examined instances could be refactored away, and in a few cases the refactoring reduced execution time [103]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "DrAsync: identifying and visualizing anti-patterns in asynchronous JavaScript",
                    "url": "https://consensus.app/papers/details/w:9933cf69-551a-414a-9fd4-a2dd84b26ea8/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte",
                    "year": 2022
                }
            ]
        }
    ],
    "How many existing tests failed under specific interleavings?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-113",
            "claim": "Controlled scheduling can turn flaky test failures that developers could not reproduce into reproducible bugs: one platform found 18 bugs in mature Java projects that made 371 existing tests fail under specific interleavings",
            "grade": "moderate",
            "boundary": "Kafka, Lucene and Guava, 2,664 tests. 16 of the 18 bugs were confirmed and 12 fixed. Some of the failing tests had shown up before as flaky failures with no known root cause [22]. One tool, one study. This row is a new finding from it, not a repeat of concurrency-16. Flaky tests as a category stay with software_testing",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "How many false positives per app did the static detector report?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-79",
            "claim": "Dynamic race detectors miss most event-based races in Android apps, because they see only the events that a run triggers",
            "grade": "moderate",
            "boundary": "Across 20 Android apps, a static detector found an average of 29.5 true races with 3.5 false positives per app, where the dynamic detector found 4, missing 25.5 races per app [93]. One study by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "How many flagged issues did developers fix in its first year?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-103",
            "claim": "Static race detection is practical on large industrial codebases and finds many real races that developers fix",
            "grade": "strong",
            "boundary": "RacerD flagged more than 2,500 issues that Facebook developers fixed before production in its first year [138]. Tens to hundreds of previously unknown bugs with few false alarms in Java programs [136]. New races in every codebase evaluated, more than 40 confirmed or fixed, including Linux, Redis and Firefox Android [139]. RacerD favours high-confidence reports over proving absence",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "RacerD: compositional static race detection",
                    "url": "https://consensus.app/papers/details/w:6184611d-2dae-4635-a614-9d81f5c63688/?utm_source=claude_desktop",
                    "authors": "Sam Blackshear",
                    "year": 2018
                },
                {
                    "n": 136,
                    "title": "Effective static race detection for Java",
                    "url": "https://consensus.app/papers/details/w:fba5805e-3082-4e34-8846-400c879768b2/?utm_source=claude_desktop",
                    "authors": "Mayur Naik",
                    "year": 2006
                },
                {
                    "n": 139,
                    "title": "When threads meet events: efficient and precise static race detection with origins",
                    "url": "https://consensus.app/papers/details/w:2ab60956-00c8-4e11-8572-a7cd7263130c/?utm_source=claude_desktop",
                    "authors": "Bozhen Liu",
                    "year": 2021
                }
            ]
        }
    ],
    "How many Go data races did it find in six months?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-11",
            "claim": "Go programs remain prone to data races on shared memory: a race detector at one company found more than 2,000 races in six months",
            "grade": "moderate",
            "boundary": "46 million lines of Go and 2,100 services at one company [15]. 72 percent of 90 bugs in three open-source Go applications used shared memory [16]",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                },
                {
                    "n": 16,
                    "title": "Um estudo sobre bugs de concorrência em aplicações Go open-source",
                    "url": "https://consensus.app/papers/details/w:558f967e-3b48-415b-a0ee-d810547a6f34/?utm_source=claude_desktop",
                    "authors": "Alonso L. Fritz",
                    "year": 2024
                }
            ]
        }
    ],
    "How many kinds can compilers or hardware break?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-26",
            "claim": "A source-level data race has no defined meaning in C and C++, and every kind of \"benign\" race in the literature can break under legal compiler transformations or on other hardware",
            "grade": "moderate",
            "boundary": "C and C++, with Java's weak racy semantics as the contrast [33]. Demonstrated by construction, not measured across programs [34]",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                },
                {
                    "n": 33,
                    "title": "Data races are evil with no exceptions",
                    "url": "https://consensus.app/papers/details/w:fee90a58-72ff-45e1-ab53-67c2d5440cc4/?utm_source=claude_desktop",
                    "authors": "Sarita V. Adve",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Position paper",
                    "url": "https://consensus.app/papers/details/w:f173b527-3355-4f76-98a4-e0b6df910ca0/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2012
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-27",
            "claim": "Some data races are benign and safe to leave in the code",
            "grade": "folklore",
            "boundary": "The belief is documented in [34], and developers leave such races in place in [36]. Searched for and contradicted by [34] and [33]",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many leaks did one industrial Go monorepo hold?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-12",
            "claim": "Goroutine leaks from blocked channel operations are common in large Go codebases, and fixing them can recover memory and speed",
            "grade": "moderate",
            "boundary": "One industrial monorepo of about 75 million lines. Fixed leaks gave up to 34 percent speedup and 9.2x less memory in some services",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        }
    ],
    "How many linked the model to the code automatically?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-120",
            "claim": "In industrial use, TLA+ model checking is applied mostly at early design and in debugging, and practitioners report that it finds subtle bugs such as race conditions and deadlocks, but a steep learning curve hinders adoption",
            "grade": "moderate",
            "boundary": "16 industrial papers over a decade: early design in 81 percent, debugging in 44 percent, implementation in 38 percent. Only 3 papers (19 percent) linked the model to the code automatically [157]. Self-reported benefits, not measured against a control",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "A Systematic Literature Review on a Decade of Industrial TLA+ Practice",
                    "url": "https://consensus.app/papers/details/w:b43c4e9e-4db0-4804-b13e-2f040a89e216/?utm_source=claude_desktop",
                    "authors": "Roman Bögli",
                    "year": 2024
                }
            ]
        }
    ],
    "How many Linux race CVEs appeared from 2007 to 2017?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-109",
            "claim": "Kernel races are a recurring source of exploitable security vulnerabilities, including privilege escalation",
            "grade": "strong",
            "boundary": "101 race-condition CVEs in Linux from 2007 to 2017, and Dirty COW went unnoticed for years [151], a preprint. LR-Miner found 200 harmful races and 10 received CVE IDs [140]. Razzer found 30 new races, 16 patched, with use-after-free writes that can escalate privilege [152]. KERAT bugs received 10 CVE IDs [153]. Kernel code only",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Understanding Concurrency Vulnerabilities in Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:3c19012c-1489-4cb1-af1b-4cf927b58598/?utm_source=claude_desktop",
                    "authors": "Zunchen Huang",
                    "year": 2022
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                },
                {
                    "n": 152,
                    "title": "Razzer: Finding Kernel Race Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:9f1a19c2-f3ab-43b1-83ac-f0d7d6b578e4/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2019
                },
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "How many locks did the lock teams use?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-23",
            "claim": "Code with many fine-grained locks is harder for experts to understand than transactional code that does the same job",
            "grade": "moderate",
            "boundary": "Code inspections of six student teams' search engines, where lock teams used up to thousands of locks",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "How many made synchronization errors with transactions?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-22",
            "claim": "Programmers make far fewer synchronisation errors with transactions than with fine-grained locks, though they rate transactions harder to use than coarse locks",
            "grade": "moderate",
            "boundary": "237 undergraduates: more than 70 percent made errors with fine-grained locks, less than 10 percent with transactions [30]. Six student teams over fifteen weeks [31]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Is transactional programming actually easier?",
                    "url": "https://consensus.app/papers/details/w:4745a140-8b46-4161-8bbb-888d458d1b53/?utm_source=claude_desktop",
                    "authors": "Christopher J. Rossbach",
                    "year": 2010
                },
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "How many more did developers confirm only after an explanation?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-29",
            "claim": "Developers often misjudge reported data races and find them hard to fix: of 75 harmful races, 10 were confirmed at once and 34 more only after explanation, and many confirmed races stayed unfixed",
            "grade": "moderate",
            "boundary": "Eight applications and four kernel file systems [36]. Fixing races without new bugs is time-consuming [37]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context-Sensitive and Directional Concurrency Fuzzing for Data-Race Detection",
                    "url": "https://consensus.app/papers/details/w:84134509-7b29-4de5-be58-b1b522cac1b6/?utm_source=claude_desktop",
                    "authors": "Zu-Ming Jiang",
                    "year": 2022
                },
                {
                    "n": 37,
                    "title": "Automated Classification of Data Races Under Both Strong and Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:74c77148-c09b-4a15-9351-a4bc324ef18c/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2015
                }
            ]
        }
    ],
    "How many new channel bugs did two tools find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-10",
            "claim": "Message passing does not remove concurrency bugs: in large Go systems more than half of the studied concurrency bugs are specific to Go, and channel misuse causes many blocking bugs",
            "grade": "strong",
            "boundary": "171 bugs in Docker, Kubernetes, gRPC and three more [11]. 149 and 184 new channel bugs found by two tools [12][13]. 857 goroutine leaks in one industrial monorepo [14]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Understanding Real-World Concurrency Bugs in Go",
                    "url": "https://consensus.app/papers/details/w:1e4e9e69-d47c-48e8-ba19-81af40a20464/?utm_source=claude_desktop",
                    "authors": "Tengfei Tu",
                    "year": 2019
                },
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 13,
                    "title": "Who goes first? detecting go concurrency bugs via message reordering",
                    "url": "https://consensus.app/papers/details/w:d44922cd-8282-4298-a3e9-1a2402b210d3/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2022
                },
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-85",
            "claim": "Passing messages over channels instead of sharing memory with locks prevents blocking bugs and deadlocks",
            "grade": "folklore",
            "boundary": "Documented as common by [12], where Go recommends channels as a less error-prone means of thread communication, and by [108], where avoiding errors with channels is a central reason for Go's popularity. Contradicted by [12], where misuse of channels caused 149 unknown blocking bugs in 21 Go applications, and by [108], where 104 more blocking errors were found in 6 programs",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "How many new concurrency vulnerabilities did MUZZ find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-115",
            "claim": "General coverage-guided fuzzers miss interleaving-dependent bugs, and fuzzers that track thread interleavings find new concurrency bugs faster",
            "grade": "moderate",
            "boundary": "MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint [158]. SegFuzz found 21 new Linux kernel concurrency bugs and known bugs 4.1 times faster [159]. SECT gave an 11.4x speed-up in bug exposure and 8 new kernel bugs [160]. Mostly C and kernel code, measured by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "SegFuzz: Segmentizing Thread Interleaving to Discover Kernel Concurrency Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:67d52c4a-1942-4f00-9590-7bb2776a9736/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "Concurrency Testing in the Linux Kernel via eBPF",
                    "url": "https://consensus.app/papers/details/w:ab9da6ab-199d-495f-8575-28ef4c6c7971/?utm_source=claude_desktop",
                    "authors": "Jiacheng Xu",
                    "year": 2026
                }
            ]
        }
    ],
    "How many new deadlocks did that analysis find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-64",
            "claim": "Deadlocks are not only lock-order cycles: deadlocks that involve condition variables occur in real programs, and detectors that model only locks miss them",
            "grade": "moderate",
            "boundary": "A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real-world multithreaded Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones [95]. One study, Java",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An effective dynamic analysis for detecting generalized deadlocks",
                    "url": "https://consensus.app/papers/details/w:e045cf40-23c8-4a67-ae60-a5330e004247/?utm_source=claude_desktop",
                    "authors": "Pallavi Joshi",
                    "year": 2010
                }
            ]
        }
    ],
    "How many of 20 widely used web pages showed AJAX races?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-107",
            "claim": "Event races are common in real JavaScript web applications and cause uncaught exceptions and broken functionality",
            "grade": "strong",
            "boundary": "AJAX races in 12 of 20 widely used pages, 65 of 152 generated tests revealed them [144]. 1,085 initialization races on 100 websites, 111 of 218 inspected led to uncaught exceptions and at least 47 broke functionality [145]. Many harmful races on public sites [146]",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                },
                {
                    "n": 145,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 146,
                    "title": "Effective race detection for event-driven programs",
                    "url": "https://consensus.app/papers/details/w:0b2f338a-6792-4df7-bb01-c9279266a5a8/?utm_source=claude_desktop",
                    "authors": "Veselin Raychev",
                    "year": 2013
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-42",
            "claim": "A single-threaded event loop cannot have race conditions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [17], where two thirds of the studied Node.js concurrency bugs were atomicity violations",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of 29 frameworks held such defects?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-41",
            "claim": "Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock",
            "grade": "moderate",
            "boundary": "1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51]",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "A study and toolkit for asynchronous programming in c#",
                    "url": "https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2014
                },
                {
                    "n": 51,
                    "title": "Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks",
                    "url": "https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop",
                    "authors": "Abhinav Tarigoppula",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of its 351 real bugs were harmful?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-110",
            "claim": "Kernel races are the most common root cause of time-of-check to time-of-use bugs in the kernel, and these bugs are atomicity violations on check-then-use operations",
            "grade": "moderate",
            "boundary": "A study of Linux kernel patches, then a static tool that found 351 real bugs in Linux 6.8 and FreeBSD 14.1, 287 harmful and 65 confirmed [153]. Kernel code only. Concurrency-36 covers check-then-act in Java collections",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the 144 occurred in conventional GIL builds?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-106",
            "claim": "Python code protected only by the global interpreter lock still holds data races, and some of them hid for more than ten years",
            "grade": "moderate",
            "boundary": "A dynamic detector found 29 races in the CPython 3.10 standard library test suite, two undetected for over 10 years [141]. A static analysis found 144 bugs in CPython releases, 34 of them present in conventional GIL builds, a preprint [142]. Removing the GIL makes such races much more likely to show [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-112",
            "claim": "The global interpreter lock makes Python code thread-safe, so Python threads need no synchronisation",
            "grade": "folklore",
            "boundary": "Documented as common by [143], which states that the GIL makes Python naturally thread safe, and by [141], which says developers overlook synchronisation because of the GIL. Contradicted by [141], where 29 races existed in the CPython standard library test suite, and by [142], where 34 of 144 bugs occurred in conventional GIL builds",
            "role": "distractor",
            "sources": [
                {
                    "n": 143,
                    "title": "Multithreaded parallel Python through OpenMP support in Numba",
                    "url": "https://consensus.app/papers/details/w:060d00b2-98a8-4dce-96ac-dd5818fa8eba/?utm_source=claude_desktop",
                    "authors": "Todd A. Anderson and Tim Mattson",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the 18 bugs did developers fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-113",
            "claim": "Controlled scheduling can turn flaky test failures that developers could not reproduce into reproducible bugs: one platform found 18 bugs in mature Java projects that made 371 existing tests fail under specific interleavings",
            "grade": "moderate",
            "boundary": "Kafka, Lucene and Guava, 2,664 tests. 16 of the 18 bugs were confirmed and 12 fixed. Some of the failing tests had shown up before as flaky failures with no known root cause [22]. One tool, one study. This row is a new finding from it, not a repeat of concurrency-16. Flaky tests as a category stay with software_testing",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of the 24 did the better tool find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-82",
            "claim": "Channel-related blocking bugs in Go outrun the static tools built to find them, so each tool catches only part of them",
            "grade": "moderate",
            "boundary": "GCatch found 149 unknown channel blocking bugs in 21 Go applications [12]. A second tool found 104 blocking errors that GCatch missed in 6 large Go programs, and on 24 benchmark kernels of real channel bugs it found 12 while GCatch found 10 [108]",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "How many of the known bugs there did it find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-83",
            "claim": "Go programs also block on shared-memory primitives such as mutexes and wait groups, not only on channels",
            "grade": "moderate",
            "boundary": "A static analyzer found 17 blocking concurrency bugs related to shared-memory synchronization in 21 large real-world Go projects, and all such bugs in 8 benchmark programs [107]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "GoPV: Detecting Blocking Concurrency Bugs Related to Shared-Memory Synchronization in Go",
                    "url": "https://consensus.app/papers/details/w:37d8e5e8-fdaf-44d1-85d7-76c97e023703/?utm_source=claude_desktop",
                    "authors": "Wei Song",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of them failed to remove the cause?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-39",
            "claim": "Learners can name the cause of a concurrency issue, but about half fail to remove it: they tie locks to code rather than to data, and make critical sections too short",
            "grade": "moderate",
            "boundary": "216 exam answers in two university courses [38]. Student teams [49]",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "A Student's View of Concurrency - A Study of Common Mistakes in Introductory Courses on Concurrency",
                    "url": "https://consensus.app/papers/details/w:66175c04-ac93-46e9-a100-9bead0710ae2/?utm_source=claude_desktop",
                    "authors": "Filip Strömbäck",
                    "year": 2019
                },
                {
                    "n": 49,
                    "title": "Does Transactional Memory Keep Its Promises? Results from an Empirical Study",
                    "url": "https://consensus.app/papers/details/w:ef9f5de2-4bc3-4ab4-aa83-f7fdc0aa8dcb/?utm_source=claude_desktop",
                    "authors": "Pankratius"
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-30",
            "claim": "Adding a lock, or more locks, fixes a race condition",
            "grade": "folklore",
            "boundary": "The default remedy. Searched for and contradicted by [1], where most non-deadlock bugs were not fixed with locks, and by [38], where only 44 percent of learners synchronised the code correctly with locks",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of those 200 races received CVE IDs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-109",
            "claim": "Kernel races are a recurring source of exploitable security vulnerabilities, including privilege escalation",
            "grade": "strong",
            "boundary": "101 race-condition CVEs in Linux from 2007 to 2017, and Dirty COW went unnoticed for years [151], a preprint. LR-Miner found 200 harmful races and 10 received CVE IDs [140]. Razzer found 30 new races, 16 patched, with use-after-free writes that can escalate privilege [152]. KERAT bugs received 10 CVE IDs [153]. Kernel code only",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Understanding Concurrency Vulnerabilities in Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:3c19012c-1489-4cb1-af1b-4cf927b58598/?utm_source=claude_desktop",
                    "authors": "Zunchen Huang",
                    "year": 2022
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                },
                {
                    "n": 152,
                    "title": "Razzer: Finding Kernel Race Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:9f1a19c2-f3ab-43b1-83ac-f0d7d6b578e4/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2019
                },
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those 224 patches did developers accept?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-31",
            "claim": "Data races keep arriving in a large codebase, and a tool that pairs program analysis with a language model produced accepted fixes for about half of them",
            "grade": "moderate",
            "boundary": "404 races at one company over 18 months: patches for 224, of which 193 were accepted",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "DR.FIX: Automatically Fixing Data Races at Industry Scale",
                    "url": "https://consensus.app/papers/details/w:70d2cee6-2cec-4021-9c49-4cf2da97cd41/?utm_source=claude_desktop",
                    "authors": "Farnaz Behrang",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of those 33 deep deadlocks were new?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-66",
            "claim": "Some real deadlocks appear only deep into an execution, beyond what short test runs reach",
            "grade": "moderate",
            "boundary": "In 4.5 million lines of Java, 33 of the real deadlocks found happened after more than one million computation steps, and 27 of those were new [97]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                }
            ]
        }
    ],
    "How many of those 50 did developers confirm?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-55",
            "claim": "Tasks that block while they wait for other tasks in a bounded thread pool can deadlock the pool, and executor misuse is a defect class of its own",
            "grade": "moderate",
            "boundary": "A real-time task model [68] and a bounded-buffer example [69] show the deadlock. A static analyzer found 50 new executor misuses in open-source Java systems, 24 confirmed [70]",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Analyzing Parallel Real-Time Tasks Implemented with Thread Pools",
                    "url": "https://consensus.app/papers/details/w:58fb669f-8523-4173-ad3a-cda3cfad13df/?utm_source=claude_desktop",
                    "authors": "Daniel Casini",
                    "year": 2019
                },
                {
                    "n": 69,
                    "title": "Synchronization in a Thread-Pool Model and its Application in Parallel Computing.",
                    "url": "https://consensus.app/papers/details/w:bdffaad2-40c6-465e-88c8-315683024997/?utm_source=claude_desktop",
                    "authors": "Masaaki Mizuno",
                    "year": 2003
                },
                {
                    "n": 70,
                    "title": "From Thread to Pool: Modeling and Static Detection of Thread Pool Misuses in Java Programs",
                    "url": "https://consensus.app/papers/details/w:34b5d2f6-fae6-472b-b523-cd785cbb20a6/?utm_source=claude_desktop",
                    "authors": "Baoquan Cui",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those bugs did developers confirm?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-110",
            "claim": "Kernel races are the most common root cause of time-of-check to time-of-use bugs in the kernel, and these bugs are atomicity violations on check-then-use operations",
            "grade": "moderate",
            "boundary": "A study of Linux kernel patches, then a static tool that found 351 real bugs in Linux 6.8 and FreeBSD 14.1, 287 harmful and 65 confirmed [153]. Kernel code only. Concurrency-36 covers check-then-act in Java collections",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those deadlocks did the maintainers fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-67",
            "claim": "Lock misuse is a security problem as well as a correctness one: misplaced or missing locks cause denial of service and memory corruption and receive CVE IDs",
            "grade": "moderate",
            "boundary": "203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, with 16 CVE IDs assigned [6]. 76 previously unknown interrupt-based deadlocks in the Linux kernel, 53 confirmed, 46 fixed and 2 CVE IDs [7]. C systems code",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of those deadlocks received CVE IDs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-67",
            "claim": "Lock misuse is a security problem as well as a correctness one: misplaced or missing locks cause denial of service and memory corruption and receive CVE IDs",
            "grade": "moderate",
            "boundary": "203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, with 16 CVE IDs assigned [6]. 76 previously unknown interrupt-based deadlocks in the Linux kernel, 53 confirmed, 46 fixed and 2 CVE IDs [7]. C systems code",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of those did developers confirm as bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-36",
            "claim": "Thread-safe collections are commonly misused through check-then-act compositions that are not atomic",
            "grade": "moderate",
            "boundary": "282 buggy instances in 28 open-source Java projects, 60 confirmed by developers",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "CHECK-THEN-ACT Misuse of Java Concurrent Collections",
                    "url": "https://consensus.app/papers/details/w:4e6e0ba8-bee2-462e-9a90-d8ae7dc17a95/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Forrest Lin and Danny Dig",
                    "year": 2013
                }
            ]
        }
    ],
    "How many of those event races were harmful?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-108",
            "claim": "Most event races that a detector reports in client-side JavaScript are benign, so a raw race count overstates the harm",
            "grade": "moderate",
            "boundary": "19 harmful against 621 benign races on 26 sites, where harmful means it affects persistent browser or server state [147]. Most races reported by earlier browser-based tools were harmless [148]. The definition of harm decides the ratio, as in concurrency-28",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Detecting JavaScript races that matter",
                    "url": "https://consensus.app/papers/details/w:073d87ee-ce59-4be0-b07b-8e10abea90d3/?utm_source=claude_desktop",
                    "authors": "Erdal Mutlu",
                    "year": 2015
                },
                {
                    "n": 148,
                    "title": "NodeRacer: Event Race Detection for Node.js Applications",
                    "url": "https://consensus.app/papers/details/w:a2408519-7465-4cc1-b03f-1389f18ed03a/?utm_source=claude_desktop",
                    "authors": "André Takeshi Endo and Anders Møller",
                    "year": 2020
                }
            ]
        }
    ],
    "How many of those generated tests revealed a race?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-107",
            "claim": "Event races are common in real JavaScript web applications and cause uncaught exceptions and broken functionality",
            "grade": "strong",
            "boundary": "AJAX races in 12 of 20 widely used pages, 65 of 152 generated tests revealed them [144]. 1,085 initialization races on 100 websites, 111 of 218 inspected led to uncaught exceptions and at least 47 broke functionality [145]. Many harmful races on public sites [146]",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                },
                {
                    "n": 145,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 146,
                    "title": "Effective race detection for event-driven programs",
                    "url": "https://consensus.app/papers/details/w:0b2f338a-6792-4df7-bb01-c9279266a5a8/?utm_source=claude_desktop",
                    "authors": "Veselin Raychev",
                    "year": 2013
                }
            ]
        }
    ],
    "How many of those locks harmed some applications?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-60",
            "claim": "No single mutex algorithm is best for real applications, and every optimized lock harms some of them",
            "grade": "moderate",
            "boundary": "19 lock algorithms on 36 realistic applications: no lock was best for more than 50 percent of workloads, and every lock was harmful for several applications [82]. A follow-up with 28 locks on 40 applications and four multicore machines found that no lock is systematically the best and that choosing one is difficult [84]. Same research group. Throughput, energy and tail latency on NUMA multicore machines",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Multicore Locks: The Case Is Not Closed Yet",
                    "url": "https://consensus.app/papers/details/w:56ee5c08-6cc3-48a0-b9e3-c88e92b5aa4a/?utm_source=claude_desktop",
                    "authors": "Hugo Guiroux",
                    "year": 2016
                },
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "How many of those races were harmful?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-108",
            "claim": "Most event races that a detector reports in client-side JavaScript are benign, so a raw race count overstates the harm",
            "grade": "moderate",
            "boundary": "19 harmful against 621 benign races on 26 sites, where harmful means it affects persistent browser or server state [147]. Most races reported by earlier browser-based tools were harmless [148]. The definition of harm decides the ratio, as in concurrency-28",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Detecting JavaScript races that matter",
                    "url": "https://consensus.app/papers/details/w:073d87ee-ce59-4be0-b07b-8e10abea90d3/?utm_source=claude_desktop",
                    "authors": "Erdal Mutlu",
                    "year": 2015
                },
                {
                    "n": 148,
                    "title": "NodeRacer: Event Race Detection for Node.js Applications",
                    "url": "https://consensus.app/papers/details/w:a2408519-7465-4cc1-b03f-1389f18ed03a/?utm_source=claude_desktop",
                    "authors": "André Takeshi Endo and Anders Møller",
                    "year": 2020
                }
            ]
        }
    ],
    "How many of those reports were false alarms?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-103",
            "claim": "Static race detection is practical on large industrial codebases and finds many real races that developers fix",
            "grade": "strong",
            "boundary": "RacerD flagged more than 2,500 issues that Facebook developers fixed before production in its first year [138]. Tens to hundreds of previously unknown bugs with few false alarms in Java programs [136]. New races in every codebase evaluated, more than 40 confirmed or fixed, including Linux, Redis and Firefox Android [139]. RacerD favours high-confidence reports over proving absence",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "RacerD: compositional static race detection",
                    "url": "https://consensus.app/papers/details/w:6184611d-2dae-4635-a614-9d81f5c63688/?utm_source=claude_desktop",
                    "authors": "Sam Blackshear",
                    "year": 2018
                },
                {
                    "n": 136,
                    "title": "Effective static race detection for Java",
                    "url": "https://consensus.app/papers/details/w:fba5805e-3082-4e34-8846-400c879768b2/?utm_source=claude_desktop",
                    "authors": "Mayur Naik",
                    "year": 2006
                },
                {
                    "n": 139,
                    "title": "When threads meet events: efficient and precise static race detection with origins",
                    "url": "https://consensus.app/papers/details/w:2ab60956-00c8-4e11-8572-a7cd7263130c/?utm_source=claude_desktop",
                    "authors": "Bozhen Liu",
                    "year": 2021
                }
            ]
        }
    ],
    "How many previously unknown interrupt deadlocks did it find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-67",
            "claim": "Lock misuse is a security problem as well as a correctness one: misplaced or missing locks cause denial of service and memory corruption and receive CVE IDs",
            "grade": "moderate",
            "boundary": "203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, with 16 CVE IDs assigned [6]. 76 previously unknown interrupt-based deadlocks in the Linux kernel, 53 confirmed, 46 fixed and 2 CVE IDs [7]. C systems code",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                }
            ]
        }
    ],
    "How many races got an accepted fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-31",
            "claim": "Data races keep arriving in a large codebase, and a tool that pairs program analysis with a language model produced accepted fixes for about half of them",
            "grade": "moderate",
            "boundary": "404 races at one company over 18 months: patches for 224, of which 193 were accepted",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "DR.FIX: Automatically Fixing Data Races at Industry Scale",
                    "url": "https://consensus.app/papers/details/w:70d2cee6-2cec-4021-9c49-4cf2da97cd41/?utm_source=claude_desktop",
                    "authors": "Farnaz Behrang",
                    "year": 2025
                }
            ]
        }
    ],
    "How many runtimes agreed on every design decision?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-77",
            "claim": "Code that looks the same under async/await in different languages can run in a different order, because languages disagree on when an async call starts and what happens on cancellation",
            "grade": "moderate",
            "boundary": "Seven runtimes compared: C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. No two agree on all design decisions that affect the presence and ordering of execution, and the same pseudocode printed different outputs across them [99]. Demonstrated by construction, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        }
    ],
    "How many students made errors with the fine-grained locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-22",
            "claim": "Programmers make far fewer synchronisation errors with transactions than with fine-grained locks, though they rate transactions harder to use than coarse locks",
            "grade": "moderate",
            "boundary": "237 undergraduates: more than 70 percent made errors with fine-grained locks, less than 10 percent with transactions [30]. Six student teams over fifteen weeks [31]",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Is transactional programming actually easier?",
                    "url": "https://consensus.app/papers/details/w:4745a140-8b46-4161-8bbb-888d458d1b53/?utm_source=claude_desktop",
                    "authors": "Christopher J. Rossbach",
                    "year": 2010
                },
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "How many such buggy uses did 28 Java projects hold?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-36",
            "claim": "Thread-safe collections are commonly misused through check-then-act compositions that are not atomic",
            "grade": "moderate",
            "boundary": "282 buggy instances in 28 open-source Java projects, 60 confirmed by developers",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "CHECK-THEN-ACT Misuse of Java Concurrent Collections",
                    "url": "https://consensus.app/papers/details/w:4e6e0ba8-bee2-462e-9a90-d8ae7dc17a95/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Forrest Lin and Danny Dig",
                    "year": 2013
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-37",
            "claim": "Using a thread-safe class makes the calling code thread-safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [46], where composed calls on concurrent collections broke atomicity, and by [47], where a standard concurrent collection itself had a bug",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many such shared-memory blocking bugs did it find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-83",
            "claim": "Go programs also block on shared-memory primitives such as mutexes and wait groups, not only on channels",
            "grade": "moderate",
            "boundary": "A static analyzer found 17 blocking concurrency bugs related to shared-memory synchronization in 21 large real-world Go projects, and all such bugs in 8 benchmark programs [107]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "GoPV: Detecting Blocking Concurrency Bugs Related to Shared-Memory Synchronization in Go",
                    "url": "https://consensus.app/papers/details/w:37d8e5e8-fdaf-44d1-85d7-76c97e023703/?utm_source=claude_desktop",
                    "authors": "Wei Song",
                    "year": 2025
                }
            ]
        }
    ],
    "How many thread-safety violations did it find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-105",
            "claim": "Calling thread-unsafe library methods from concurrent code is a common defect: one detector found more than 1,000 thread-safety violations across thousands of projects at one company",
            "grade": "moderate",
            "boundary": "Microsoft, during testing, mostly within one test run [149]. The prevalence of such errors on .NET Dictionary and List is restated by the Coyote tool team [150]",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Efficient scalable thread-safety-violation detection: finding thousands of concurrency bugs during testing",
                    "url": "https://consensus.app/papers/details/w:555fd625-f7a5-46b2-96e6-03847c8e1624/?utm_source=claude_desktop",
                    "authors": "Guangpu Li",
                    "year": 2019
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "How many threads do its fuzzing drivers run?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-116",
            "claim": "Mainstream fuzzing barely exercises concurrency: the drivers on Google's OSS-Fuzz platform all run single-threaded, and only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords",
            "grade": "moderate",
            "boundary": "Keyword match on the MITRE CVE database, so the count is a rough floor, not a classification. Reported in a preprint [158]",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                }
            ]
        }
    ],
    "How many threads do such tests usually need?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-119",
            "claim": "Small litmus tests of about two threads are enough to expose concurrency bugs in compilers, while running the compiled code on hardware may show such a bug only once in thousands of runs",
            "grade": "moderate",
            "boundary": "C and C++ compilers against Arm and other models, a tool deployed in industry regression testing [133]. The small-scope claim is the authors' working hypothesis, backed by a decade of litmus-test results that they cite",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                }
            ]
        }
    ],
    "How many threads waited on one lock instance?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-61",
            "claim": "Lock contention in real applications can be extreme, with most threads of a program waiting behind one or two global locks",
            "grade": "moderate",
            "boundary": "In seven lock-sensitive applications, including MySQL and Kyoto Cabinet, more than 40 threads waited for the same lock instance on a 64-core machine. In one key-value cache, on average 80 percent of the threads waited behind a global hash-table lock or the allocator lock [84]. One study, server and benchmark applications",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "How many true event races per app did it miss?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-79",
            "claim": "Dynamic race detectors miss most event-based races in Android apps, because they see only the events that a run triggers",
            "grade": "moderate",
            "boundary": "Across 20 Android apps, a static detector found an average of 29.5 true races with 3.5 false positives per app, where the dynamic detector found 4, missing 25.5 races per app [93]. One study by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "How many true races did it find per app?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-78",
            "claim": "An event loop on one main thread does not prevent races in mobile apps: event-based races are the main source of concurrency errors in Android apps",
            "grade": "moderate",
            "boundary": "Data races were prevalent in 15 Android apps, including Facebook, Twitter and K-9 Mail [92]. Event-based races are named the main source of Android concurrency errors, and a static tool found an average of 29.5 true races per app in 20 apps [93]",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Race detection for Android applications",
                    "url": "https://consensus.app/papers/details/w:3aafb51a-a26d-427e-b3c7-f65119bff93b/?utm_source=claude_desktop",
                    "authors": "Pallavi Maiya",
                    "year": 2014
                },
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "How much better was operator-based selection?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-123",
            "claim": "Mutation operators for concurrency are independent of sequential ones, so a test suite that kills the sequential mutants is not shown to catch concurrency faults",
            "grade": "moderate",
            "boundary": "One study of selective mutation for concurrent code [164]. It also found that operator-based selection is only slightly better than random selection of mutants. General mutation testing practice stays with software_testing",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Selective mutation testing for concurrent code",
                    "url": "https://consensus.app/papers/details/w:6912ec9e-ca7b-4501-8c54-f525c85e4de4/?utm_source=claude_desktop",
                    "authors": "Milos Gligoric",
                    "year": 2013
                }
            ]
        }
    ],
    "How much did core choice change atomic latency?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-99",
            "claim": "The cost of an atomic operation depends on where its cache line sits: core choice and cache-line state changed latency by about 1.5x and 1.3x on average, and tuning them raised throughput by 1.1x to 7.2x",
            "grade": "moderate",
            "boundary": "x86-64 processors from K10 to Westmere-EP, one benchmark [128]. Load was the cheapest operation and successful CAS and store the most expensive",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Evaluating the performance of atomic operations on modern multicore systems",
                    "url": "https://consensus.app/papers/details/w:0438634c-9adc-47c9-a02d-6d2623f2fc64/?utm_source=claude_desktop",
                    "authors": "Evgeniy A. Goncharenko",
                    "year": 2019
                }
            ]
        }
    ],
    "How much faster did it reach known kernel bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-115",
            "claim": "General coverage-guided fuzzers miss interleaving-dependent bugs, and fuzzers that track thread interleavings find new concurrency bugs faster",
            "grade": "moderate",
            "boundary": "MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint [158]. SegFuzz found 21 new Linux kernel concurrency bugs and known bugs 4.1 times faster [159]. SECT gave an 11.4x speed-up in bug exposure and 8 new kernel bugs [160]. Mostly C and kernel code, measured by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "SegFuzz: Segmentizing Thread Interleaving to Discover Kernel Concurrency Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:67d52c4a-1942-4f00-9590-7bb2776a9736/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "Concurrency Testing in the Linux Kernel via eBPF",
                    "url": "https://consensus.app/papers/details/w:ab9da6ab-199d-495f-8575-28ef4c6c7971/?utm_source=claude_desktop",
                    "authors": "Jiacheng Xu",
                    "year": 2026
                }
            ]
        }
    ],
    "How much faster did SECT expose bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-115",
            "claim": "General coverage-guided fuzzers miss interleaving-dependent bugs, and fuzzers that track thread interleavings find new concurrency bugs faster",
            "grade": "moderate",
            "boundary": "MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint [158]. SegFuzz found 21 new Linux kernel concurrency bugs and known bugs 4.1 times faster [159]. SECT gave an 11.4x speed-up in bug exposure and 8 new kernel bugs [160]. Mostly C and kernel code, measured by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "SegFuzz: Segmentizing Thread Interleaving to Discover Kernel Concurrency Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:67d52c4a-1942-4f00-9590-7bb2776a9736/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "Concurrency Testing in the Linux Kernel via eBPF",
                    "url": "https://consensus.app/papers/details/w:ab9da6ab-199d-495f-8575-28ef4c6c7971/?utm_source=claude_desktop",
                    "authors": "Jiacheng Xu",
                    "year": 2026
                }
            ]
        }
    ],
    "How much faster was a signal-based epoch scheme on average?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-95",
            "claim": "Hazard pointers are consistently slower than epoch-based reclamation, because each protected read must publish a reservation and fence it before use",
            "grade": "strong",
            "boundary": "A signal-based epoch scheme beat a highly efficient hazard pointer implementation by 75 percent on average [65]. Removing the per-read publication gave 1.2x to 4x over the original hazard pointers [126]. Hazard pointers are described as much slower than epochs [127]. Epochs buy that speed with unbounded memory when a thread stalls, which concurrency-54 keys",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 126,
                    "title": "Publish on Ping: A Better Way to Publish Reservations in Memory Reclamation for Concurrent Data Structures",
                    "url": "https://consensus.app/papers/details/w:4f8a8168-4f6b-4256-8163-439c061ab101/?utm_source=claude_desktop",
                    "authors": "Ajay Singh and Trevor Alexander Brown",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "A Family of Fast and Memory Efficient Lock- and Wait-Free Reclamation",
                    "url": "https://consensus.app/papers/details/w:8792f40a-1654-486c-9c89-3d778e4b0de0/?utm_source=claude_desktop",
                    "authors": "Ruslan Nikolaev and Binoy Ravindran",
                    "year": 2024
                }
            ]
        }
    ],
    "How much less memory did some fixed services use?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-12",
            "claim": "Goroutine leaks from blocked channel operations are common in large Go codebases, and fixing them can recover memory and speed",
            "grade": "moderate",
            "boundary": "One industrial monorepo of about 75 million lines. Fixed leaks gave up to 34 percent speedup and 9.2x less memory in some services",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        }
    ],
    "How much longer did the tests run with it on?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-59",
            "claim": "Dynamic race detectors miss every race outside the executions they observe and slow a program by 2x to 20x, which keeps them in testing and out of production",
            "grade": "strong",
            "boundary": "ThreadSanitizer and similar tools on C, C++ and Go [77][78]. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful [15]",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Instrumentation Optimization for Practical Dynamic Race Detection",
                    "url": "https://consensus.app/papers/details/w:b2b34217-4774-47e5-8b9d-877f6f95d28c/?utm_source=claude_desktop",
                    "authors": "Alexey A. Paznikov",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "RaceMob: crowdsourced data race detection",
                    "url": "https://consensus.app/papers/details/w:291dc45a-931a-468e-afb3-df88c2011ff8/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2013
                },
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                }
            ]
        }
    ],
    "How much more throughput did virtual threads give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-132",
            "claim": "Java virtual threads help blocking, I/O-bound thread-per-request work, and the evidence for CPU-bound parallel work is mixed: one benchmark matched platform threads and a parallel prime count ran slightly slower",
            "grade": "moderate",
            "boundary": "I/O-bound benchmark: 60.79 percent more throughput and 28.8 percent lower latency, with similar results on CPU-bound work [165]. A Spring Boot portal at 2,000 users: platform threads hit an 81.22 percent error rate from pool exhaustion, virtual threads 0 percent and 3x throughput [167]. A parallel prime count ran slightly slower on virtual threads [166]. A bounded platform pool degraded past its pool size, a preprint [168]. Small single benchmarks, mostly student or practitioner work",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Benchmarking the Performance of Java Virtual Threads in High-Throughput Workloads",
                    "url": "https://consensus.app/papers/details/w:fa0e5b3b-083e-454e-8b90-c1167aad038b/?utm_source=claude_desktop",
                    "authors": "Pandita",
                    "year": 2024
                },
                {
                    "n": 167,
                    "title": "Evaluating the Sustainability and Scalability of Java Virtual Threads and R2DBC in High Concurrency Web Portal Architecture",
                    "url": "https://consensus.app/papers/details/w:85bdb291-55b7-4af8-8b37-b2b1a880ac85/?utm_source=claude_desktop",
                    "authors": "E N Sirisha",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "Comparison of Java Virtual and Non-Virtual Threads in Parallel Programming",
                    "url": "https://consensus.app/papers/details/w:796284b4-7682-4616-beee-c34f355d7486/?utm_source=claude_desktop",
                    "authors": "Zlatko Sirotić",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "Choosing a Concurrency Model for Agentic AI Orchestration in Java: A Benchmarked Comparison of Platform Threads, Virtual Threads, and Reactive Pipelines Under Retry Storms",
                    "url": "https://consensus.app/papers/details/w:296cf247-0306-4520-b4c4-0d59cd5b20d2/?utm_source=claude_desktop",
                    "authors": "Raghavendra Venkateshappa",
                    "year": 2026
                }
            ]
        }
    ],
    "How often can such a bug show on real hardware?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-119",
            "claim": "Small litmus tests of about two threads are enough to expose concurrency bugs in compilers, while running the compiled code on hardware may show such a bug only once in thousands of runs",
            "grade": "moderate",
            "boundary": "C and C++ compilers against Arm and other models, a tool deployed in industry regression testing [133]. The small-scope claim is the authors' working hypothesis, backed by a decade of litmus-test results that they cite",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                }
            ]
        }
    ],
    "How often did most of them meet those issues?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-57",
            "claim": "Concurrency bugs are a minority of bugs, but they take the longest to reproduce and locate, often several days",
            "grade": "moderate",
            "boundary": "102 programmers reporting a recent bug: 8.8 percent were concurrency bugs, with the longest times to reproduce and locate [74]. 684 Microsoft engineers in 2007, more than 60 percent of whom met concurrency issues monthly [10]",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "What we can learn from how programmers debug their code",
                    "url": "https://consensus.app/papers/details/w:8f56a4df-f670-4e24-bacb-8d00c9c8693a/?utm_source=claude_desktop",
                    "authors": "Thomas Hirsch and Birgit Hofer",
                    "year": 2021
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "How often did one violation show in those executions?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-38",
            "claim": "Standard library concurrent collections ship concurrency bugs, and a violation can show in only tens of executions out of millions",
            "grade": "moderate",
            "boundary": "A bug in Java's ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer [47]. The rate is from a preprint on JDK objects [48]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Exposing Non-Atomic Methods of Concurrent Objects",
                    "url": "https://consensus.app/papers/details/w:bbc0968c-7337-439e-ab37-e7a2d28e528f/?utm_source=claude_desktop",
                    "authors": "Michael Emmi and Constantin Enea",
                    "year": 2017
                }
            ]
        }
    ],
    "How often did such programs show false sharing?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-35",
            "claim": "Many false sharing instances are not worth fixing, because the fix often yields a trivial improvement",
            "grade": "moderate",
            "boundary": "Stated as the motivation for impact prediction [45]. Mature, tuned programs rarely show it [43]",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                },
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                }
            ]
        }
    ],
    "How often were such concurrency fixes incorrect?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-05",
            "claim": "Concurrency bug fixes are wrong more often than other fixes, and a fix often needs several attempts or introduces a new concurrency bug",
            "grade": "strong",
            "boundary": "39 percent of concurrency fixes in Linux, OpenSolaris, FreeBSD and a commercial OS were incorrect, the worst of the common bug types [3]. Fix attempts in open-source bug databases [1][4]",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "How do fixes become bugs?",
                    "url": "https://consensus.app/papers/details/w:821712f5-146b-4f8e-836c-d42fbf1610b3/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin",
                    "year": 2011
                },
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "How quickly did it usually expose such violations?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-105",
            "claim": "Calling thread-unsafe library methods from concurrent code is a common defect: one detector found more than 1,000 thread-safety violations across thousands of projects at one company",
            "grade": "moderate",
            "boundary": "Microsoft, during testing, mostly within one test run [149]. The prevalence of such errors on .NET Dictionary and List is restated by the Coyote tool team [150]",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Efficient scalable thread-safety-violation detection: finding thousands of concurrency bugs during testing",
                    "url": "https://consensus.app/papers/details/w:555fd625-f7a5-46b2-96e6-03847c8e1624/?utm_source=claude_desktop",
                    "authors": "Guangpu Li",
                    "year": 2019
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "How reproducible were concurrency bugs from their reports?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-06",
            "claim": "Concurrency bugs differ from other bugs in severity and in fixing time, but they are about as reproducible from their bug reports",
            "grade": "moderate",
            "boundary": "11,860 bug reports, 351 of them concurrency bugs, from five open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "How well did developer repairs match the root causes?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-90",
            "claim": "Cross-architecture ordering bugs are not only instruction reorderings: about 41 percent of 58 real bugs were object lifecycle ordering violations, often with use-after-free",
            "grade": "moderate",
            "boundary": "24 of 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others [61]. The same study found mismatches between root causes and the repairs developers chose. Complements concurrency-51, which keys the 55 percent instruction-level share",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                }
            ]
        }
    ],
    "How well do existing discovery tools catch those interrupt bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-111",
            "claim": "Kernel concurrency bugs differ from user-space ones: about 28 percent appear only when a specific interrupt occurs, and nearly half sit in device drivers",
            "grade": "moderate",
            "boundary": "200 real Linux kernel concurrency bugs [154]. 69.3 percent of the driver bugs came from concurrent device operations on control paths such as registration. The study says existing discovery tools often overlook the interrupt bugs",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Comprehensive Study of Concurrency Bugs in the Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:2333576f-679d-4b11-8fcb-652d7a6a568c/?utm_source=claude_desktop",
                    "authors": "Sishuai Gong",
                    "year": 2026
                }
            ]
        }
    ],
    "How were most fixed in MySQL, Apache and Mozilla?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-04",
            "claim": "Most non-deadlock concurrency bugs are not fixed by adding or changing locks",
            "grade": "moderate",
            "boundary": "About 73 percent of the non-deadlock bugs in the same 105",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-30",
            "claim": "Adding a lock, or more locks, fixes a race condition",
            "grade": "folklore",
            "boundary": "The default remedy. Searched for and contradicted by [1], where most non-deadlock bugs were not fixed with locks, and by [38], where only 44 percent of learners synchronised the code correctly with locks",
            "role": "distractor",
            "sources": []
        }
    ],
    "How were most of those callbacks arranged?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-76",
            "claim": "Callback-style asynchrony is common and deeply nested in JavaScript code",
            "grade": "moderate",
            "boundary": "138 JavaScript programs with over 5 million lines: about every tenth function definition takes a callback, over 43 percent of callback-accepting call sites pass an anonymous function, most callbacks are nested, and more than half are asynchronous, 72 percent on the client and 55 percent on the server [104]. Published in 2015, before async/await",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Don't Call Us, We'll Call You: Characterizing Callbacks in Javascript",
                    "url": "https://consensus.app/papers/details/w:1c9998e4-b5fe-48b6-aa12-c0293887723e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba",
                    "year": 2015
                }
            ]
        }
    ],
    "How were those survey participants recruited?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-136",
            "claim": "Developers know lock contention best of all parallel performance problems, while under- and oversubscription are moderately common but not well recognized as problems",
            "grade": "moderate",
            "boundary": "Survey of 71 participants, mostly professional programmers, many with 10 or more years of experience, recruited on LinkedIn [189]. Lock contention was the most familiar and the most often encountered. Lock convoy was the least familiar",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                }
            ]
        }
    ],
    "In how many of the apps did such calls appear?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-41",
            "claim": "Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock",
            "grade": "moderate",
            "boundary": "1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51]",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "A study and toolkit for asynchronous programming in c#",
                    "url": "https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2014
                },
                {
                    "n": 51,
                    "title": "Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks",
                    "url": "https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop",
                    "authors": "Abhinav Tarigoppula",
                    "year": 2026
                }
            ]
        }
    ],
    "In how many projects were undocumented missing handlers?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-73",
            "claim": "Promise-based JavaScript often lacks rejection handlers, so an exception becomes a rejected promise that no code reports and the error disappears silently",
            "grade": "moderate",
            "boundary": "A dynamic analysis of 12 open-source Node.js applications found common promise anti-patterns, including missing reject reactions that silently ignore raised exceptions [88]. A static analysis of 100 popular npm packages found 15 undocumented missing handlers in 7 projects [89]. [89] is a PhD thesis",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Finding broken promises in asynchronous JavaScript programs",
                    "url": "https://consensus.app/papers/details/w:019b2bad-c122-46bf-8690-534b7951332c/?utm_source=claude_desktop",
                    "authors": "Saba Alimadadi",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Pushing the Boundaries of JavaScript Static Analysis",
                    "url": "https://consensus.app/papers/details/w:babb6710-7758-46f0-ba0b-26c6130f8684/?utm_source=claude_desktop",
                    "authors": "Madhurima Chakraborty",
                    "year": 2025
                }
            ]
        }
    ],
    "In what share of the seeded runs did it show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-53",
            "claim": "Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance",
            "grade": "moderate",
            "boundary": "2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64]",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Understanding Atomics and Memory Ordering Issues in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop",
                    "authors": "Cheng Wang",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Miri: Practical Undefined Behavior Detection for Rust",
                    "url": "https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop",
                    "authors": "Ralf Jung",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Dynamic race detection for C++11",
                    "url": "https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop",
                    "authors": "Christopher Lidbury and Alastair F. Donaldson",
                    "year": 2017
                }
            ]
        }
    ],
    "In which setting were those services measured?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-49",
            "claim": "Garbage collection is a major source of tail latency in managed-runtime services, and concurrent collector threads compete with worker threads",
            "grade": "moderate",
            "boundary": "Cassandra, HBase and Solr in a multi-tenant setting [60]. Lucene [59]",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Improving Concurrent GC for Latency Critical Services in Multi-tenant Systems",
                    "url": "https://consensus.app/papers/details/w:6f072dcd-c12c-4085-bd15-f117e7ecebce/?utm_source=claude_desktop",
                    "authors": "Junxian Zhao",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        }
    ],
    "To what did that strategy attribute the contention?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-62",
            "claim": "Ordinary call-stack profiling of idle time does not show which lock causes contention, while blaming the lock holder for waiting threads does",
            "grade": "moderate",
            "boundary": "Three profiling strategies compared on a quantum chemistry code with 65 million distinct locks. Idle-time call-stack profiling failed to give insight, and the lock-holder strategy attributed contention to full calling contexts at no more than 5 percent overhead [83]. One study, one HPC application",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Analyzing lock contention in multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:b7534033-5f50-405c-8dc0-435bf02a4d1f/?utm_source=claude_desktop",
                    "authors": "Nathan R. Tallent",
                    "year": 2010
                }
            ]
        }
    ],
    "Under contention, which one sometimes won?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-97",
            "claim": "Compare-and-swap degrades badly on a contended hot spot, because failed attempts congest the interconnect and slow the successful ones, and a light software back-off layer greatly improves throughput under medium and high contention",
            "grade": "moderate",
            "boundary": "Java classes that wrap AtomicReference, on stacks, queues and a micro-benchmark [130]. Overhead was small under low contention. In some cases a simple structure with contention management beat a highly optimised one that used raw CAS",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Software‐based contention management for efficient compare‐and‐swap operations",
                    "url": "https://consensus.app/papers/details/w:72fe8cb2-54d9-41d5-a17a-90ab2bc06468/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2014
                }
            ]
        }
    ],
    "What average speedup did those refactored streams gain?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-134",
            "claim": "Parallelizing streams pays only where the stream is safe and suited to it: an automated refactoring found about a third of candidate streams refactorable, with an average speedup of 3.49 on those",
            "grade": "moderate",
            "boundary": "57 of 157 candidate streams (36.31 percent) in 11 Java projects with about 642K lines [171]. Profile-guided changes of a few lines gave up to 5x on two Renaissance workloads [172]. Developers also avoided parallel streams in servers because of shared thread pools [169]",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Safe Automated Refactoring for Intelligent Parallelization of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:ff862a09-0569-40a5-859c-c9a625b66917/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "Profiling and Optimizing Java Streams",
                    "url": "https://consensus.app/papers/details/w:afa5242b-ad6b-49eb-9181-26929782d85f/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                }
            ]
        }
    ],
    "What backs that small-scope assumption?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-119",
            "claim": "Small litmus tests of about two threads are enough to expose concurrency bugs in compilers, while running the compiled code on hardware may show such a bug only once in thousands of runs",
            "grade": "moderate",
            "boundary": "C and C++ compilers against Arm and other models, a tool deployed in industry regression testing [133]. The small-scope claim is the authors' working hypothesis, backed by a decade of litmus-test results that they cite",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                }
            ]
        }
    ],
    "What bound exposed most of 49 benchmark bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-03",
            "claim": "Almost all concurrency bugs can be triggered by forcing an order among a few memory accesses or scheduling points, so a small interleaving bound exposes most of them",
            "grade": "strong",
            "boundary": "About 92 percent of 105 real bugs needed an order among no more than four memory accesses [1]. Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "What bounds that reclamation comparison?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-94",
            "claim": "No memory reclamation scheme for lock-free code is best everywhere: the data structure, the workload and the execution environment each change which of quiescent-state, epoch or hazard-pointer reclamation is fastest",
            "grade": "moderate",
            "boundary": "The first fair comparison of the three schemes on one microbenchmark [125]. 2007 hardware",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Performance of memory reclamation for lockless synchronization",
                    "url": "https://consensus.app/papers/details/w:ac37d1f2-1337-4a61-b6a6-814d5369244e/?utm_source=claude_desktop",
                    "authors": "Thomas E. Hart",
                    "year": 2007
                }
            ]
        }
    ],
    "What can a MySQL concurrency bug do unseen?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-08",
            "claim": "Concurrency defects stay latent for years and can corrupt data silently before any user sees a symptom",
            "grade": "moderate",
            "boundary": "Confirmed lock misuses had hidden for 7.4 years on average [6], interrupt deadlocks in Linux for 9.9 years [7]. The silent corruption finding is from MySQL [8]",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                },
                {
                    "n": 8,
                    "title": "A study of the internal and external effects of concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:4e0d340d-242b-4526-a0ec-8b9a71208973/?utm_source=claude_desktop",
                    "authors": "Pedro Fonseca",
                    "year": 2010
                }
            ]
        }
    ],
    "What can break that race later?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-26",
            "claim": "A source-level data race has no defined meaning in C and C++, and every kind of \"benign\" race in the literature can break under legal compiler transformations or on other hardware",
            "grade": "moderate",
            "boundary": "C and C++, with Java's weak racy semantics as the contrast [33]. Demonstrated by construction, not measured across programs [34]",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                },
                {
                    "n": 33,
                    "title": "Data races are evil with no exceptions",
                    "url": "https://consensus.app/papers/details/w:fee90a58-72ff-45e1-ab53-67c2d5440cc4/?utm_source=claude_desktop",
                    "authors": "Sarita V. Adve",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Position paper",
                    "url": "https://consensus.app/papers/details/w:f173b527-3355-4f76-98a4-e0b6df910ca0/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2012
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-27",
            "claim": "Some data races are benign and safe to leave in the code",
            "grade": "folklore",
            "boundary": "The belief is documented in [34], and developers leave such races in place in [36]. Searched for and contradicted by [34] and [33]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What can happen to total throughput as cores grow?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-125",
            "claim": "Under heavy lock contention, adding cores or threads can lower total throughput, a scalability collapse that changes to the lock admission or wait policy can remove",
            "grade": "moderate",
            "boundary": "Linux kernel locks on AMD 32-core and Intel 40-core machines, where new lock schemes removed the collapse for four of five collapsing workloads [177] and for most applications [179]. Overthreaded applications with contended locks [178]. Mostly kernel and microbenchmark code. Narrower than concurrency-45, which covers slowdown in general",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Towards scalability collapse behavior on multicores",
                    "url": "https://consensus.app/papers/details/w:2c64e4cb-dd2c-4c2c-a212-f4c548475ca4/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2012
                },
                {
                    "n": 179,
                    "title": "Requester-Based Spin Lock: A Scalable and Energy Efficient Locking Scheme on Multicore Systems",
                    "url": "https://consensus.app/papers/details/w:0fcb3515-547e-4b5b-8da4-0d222516a8ea/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2013
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "What can that captured context cause when misused?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-41",
            "claim": "Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock",
            "grade": "moderate",
            "boundary": "1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51]",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "A study and toolkit for asynchronous programming in c#",
                    "url": "https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2014
                },
                {
                    "n": 51,
                    "title": "Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks",
                    "url": "https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop",
                    "authors": "Abhinav Tarigoppula",
                    "year": 2026
                }
            ]
        }
    ],
    "What can that ordering limit when a stream runs in parallel?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-133",
            "claim": "Java developers rarely use parallel streams, and most streams are ordered, which can limit parallel speedup when they are used",
            "grade": "strong",
            "boundary": "1.25 percent of streams were parallel in 34 projects with 5.53 million lines, and 86.42 percent of streams were ordered [169]. 94.54 percent of 2,653,467 executed streams ran sequentially in a large dynamic study of GitHub projects [170], consistent with a 610-project study it cites",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                },
                {
                    "n": 170,
                    "title": "Large‐scale characterization of Java streams",
                    "url": "https://consensus.app/papers/details/w:fd7aa7f8-3f34-47e9-a137-b3095f192102/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                }
            ]
        }
    ],
    "What caused most of 58 real bugs of this kind?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-51",
            "claim": "Concurrent code that works on x86 can fail on a weaker memory model: in 58 real bugs, 55 percent were instruction-level reorderings that show as stale reads or missed signals",
            "grade": "moderate",
            "boundary": "58 bugs from Linux and open-source systems [61]. Compiler transformations do the same at source level [34]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-52",
            "claim": "Concurrent code that passes its tests on x86 is correct on other architectures",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [61]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What caused most of those driver bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-111",
            "claim": "Kernel concurrency bugs differ from user-space ones: about 28 percent appear only when a specific interrupt occurs, and nearly half sit in device drivers",
            "grade": "moderate",
            "boundary": "200 real Linux kernel concurrency bugs [154]. 69.3 percent of the driver bugs came from concurrent device operations on control paths such as registration. The study says existing discovery tools often overlook the interrupt bugs",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Comprehensive Study of Concurrency Bugs in the Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:2333576f-679d-4b11-8fcb-652d7a6a568c/?utm_source=claude_desktop",
                    "authors": "Sishuai Gong",
                    "year": 2026
                }
            ]
        }
    ],
    "What cut real speedup below the prediction?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-45",
            "claim": "Synchronisation, communication and shared hardware cut parallel speedup below what Amdahl's law predicts, and more threads can even run slower",
            "grade": "moderate",
            "boundary": "A model with simulation [55], repeatable multicore experiments [56], and a cross-language benchmark [57]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "The effect of communication and synchronization on Amdahl's law in multicore systems",
                    "url": "https://consensus.app/papers/details/w:ec43458a-4515-4265-a575-b12d68fd7192/?utm_source=claude_desktop",
                    "authors": "Leonid Yavits",
                    "year": 2013
                },
                {
                    "n": 56,
                    "title": "Empirical study of Amdahl's law on multicore processors",
                    "url": "https://consensus.app/papers/details/w:0ae65220-3769-4293-9b7c-2c77fbfdd71d/?utm_source=claude_desktop",
                    "authors": "Carsten Bruns and Sid Ahmed Ali Touati",
                    "year": 2019
                },
                {
                    "n": 57,
                    "title": "Investigating Parallel Scaling Bottlenecks Across Rust, Julia, Haskell, and Python: Workload–Runtime Signatures",
                    "url": "https://consensus.app/papers/details/w:757433be-8223-47cd-9303-64d5d91b83d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Hassam Aslam khan",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-46",
            "claim": "Adding threads or cores always makes a parallel program faster",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [56], where resource sharing caused slowdowns, and by [55]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What decides the harmful share that such a study reports?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-108",
            "claim": "Most event races that a detector reports in client-side JavaScript are benign, so a raw race count overstates the harm",
            "grade": "moderate",
            "boundary": "19 harmful against 621 benign races on 26 sites, where harmful means it affects persistent browser or server state [147]. Most races reported by earlier browser-based tools were harmless [148]. The definition of harm decides the ratio, as in concurrency-28",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Detecting JavaScript races that matter",
                    "url": "https://consensus.app/papers/details/w:073d87ee-ce59-4be0-b07b-8e10abea90d3/?utm_source=claude_desktop",
                    "authors": "Erdal Mutlu",
                    "year": 2015
                },
                {
                    "n": 148,
                    "title": "NodeRacer: Event Race Detection for Node.js Applications",
                    "url": "https://consensus.app/papers/details/w:a2408519-7465-4cc1-b03f-1389f18ed03a/?utm_source=claude_desktop",
                    "authors": "André Takeshi Endo and Anders Møller",
                    "year": 2020
                }
            ]
        }
    ],
    "What did 633 TypeScript bug reports show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-75",
            "claim": "Language support for async/await does not remove asynchronous bugs: asynchrony and event handling bugs remain a measurable share of bugs in TypeScript projects",
            "grade": "moderate",
            "boundary": "633 bug reports from 16 open-source TypeScript repositories: asynchrony and event-handling bugs were 3.6 percent, and asynchronous error handling was among the dominant fault themes [90]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "From Logic to Toolchains: An Empirical Study of Bugs in the TypeScript Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a5770342-f71a-4682-9cf9-85725224345f/?utm_source=claude_desktop",
                    "authors": "TianYi Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2007 fair comparison of the three find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-94",
            "claim": "No memory reclamation scheme for lock-free code is best everywhere: the data structure, the workload and the execution environment each change which of quiescent-state, epoch or hazard-pointer reclamation is fastest",
            "grade": "moderate",
            "boundary": "The first fair comparison of the three schemes on one microbenchmark [125]. 2007 hardware",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Performance of memory reclamation for lockless synchronization",
                    "url": "https://consensus.app/papers/details/w:ac37d1f2-1337-4a61-b6a6-814d5369244e/?utm_source=claude_desktop",
                    "authors": "Thomas E. Hart",
                    "year": 2007
                }
            ]
        }
    ],
    "What did a 2018 mapping study find about that evidence?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-19",
            "claim": "Concurrent software testing techniques lack empirical validation, and controlled experiments are rare",
            "grade": "moderate",
            "boundary": "A systematic mapping study published in 2018",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Empirical research on concurrent software testing: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/w:2f65e1f3-2b73-496e-b2cd-98c823ca595c/?utm_source=claude_desktop",
                    "authors": "Silvana Morita Melo",
                    "year": 2018
                }
            ]
        }
    ],
    "What did a comparison of seven async runtimes find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-77",
            "claim": "Code that looks the same under async/await in different languages can run in a different order, because languages disagree on when an async call starts and what happens on cancellation",
            "grade": "moderate",
            "boundary": "Seven runtimes compared: C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. No two agree on all design decisions that affect the presence and ordering of execution, and the same pseudocode printed different outputs across them [99]. Demonstrated by construction, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-86",
            "claim": "Async/await code runs in the order that it reads, like the synchronous code that it resembles",
            "grade": "folklore",
            "boundary": "Documented as common by [100], where misuses make C# developers think that their code runs sequentially when it runs concurrently, and by [101], where novice Kotlin programmers showed sequential-thinking misconceptions. Contradicted by [99], where the same async program gave different execution orders in seven runtimes, and by [100], where the misuse caused unintended behavior and wrong results",
            "role": "distractor",
            "sources": [
                {
                    "n": 100,
                    "title": "Enabling modern concurrency through program transformations",
                    "url": "https://consensus.app/papers/details/w:a4985024-1e9d-4bff-a961-9dd6d895a681/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2016
                },
                {
                    "n": 101,
                    "title": "A Qualitative Exploration of Concurrency Misconceptions Among Novice Kotlin Programmers",
                    "url": "https://consensus.app/papers/details/w:570dfd32-7ae4-48f0-b5e1-cce48616f932/?utm_source=claude_desktop",
                    "authors": "Hatzke",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a deeper checker find in atomics benchmarks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-100",
            "claim": "Code that uses C and C++11 atomics is hard to get right: a tool that explores a larger part of the C/C++ memory model found bugs in every benchmark application, including bugs that other tools missed",
            "grade": "moderate",
            "boundary": "Benchmark applications only, compared against tsan11 and tsan11rec [134]. The fragment includes behaviours that ARM processors exhibit",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "C11Tester: a race detector for C/C++ atomics",
                    "url": "https://consensus.app/papers/details/w:3ce26bf9-6c7d-45f6-8747-67c3e9da88a9/?utm_source=claude_desktop",
                    "authors": "Weiyu Luo and Brian Charles Demsky",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a faster lock give Berkeley DB?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-126",
            "claim": "Locks stop many multithreaded applications from scaling: on a 48-thread machine, 8 of 18 benchmark applications could not scale because of locks, and a faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB",
            "grade": "moderate",
            "boundary": "SPLASH-2, Phoenix 2, Memcached and Berkeley DB with TPC-C on AMD Opteron. On a 128-thread SPARC machine only three applications benefited [180]. The other 10 of 18 were not lock-bound on that machine",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Fast and Portable Locking for Multicore Architectures",
                    "url": "https://consensus.app/papers/details/w:bdcb8593-9692-414c-902a-20e348e21d41/?utm_source=claude_desktop",
                    "authors": "Jean-Pierre Lozi",
                    "year": 2016
                }
            ]
        }
    ],
    "What did a race detector find in the CPython test suite?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-106",
            "claim": "Python code protected only by the global interpreter lock still holds data races, and some of them hid for more than ten years",
            "grade": "moderate",
            "boundary": "A dynamic detector found 29 races in the CPython 3.10 standard library test suite, two undetected for over 10 years [141]. A static analysis found 144 bugs in CPython releases, 34 of them present in conventional GIL builds, a preprint [142]. Removing the GIL makes such races much more likely to show [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-112",
            "claim": "The global interpreter lock makes Python code thread-safe, so Python threads need no synchronisation",
            "grade": "folklore",
            "boundary": "Documented as common by [143], which states that the GIL makes Python naturally thread safe, and by [141], which says developers overlook synchronisation because of the GIL. Contradicted by [141], where 29 races existed in the CPython standard library test suite, and by [142], where 34 of 144 bugs occurred in conventional GIL builds",
            "role": "distractor",
            "sources": [
                {
                    "n": 143,
                    "title": "Multithreaded parallel Python through OpenMP support in Numba",
                    "url": "https://consensus.app/papers/details/w:060d00b2-98a8-4dce-96ac-dd5818fa8eba/?utm_source=claude_desktop",
                    "authors": "Todd A. Anderson and Tim Mattson",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a static analysis of CPython releases find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-106",
            "claim": "Python code protected only by the global interpreter lock still holds data races, and some of them hid for more than ten years",
            "grade": "moderate",
            "boundary": "A dynamic detector found 29 races in the CPython 3.10 standard library test suite, two undetected for over 10 years [141]. A static analysis found 144 bugs in CPython releases, 34 of them present in conventional GIL builds, a preprint [142]. Removing the GIL makes such races much more likely to show [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-112",
            "claim": "The global interpreter lock makes Python code thread-safe, so Python threads need no synchronisation",
            "grade": "folklore",
            "boundary": "Documented as common by [143], which states that the GIL makes Python naturally thread safe, and by [141], which says developers overlook synchronisation because of the GIL. Contradicted by [141], where 29 races existed in the CPython standard library test suite, and by [142], where 34 of 144 bugs occurred in conventional GIL builds",
            "role": "distractor",
            "sources": [
                {
                    "n": 143,
                    "title": "Multithreaded parallel Python through OpenMP support in Numba",
                    "url": "https://consensus.app/papers/details/w:060d00b2-98a8-4dce-96ac-dd5818fa8eba/?utm_source=claude_desktop",
                    "authors": "Todd A. Anderson and Tim Mattson",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study of 171 Go concurrency bugs find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-10",
            "claim": "Message passing does not remove concurrency bugs: in large Go systems more than half of the studied concurrency bugs are specific to Go, and channel misuse causes many blocking bugs",
            "grade": "strong",
            "boundary": "171 bugs in Docker, Kubernetes, gRPC and three more [11]. 149 and 184 new channel bugs found by two tools [12][13]. 857 goroutine leaks in one industrial monorepo [14]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Understanding Real-World Concurrency Bugs in Go",
                    "url": "https://consensus.app/papers/details/w:1e4e9e69-d47c-48e8-ba19-81af40a20464/?utm_source=claude_desktop",
                    "authors": "Tengfei Tu",
                    "year": 2019
                },
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 13,
                    "title": "Who goes first? detecting go concurrency bugs via message reordering",
                    "url": "https://consensus.app/papers/details/w:d44922cd-8282-4298-a3e9-1a2402b210d3/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2022
                },
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-85",
            "claim": "Passing messages over channels instead of sharing memory with locks prevents blocking bugs and deadlocks",
            "grade": "folklore",
            "boundary": "Documented as common by [12], where Go recommends channels as a less error-prone means of thread communication, and by [108], where avoiding errors with channels is a central reason for Go's popularity. Contradicted by [12], where misuse of channels caused 149 unknown blocking bugs in 21 Go applications, and by [108], where 104 more blocking errors were found in 6 programs",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "What did a study of 186 Akka bugs find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-14",
            "claim": "Actor-model programs avoid low-level data races but have their own concurrency bugs, most of them logic errors",
            "grade": "moderate",
            "boundary": "186 Akka bugs from Stack Overflow and GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Actor concurrency bugs: a comprehensive study on symptoms, root causes, API usages, and differences",
                    "url": "https://consensus.app/papers/details/w:2e4f6ce4-6a2b-44a7-9f1a-e0efd6aefda2/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2020
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a study of 2,883 Rust atomic uses find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-53",
            "claim": "Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance",
            "grade": "moderate",
            "boundary": "2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64]",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Understanding Atomics and Memory Ordering Issues in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop",
                    "authors": "Cheng Wang",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Miri: Practical Undefined Behavior Detection for Rust",
                    "url": "https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop",
                    "authors": "Ralf Jung",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Dynamic race detection for C++11",
                    "url": "https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop",
                    "authors": "Christopher Lidbury and Alastair F. Donaldson",
                    "year": 2017
                }
            ]
        }
    ],
    "What did a study of 203 confirmed lock misuses find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-67",
            "claim": "Lock misuse is a security problem as well as a correctness one: misplaced or missing locks cause denial of service and memory corruption and receive CVE IDs",
            "grade": "moderate",
            "boundary": "203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, with 16 CVE IDs assigned [6]. 76 previously unknown interrupt-based deadlocks in the Linux kernel, 53 confirmed, 46 fixed and 2 CVE IDs [7]. C systems code",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs",
                    "url": "https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop",
                    "authors": "Yuandao Cai",
                    "year": 2023
                },
                {
                    "n": 7,
                    "title": "When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux",
                    "url": "https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop",
                    "authors": "Chengfeng Ye",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a study of 28 Java projects find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-36",
            "claim": "Thread-safe collections are commonly misused through check-then-act compositions that are not atomic",
            "grade": "moderate",
            "boundary": "282 buggy instances in 28 open-source Java projects, 60 confirmed by developers",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "CHECK-THEN-ACT Misuse of Java Concurrent Collections",
                    "url": "https://consensus.app/papers/details/w:4e6e0ba8-bee2-462e-9a90-d8ae7dc17a95/?utm_source=claude_desktop",
                    "authors": "Yu-Feng Forrest Lin and Danny Dig",
                    "year": 2013
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-37",
            "claim": "Using a thread-safe class makes the calling code thread-safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [46], where composed calls on concurrent collections broke atomicity, and by [47], where a standard concurrent collection itself had a bug",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a study of 55 coroutine bugs find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-81",
            "claim": "Kotlin coroutines bring their own concurrency bug patterns beyond data races and deadlocks, rooted in misconceptions about coroutine semantics",
            "grade": "moderate",
            "boundary": "55 concurrency bugs from 7 open-source repositories that use Kotlin coroutines, including IntelliJ IDEA, Firefox and Ktor [102]. Novice Kotlin programmers showed misconceptions about sequential thinking, launching coroutines, synchronisation and thread safety in a think-aloud study [101]. [101] is a thesis",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Understanding Concurrency Bugs in Real-World Programs with Kotlin Coroutines",
                    "url": "https://consensus.app/papers/details/w:778b06fa-7edf-4722-8ba3-bd9287f02033/?utm_source=claude_desktop",
                    "authors": "Bob Brockbernd",
                    "year": 2024
                },
                {
                    "n": 101,
                    "title": "A Qualitative Exploration of Concurrency Misconceptions Among Novice Kotlin Programmers",
                    "url": "https://consensus.app/papers/details/w:570dfd32-7ae4-48f0-b5e1-cce48616f932/?utm_source=claude_desktop",
                    "authors": "Hatzke",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study of concurrency mutation operators find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-123",
            "claim": "Mutation operators for concurrency are independent of sequential ones, so a test suite that kills the sequential mutants is not shown to catch concurrency faults",
            "grade": "moderate",
            "boundary": "One study of selective mutation for concurrent code [164]. It also found that operator-based selection is only slightly better than random selection of mutants. General mutation testing practice stays with software_testing",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Selective mutation testing for concurrent code",
                    "url": "https://consensus.app/papers/details/w:6912ec9e-ca7b-4501-8c54-f525c85e4de4/?utm_source=claude_desktop",
                    "authors": "Milos Gligoric",
                    "year": 2013
                }
            ]
        }
    ],
    "What did a study of OpenJDK 17 collectors find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-47",
            "claim": "Low-pause garbage collectors do not guarantee low application latency: they cost more CPU and sometimes give worse latency than stop-the-world collectors",
            "grade": "moderate",
            "boundary": "Five OpenJDK 17 collectors [58]. Lucene and 17 workloads [59]",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Distilling the Real Cost of Production Garbage Collectors",
                    "url": "https://consensus.app/papers/details/w:4ae70122-f34a-4bcb-8e97-4b3ed19eb710/?utm_source=claude_desktop",
                    "authors": "Zixian Cai",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-48",
            "claim": "A low-pause garbage collector makes the tail latency of a service low",
            "grade": "folklore",
            "boundary": "The belief is documented in [58] as the popular understanding. Searched for and contradicted by [58] and [59]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did about half of the inspected races cause?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-107",
            "claim": "Event races are common in real JavaScript web applications and cause uncaught exceptions and broken functionality",
            "grade": "strong",
            "boundary": "AJAX races in 12 of 20 widely used pages, 65 of 152 generated tests revealed them [144]. 1,085 initialization races on 100 websites, 111 of 218 inspected led to uncaught exceptions and at least 47 broke functionality [145]. Many harmful races on public sites [146]",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                },
                {
                    "n": 145,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 146,
                    "title": "Effective race detection for event-driven programs",
                    "url": "https://consensus.app/papers/details/w:0b2f338a-6792-4df7-bb01-c9279266a5a8/?utm_source=claude_desktop",
                    "authors": "Veselin Raychev",
                    "year": 2013
                }
            ]
        }
    ],
    "What did at least 47 of the inspected races do?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-107",
            "claim": "Event races are common in real JavaScript web applications and cause uncaught exceptions and broken functionality",
            "grade": "strong",
            "boundary": "AJAX races in 12 of 20 widely used pages, 65 of 152 generated tests revealed them [144]. 1,085 initialization races on 100 websites, 111 of 218 inspected led to uncaught exceptions and at least 47 broke functionality [145]. Many harmful races on public sites [146]",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Practical AJAX race detection for JavaScript web applications",
                    "url": "https://consensus.app/papers/details/w:9e559a63-fbfe-44fe-adeb-a5156245c74e/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2018
                },
                {
                    "n": 145,
                    "title": "Practical Initialization Race Detection for JavaScript Web Applications",
                    "url": "https://consensus.app/papers/details/w:d81252e3-2d95-41b5-8add-9bd27bf18826/?utm_source=claude_desktop",
                    "authors": "Christoffer Quist Adamsen",
                    "year": 2017
                },
                {
                    "n": 146,
                    "title": "Effective race detection for event-driven programs",
                    "url": "https://consensus.app/papers/details/w:0b2f338a-6792-4df7-bb01-c9279266a5a8/?utm_source=claude_desktop",
                    "authors": "Veselin Raychev",
                    "year": 2013
                }
            ]
        }
    ],
    "What did backpressure do to the backlog?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-56",
            "claim": "When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system crashes or drops messages, and bounded queues with flow control keep it stable",
            "grade": "moderate",
            "boundary": "Measured across processes, not inside one program: an edge orchestrator where backpressure cut the backlog by 73 percent [71], an MQTT broker testbed [72], and an LLM pipeline on 16 nodes where bounded queues cut P99 latency by 57 percent [73]",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "SlotFlow: In-Memory File-Slot Orchestration and Adaptive Backpressure Mechanism for Constrained Edge Environments",
                    "url": "https://consensus.app/papers/details/w:36c7d348-28f6-4ea9-8635-1a9b0db97c77/?utm_source=claude_desktop",
                    "authors": "Jingyang Liu",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "A backpressure-driven flow control model for stabilizing MQTT communication in IoT systems",
                    "url": "https://consensus.app/papers/details/w:af16d8b3-4e57-446c-b319-356bba3b3f85/?utm_source=claude_desktop",
                    "authors": "Nael M. Radwan",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning",
                    "url": "https://consensus.app/papers/details/w:46c35627-c4bc-4e4f-b966-62d04080f988/?utm_source=claude_desktop",
                    "authors": "Jun Liu",
                    "year": 2026
                }
            ]
        }
    ],
    "What did batch freeing interact badly with?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-54",
            "claim": "Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code: freeing a removed node at once risks a use-after-free, and epoch schemes let unfreed memory grow when one thread stalls",
            "grade": "moderate",
            "boundary": "C and C++ data structures, from the designers of reclamation schemes [65][66]. Batch freeing interacted badly with allocators on 192 threads [67]. A garbage-collected runtime removes the use-after-free risk",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 66,
                    "title": "Pointer life cycle types for lock-free data structures with memory reclamation",
                    "url": "https://consensus.app/papers/details/w:12a635a8-0590-4daf-9761-79f2c9c5c18f/?utm_source=claude_desktop",
                    "authors": "Roland Meyer and Sebastian Wolff",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Are Your Epochs Too Epic? Batch Free Can Be Harmful",
                    "url": "https://consensus.app/papers/details/w:8c20056d-483d-4e34-95c6-c013eff74cb6/?utm_source=claude_desktop",
                    "authors": "Daewoo Kim",
                    "year": 2024
                }
            ]
        }
    ],
    "What did busy-waiting applications gain against vanilla Linux?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-129",
            "claim": "The direct cost of a context switch is small on modern processors, about 1 to 2 microseconds, and the drastic slowdowns under oversubscription come from the kernel sleep and wakeup path and from busy-waiting",
            "grade": "moderate",
            "boundary": "One comprehensive study [187]. Its fixes gave up to 77 percent for blocking and 19x for busy-waiting applications against vanilla Linux. Oversubscription can help or hurt cache and TLB behaviour [187]",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                }
            ]
        }
    ],
    "What did Castor fail to replay deterministically?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-121",
            "claim": "Record and replay for multithreaded programs can now run with low enough overhead to stay on in production, where older systems cost more than 10x",
            "grade": "moderate",
            "boundary": "iReplayer averaged 3 percent overhead on C and C++ programs [162]. Castor ran in production in a commercial Go memcached and could not replay every data race deterministically, which its authors found unimportant in practice [163]. Tool authors' own benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "iReplayer: in-situ and identical record-and-replay for multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:28229964-41a6-4f86-8f5b-b9b12460ab6e/?utm_source=claude_desktop",
                    "authors": "Hongyu Liu",
                    "year": 2018
                },
                {
                    "n": 163,
                    "title": "Towards Practical Default-On Multi-Core Record/Replay",
                    "url": "https://consensus.app/papers/details/w:edb6f8fe-6f02-4519-9fa6-51a4522149ce/?utm_source=claude_desktop",
                    "authors": "Ali José Mashtizadeh",
                    "year": 2017
                }
            ]
        }
    ],
    "What did changes of only a few lines give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-134",
            "claim": "Parallelizing streams pays only where the stream is safe and suited to it: an automated refactoring found about a third of candidate streams refactorable, with an average speedup of 3.49 on those",
            "grade": "moderate",
            "boundary": "57 of 157 candidate streams (36.31 percent) in 11 Java projects with about 642K lines [171]. Profile-guided changes of a few lines gave up to 5x on two Renaissance workloads [172]. Developers also avoided parallel streams in servers because of shared thread pools [169]",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Safe Automated Refactoring for Intelligent Parallelization of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:ff862a09-0569-40a5-859c-c9a625b66917/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "Profiling and Optimizing Java Streams",
                    "url": "https://consensus.app/papers/details/w:afa5242b-ad6b-49eb-9181-26929782d85f/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                }
            ]
        }
    ],
    "What did collection benchmarks with 10 to 100 threads show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-69",
            "claim": "In Java, ReentrantLock is not uniformly faster than synchronized, and ReentrantReadWriteLock is often slower than both: the winner depends on the data structure and the read and write thread mix",
            "grade": "moderate",
            "boundary": "Collection benchmarks with 10 to 100 threads: synchronized won some read-write mixes and ReentrantLock others [110]. ReentrantReadWriteLock took more time than the other two locks in most ArrayList situations [111]. A small cross-OS test found ReentrantLock fastest on average but most variable [112]. Microbenchmarks and SPECjbb2005, not production services",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Automated Refactoring from Synchronized Locks to Reentrant Locks",
                    "url": "https://consensus.app/papers/details/w:f3215f96-0313-4d59-81d3-1e33b264c6cc/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2016
                },
                {
                    "n": 111,
                    "title": "Refactoring Java Programs for Customizable Locks Based on Bytecode Transformation",
                    "url": "https://consensus.app/papers/details/w:35e3db12-b82d-4e82-8248-81d5a27a0a39/?utm_source=claude_desktop",
                    "authors": "Yang Zhang",
                    "year": 2019
                },
                {
                    "n": 112,
                    "title": "Analysis of Synchronization Mechanisms in Operating Systems",
                    "url": "https://consensus.app/papers/details/w:ff44d73e-dda5-43c1-a44b-56e588ebf97a/?utm_source=claude_desktop",
                    "authors": "Oluwatoyin Kode and Temitope Oyemade",
                    "year": 2024
                }
            ]
        }
    ],
    "What did controlled scheduling reveal behind those tests?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-113",
            "claim": "Controlled scheduling can turn flaky test failures that developers could not reproduce into reproducible bugs: one platform found 18 bugs in mature Java projects that made 371 existing tests fail under specific interleavings",
            "grade": "moderate",
            "boundary": "Kafka, Lucene and Guava, 2,664 tests. 16 of the 18 bugs were confirmed and 12 fixed. Some of the failing tests had shown up before as flaky failures with no known root cause [22]. One tool, one study. This row is a new finding from it, not a repeat of concurrency-16. Flaky tests as a category stay with software_testing",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-124",
            "claim": "If a concurrent test passes when it is rerun many times or under stress, the code has no concurrency bug",
            "grade": "folklore",
            "boundary": "Documented as common by [22], where mature Java projects that use much concurrency still rely on naive repeated stress testing in a loop, by [47], where programmers write many stress tests every day, and by [23], where concurrency bugs are mostly ignored in standard industry practice. Contradicted by [22], where controlled scheduling found 18 bugs behind 371 tests in Kafka, Lucene and Guava, and by [47], where new bugs were found in Java's ConcurrentLinkedDeque and AbstractQueuedSynchronizer. Related to concurrency-15 and -18 but states the belief",
            "role": "distractor",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "What did elision do for PBZip2 and x265?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-70",
            "claim": "Hardware lock elision speeds up some lock-based code but is fragile: aborts fall back to the serial lock, and one thread on another socket can wreck performance",
            "grade": "moderate",
            "boundary": "Transactional lock elision scaled while all threads ran on one socket, but a single thread on a second socket could wreck performance [113]. Repeated aborts revert to a fallback path that aborts all hardware transactions and runs serially [114]. Elision did beat the original locks in PBZip2 and x265 [115]. Intel and POWER hardware transactional memory",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Investigating the Performance of Hardware Transactions on a Multi-Socket Machine",
                    "url": "https://consensus.app/papers/details/w:fd0bf20c-ac11-4a57-b26d-9e3d35e0e370/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2016
                },
                {
                    "n": 114,
                    "title": "Amalgamated Lock-Elision",
                    "url": "https://consensus.app/papers/details/w:f4c1980f-d132-468b-b6e7-caf98aca8dc5/?utm_source=claude_desktop",
                    "authors": "Yehuda Afek",
                    "year": 2015
                },
                {
                    "n": 115,
                    "title": "Practical Experience with Transactional Lock Elision",
                    "url": "https://consensus.app/papers/details/w:1f19f48f-fbe0-49dc-9d5d-97724c374deb/?utm_source=claude_desktop",
                    "authors": "Tingzhe Zhou",
                    "year": 2017
                }
            ]
        }
    ],
    "What did fixing detected over-synchronization issues give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-135",
            "claim": "Synchronization causes performance bugs as well as correctness bugs: over-synchronization fixes are a sizable share of synchronization changes, and fixing detected issues gave 2.5 to 42 percent speedups",
            "grade": "moderate",
            "boundary": "Performance issues caused more than 22 percent of synchronization fixes in server programs, cited in [183]. SyncPerf ran at 2.3 percent overhead on widely used applications [183]. Over 250,000 revisions of four open-source projects showed over-synchronization problems [184]",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "SyncPerf: Categorizing, Detecting, and Diagnosing Synchronization Performance Bugs",
                    "url": "https://consensus.app/papers/details/w:6f301121-1cce-41ff-af03-6a2ac844df1a/?utm_source=claude_desktop",
                    "authors": "Mohammad Mejbah ul Alam",
                    "year": 2017
                },
                {
                    "n": 184,
                    "title": "What change history tells us about thread synchronization",
                    "url": "https://consensus.app/papers/details/w:23bd9812-9449-469a-a67b-6519921c1e8d/?utm_source=claude_desktop",
                    "authors": "Rui Gu",
                    "year": 2015
                }
            ]
        }
    ],
    "What did fixing such leaks recover in some services?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-12",
            "claim": "Goroutine leaks from blocked channel operations are common in large Go codebases, and fixing them can recover memory and speed",
            "grade": "moderate",
            "boundary": "One industrial monorepo of about 75 million lines. Fixed leaks gave up to 34 percent speedup and 9.2x less memory in some services",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        }
    ],
    "What did formal modelling of the earlier manuals show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-88",
            "claim": "Vendor memory model documents for x86 and Power are ambiguous prose, and a formal x86 model built from the Intel and AMD specifications of the time was unsound against real hardware",
            "grade": "moderate",
            "boundary": "The earlier x86-CC model was replaced by x86-TSO for this reason [119]. The ambiguity of x86 and Power documentation is stated in [118]. Architecture specifications, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Better x86 Memory Model: x86-TSO",
                    "url": "https://consensus.app/papers/details/w:0367aea7-1221-48e8-bdd9-19ab1c2f1c36/?utm_source=claude_desktop",
                    "authors": "Scott Owens",
                    "year": 2009
                },
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        }
    ],
    "What did fuzzers that track interleavings find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-115",
            "claim": "General coverage-guided fuzzers miss interleaving-dependent bugs, and fuzzers that track thread interleavings find new concurrency bugs faster",
            "grade": "moderate",
            "boundary": "MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint [158]. SegFuzz found 21 new Linux kernel concurrency bugs and known bugs 4.1 times faster [159]. SECT gave an 11.4x speed-up in bug exposure and 8 new kernel bugs [160]. Mostly C and kernel code, measured by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                },
                {
                    "n": 159,
                    "title": "SegFuzz: Segmentizing Thread Interleaving to Discover Kernel Concurrency Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:67d52c4a-1942-4f00-9590-7bb2776a9736/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2023
                },
                {
                    "n": 160,
                    "title": "Concurrency Testing in the Linux Kernel via eBPF",
                    "url": "https://consensus.app/papers/details/w:ab9da6ab-199d-495f-8575-28ef4c6c7971/?utm_source=claude_desktop",
                    "authors": "Jiacheng Xu",
                    "year": 2026
                }
            ]
        }
    ],
    "What did IBM do about that barrier error?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-87",
            "claim": "Systematic litmus testing of real multiprocessors finds behaviour that vendor documents do not settle, and it found a rare implementation error in the Power 5 memory barriers",
            "grade": "moderate",
            "boundary": "Automatically generated litmus tests run on Power hardware [118]. IBM provided a workaround, and Power 6 did not show the error. One processor family, so it does not say how often hardware errata occur",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        }
    ],
    "What did inversion control do in those experiments?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-68",
            "claim": "Priority inversion is not only a real-time problem: on Android, low-priority threads often block the UI thread long enough to drop frames, and priority inheritance does not remove the long blockings",
            "grade": "moderate",
            "boundary": "UI thread blocked for up to 210 ms, with priority inversions strongly correlated with janky frames (Pearson r = 0.79) on Android phones [106]. Ada real-time experiments showed priority inversion as a principal obstacle and that inversion control improved results [105]. [106] is a preprint, measured on a Google Pixel 8",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "SuperPass: Fast-Tracking Blocking Threads to Mitigate Priority Inversion on Mobile Devices",
                    "url": "https://consensus.app/papers/details/w:67a60d47-126f-4f47-a4e3-a616a9ce2f99/?utm_source=claude_desktop",
                    "authors": "Lei Li",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Priority inversion and its control: An experimental investigation",
                    "url": "https://consensus.app/papers/details/w:add460c8-c2cc-44bf-9490-5b9fd6d924f8/?utm_source=claude_desktop",
                    "authors": "Douglass Locke",
                    "year": 1988
                }
            ]
        }
    ],
    "What did it find in AbstractQueuedSynchronizer?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-38",
            "claim": "Standard library concurrent collections ship concurrency bugs, and a violation can show in only tens of executions out of millions",
            "grade": "moderate",
            "boundary": "A bug in Java's ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer [47]. The rate is from a preprint on JDK objects [48]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Exposing Non-Atomic Methods of Concurrent Objects",
                    "url": "https://consensus.app/papers/details/w:bbc0968c-7337-439e-ab37-e7a2d28e528f/?utm_source=claude_desktop",
                    "authors": "Michael Emmi and Constantin Enea",
                    "year": 2017
                }
            ]
        }
    ],
    "What did it find in every codebase evaluated?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-103",
            "claim": "Static race detection is practical on large industrial codebases and finds many real races that developers fix",
            "grade": "strong",
            "boundary": "RacerD flagged more than 2,500 issues that Facebook developers fixed before production in its first year [138]. Tens to hundreds of previously unknown bugs with few false alarms in Java programs [136]. New races in every codebase evaluated, more than 40 confirmed or fixed, including Linux, Redis and Firefox Android [139]. RacerD favours high-confidence reports over proving absence",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "RacerD: compositional static race detection",
                    "url": "https://consensus.app/papers/details/w:6184611d-2dae-4635-a614-9d81f5c63688/?utm_source=claude_desktop",
                    "authors": "Sam Blackshear",
                    "year": 2018
                },
                {
                    "n": 136,
                    "title": "Effective static race detection for Java",
                    "url": "https://consensus.app/papers/details/w:fba5805e-3082-4e34-8846-400c879768b2/?utm_source=claude_desktop",
                    "authors": "Mayur Naik",
                    "year": 2006
                },
                {
                    "n": 139,
                    "title": "When threads meet events: efficient and precise static race detection with origins",
                    "url": "https://consensus.app/papers/details/w:2ab60956-00c8-4e11-8572-a7cd7263130c/?utm_source=claude_desktop",
                    "authors": "Bozhen Liu",
                    "year": 2021
                }
            ]
        }
    ],
    "What did it find in those three mature projects?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-16",
            "claim": "Controlled concurrency testing finds more bugs than chaos scheduling or a model checker: one platform found 87 percent of 53 known bugs against 49 to 51 percent, and 18 new bugs in Kafka, Lucene and Guava",
            "grade": "moderate",
            "boundary": "Two Java benchmark suites and 2,664 tests from three mature projects",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "What did it find that those tools missed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-100",
            "claim": "Code that uses C and C++11 atomics is hard to get right: a tool that explores a larger part of the C/C++ memory model found bugs in every benchmark application, including bugs that other tools missed",
            "grade": "moderate",
            "boundary": "Benchmark applications only, compared against tsan11 and tsan11rec [134]. The fragment includes behaviours that ARM processors exhibit",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "C11Tester: a race detector for C/C++ atomics",
                    "url": "https://consensus.app/papers/details/w:3ce26bf9-6c7d-45f6-8747-67c3e9da88a9/?utm_source=claude_desktop",
                    "authors": "Weiyu Luo and Brian Charles Demsky",
                    "year": 2021
                }
            ]
        }
    ],
    "What did low-pause collectors cost compared with stop-the-world ones?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-47",
            "claim": "Low-pause garbage collectors do not guarantee low application latency: they cost more CPU and sometimes give worse latency than stop-the-world collectors",
            "grade": "moderate",
            "boundary": "Five OpenJDK 17 collectors [58]. Lucene and 17 workloads [59]",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Distilling the Real Cost of Production Garbage Collectors",
                    "url": "https://consensus.app/papers/details/w:4ae70122-f34a-4bcb-8e97-4b3ed19eb710/?utm_source=claude_desktop",
                    "authors": "Zixian Cai",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        }
    ],
    "What did measurement find one direct switch costs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-129",
            "claim": "The direct cost of a context switch is small on modern processors, about 1 to 2 microseconds, and the drastic slowdowns under oversubscription come from the kernel sleep and wakeup path and from busy-waiting",
            "grade": "moderate",
            "boundary": "One comprehensive study [187]. Its fixes gave up to 77 percent for blocking and 19x for busy-waiting applications against vanilla Linux. Oversubscription can help or hurt cache and TLB behaviour [187]",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-138",
            "claim": "Running more threads than cores is slow because context switches are expensive",
            "grade": "folklore",
            "boundary": "Documented as common by [187], which states that oversubscription is widely believed to bring prohibitive overhead from excessive context switches. Contradicted by [187], where the direct switch cost of 1 to 2 microseconds caused no noticeable slowdown for most applications and the real causes were the sleep and wakeup path and busy-waiting, and by [185], where modest oversubscription raised system throughput by 27 percent",
            "role": "distractor",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                },
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                }
            ]
        }
    ],
    "What did measurement on a Pixel 8 phone show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-68",
            "claim": "Priority inversion is not only a real-time problem: on Android, low-priority threads often block the UI thread long enough to drop frames, and priority inheritance does not remove the long blockings",
            "grade": "moderate",
            "boundary": "UI thread blocked for up to 210 ms, with priority inversions strongly correlated with janky frames (Pearson r = 0.79) on Android phones [106]. Ada real-time experiments showed priority inversion as a principal obstacle and that inversion control improved results [105]. [106] is a preprint, measured on a Google Pixel 8",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "SuperPass: Fast-Tracking Blocking Threads to Mitigate Priority Inversion on Mobile Devices",
                    "url": "https://consensus.app/papers/details/w:67a60d47-126f-4f47-a4e3-a616a9ce2f99/?utm_source=claude_desktop",
                    "authors": "Lei Li",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Priority inversion and its control: An experimental investigation",
                    "url": "https://consensus.app/papers/details/w:add460c8-c2cc-44bf-9490-5b9fd6d924f8/?utm_source=claude_desktop",
                    "authors": "Douglass Locke",
                    "year": 1988
                }
            ]
        }
    ],
    "What did modest oversubscription do to system throughput?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-131",
            "claim": "Modest oversubscription can raise system throughput when parallel applications share a machine, and cooperative scheduling removes most of the cost of more ready threads than cores",
            "grade": "moderate",
            "boundary": "NAS Parallel Benchmarks in MPI, OpenMP and UPC: modest oversubscription improved system throughput by 27 percent, and sharing cores beat partitioning [185]. A user-space cooperative scheduler gave up to 2.4x in oversubscribed multi-process workloads [186]. HPC workloads, not request-serving services",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                },
                {
                    "n": 186,
                    "title": "Rethinking Thread Scheduling under Oversubscription: A User-Space Framework for Coordinating Multi-runtime and Multi-process Workloads",
                    "url": "https://consensus.app/papers/details/w:0527c5a9-dbd6-459c-88b5-a939b41e0766/?utm_source=claude_desktop",
                    "authors": "Aleix Roca and Vicenç Beltrán",
                    "year": 2026
                }
            ]
        }
    ],
    "What did multicore experiments show past some thread count?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-45",
            "claim": "Synchronisation, communication and shared hardware cut parallel speedup below what Amdahl's law predicts, and more threads can even run slower",
            "grade": "moderate",
            "boundary": "A model with simulation [55], repeatable multicore experiments [56], and a cross-language benchmark [57]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "The effect of communication and synchronization on Amdahl's law in multicore systems",
                    "url": "https://consensus.app/papers/details/w:ec43458a-4515-4265-a575-b12d68fd7192/?utm_source=claude_desktop",
                    "authors": "Leonid Yavits",
                    "year": 2013
                },
                {
                    "n": 56,
                    "title": "Empirical study of Amdahl's law on multicore processors",
                    "url": "https://consensus.app/papers/details/w:0ae65220-3769-4293-9b7c-2c77fbfdd71d/?utm_source=claude_desktop",
                    "authors": "Carsten Bruns and Sid Ahmed Ali Touati",
                    "year": 2019
                },
                {
                    "n": 57,
                    "title": "Investigating Parallel Scaling Bottlenecks Across Rust, Julia, Haskell, and Python: Workload–Runtime Signatures",
                    "url": "https://consensus.app/papers/details/w:757433be-8223-47cd-9303-64d5d91b83d7/?utm_source=claude_desktop",
                    "authors": "Muhammad Hassam Aslam khan",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-46",
            "claim": "Adding threads or cores always makes a parallel program faster",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [56], where resource sharing caused slowdowns, and by [55]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did NUMA-aware locks give on real applications?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-127",
            "claim": "On multi-socket machines, locks that keep ownership on one NUMA node outperform NUMA-oblivious locks under contention and can speed up real applications",
            "grade": "moderate",
            "boundary": "Linux kernel mutex and read-write semaphore variants gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations on 120 cores [182]. A compact NUMA-aware lock matched MCS on one thread and beat it under contention [181]. Lock designers' own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Scalable NUMA-aware Blocking Synchronization Primitives.",
                    "url": "https://consensus.app/papers/details/w:7c223360-6055-47e0-b3b4-98479d990579/?utm_source=claude_desktop",
                    "authors": "Sanidhya Kashyap",
                    "year": 2017
                },
                {
                    "n": 181,
                    "title": "Compact NUMA-aware Locks",
                    "url": "https://consensus.app/papers/details/w:c20dab56-0a56-4fdd-a7e5-1cb92112cb57/?utm_source=claude_desktop",
                    "authors": "Dave Dice and Alex Kogan",
                    "year": 2019
                }
            ]
        }
    ],
    "What did oversubscription do to that cache behavior?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-129",
            "claim": "The direct cost of a context switch is small on modern processors, about 1 to 2 microseconds, and the drastic slowdowns under oversubscription come from the kernel sleep and wakeup path and from busy-waiting",
            "grade": "moderate",
            "boundary": "One comprehensive study [187]. Its fixes gave up to 77 percent for blocking and 19x for busy-waiting applications against vanilla Linux. Oversubscription can help or hurt cache and TLB behaviour [187]",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                }
            ]
        }
    ],
    "What did practitioners report hinders TLA+ adoption?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-120",
            "claim": "In industrial use, TLA+ model checking is applied mostly at early design and in debugging, and practitioners report that it finds subtle bugs such as race conditions and deadlocks, but a steep learning curve hinders adoption",
            "grade": "moderate",
            "boundary": "16 industrial papers over a decade: early design in 81 percent, debugging in 44 percent, implementation in 38 percent. Only 3 papers (19 percent) linked the model to the code automatically [157]. Self-reported benefits, not measured against a control",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "A Systematic Literature Review on a Decade of Industrial TLA+ Practice",
                    "url": "https://consensus.app/papers/details/w:b43c4e9e-4db0-4804-b13e-2f040a89e216/?utm_source=claude_desktop",
                    "authors": "Roman Bögli",
                    "year": 2024
                }
            ]
        }
    ],
    "What did priority inheritance do to the long blockings?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-68",
            "claim": "Priority inversion is not only a real-time problem: on Android, low-priority threads often block the UI thread long enough to drop frames, and priority inheritance does not remove the long blockings",
            "grade": "moderate",
            "boundary": "UI thread blocked for up to 210 ms, with priority inversions strongly correlated with janky frames (Pearson r = 0.79) on Android phones [106]. Ada real-time experiments showed priority inversion as a principal obstacle and that inversion control improved results [105]. [106] is a preprint, measured on a Google Pixel 8",
            "role": "key",
            "sources": [
                {
                    "n": 106,
                    "title": "SuperPass: Fast-Tracking Blocking Threads to Mitigate Priority Inversion on Mobile Devices",
                    "url": "https://consensus.app/papers/details/w:67a60d47-126f-4f47-a4e3-a616a9ce2f99/?utm_source=claude_desktop",
                    "authors": "Lei Li",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Priority inversion and its control: An experimental investigation",
                    "url": "https://consensus.app/papers/details/w:add460c8-c2cc-44bf-9490-5b9fd6d924f8/?utm_source=claude_desktop",
                    "authors": "Douglass Locke",
                    "year": 1988
                }
            ]
        }
    ],
    "What did RCU cost in code complexity?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-92",
            "claim": "For read-mostly kernel workloads, read-copy-update gave performance gains from tens of percent to an order of magnitude over traditional locking, with little or no increase in code complexity",
            "grade": "moderate",
            "boundary": "Micro-benchmarks and system-level benchmarks in one dissertation by the inventor of RCU [122]. Writers pay substantial overhead, so it does not cover write-heavy workloads",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "What did refactoring those async anti-patterns do?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-74",
            "claim": "Anti-patterns in promise and async/await code are pervasive in popular JavaScript projects, and removing them can make the code faster",
            "grade": "moderate",
            "boundary": "2.6K static instances of 8 anti-patterns in 20 popular repositories, executed 24K times, such as redundant await and await inside loops. Most examined instances could be refactored away, and in a few cases the refactoring reduced execution time [103]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "DrAsync: identifying and visualizing anti-patterns in asynchronous JavaScript",
                    "url": "https://consensus.app/papers/details/w:9933cf69-551a-414a-9fd4-a2dd84b26ea8/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte",
                    "year": 2022
                }
            ]
        }
    ],
    "What did researchers find in Rust's own standard library?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-53",
            "claim": "Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance",
            "grade": "moderate",
            "boundary": "2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64]",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Understanding Atomics and Memory Ordering Issues in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop",
                    "authors": "Cheng Wang",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Miri: Practical Undefined Behavior Detection for Rust",
                    "url": "https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop",
                    "authors": "Ralf Jung",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Dynamic race detection for C++11",
                    "url": "https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop",
                    "authors": "Christopher Lidbury and Alastair F. Donaldson",
                    "year": 2017
                }
            ]
        }
    ],
    "What did researchers find those Power documents to be?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-88",
            "claim": "Vendor memory model documents for x86 and Power are ambiguous prose, and a formal x86 model built from the Intel and AMD specifications of the time was unsound against real hardware",
            "grade": "moderate",
            "boundary": "The earlier x86-CC model was replaced by x86-TSO for this reason [119]. The ambiguity of x86 and Power documentation is stated in [118]. Architecture specifications, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Better x86 Memory Model: x86-TSO",
                    "url": "https://consensus.app/papers/details/w:0367aea7-1221-48e8-bdd9-19ab1c2f1c36/?utm_source=claude_desktop",
                    "authors": "Scott Owens",
                    "year": 2009
                },
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-101",
            "claim": "x86 hardware gives sequentially consistent memory, so threads see writes in program order",
            "grade": "folklore",
            "boundary": "Documented as common by [119], which says most work on semantics and verification assumed sequentially consistent memory and that relaxed models caused widespread confusion. Contradicted by [119], where x86 behaves as TSO with local write buffers, and by [120], where a program correct under sequential consistency can fail under TSO. The documenting source is about researchers and specifications, not a survey of practitioners",
            "role": "distractor",
            "sources": [
                {
                    "n": 119,
                    "title": "A Better x86 Memory Model: x86-TSO",
                    "url": "https://consensus.app/papers/details/w:0367aea7-1221-48e8-bdd9-19ab1c2f1c36/?utm_source=claude_desktop",
                    "authors": "Scott Owens",
                    "year": 2009
                },
                {
                    "n": 120,
                    "title": "Time, Fences and the Ordering of Events in TSO",
                    "url": "https://consensus.app/papers/details/w:83f1b644-3b0a-4c08-ab73-2deed22a5700/?utm_source=claude_desktop",
                    "authors": "Raïssa Nataf and Yoram Moses",
                    "year": 2025
                }
            ]
        }
    ],
    "What did static analysis of 100 popular npm packages find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-73",
            "claim": "Promise-based JavaScript often lacks rejection handlers, so an exception becomes a rejected promise that no code reports and the error disappears silently",
            "grade": "moderate",
            "boundary": "A dynamic analysis of 12 open-source Node.js applications found common promise anti-patterns, including missing reject reactions that silently ignore raised exceptions [88]. A static analysis of 100 popular npm packages found 15 undocumented missing handlers in 7 projects [89]. [89] is a PhD thesis",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Finding broken promises in asynchronous JavaScript programs",
                    "url": "https://consensus.app/papers/details/w:019b2bad-c122-46bf-8690-534b7951332c/?utm_source=claude_desktop",
                    "authors": "Saba Alimadadi",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Pushing the Boundaries of JavaScript Static Analysis",
                    "url": "https://consensus.app/papers/details/w:babb6710-7758-46f0-ba0b-26c6130f8684/?utm_source=claude_desktop",
                    "authors": "Madhurima Chakraborty",
                    "year": 2025
                }
            ]
        }
    ],
    "What did studies of Linux kernel races find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-109",
            "claim": "Kernel races are a recurring source of exploitable security vulnerabilities, including privilege escalation",
            "grade": "strong",
            "boundary": "101 race-condition CVEs in Linux from 2007 to 2017, and Dirty COW went unnoticed for years [151], a preprint. LR-Miner found 200 harmful races and 10 received CVE IDs [140]. Razzer found 30 new races, 16 patched, with use-after-free writes that can escalate privilege [152]. KERAT bugs received 10 CVE IDs [153]. Kernel code only",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Understanding Concurrency Vulnerabilities in Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:3c19012c-1489-4cb1-af1b-4cf927b58598/?utm_source=claude_desktop",
                    "authors": "Zunchen Huang",
                    "year": 2022
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                },
                {
                    "n": 152,
                    "title": "Razzer: Finding Kernel Race Bugs through Fuzzing",
                    "url": "https://consensus.app/papers/details/w:9f1a19c2-f3ab-43b1-83ac-f0d7d6b578e4/?utm_source=claude_desktop",
                    "authors": "Dae R. Jeong",
                    "year": 2019
                },
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "What did studies of real Rust bugs find in safe code?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-32",
            "claim": "Memory-safe languages do not remove concurrency bugs: data races still occur in safe Rust code, and most memory and concurrency vulnerabilities sit in unsafe code",
            "grade": "moderate",
            "boundary": "100 and 170 Rust bugs from open-source projects [40][41]. 433 ecosystem vulnerabilities, 77 percent of the memory and concurrency ones in unsafe code [42]",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Understanding memory and thread safety practices and issues in real-world Rust programs",
                    "url": "https://consensus.app/papers/details/w:3c61f7d6-29b8-4745-beb8-648134252534/?utm_source=claude_desktop",
                    "authors": "Boqin Qin",
                    "year": 2020
                },
                {
                    "n": 41,
                    "title": "Fearless Concurrency? Understanding Concurrent Programming Safety in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:0e8d6cbc-4f0b-4484-b2ce-283a891ea87a/?utm_source=claude_desktop",
                    "authors": "Zeming Yu",
                    "year": 2019
                },
                {
                    "n": 42,
                    "title": "A Closer Look at the Security Risks in the Rust Ecosystem",
                    "url": "https://consensus.app/papers/details/w:dc3f2f28-17e6-4317-a820-1c0a5100ace6/?utm_source=claude_desktop",
                    "authors": "Xiaoye Zheng",
                    "year": 2023
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did systematic litmus testing find in Power 5?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-87",
            "claim": "Systematic litmus testing of real multiprocessors finds behaviour that vendor documents do not settle, and it found a rare implementation error in the Power 5 memory barriers",
            "grade": "moderate",
            "boundary": "Automatically generated litmus tests run on Power hardware [118]. IBM provided a workaround, and Power 6 did not show the error. One processor family, so it does not say how often hardware errata occur",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        }
    ],
    "What did systematic testing find in long-stressed Microsoft systems?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-15",
            "claim": "Stress testing gives inadequate and unpredictable interleaving coverage: systematic testing found bugs in systems that had been stress-tested for months",
            "grade": "strong",
            "boundary": "Microsoft systems [19][20], Azure services and open-source systems [21], and mature Java projects [22]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "CHESS: A Systematic Testing Tool for Concurrent Software",
                    "url": "https://consensus.app/papers/details/w:9b28dd48-2db4-41a4-a3f4-c29dd521ce29/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi and Shaz Qadeer"
                },
                {
                    "n": 20,
                    "title": "Systematic concurrency testing using CHESS",
                    "url": "https://consensus.app/papers/details/w:f3041232-0470-4e40-bd4e-f1388bc82bdc/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi",
                    "year": 2008
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-124",
            "claim": "If a concurrent test passes when it is rerun many times or under stress, the code has no concurrency bug",
            "grade": "folklore",
            "boundary": "Documented as common by [22], where mature Java projects that use much concurrency still rely on naive repeated stress testing in a loop, by [47], where programmers write many stress tests every day, and by [23], where concurrency bugs are mostly ignored in standard industry practice. Contradicted by [22], where controlled scheduling found 18 bugs behind 371 tests in Kafka, Lucene and Guava, and by [47], where new bugs were found in Java's ConcurrentLinkedDeque and AbstractQueuedSynchronizer. Related to concurrency-15 and -18 but states the belief",
            "role": "distractor",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "What did systematic testing find in such stress-tested systems?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-15",
            "claim": "Stress testing gives inadequate and unpredictable interleaving coverage: systematic testing found bugs in systems that had been stress-tested for months",
            "grade": "strong",
            "boundary": "Microsoft systems [19][20], Azure services and open-source systems [21], and mature Java projects [22]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "CHESS: A Systematic Testing Tool for Concurrent Software",
                    "url": "https://consensus.app/papers/details/w:9b28dd48-2db4-41a4-a3f4-c29dd521ce29/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi and Shaz Qadeer"
                },
                {
                    "n": 20,
                    "title": "Systematic concurrency testing using CHESS",
                    "url": "https://consensus.app/papers/details/w:f3041232-0470-4e40-bd4e-f1388bc82bdc/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi",
                    "year": 2008
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-124",
            "claim": "If a concurrent test passes when it is rerun many times or under stress, the code has no concurrency bug",
            "grade": "folklore",
            "boundary": "Documented as common by [22], where mature Java projects that use much concurrency still rely on naive repeated stress testing in a loop, by [47], where programmers write many stress tests every day, and by [23], where concurrency bugs are mostly ignored in standard industry practice. Contradicted by [22], where controlled scheduling found 18 bugs behind 371 tests in Kafka, Lucene and Guava, and by [47], where new bugs were found in Java's ConcurrentLinkedDeque and AbstractQueuedSynchronizer. Related to concurrency-15 and -18 but states the belief",
            "role": "distractor",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "What did systematic testing of JDK concurrent classes find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-38",
            "claim": "Standard library concurrent collections ship concurrency bugs, and a violation can show in only tens of executions out of millions",
            "grade": "moderate",
            "boundary": "A bug in Java's ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer [47]. The rate is from a preprint on JDK objects [48]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Exposing Non-Atomic Methods of Concurrent Objects",
                    "url": "https://consensus.app/papers/details/w:bbc0968c-7337-439e-ab37-e7a2d28e528f/?utm_source=claude_desktop",
                    "authors": "Michael Emmi and Constantin Enea",
                    "year": 2017
                }
            ]
        }
    ],
    "What did tests of 28 locks on 40 applications find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-60",
            "claim": "No single mutex algorithm is best for real applications, and every optimized lock harms some of them",
            "grade": "moderate",
            "boundary": "19 lock algorithms on 36 realistic applications: no lock was best for more than 50 percent of workloads, and every lock was harmful for several applications [82]. A follow-up with 28 locks on 40 applications and four multicore machines found that no lock is systematically the best and that choosing one is difficult [84]. Same research group. Throughput, energy and tail latency on NUMA multicore machines",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Multicore Locks: The Case Is Not Closed Yet",
                    "url": "https://consensus.app/papers/details/w:56ee5c08-6cc3-48a0-b9e3-c88e92b5aa4a/?utm_source=claude_desktop",
                    "authors": "Hugo Guiroux",
                    "year": 2016
                },
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "What did that detector get wrong, per one study?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-53",
            "claim": "Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance",
            "grade": "moderate",
            "boundary": "2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64]",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Understanding Atomics and Memory Ordering Issues in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop",
                    "authors": "Cheng Wang",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Miri: Practical Undefined Behavior Detection for Rust",
                    "url": "https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop",
                    "authors": "Ralf Jung",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Dynamic race detection for C++11",
                    "url": "https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop",
                    "authors": "Christopher Lidbury and Alastair F. Donaldson",
                    "year": 2017
                }
            ]
        }
    ],
    "What did that executor analyzer find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-55",
            "claim": "Tasks that block while they wait for other tasks in a bounded thread pool can deadlock the pool, and executor misuse is a defect class of its own",
            "grade": "moderate",
            "boundary": "A real-time task model [68] and a bounded-buffer example [69] show the deadlock. A static analyzer found 50 new executor misuses in open-source Java systems, 24 confirmed [70]",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Analyzing Parallel Real-Time Tasks Implemented with Thread Pools",
                    "url": "https://consensus.app/papers/details/w:58fb669f-8523-4173-ad3a-cda3cfad13df/?utm_source=claude_desktop",
                    "authors": "Daniel Casini",
                    "year": 2019
                },
                {
                    "n": 69,
                    "title": "Synchronization in a Thread-Pool Model and its Application in Parallel Computing.",
                    "url": "https://consensus.app/papers/details/w:bdffaad2-40c6-465e-88c8-315683024997/?utm_source=claude_desktop",
                    "authors": "Masaaki Mizuno",
                    "year": 2003
                },
                {
                    "n": 70,
                    "title": "From Thread to Pool: Modeling and Static Detection of Thread Pool Misuses in Java Programs",
                    "url": "https://consensus.app/papers/details/w:34b5d2f6-fae6-472b-b523-cd785cbb20a6/?utm_source=claude_desktop",
                    "authors": "Baoquan Cui",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that give on some file system operations?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-127",
            "claim": "On multi-socket machines, locks that keep ownership on one NUMA node outperform NUMA-oblivious locks under contention and can speed up real applications",
            "grade": "moderate",
            "boundary": "Linux kernel mutex and read-write semaphore variants gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations on 120 cores [182]. A compact NUMA-aware lock matched MCS on one thread and beat it under contention [181]. Lock designers' own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Scalable NUMA-aware Blocking Synchronization Primitives.",
                    "url": "https://consensus.app/papers/details/w:7c223360-6055-47e0-b3b4-98479d990579/?utm_source=claude_desktop",
                    "authors": "Sanidhya Kashyap",
                    "year": 2017
                },
                {
                    "n": 181,
                    "title": "Compact NUMA-aware Locks",
                    "url": "https://consensus.app/papers/details/w:c20dab56-0a56-4fdd-a7e5-1cb92112cb57/?utm_source=claude_desktop",
                    "authors": "Dave Dice and Alex Kogan",
                    "year": 2019
                }
            ]
        }
    ],
    "What did that scheduler give those oversubscribed workloads?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-131",
            "claim": "Modest oversubscription can raise system throughput when parallel applications share a machine, and cooperative scheduling removes most of the cost of more ready threads than cores",
            "grade": "moderate",
            "boundary": "NAS Parallel Benchmarks in MPI, OpenMP and UPC: modest oversubscription improved system throughput by 27 percent, and sharing cores beat partitioning [185]. A user-space cooperative scheduler gave up to 2.4x in oversubscribed multi-process workloads [186]. HPC workloads, not request-serving services",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                },
                {
                    "n": 186,
                    "title": "Rethinking Thread Scheduling under Oversubscription: A User-Space Framework for Coordinating Multi-runtime and Multi-process Workloads",
                    "url": "https://consensus.app/papers/details/w:0527c5a9-dbd6-459c-88b5-a939b41e0766/?utm_source=claude_desktop",
                    "authors": "Aleix Roca and Vicenç Beltrán",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that tool find at Arm?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-89",
            "claim": "Mainstream compilers and runtimes miscompile concurrent code against their own memory model, in ways that only show when the miscompiled code runs beside other threads",
            "grade": "moderate",
            "boundary": "Mistaken write introductions in the latest gcc release of 2013 [132]. A tool deployed in industry regression testing at Arm found bugs that other techniques missed [133]. The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report [117]. Counts of such bugs are not given",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Compiler testing via a theory of sound optimisations in the C11/C++11 memory model",
                    "url": "https://consensus.app/papers/details/w:6b866764-6187-4039-8a49-e89e61ba053e/?utm_source=claude_desktop",
                    "authors": "Robin Morisset",
                    "year": 2013
                },
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Compiling Volatile Correctly in Java",
                    "url": "https://consensus.app/papers/details/w:c94e2037-2f45-4071-b04b-7dc508069612/?utm_source=claude_desktop",
                    "authors": "Siqi Liu",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the checker find in libcds?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-118",
            "claim": "Bounded model checking of concurrent libraries finds linearizability bugs that need only a few operations: data structures known to be linearizable under sequential consistency failed under weak memory with minimal counterexamples of 4 to 7 calls",
            "grade": "moderate",
            "boundary": "C and C++ concurrent library benchmarks, plus an unknown bug in libcds, a library with more than 2.5k GitHub stars [161]. Bounded clients of up to 7 to 9 method calls. One tool, one study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RELINCHE: Automatically Checking Linearizability under Relaxed Memory Consistency",
                    "url": "https://consensus.app/papers/details/w:deebbfd5-24a0-48bb-8975-14826f8f9d70/?utm_source=claude_desktop",
                    "authors": "Pavel Golovin",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the second tool find that GCatch missed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-82",
            "claim": "Channel-related blocking bugs in Go outrun the static tools built to find them, so each tool catches only part of them",
            "grade": "moderate",
            "boundary": "GCatch found 149 unknown channel blocking bugs in 21 Go applications [12]. A second tool found 104 blocking errors that GCatch missed in 6 large Go programs, and on 24 benchmark kernels of real channel bugs it found 12 while GCatch found 10 [108]",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the study find those techniques lack?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-19",
            "claim": "Concurrent software testing techniques lack empirical validation, and controlled experiments are rare",
            "grade": "moderate",
            "boundary": "A systematic mapping study published in 2018",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Empirical research on concurrent software testing: A systematic mapping study",
                    "url": "https://consensus.app/papers/details/w:2f65e1f3-2b73-496e-b2cd-98c823ca595c/?utm_source=claude_desktop",
                    "authors": "Silvana Morita Melo",
                    "year": 2018
                }
            ]
        }
    ],
    "What did their locks often protect?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-39",
            "claim": "Learners can name the cause of a concurrency issue, but about half fail to remove it: they tie locks to code rather than to data, and make critical sections too short",
            "grade": "moderate",
            "boundary": "216 exam answers in two university courses [38]. Student teams [49]",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "A Student's View of Concurrency - A Study of Common Mistakes in Introductory Courses on Concurrency",
                    "url": "https://consensus.app/papers/details/w:66175c04-ac93-46e9-a100-9bead0710ae2/?utm_source=claude_desktop",
                    "authors": "Filip Strömbäck",
                    "year": 2019
                },
                {
                    "n": 49,
                    "title": "Does Transactional Memory Keep Its Promises? Results from an Empirical Study",
                    "url": "https://consensus.app/papers/details/w:ef9f5de2-4bc3-4ab4-aa83-f7fdc0aa8dcb/?utm_source=claude_desktop",
                    "authors": "Pankratius"
                }
            ]
        }
    ],
    "What did those atomics prevent the processor from doing?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-98",
            "claim": "Compare-and-swap and fetch-and-add have comparable latency as single instructions, but inside a concurrent data structure CAS costs more because its retry loop wastes work",
            "grade": "moderate",
            "boundary": "Instruction-level benchmarks on Haswell, Xeon Phi, Ivy Bridge and Bulldozer, where atomics also allowed no instruction-level parallelism [129]. Counter, stack and queue models on 72-core and 14-core Xeons [131]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the Cost of Atomic Operations on Modern Architectures",
                    "url": "https://consensus.app/papers/details/w:2c966180-3ee0-4167-945c-0c2dc6c36562/?utm_source=claude_desktop",
                    "authors": "Hermann Schweizer",
                    "year": 2015
                },
                {
                    "n": 131,
                    "title": "Performance Analysis and Modelling of Concurrent Multi-access Data Structures",
                    "url": "https://consensus.app/papers/details/w:febbf117-b235-49ab-a83b-5bed9baee68e/?utm_source=claude_desktop",
                    "authors": "Adones Rukundo",
                    "year": 2022
                }
            ]
        }
    ],
    "What did those collector threads compete with?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-49",
            "claim": "Garbage collection is a major source of tail latency in managed-runtime services, and concurrent collector threads compete with worker threads",
            "grade": "moderate",
            "boundary": "Cassandra, HBase and Solr in a multi-tenant setting [60]. Lucene [59]",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Improving Concurrent GC for Latency Critical Services in Multi-tenant Systems",
                    "url": "https://consensus.app/papers/details/w:6f072dcd-c12c-4085-bd15-f117e7ecebce/?utm_source=claude_desktop",
                    "authors": "Junxian Zhao",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        }
    ],
    "What did those engineers name as a main source?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-58",
            "claim": "Professional developers name the mismatch between sequential reasoning and concurrent execution as a main source of debugging difficulty, and irreproducible behaviour is among the hardest concurrency topics they ask about",
            "grade": "moderate",
            "boundary": "Interviews with 15 Microsoft engineers [75]. Stack Overflow questions, a preprint [76]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Debugging Revisited: Toward Understanding the Debugging Needs of Contemporary Software Developers",
                    "url": "https://consensus.app/papers/details/w:99b05e4d-6f87-4146-af3b-57040cf6d4c5/?utm_source=claude_desktop",
                    "authors": "Lucas M. Layman",
                    "year": 2013
                },
                {
                    "n": 76,
                    "title": "Interests, Difficulties, Sentiments, and Tool Usages of Concurrency Developers: A Large-Scale Study on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:02c8698c-1701-4a2b-8bdb-54149e687d46/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2021
                }
            ]
        }
    ],
    "What did those lifecycle bugs often lead to?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-90",
            "claim": "Cross-architecture ordering bugs are not only instruction reorderings: about 41 percent of 58 real bugs were object lifecycle ordering violations, often with use-after-free",
            "grade": "moderate",
            "boundary": "24 of 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others [61]. The same study found mismatches between root causes and the repairs developers chose. Complements concurrency-51, which keys the 55 percent instruction-level share",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                }
            ]
        }
    ],
    "What did those litmus tests find beyond the vendor documents?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-87",
            "claim": "Systematic litmus testing of real multiprocessors finds behaviour that vendor documents do not settle, and it found a rare implementation error in the Power 5 memory barriers",
            "grade": "moderate",
            "boundary": "Automatically generated litmus tests run on Power hardware [118]. IBM provided a workaround, and Power 6 did not show the error. One processor family, so it does not say how often hardware errata occur",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        }
    ],
    "What did tuning core choice and line state give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-99",
            "claim": "The cost of an atomic operation depends on where its cache line sits: core choice and cache-line state changed latency by about 1.5x and 1.3x on average, and tuning them raised throughput by 1.1x to 7.2x",
            "grade": "moderate",
            "boundary": "x86-64 processors from K10 to Westmere-EP, one benchmark [128]. Load was the cheapest operation and successful CAS and store the most expensive",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Evaluating the performance of atomic operations on modern multicore systems",
                    "url": "https://consensus.app/papers/details/w:0438634c-9adc-47c9-a02d-6d2623f2fc64/?utm_source=claude_desktop",
                    "authors": "Evgeniy A. Goncharenko",
                    "year": 2019
                }
            ]
        }
    ],
    "What do counts taken from bug reports show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-07",
            "claim": "Data races are the most common type of reported concurrency bug, about half of them, and livelock is the least common",
            "grade": "moderate",
            "boundary": "The same five open-source projects, classified from bug reports",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "What do Erlang and Scala actor programs still show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-84",
            "claim": "Actor programs show message order violations and communication deadlocks, and current analysis and testing tools do not address livelocks and behavioral deadlocks",
            "grade": "moderate",
            "boundary": "A taxonomy of actor concurrency bugs reported in the literature. Process-actor languages such as Erlang and Scala show communication deadlocks, message order violations and memory inconsistencies. Tools focus on communication deadlocks and message protocol violations [109]. Literature taxonomy, not a bug-frequency count",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "A Study of Concurrency Bugs and Advanced Development Support for Actor-based Programs",
                    "url": "https://consensus.app/papers/details/w:4aab95d9-2ad4-4ae9-8e5e-defb2459e15f/?utm_source=claude_desktop",
                    "authors": "Carmen Torres Lopez",
                    "year": 2018
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-85",
            "claim": "Passing messages over channels instead of sharing memory with locks prevents blocking bugs and deadlocks",
            "grade": "folklore",
            "boundary": "Documented as common by [12], where Go recommends channels as a less error-prone means of thread communication, and by [108], where avoiding errors with channels is a central reason for Go's popularity. Contradicted by [12], where misuse of channels caused 149 unknown blocking bugs in 21 Go applications, and by [108], where 104 more blocking errors were found in 6 programs",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "What do such analyzers produce in large numbers?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-65",
            "claim": "Most potential deadlocks that analysis tools report are not real, so each report needs confirmation before a developer acts on it",
            "grade": "moderate",
            "boundary": "Of 1,275 deadlock candidates in 4.5 million lines of Java, 146 were real deadlocks [97]. Static analyzers such as Chord and RacerX produce many false positives [96]. Existing dynamic analyses are imprecise, and replay classified 74 percent of reports automatically [98]. Java programs, research tools",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                },
                {
                    "n": 96,
                    "title": "Sound deadlock prediction",
                    "url": "https://consensus.app/papers/details/w:a3924a76-859f-4f2c-8eb6-e4b45a3deeb4/?utm_source=claude_desktop",
                    "authors": "Christian Gram Kalhauge and Jens Palsberg",
                    "year": 2018
                },
                {
                    "n": 98,
                    "title": "Trace driven dynamic deadlock detection and reproduction",
                    "url": "https://consensus.app/papers/details/w:5e8da7ea-81e8-4297-b2f9-fcea79aa9feb/?utm_source=claude_desktop",
                    "authors": "Malavika Samak and Murali Krishna Ramanathan",
                    "year": 2014
                }
            ]
        }
    ],
    "What do the scalable reader-writer lock designs trade away?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-63",
            "claim": "Reader-writer locks with a shared reader indicator stop scaling when many readers acquire them at once, even though readers do not exclude each other",
            "grade": "moderate",
            "boundary": "Reported and measured by three groups of lock designers: earlier reader-writer locks degraded under concurrent read acquisition on 256 hardware threads [85], a compact reader indicator suffers cache coherence traffic under read-dominated loads [86], and many rwlocks make readers contend [87]. The scalable fixes trade a larger lock footprint. [86] is a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Scalable reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:387d05e7-f91c-4ee8-996e-997be1a3b764/?utm_source=claude_desktop",
                    "authors": "Yossi Lev",
                    "year": 2009
                },
                {
                    "n": 86,
                    "title": "BRAVO -- Biased Locking for Reader-Writer Locks",
                    "url": "https://consensus.app/papers/details/w:d3d3c21b-c179-4701-88f0-a6bba7c569c7/?utm_source=claude_desktop",
                    "authors": "David Dice and Alex Kogan",
                    "year": 2018
                },
                {
                    "n": 87,
                    "title": "Scalable read-mostly synchronization using passive reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:27aba5e8-a2aa-4055-90ea-e46cf4a4fe3f/?utm_source=claude_desktop",
                    "authors": "Ran Liu",
                    "year": 2014
                }
            ]
        }
    ],
    "What do you do before you change the locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-65",
            "claim": "Most potential deadlocks that analysis tools report are not real, so each report needs confirmation before a developer acts on it",
            "grade": "moderate",
            "boundary": "Of 1,275 deadlock candidates in 4.5 million lines of Java, 146 were real deadlocks [97]. Static analyzers such as Chord and RacerX produce many false positives [96]. Existing dynamic analyses are imprecise, and replay classified 74 percent of reports automatically [98]. Java programs, research tools",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                },
                {
                    "n": 96,
                    "title": "Sound deadlock prediction",
                    "url": "https://consensus.app/papers/details/w:a3924a76-859f-4f2c-8eb6-e4b45a3deeb4/?utm_source=claude_desktop",
                    "authors": "Christian Gram Kalhauge and Jens Palsberg",
                    "year": 2018
                },
                {
                    "n": 98,
                    "title": "Trace driven dynamic deadlock detection and reproduction",
                    "url": "https://consensus.app/papers/details/w:5e8da7ea-81e8-4297-b2f9-fcea79aa9feb/?utm_source=claude_desktop",
                    "authors": "Malavika Samak and Murali Krishna Ramanathan",
                    "year": 2014
                }
            ]
        }
    ],
    "What do you do before you fix them all?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-35",
            "claim": "Many false sharing instances are not worth fixing, because the fix often yields a trivial improvement",
            "grade": "moderate",
            "boundary": "Stated as the motivation for impact prediction [45]. Mature, tuned programs rarely show it [43]",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                },
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                }
            ]
        }
    ],
    "What does C++ define a data race to mean?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-26",
            "claim": "A source-level data race has no defined meaning in C and C++, and every kind of \"benign\" race in the literature can break under legal compiler transformations or on other hardware",
            "grade": "moderate",
            "boundary": "C and C++, with Java's weak racy semantics as the contrast [33]. Demonstrated by construction, not measured across programs [34]",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                },
                {
                    "n": 33,
                    "title": "Data races are evil with no exceptions",
                    "url": "https://consensus.app/papers/details/w:fee90a58-72ff-45e1-ab53-67c2d5440cc4/?utm_source=claude_desktop",
                    "authors": "Sarita V. Adve",
                    "year": 2010
                },
                {
                    "n": 35,
                    "title": "Position paper",
                    "url": "https://consensus.app/papers/details/w:f173b527-3355-4f76-98a4-e0b6df910ca0/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2012
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-27",
            "claim": "Some data races are benign and safe to leave in the code",
            "grade": "folklore",
            "boundary": "The belief is documented in [34], and developers leave such races in place in [36]. Searched for and contradicted by [34] and [33]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does fixing such a report often gain?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-35",
            "claim": "Many false sharing instances are not worth fixing, because the fix often yields a trivial improvement",
            "grade": "moderate",
            "boundary": "Stated as the motivation for impact prediction [45]. Mature, tuned programs rarely show it [43]",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                },
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                }
            ]
        }
    ],
    "What does low-level access detection produce?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-80",
            "claim": "Most event races that Android race detectors report are not harmful",
            "grade": "moderate",
            "boundary": "Only 3 percent of reported races were harmful across 16 apps, after verification and replay [91]. Detection on low-level memory accesses gives many false positives, so detection must check high-level operations [94]",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Automatically verifying and reproducing event-based races in Android apps",
                    "url": "https://consensus.app/papers/details/w:97297f8a-2f00-4855-b184-a69f8d388a31/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu",
                    "year": 2016
                },
                {
                    "n": 94,
                    "title": "Race detection for event-driven mobile applications",
                    "url": "https://consensus.app/papers/details/w:f4c661c9-4bb9-4e30-b3b1-3d7f005859e0/?utm_source=claude_desktop",
                    "authors": "Chun-Hung Hsiao",
                    "year": 2014
                }
            ]
        }
    ],
    "What does one clean tool run tell you?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-122",
            "claim": "Existing concurrency bug discovery tools still miss most bugs in a benchmark of injected bugs, so a clean run of one tool says little",
            "grade": "moderate",
            "boundary": "1,500 bugs injected into 15 real C and C++ programs, evaluated with four concurrency tools including TSan and a thread-aware fuzzer, and AFL++ [80]. The abstract states the tools are at an early stage and gives no single detection rate. The bugs are synthetic, modeled on 122 real bugs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "RaceBench: A Triggerable and Observable Concurrency Bug Benchmark",
                    "url": "https://consensus.app/papers/details/w:e4d5633d-e160-4fbc-9cf6-96aa396f20eb/?utm_source=claude_desktop",
                    "authors": "Jiashuo Liang",
                    "year": 2023
                }
            ]
        }
    ],
    "What does RacerD favor over proving no race exists?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-103",
            "claim": "Static race detection is practical on large industrial codebases and finds many real races that developers fix",
            "grade": "strong",
            "boundary": "RacerD flagged more than 2,500 issues that Facebook developers fixed before production in its first year [138]. Tens to hundreds of previously unknown bugs with few false alarms in Java programs [136]. New races in every codebase evaluated, more than 40 confirmed or fixed, including Linux, Redis and Firefox Android [139]. RacerD favours high-confidence reports over proving absence",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "RacerD: compositional static race detection",
                    "url": "https://consensus.app/papers/details/w:6184611d-2dae-4635-a614-9d81f5c63688/?utm_source=claude_desktop",
                    "authors": "Sam Blackshear",
                    "year": 2018
                },
                {
                    "n": 136,
                    "title": "Effective static race detection for Java",
                    "url": "https://consensus.app/papers/details/w:fba5805e-3082-4e34-8846-400c879768b2/?utm_source=claude_desktop",
                    "authors": "Mayur Naik",
                    "year": 2006
                },
                {
                    "n": 139,
                    "title": "When threads meet events: efficient and precise static race detection with origins",
                    "url": "https://consensus.app/papers/details/w:2ab60956-00c8-4e11-8572-a7cd7263130c/?utm_source=claude_desktop",
                    "authors": "Bozhen Liu",
                    "year": 2021
                }
            ]
        }
    ],
    "What does removing the GIL do to hidden races?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-106",
            "claim": "Python code protected only by the global interpreter lock still holds data races, and some of them hid for more than ten years",
            "grade": "moderate",
            "boundary": "A dynamic detector found 29 races in the CPython 3.10 standard library test suite, two undetected for over 10 years [141]. A static analysis found 144 bugs in CPython releases, 34 of them present in conventional GIL builds, a preprint [142]. Removing the GIL makes such races much more likely to show [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-112",
            "claim": "The global interpreter lock makes Python code thread-safe, so Python threads need no synchronisation",
            "grade": "folklore",
            "boundary": "Documented as common by [143], which states that the GIL makes Python naturally thread safe, and by [141], which says developers overlook synchronisation because of the GIL. Contradicted by [141], where 29 races existed in the CPython standard library test suite, and by [142], where 34 of 144 bugs occurred in conventional GIL builds",
            "role": "distractor",
            "sources": [
                {
                    "n": 143,
                    "title": "Multithreaded parallel Python through OpenMP support in Numba",
                    "url": "https://consensus.app/papers/details/w:060d00b2-98a8-4dce-96ac-dd5818fa8eba/?utm_source=claude_desktop",
                    "authors": "Todd A. Anderson and Tim Mattson",
                    "year": 2021
                },
                {
                    "n": 141,
                    "title": "PyTsan: Automated Data Race Detection in Python Programs",
                    "url": "https://consensus.app/papers/details/w:47811789-fbae-48de-b39a-b6c225ee056a/?utm_source=claude_desktop",
                    "authors": "Chaoyue Gong",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "CONCURDEP: Event-Guided Analysis of Dependency Invalidation in CPython Concurrency",
                    "url": "https://consensus.app/papers/details/w:89f45483-598c-4ea6-a122-2c7de9000d10/?utm_source=claude_desktop",
                    "authors": "Baihong Chen",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that count of 202 represent?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-116",
            "claim": "Mainstream fuzzing barely exercises concurrency: the drivers on Google's OSS-Fuzz platform all run single-threaded, and only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords",
            "grade": "moderate",
            "boundary": "Keyword match on the MITRE CVE database, so the count is a rough floor, not a classification. Reported in a preprint [158]",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "MUZZ: Thread-aware Grey-box Fuzzing for Effective Bug Hunting in Multithreaded Programs",
                    "url": "https://consensus.app/papers/details/w:98540bc4-32f4-4269-a927-82418119d7d7/?utm_source=claude_desktop",
                    "authors": "Hongxu Chen",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that mean for a tester that forces access orders?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-03",
            "claim": "Almost all concurrency bugs can be triggered by forcing an order among a few memory accesses or scheduling points, so a small interleaving bound exposes most of them",
            "grade": "strong",
            "boundary": "About 92 percent of 105 real bugs needed an order among no more than four memory accesses [1]. Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that say about relying on one tool?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-82",
            "claim": "Channel-related blocking bugs in Go outrun the static tools built to find them, so each tool catches only part of them",
            "grade": "moderate",
            "boundary": "GCatch found 149 unknown channel blocking bugs in 21 Go applications [12]. A second tool found 104 blocking errors that GCatch missed in 6 large Go programs, and on 24 benchmark kernels of real channel bugs it found 12 while GCatch found 10 [108]",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-85",
            "claim": "Passing messages over channels instead of sharing memory with locks prevents blocking bugs and deadlocks",
            "grade": "folklore",
            "boundary": "Documented as common by [12], where Go recommends channels as a less error-prone means of thread communication, and by [108], where avoiding errors with channels is a central reason for Go's popularity. Contradicted by [12], where misuse of channels caused 149 unknown blocking bugs in 21 Go applications, and by [108], where 104 more blocking errors were found in 6 programs",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 108,
                    "title": "Detecting Blocking Errors in Go Programs using Localized Abstract Interpretation",
                    "url": "https://consensus.app/papers/details/w:14567ab2-4d41-4947-bf54-dc4a143f1c59/?utm_source=claude_desktop",
                    "authors": "Oskar Haarklou Veileborg",
                    "year": 2022
                }
            ]
        }
    ],
    "What else blocked in 21 large Go projects?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-83",
            "claim": "Go programs also block on shared-memory primitives such as mutexes and wait groups, not only on channels",
            "grade": "moderate",
            "boundary": "A static analyzer found 17 blocking concurrency bugs related to shared-memory synchronization in 21 large real-world Go projects, and all such bugs in 8 benchmark programs [107]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "GoPV: Detecting Blocking Concurrency Bugs Related to Shared-Memory Synchronization in Go",
                    "url": "https://consensus.app/papers/details/w:37d8e5e8-fdaf-44d1-85d7-76c97e023703/?utm_source=claude_desktop",
                    "authors": "Wei Song",
                    "year": 2025
                }
            ]
        }
    ],
    "What else can such a first concurrency fix bring?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-05",
            "claim": "Concurrency bug fixes are wrong more often than other fixes, and a fix often needs several attempts or introduces a new concurrency bug",
            "grade": "strong",
            "boundary": "39 percent of concurrency fixes in Linux, OpenSolaris, FreeBSD and a commercial OS were incorrect, the worst of the common bug types [3]. Fix attempts in open-source bug databases [1][4]",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "How do fixes become bugs?",
                    "url": "https://consensus.app/papers/details/w:821712f5-146b-4f8e-836c-d42fbf1610b3/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin",
                    "year": 2011
                },
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "What else caused deadlocks in 12 real Java programs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-64",
            "claim": "Deadlocks are not only lock-order cycles: deadlocks that involve condition variables occur in real programs, and detectors that model only locks miss them",
            "grade": "moderate",
            "boundary": "A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real-world multithreaded Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones [95]. One study, Java",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An effective dynamic analysis for detecting generalized deadlocks",
                    "url": "https://consensus.app/papers/details/w:e045cf40-23c8-4a67-ae60-a5330e004247/?utm_source=claude_desktop",
                    "authors": "Pallavi Joshi",
                    "year": 2010
                }
            ]
        }
    ],
    "What else did the checker find about production failures?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-93",
            "claim": "The Linux RCU implementation kept concurrency bugs that survived its torture test suite, and a stateless model checker reproduced reported safety and liveness bugs within seconds",
            "grade": "moderate",
            "boundary": "Tree RCU modelled under sequential consistency and weak memory [123]. The checker also found the real cause of some failures seen in production. One subsystem",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Stateless model checking of the Linux kernel’s read–copy update (RCU)",
                    "url": "https://consensus.app/papers/details/w:b1814820-b1a7-410f-ad45-4a00c1c45389/?utm_source=claude_desktop",
                    "authors": "Michalis Kokologiannakis and Konstantinos Sagonas",
                    "year": 2019
                }
            ]
        }
    ],
    "What error rate did the platform threads reach?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-132",
            "claim": "Java virtual threads help blocking, I/O-bound thread-per-request work, and the evidence for CPU-bound parallel work is mixed: one benchmark matched platform threads and a parallel prime count ran slightly slower",
            "grade": "moderate",
            "boundary": "I/O-bound benchmark: 60.79 percent more throughput and 28.8 percent lower latency, with similar results on CPU-bound work [165]. A Spring Boot portal at 2,000 users: platform threads hit an 81.22 percent error rate from pool exhaustion, virtual threads 0 percent and 3x throughput [167]. A parallel prime count ran slightly slower on virtual threads [166]. A bounded platform pool degraded past its pool size, a preprint [168]. Small single benchmarks, mostly student or practitioner work",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Benchmarking the Performance of Java Virtual Threads in High-Throughput Workloads",
                    "url": "https://consensus.app/papers/details/w:fa0e5b3b-083e-454e-8b90-c1167aad038b/?utm_source=claude_desktop",
                    "authors": "Pandita",
                    "year": 2024
                },
                {
                    "n": 167,
                    "title": "Evaluating the Sustainability and Scalability of Java Virtual Threads and R2DBC in High Concurrency Web Portal Architecture",
                    "url": "https://consensus.app/papers/details/w:85bdb291-55b7-4af8-8b37-b2b1a880ac85/?utm_source=claude_desktop",
                    "authors": "E N Sirisha",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "Comparison of Java Virtual and Non-Virtual Threads in Parallel Programming",
                    "url": "https://consensus.app/papers/details/w:796284b4-7682-4616-beee-c34f355d7486/?utm_source=claude_desktop",
                    "authors": "Zlatko Sirotić",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "Choosing a Concurrency Model for Agentic AI Orchestration in Java: A Benchmarked Comparison of Platform Threads, Virtual Threads, and Reactive Pipelines Under Retry Storms",
                    "url": "https://consensus.app/papers/details/w:296cf247-0306-4520-b4c4-0d59cd5b20d2/?utm_source=claude_desktop",
                    "authors": "Raghavendra Venkateshappa",
                    "year": 2026
                }
            ]
        }
    ],
    "What gain did RCU give over locking there?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-92",
            "claim": "For read-mostly kernel workloads, read-copy-update gave performance gains from tens of percent to an order of magnitude over traditional locking, with little or no increase in code complexity",
            "grade": "moderate",
            "boundary": "Micro-benchmarks and system-level benchmarks in one dissertation by the inventor of RCU [122]. Writers pay substantial overhead, so it does not cover write-heavy workloads",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "What goes wrong if you free that node at once?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-54",
            "claim": "Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code: freeing a removed node at once risks a use-after-free, and epoch schemes let unfreed memory grow when one thread stalls",
            "grade": "moderate",
            "boundary": "C and C++ data structures, from the designers of reclamation schemes [65][66]. Batch freeing interacted badly with allocators on 192 threads [67]. A garbage-collected runtime removes the use-after-free risk",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 66,
                    "title": "Pointer life cycle types for lock-free data structures with memory reclamation",
                    "url": "https://consensus.app/papers/details/w:12a635a8-0590-4daf-9761-79f2c9c5c18f/?utm_source=claude_desktop",
                    "authors": "Roland Meyer and Sebastian Wolff",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Are Your Epochs Too Epic? Batch Free Can Be Harmful",
                    "url": "https://consensus.app/papers/details/w:8c20056d-483d-4e34-95c6-c013eff74cb6/?utm_source=claude_desktop",
                    "authors": "Daewoo Kim",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to exceptions raised inside those promises?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-73",
            "claim": "Promise-based JavaScript often lacks rejection handlers, so an exception becomes a rejected promise that no code reports and the error disappears silently",
            "grade": "moderate",
            "boundary": "A dynamic analysis of 12 open-source Node.js applications found common promise anti-patterns, including missing reject reactions that silently ignore raised exceptions [88]. A static analysis of 100 popular npm packages found 15 undocumented missing handlers in 7 projects [89]. [89] is a PhD thesis",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Finding broken promises in asynchronous JavaScript programs",
                    "url": "https://consensus.app/papers/details/w:019b2bad-c122-46bf-8690-534b7951332c/?utm_source=claude_desktop",
                    "authors": "Saba Alimadadi",
                    "year": 2018
                },
                {
                    "n": 89,
                    "title": "Pushing the Boundaries of JavaScript Static Analysis",
                    "url": "https://consensus.app/papers/details/w:babb6710-7758-46f0-ba0b-26c6130f8684/?utm_source=claude_desktop",
                    "authors": "Madhurima Chakraborty",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to many of the confirmed races?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-29",
            "claim": "Developers often misjudge reported data races and find them hard to fix: of 75 harmful races, 10 were confirmed at once and 34 more only after explanation, and many confirmed races stayed unfixed",
            "grade": "moderate",
            "boundary": "Eight applications and four kernel file systems [36]. Fixing races without new bugs is time-consuming [37]",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Context-Sensitive and Directional Concurrency Fuzzing for Data-Race Detection",
                    "url": "https://consensus.app/papers/details/w:84134509-7b29-4de5-be58-b1b522cac1b6/?utm_source=claude_desktop",
                    "authors": "Zu-Ming Jiang",
                    "year": 2022
                },
                {
                    "n": 37,
                    "title": "Automated Classification of Data Races Under Both Strong and Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:74c77148-c09b-4a15-9351-a4bc324ef18c/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2015
                }
            ]
        }
    ],
    "What happened to P99 latency in that pipeline?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-56",
            "claim": "When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system crashes or drops messages, and bounded queues with flow control keep it stable",
            "grade": "moderate",
            "boundary": "Measured across processes, not inside one program: an edge orchestrator where backpressure cut the backlog by 73 percent [71], an MQTT broker testbed [72], and an LLM pipeline on 16 nodes where bounded queues cut P99 latency by 57 percent [73]",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "SlotFlow: In-Memory File-Slot Orchestration and Adaptive Backpressure Mechanism for Constrained Edge Environments",
                    "url": "https://consensus.app/papers/details/w:36c7d348-28f6-4ea9-8635-1a9b0db97c77/?utm_source=claude_desktop",
                    "authors": "Jingyang Liu",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "A backpressure-driven flow control model for stabilizing MQTT communication in IoT systems",
                    "url": "https://consensus.app/papers/details/w:af16d8b3-4e57-446c-b319-356bba3b3f85/?utm_source=claude_desktop",
                    "authors": "Nael M. Radwan",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning",
                    "url": "https://consensus.app/papers/details/w:46c35627-c4bc-4e4f-b966-62d04080f988/?utm_source=claude_desktop",
                    "authors": "Jun Liu",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to tail latency at 2,048 threads?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-128",
            "claim": "An oversized thread pool lowers throughput: past an optimum, more threads give less work done and higher tail latency",
            "grade": "moderate",
            "boundary": "A Python pool lost 40.2 percent of peak throughput at 2,048 threads against an optimum of 32, with P99 latency 2.0x to 4.8x higher, and a queue-depth autoscaler settled at 254 threads for lower throughput [173]. Tuned thread counts beat maximum threads by up to 16.0 percent geometric-mean runtime over 20 OpenMP applications on five platforms [174]. Oversubscribed inference on a laptop degraded latency [188]. The Python result involves the GIL",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Optimizing Deep Learning Inference on Multi-Core Laptop CPUs with Scheduling and Thread Affinity Strategies",
                    "url": "https://consensus.app/papers/details/w:5d022434-8f58-46f9-b83b-1859a7e246a1/?utm_source=claude_desktop",
                    "authors": "Mohammod Akib Khan and Sahidul Islam",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to that problem after the report?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-89",
            "claim": "Mainstream compilers and runtimes miscompile concurrent code against their own memory model, in ways that only show when the miscompiled code runs beside other threads",
            "grade": "moderate",
            "boundary": "Mistaken write introductions in the latest gcc release of 2013 [132]. A tool deployed in industry regression testing at Arm found bugs that other techniques missed [133]. The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report [117]. Counts of such bugs are not given",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Compiler testing via a theory of sound optimisations in the C11/C++11 memory model",
                    "url": "https://consensus.app/papers/details/w:6b866764-6187-4039-8a49-e89e61ba053e/?utm_source=claude_desktop",
                    "authors": "Robin Morisset",
                    "year": 2013
                },
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Compiling Volatile Correctly in Java",
                    "url": "https://consensus.app/papers/details/w:c94e2037-2f45-4071-b04b-7dc508069612/?utm_source=claude_desktop",
                    "authors": "Siqi Liu",
                    "year": 2022
                }
            ]
        }
    ],
    "What happened to those known-linearizable structures?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-118",
            "claim": "Bounded model checking of concurrent libraries finds linearizability bugs that need only a few operations: data structures known to be linearizable under sequential consistency failed under weak memory with minimal counterexamples of 4 to 7 calls",
            "grade": "moderate",
            "boundary": "C and C++ concurrent library benchmarks, plus an unknown bug in libcds, a library with more than 2.5k GitHub stars [161]. Bounded clients of up to 7 to 9 method calls. One tool, one study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RELINCHE: Automatically Checking Linearizability under Relaxed Memory Consistency",
                    "url": "https://consensus.app/papers/details/w:deebbfd5-24a0-48bb-8975-14826f8f9d70/?utm_source=claude_desktop",
                    "authors": "Pavel Golovin",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to throughput in that measurement?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-128",
            "claim": "An oversized thread pool lowers throughput: past an optimum, more threads give less work done and higher tail latency",
            "grade": "moderate",
            "boundary": "A Python pool lost 40.2 percent of peak throughput at 2,048 threads against an optimum of 32, with P99 latency 2.0x to 4.8x higher, and a queue-depth autoscaler settled at 254 threads for lower throughput [173]. Tuned thread counts beat maximum threads by up to 16.0 percent geometric-mean runtime over 20 OpenMP applications on five platforms [174]. Oversubscribed inference on a laptop degraded latency [188]. The Python result involves the GIL",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Optimizing Deep Learning Inference on Multi-Core Laptop CPUs with Scheduling and Thread Affinity Strategies",
                    "url": "https://consensus.app/papers/details/w:5d022434-8f58-46f9-b83b-1859a7e246a1/?utm_source=claude_desktop",
                    "authors": "Mohammod Akib Khan and Sahidul Islam",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-137",
            "claim": "A bigger thread pool gives more throughput",
            "grade": "folklore",
            "boundary": "Documented as common by [189], where oversubscription was moderately common in real programs but not well recognized by developers as a performance problem. Contradicted by [173], where throughput fell 40.2 percent at 2,048 threads against an optimum of 32 and a queue-depth autoscaler overscaled, by [174], where tuned thread counts beat maximum threads by up to 16.0 percent, and by [178], where excess threads caused scalability collapse",
            "role": "distractor",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                },
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "What happened when one thread ran on another socket?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-70",
            "claim": "Hardware lock elision speeds up some lock-based code but is fragile: aborts fall back to the serial lock, and one thread on another socket can wreck performance",
            "grade": "moderate",
            "boundary": "Transactional lock elision scaled while all threads ran on one socket, but a single thread on a second socket could wreck performance [113]. Repeated aborts revert to a fallback path that aborts all hardware transactions and runs serially [114]. Elision did beat the original locks in PBZip2 and x265 [115]. Intel and POWER hardware transactional memory",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Investigating the Performance of Hardware Transactions on a Multi-Socket Machine",
                    "url": "https://consensus.app/papers/details/w:fd0bf20c-ac11-4a57-b26d-9e3d35e0e370/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2016
                },
                {
                    "n": 114,
                    "title": "Amalgamated Lock-Elision",
                    "url": "https://consensus.app/papers/details/w:f4c1980f-d132-468b-b6e7-caf98aca8dc5/?utm_source=claude_desktop",
                    "authors": "Yehuda Afek",
                    "year": 2015
                },
                {
                    "n": 115,
                    "title": "Practical Experience with Transactional Lock Elision",
                    "url": "https://consensus.app/papers/details/w:1f19f48f-fbe0-49dc-9d5d-97724c374deb/?utm_source=claude_desktop",
                    "authors": "Tingzhe Zhou",
                    "year": 2017
                }
            ]
        }
    ],
    "What happens after repeated transaction aborts?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-70",
            "claim": "Hardware lock elision speeds up some lock-based code but is fragile: aborts fall back to the serial lock, and one thread on another socket can wreck performance",
            "grade": "moderate",
            "boundary": "Transactional lock elision scaled while all threads ran on one socket, but a single thread on a second socket could wreck performance [113]. Repeated aborts revert to a fallback path that aborts all hardware transactions and runs serially [114]. Elision did beat the original locks in PBZip2 and x265 [115]. Intel and POWER hardware transactional memory",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Investigating the Performance of Hardware Transactions on a Multi-Socket Machine",
                    "url": "https://consensus.app/papers/details/w:fd0bf20c-ac11-4a57-b26d-9e3d35e0e370/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2016
                },
                {
                    "n": 114,
                    "title": "Amalgamated Lock-Elision",
                    "url": "https://consensus.app/papers/details/w:f4c1980f-d132-468b-b6e7-caf98aca8dc5/?utm_source=claude_desktop",
                    "authors": "Yehuda Afek",
                    "year": 2015
                },
                {
                    "n": 115,
                    "title": "Practical Experience with Transactional Lock Elision",
                    "url": "https://consensus.app/papers/details/w:1f19f48f-fbe0-49dc-9d5d-97724c374deb/?utm_source=claude_desktop",
                    "authors": "Tingzhe Zhou",
                    "year": 2017
                }
            ]
        }
    ],
    "What happens as that backlog keeps growing?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-56",
            "claim": "When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system crashes or drops messages, and bounded queues with flow control keep it stable",
            "grade": "moderate",
            "boundary": "Measured across processes, not inside one program: an edge orchestrator where backpressure cut the backlog by 73 percent [71], an MQTT broker testbed [72], and an LLM pipeline on 16 nodes where bounded queues cut P99 latency by 57 percent [73]",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "SlotFlow: In-Memory File-Slot Orchestration and Adaptive Backpressure Mechanism for Constrained Edge Environments",
                    "url": "https://consensus.app/papers/details/w:36c7d348-28f6-4ea9-8635-1a9b0db97c77/?utm_source=claude_desktop",
                    "authors": "Jingyang Liu",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "A backpressure-driven flow control model for stabilizing MQTT communication in IoT systems",
                    "url": "https://consensus.app/papers/details/w:af16d8b3-4e57-446c-b319-356bba3b3f85/?utm_source=claude_desktop",
                    "authors": "Nael M. Radwan",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning",
                    "url": "https://consensus.app/papers/details/w:46c35627-c4bc-4e4f-b966-62d04080f988/?utm_source=claude_desktop",
                    "authors": "Jun Liu",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens once all eight tasks are waiting?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-55",
            "claim": "Tasks that block while they wait for other tasks in a bounded thread pool can deadlock the pool, and executor misuse is a defect class of its own",
            "grade": "moderate",
            "boundary": "A real-time task model [68] and a bounded-buffer example [69] show the deadlock. A static analyzer found 50 new executor misuses in open-source Java systems, 24 confirmed [70]",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Analyzing Parallel Real-Time Tasks Implemented with Thread Pools",
                    "url": "https://consensus.app/papers/details/w:58fb669f-8523-4173-ad3a-cda3cfad13df/?utm_source=claude_desktop",
                    "authors": "Daniel Casini",
                    "year": 2019
                },
                {
                    "n": 69,
                    "title": "Synchronization in a Thread-Pool Model and its Application in Parallel Computing.",
                    "url": "https://consensus.app/papers/details/w:bdffaad2-40c6-465e-88c8-315683024997/?utm_source=claude_desktop",
                    "authors": "Masaaki Mizuno",
                    "year": 2003
                },
                {
                    "n": 70,
                    "title": "From Thread to Pool: Modeling and Static Detection of Thread Pool Misuses in Java Programs",
                    "url": "https://consensus.app/papers/details/w:34b5d2f6-fae6-472b-b523-cd785cbb20a6/?utm_source=claude_desktop",
                    "authors": "Baoquan Cui",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to memory while that thread stalls?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-54",
            "claim": "Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code: freeing a removed node at once risks a use-after-free, and epoch schemes let unfreed memory grow when one thread stalls",
            "grade": "moderate",
            "boundary": "C and C++ data structures, from the designers of reclamation schemes [65][66]. Batch freeing interacted badly with allocators on 192 threads [67]. A garbage-collected runtime removes the use-after-free risk",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 66,
                    "title": "Pointer life cycle types for lock-free data structures with memory reclamation",
                    "url": "https://consensus.app/papers/details/w:12a635a8-0590-4daf-9761-79f2c9c5c18f/?utm_source=claude_desktop",
                    "authors": "Roland Meyer and Sebastian Wolff",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Are Your Epochs Too Epic? Batch Free Can Be Harmful",
                    "url": "https://consensus.app/papers/details/w:8c20056d-483d-4e34-95c6-c013eff74cb6/?utm_source=claude_desktop",
                    "authors": "Daewoo Kim",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to throughput on that hot spot?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-97",
            "claim": "Compare-and-swap degrades badly on a contended hot spot, because failed attempts congest the interconnect and slow the successful ones, and a light software back-off layer greatly improves throughput under medium and high contention",
            "grade": "moderate",
            "boundary": "Java classes that wrap AtomicReference, on stacks, queues and a micro-benchmark [130]. Overhead was small under low contention. In some cases a simple structure with contention management beat a highly optimised one that used raw CAS",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Software‐based contention management for efficient compare‐and‐swap operations",
                    "url": "https://consensus.app/papers/details/w:72fe8cb2-54d9-41d5-a17a-90ab2bc06468/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2014
                }
            ]
        }
    ],
    "What happens when many readers acquire it at once?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-63",
            "claim": "Reader-writer locks with a shared reader indicator stop scaling when many readers acquire them at once, even though readers do not exclude each other",
            "grade": "moderate",
            "boundary": "Reported and measured by three groups of lock designers: earlier reader-writer locks degraded under concurrent read acquisition on 256 hardware threads [85], a compact reader indicator suffers cache coherence traffic under read-dominated loads [86], and many rwlocks make readers contend [87]. The scalable fixes trade a larger lock footprint. [86] is a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Scalable reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:387d05e7-f91c-4ee8-996e-997be1a3b764/?utm_source=claude_desktop",
                    "authors": "Yossi Lev",
                    "year": 2009
                },
                {
                    "n": 86,
                    "title": "BRAVO -- Biased Locking for Reader-Writer Locks",
                    "url": "https://consensus.app/papers/details/w:d3d3c21b-c179-4701-88f0-a6bba7c569c7/?utm_source=claude_desktop",
                    "authors": "David Dice and Alex Kogan",
                    "year": 2018
                },
                {
                    "n": 87,
                    "title": "Scalable read-mostly synchronization using passive reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:27aba5e8-a2aa-4055-90ea-e46cf4a4fe3f/?utm_source=claude_desktop",
                    "authors": "Ran Liu",
                    "year": 2014
                }
            ]
        }
    ],
    "What has research on gcc and HotSpot found?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-89",
            "claim": "Mainstream compilers and runtimes miscompile concurrent code against their own memory model, in ways that only show when the miscompiled code runs beside other threads",
            "grade": "moderate",
            "boundary": "Mistaken write introductions in the latest gcc release of 2013 [132]. A tool deployed in industry regression testing at Arm found bugs that other techniques missed [133]. The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report [117]. Counts of such bugs are not given",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Compiler testing via a theory of sound optimisations in the C11/C++11 memory model",
                    "url": "https://consensus.app/papers/details/w:6b866764-6187-4039-8a49-e89e61ba053e/?utm_source=claude_desktop",
                    "authors": "Robin Morisset",
                    "year": 2013
                },
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Compiling Volatile Correctly in Java",
                    "url": "https://consensus.app/papers/details/w:c94e2037-2f45-4071-b04b-7dc508069612/?utm_source=claude_desktop",
                    "authors": "Siqi Liu",
                    "year": 2022
                }
            ]
        }
    ],
    "What interleaving coverage does stress testing give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-15",
            "claim": "Stress testing gives inadequate and unpredictable interleaving coverage: systematic testing found bugs in systems that had been stress-tested for months",
            "grade": "strong",
            "boundary": "Microsoft systems [19][20], Azure services and open-source systems [21], and mature Java projects [22]",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "CHESS: A Systematic Testing Tool for Concurrent Software",
                    "url": "https://consensus.app/papers/details/w:9b28dd48-2db4-41a4-a3f4-c29dd521ce29/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi and Shaz Qadeer"
                },
                {
                    "n": 20,
                    "title": "Systematic concurrency testing using CHESS",
                    "url": "https://consensus.app/papers/details/w:f3041232-0470-4e40-bd4e-f1388bc82bdc/?utm_source=claude_desktop",
                    "authors": "Madanlal Musuvathi",
                    "year": 2008
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-124",
            "claim": "If a concurrent test passes when it is rerun many times or under stress, the code has no concurrency bug",
            "grade": "folklore",
            "boundary": "Documented as common by [22], where mature Java projects that use much concurrency still rely on naive repeated stress testing in a loop, by [47], where programmers write many stress tests every day, and by [23], where concurrency bugs are mostly ignored in standard industry practice. Contradicted by [22], where controlled scheduling found 18 bugs behind 371 tests in Kafka, Lucene and Guava, and by [47], where new bugs were found in Java's ConcurrentLinkedDeque and AbstractQueuedSynchronizer. Related to concurrency-15 and -18 but states the belief",
            "role": "distractor",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the main source of Android concurrency errors?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-78",
            "claim": "An event loop on one main thread does not prevent races in mobile apps: event-based races are the main source of concurrency errors in Android apps",
            "grade": "moderate",
            "boundary": "Data races were prevalent in 15 Android apps, including Facebook, Twitter and K-9 Mail [92]. Event-based races are named the main source of Android concurrency errors, and a static tool found an average of 29.5 true races per app in 20 apps [93]",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Race detection for Android applications",
                    "url": "https://consensus.app/papers/details/w:3aafb51a-a26d-427e-b3c7-f65119bff93b/?utm_source=claude_desktop",
                    "authors": "Pallavi Maiya",
                    "year": 2014
                },
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-42",
            "claim": "A single-threaded event loop cannot have race conditions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [17], where two thirds of the studied Node.js concurrency bugs were atomicity violations",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the usual industrial way to test concurrency?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-18",
            "claim": "The usual industrial practice for concurrency testing is still to rerun tests or stress the system, despite decades of research on controlled testing",
            "grade": "moderate",
            "boundary": "Stated by tool builders at a university and at Microsoft, with mature Java projects as the example",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "What kept those goroutines from ever ending?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-12",
            "claim": "Goroutine leaks from blocked channel operations are common in large Go codebases, and fixing them can recover memory and speed",
            "grade": "moderate",
            "boundary": "One industrial monorepo of about 75 million lines. Fixed leaks gave up to 34 percent speedup and 9.2x less memory in some services",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of concurrency bug is that check-then-use?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-110",
            "claim": "Kernel races are the most common root cause of time-of-check to time-of-use bugs in the kernel, and these bugs are atomicity violations on check-then-use operations",
            "grade": "moderate",
            "boundary": "A study of Linux kernel patches, then a static tool that found 351 real bugs in Linux 6.8 and FreeBSD 14.1, 287 harmful and 65 confirmed [153]. Kernel code only. Concurrency-36 covers check-then-act in Java collections",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of concurrency miscompilation did they find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-89",
            "claim": "Mainstream compilers and runtimes miscompile concurrent code against their own memory model, in ways that only show when the miscompiled code runs beside other threads",
            "grade": "moderate",
            "boundary": "Mistaken write introductions in the latest gcc release of 2013 [132]. A tool deployed in industry regression testing at Arm found bugs that other techniques missed [133]. The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report [117]. Counts of such bugs are not given",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Compiler testing via a theory of sound optimisations in the C11/C++11 memory model",
                    "url": "https://consensus.app/papers/details/w:6b866764-6187-4039-8a49-e89e61ba053e/?utm_source=claude_desktop",
                    "authors": "Robin Morisset",
                    "year": 2013
                },
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Compiling Volatile Correctly in Java",
                    "url": "https://consensus.app/papers/details/w:c94e2037-2f45-4071-b04b-7dc508069612/?utm_source=claude_desktop",
                    "authors": "Siqi Liu",
                    "year": 2022
                }
            ]
        }
    ],
    "What kind of evidence backs that statement?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-21",
            "claim": "Lock-free algorithms are significantly more complex to design correctly than lock-based ones",
            "grade": "moderate",
            "boundary": "Stated by the designers of lock-free libraries, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        }
    ],
    "What kind of evidence backs the benefits they report?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-120",
            "claim": "In industrial use, TLA+ model checking is applied mostly at early design and in debugging, and practitioners report that it finds subtle bugs such as race conditions and deadlocks, but a steep learning curve hinders adoption",
            "grade": "moderate",
            "boundary": "16 industrial papers over a decade: early design in 81 percent, debugging in 44 percent, implementation in 38 percent. Only 3 papers (19 percent) linked the model to the code automatically [157]. Self-reported benefits, not measured against a control",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "A Systematic Literature Review on a Decade of Industrial TLA+ Practice",
                    "url": "https://consensus.app/papers/details/w:b43c4e9e-4db0-4804-b13e-2f040a89e216/?utm_source=claude_desktop",
                    "authors": "Roman Bögli",
                    "year": 2024
                }
            ]
        }
    ],
    "What kind of evidence is that actor taxonomy?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-84",
            "claim": "Actor programs show message order violations and communication deadlocks, and current analysis and testing tools do not address livelocks and behavioral deadlocks",
            "grade": "moderate",
            "boundary": "A taxonomy of actor concurrency bugs reported in the literature. Process-actor languages such as Erlang and Scala show communication deadlocks, message order violations and memory inconsistencies. Tools focus on communication deadlocks and message protocol violations [109]. Literature taxonomy, not a bug-frequency count",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "A Study of Concurrency Bugs and Advanced Development Support for Actor-based Programs",
                    "url": "https://consensus.app/papers/details/w:4aab95d9-2ad4-4ae9-8e5e-defb2459e15f/?utm_source=claude_desktop",
                    "authors": "Carmen Torres Lopez",
                    "year": 2018
                }
            ]
        }
    ],
    "What kind of evidence shows that difference?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-77",
            "claim": "Code that looks the same under async/await in different languages can run in a different order, because languages disagree on when an async call starts and what happens on cancellation",
            "grade": "moderate",
            "boundary": "Seven runtimes compared: C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. No two agree on all design decisions that affect the presence and ordering of execution, and the same pseudocode printed different outputs across them [99]. Demonstrated by construction, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence shows that thread pool deadlock?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-55",
            "claim": "Tasks that block while they wait for other tasks in a bounded thread pool can deadlock the pool, and executor misuse is a defect class of its own",
            "grade": "moderate",
            "boundary": "A real-time task model [68] and a bounded-buffer example [69] show the deadlock. A static analyzer found 50 new executor misuses in open-source Java systems, 24 confirmed [70]",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "Analyzing Parallel Real-Time Tasks Implemented with Thread Pools",
                    "url": "https://consensus.app/papers/details/w:58fb669f-8523-4173-ad3a-cda3cfad13df/?utm_source=claude_desktop",
                    "authors": "Daniel Casini",
                    "year": 2019
                },
                {
                    "n": 69,
                    "title": "Synchronization in a Thread-Pool Model and its Application in Parallel Computing.",
                    "url": "https://consensus.app/papers/details/w:bdffaad2-40c6-465e-88c8-315683024997/?utm_source=claude_desktop",
                    "authors": "Masaaki Mizuno",
                    "year": 2003
                },
                {
                    "n": 70,
                    "title": "From Thread to Pool: Modeling and Static Detection of Thread Pool Misuses in Java Programs",
                    "url": "https://consensus.app/papers/details/w:34b5d2f6-fae6-472b-b523-cd785cbb20a6/?utm_source=claude_desktop",
                    "authors": "Baoquan Cui",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of misconception did those programmers show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-81",
            "claim": "Kotlin coroutines bring their own concurrency bug patterns beyond data races and deadlocks, rooted in misconceptions about coroutine semantics",
            "grade": "moderate",
            "boundary": "55 concurrency bugs from 7 open-source repositories that use Kotlin coroutines, including IntelliJ IDEA, Firefox and Ktor [102]. Novice Kotlin programmers showed misconceptions about sequential thinking, launching coroutines, synchronisation and thread safety in a think-aloud study [101]. [101] is a thesis",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Understanding Concurrency Bugs in Real-World Programs with Kotlin Coroutines",
                    "url": "https://consensus.app/papers/details/w:778b06fa-7edf-4722-8ba3-bd9287f02033/?utm_source=claude_desktop",
                    "authors": "Bob Brockbernd",
                    "year": 2024
                },
                {
                    "n": 101,
                    "title": "A Qualitative Exploration of Concurrency Misconceptions Among Novice Kotlin Programmers",
                    "url": "https://consensus.app/papers/details/w:570dfd32-7ae4-48f0-b5e1-cce48616f932/?utm_source=claude_desktop",
                    "authors": "Hatzke",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of source reports that Java false-positive share?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-104",
            "claim": "Even recent static race detectors report a noticeable share of false positives, about 11 to 20 percent of reports",
            "grade": "moderate",
            "boundary": "110 of 1,024 manually analysed alerts on thread-safe Java classes in the top 1,000 GitHub repositories, a preprint [137]. 19.9 percent of 306 kernel races in Linux and FreeBSD [140]",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Scalable Thread-Safety Analysis of Java Classes with CodeQL",
                    "url": "https://consensus.app/papers/details/w:64c3737b-512e-4db7-83df-103de11136f6/?utm_source=claude_desktop",
                    "authors": "Bjørnar Haugstad Jåtten",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                }
            ]
        }
    ],
    "What limits how far that fix rate reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-25",
            "claim": "Static deadlock detection at code review is practical at industrial scale: about 54 percent of its reports were fixed",
            "grade": "moderate",
            "boundary": "Android Java applications at one company, over two years",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Compositional Deadlock Detector for Android Java",
                    "url": "https://consensus.app/papers/details/w:2bd06c9b-aec1-4270-b200-48a5ff832a24/?utm_source=claude_desktop",
                    "authors": "James Brotherston",
                    "year": 2021
                }
            ]
        }
    ],
    "What limits how far that inspection result reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-23",
            "claim": "Code with many fine-grained locks is harder for experts to understand than transactional code that does the same job",
            "grade": "moderate",
            "boundary": "Code inspections of six student teams' search engines, where lock teams used up to thousands of locks",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "What limits how far that Node.js share reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-13",
            "claim": "A single-threaded event loop still has concurrency bugs: two thirds of the studied Node.js concurrency bugs are atomicity violations across callbacks",
            "grade": "moderate",
            "boundary": "57 bugs from open-source Node.js applications",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "A comprehensive study on real world concurrency bugs in Node.js",
                    "url": "https://consensus.app/papers/details/w:f293fe5d-9e63-4a86-bb64-c707d89ef16d/?utm_source=claude_desktop",
                    "authors": "Jie Wang",
                    "year": 2017
                }
            ]
        }
    ],
    "What limits how far that profiling result reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-62",
            "claim": "Ordinary call-stack profiling of idle time does not show which lock causes contention, while blaming the lock holder for waiting threads does",
            "grade": "moderate",
            "boundary": "Three profiling strategies compared on a quantum chemistry code with 65 million distinct locks. Idle-time call-stack profiling failed to give insight, and the lock-holder strategy attributed contention to full calling contexts at no more than 5 percent overhead [83]. One study, one HPC application",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Analyzing lock contention in multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:b7534033-5f50-405c-8dc0-435bf02a4d1f/?utm_source=claude_desktop",
                    "authors": "Nathan R. Tallent",
                    "year": 2010
                }
            ]
        }
    ],
    "What limits how far that race count reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-11",
            "claim": "Go programs remain prone to data races on shared memory: a race detector at one company found more than 2,000 races in six months",
            "grade": "moderate",
            "boundary": "46 million lines of Go and 2,100 services at one company [15]. 72 percent of 90 bugs in three open-source Go applications used shared memory [16]",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                },
                {
                    "n": 16,
                    "title": "Um estudo sobre bugs de concorrência em aplicações Go open-source",
                    "url": "https://consensus.app/papers/details/w:558f967e-3b48-415b-a0ee-d810547a6f34/?utm_source=claude_desktop",
                    "authors": "Alonso L. Fritz",
                    "year": 2024
                }
            ]
        }
    ],
    "What limits how far that share reaches?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-24",
            "claim": "Transactional memory would not have fixed 29 percent of the studied concurrency bugs, especially long critical sections and deadlocks with condition variables and I/O",
            "grade": "moderate",
            "boundary": "Bugs from three concurrent programs",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "What limits that benchmark as evidence?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-122",
            "claim": "Existing concurrency bug discovery tools still miss most bugs in a benchmark of injected bugs, so a clean run of one tool says little",
            "grade": "moderate",
            "boundary": "1,500 bugs injected into 15 real C and C++ programs, evaluated with four concurrency tools including TSan and a thread-aware fuzzer, and AFL++ [80]. The abstract states the tools are at an early stage and gives no single detection rate. The bugs are synthetic, modeled on 122 real bugs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "RaceBench: A Triggerable and Observable Concurrency Bug Benchmark",
                    "url": "https://consensus.app/papers/details/w:e4d5633d-e160-4fbc-9cf6-96aa396f20eb/?utm_source=claude_desktop",
                    "authors": "Jiashuo Liang",
                    "year": 2023
                }
            ]
        }
    ],
    "What made up most of the remaining bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-90",
            "claim": "Cross-architecture ordering bugs are not only instruction reorderings: about 41 percent of 58 real bugs were object lifecycle ordering violations, often with use-after-free",
            "grade": "moderate",
            "boundary": "24 of 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others [61]. The same study found mismatches between root causes and the repairs developers chose. Complements concurrency-51, which keys the 55 percent instruction-level share",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                }
            ]
        }
    ],
    "What mistake did their lock fixes often make?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-39",
            "claim": "Learners can name the cause of a concurrency issue, but about half fail to remove it: they tie locks to code rather than to data, and make critical sections too short",
            "grade": "moderate",
            "boundary": "216 exam answers in two university courses [38]. Student teams [49]",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "A Student's View of Concurrency - A Study of Common Mistakes in Introductory Courses on Concurrency",
                    "url": "https://consensus.app/papers/details/w:66175c04-ac93-46e9-a100-9bead0710ae2/?utm_source=claude_desktop",
                    "authors": "Filip Strömbäck",
                    "year": 2019
                },
                {
                    "n": 49,
                    "title": "Does Transactional Memory Keep Its Promises? Results from an Empirical Study",
                    "url": "https://consensus.app/papers/details/w:ef9f5de2-4bc3-4ab4-aa83-f7fdc0aa8dcb/?utm_source=claude_desktop",
                    "authors": "Pankratius"
                }
            ]
        }
    ],
    "What model replaced x86-CC?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-88",
            "claim": "Vendor memory model documents for x86 and Power are ambiguous prose, and a formal x86 model built from the Intel and AMD specifications of the time was unsound against real hardware",
            "grade": "moderate",
            "boundary": "The earlier x86-CC model was replaced by x86-TSO for this reason [119]. The ambiguity of x86 and Power documentation is stated in [118]. Architecture specifications, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Better x86 Memory Model: x86-TSO",
                    "url": "https://consensus.app/papers/details/w:0367aea7-1221-48e8-bdd9-19ab1c2f1c36/?utm_source=claude_desktop",
                    "authors": "Scott Owens",
                    "year": 2009
                },
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-101",
            "claim": "x86 hardware gives sequentially consistent memory, so threads see writes in program order",
            "grade": "folklore",
            "boundary": "Documented as common by [119], which says most work on semantics and verification assumed sequentially consistent memory and that relaxed models caused widespread confusion. Contradicted by [119], where x86 behaves as TSO with local write buffers, and by [120], where a program correct under sequential consistency can fail under TSO. The documenting source is about researchers and specifications, not a survey of practitioners",
            "role": "distractor",
            "sources": [
                {
                    "n": 119,
                    "title": "A Better x86 Memory Model: x86-TSO",
                    "url": "https://consensus.app/papers/details/w:0367aea7-1221-48e8-bdd9-19ab1c2f1c36/?utm_source=claude_desktop",
                    "authors": "Scott Owens",
                    "year": 2009
                },
                {
                    "n": 120,
                    "title": "Time, Fences and the Ordering of Events in TSO",
                    "url": "https://consensus.app/papers/details/w:83f1b644-3b0a-4c08-ab73-2deed22a5700/?utm_source=claude_desktop",
                    "authors": "Raïssa Nataf and Yoram Moses",
                    "year": 2025
                }
            ]
        }
    ],
    "What most often caused such time-of-check bugs in kernels?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-110",
            "claim": "Kernel races are the most common root cause of time-of-check to time-of-use bugs in the kernel, and these bugs are atomicity violations on check-then-use operations",
            "grade": "moderate",
            "boundary": "A study of Linux kernel patches, then a static tool that found 351 real bugs in Linux 6.8 and FreeBSD 14.1, 287 harmful and 65 confirmed [153]. Kernel code only. Concurrency-36 covers check-then-act in Java collections",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Static Detection of TOCTOU Bugs Caused by Kernel Races",
                    "url": "https://consensus.app/papers/details/w:24b8c52c-260e-42b0-bf7d-d8c358a77eaf/?utm_source=claude_desktop",
                    "authors": "Han Gui-dong",
                    "year": 2026
                }
            ]
        }
    ],
    "What must race detection check instead?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-80",
            "claim": "Most event races that Android race detectors report are not harmful",
            "grade": "moderate",
            "boundary": "Only 3 percent of reported races were harmful across 16 apps, after verification and replay [91]. Detection on low-level memory accesses gives many false positives, so detection must check high-level operations [94]",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Automatically verifying and reproducing event-based races in Android apps",
                    "url": "https://consensus.app/papers/details/w:97297f8a-2f00-4855-b184-a69f8d388a31/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu",
                    "year": 2016
                },
                {
                    "n": 94,
                    "title": "Race detection for event-driven mobile applications",
                    "url": "https://consensus.app/papers/details/w:f4c661c9-4bb9-4e30-b3b1-3d7f005859e0/?utm_source=claude_desktop",
                    "authors": "Chun-Hung Hsiao",
                    "year": 2014
                }
            ]
        }
    ],
    "What must you measure to judge the collector?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-47",
            "claim": "Low-pause garbage collectors do not guarantee low application latency: they cost more CPU and sometimes give worse latency than stop-the-world collectors",
            "grade": "moderate",
            "boundary": "Five OpenJDK 17 collectors [58]. Lucene and 17 workloads [59]",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Distilling the Real Cost of Production Garbage Collectors",
                    "url": "https://consensus.app/papers/details/w:4ae70122-f34a-4bcb-8e97-4b3ed19eb710/?utm_source=claude_desktop",
                    "authors": "Zixian Cai",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-48",
            "claim": "A low-pause garbage collector makes the tail latency of a service low",
            "grade": "folklore",
            "boundary": "The belief is documented in [58] as the popular understanding. Searched for and contradicted by [58] and [59]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What often followed the first concurrency fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-05",
            "claim": "Concurrency bug fixes are wrong more often than other fixes, and a fix often needs several attempts or introduces a new concurrency bug",
            "grade": "strong",
            "boundary": "39 percent of concurrency fixes in Linux, OpenSolaris, FreeBSD and a commercial OS were incorrect, the worst of the common bug types [3]. Fix attempts in open-source bug databases [1][4]",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "How do fixes become bugs?",
                    "url": "https://consensus.app/papers/details/w:821712f5-146b-4f8e-836c-d42fbf1610b3/?utm_source=claude_desktop",
                    "authors": "Zuoning Yin",
                    "year": 2011
                },
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "What overhead can modern record and replay reach?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-121",
            "claim": "Record and replay for multithreaded programs can now run with low enough overhead to stay on in production, where older systems cost more than 10x",
            "grade": "moderate",
            "boundary": "iReplayer averaged 3 percent overhead on C and C++ programs [162]. Castor ran in production in a commercial Go memcached and could not replay every data race deterministically, which its authors found unimportant in practice [163]. Tool authors' own benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "iReplayer: in-situ and identical record-and-replay for multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:28229964-41a6-4f86-8f5b-b9b12460ab6e/?utm_source=claude_desktop",
                    "authors": "Hongyu Liu",
                    "year": 2018
                },
                {
                    "n": 163,
                    "title": "Towards Practical Default-On Multi-Core Record/Replay",
                    "url": "https://consensus.app/papers/details/w:edb6f8fe-6f02-4519-9fa6-51a4522149ce/?utm_source=claude_desktop",
                    "authors": "Ali José Mashtizadeh",
                    "year": 2017
                }
            ]
        }
    ],
    "What overhead did that profiling strategy cost?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-62",
            "claim": "Ordinary call-stack profiling of idle time does not show which lock causes contention, while blaming the lock holder for waiting threads does",
            "grade": "moderate",
            "boundary": "Three profiling strategies compared on a quantum chemistry code with 65 million distinct locks. Idle-time call-stack profiling failed to give insight, and the lock-holder strategy attributed contention to full calling contexts at no more than 5 percent overhead [83]. One study, one HPC application",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Analyzing lock contention in multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:b7534033-5f50-405c-8dc0-435bf02a4d1f/?utm_source=claude_desktop",
                    "authors": "Nathan R. Tallent",
                    "year": 2010
                }
            ]
        }
    ],
    "What overhead did the back-off layer add there?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-97",
            "claim": "Compare-and-swap degrades badly on a contended hot spot, because failed attempts congest the interconnect and slow the successful ones, and a light software back-off layer greatly improves throughput under medium and high contention",
            "grade": "moderate",
            "boundary": "Java classes that wrap AtomicReference, on stacks, queues and a micro-benchmark [130]. Overhead was small under low contention. In some cases a simple structure with contention management beat a highly optimised one that used raw CAS",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Software‐based contention management for efficient compare‐and‐swap operations",
                    "url": "https://consensus.app/papers/details/w:72fe8cb2-54d9-41d5-a17a-90ab2bc06468/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2014
                }
            ]
        }
    ],
    "What overhead did those older systems cost?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-121",
            "claim": "Record and replay for multithreaded programs can now run with low enough overhead to stay on in production, where older systems cost more than 10x",
            "grade": "moderate",
            "boundary": "iReplayer averaged 3 percent overhead on C and C++ programs [162]. Castor ran in production in a commercial Go memcached and could not replay every data race deterministically, which its authors found unimportant in practice [163]. Tool authors' own benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "iReplayer: in-situ and identical record-and-replay for multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:28229964-41a6-4f86-8f5b-b9b12460ab6e/?utm_source=claude_desktop",
                    "authors": "Hongyu Liu",
                    "year": 2018
                },
                {
                    "n": 163,
                    "title": "Towards Practical Default-On Multi-Core Record/Replay",
                    "url": "https://consensus.app/papers/details/w:edb6f8fe-6f02-4519-9fa6-51a4522149ce/?utm_source=claude_desktop",
                    "authors": "Ali José Mashtizadeh",
                    "year": 2017
                }
            ]
        }
    ],
    "What partly explains the higher measured rate?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-117",
            "claim": "Depth-bounded random schedulers such as PCT and its successors find bugs in message-passing systems that naive random exploration misses, and their measured hit rate exceeds the guaranteed lower bound",
            "grade": "moderate",
            "boundary": "Zookeeper, Cassandra and P# benchmarks [156][155]. The measured probability was higher than the guarantee, partly because some benchmarks had more than one bug [156]. These are distributed message-passing programs, so a question must say so. The design of distributed systems stays with system_design",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Randomized testing of distributed systems with probabilistic guarantees",
                    "url": "https://consensus.app/papers/details/w:67b0acdb-abeb-419e-a3da-7e2a68f8d92d/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2018
                },
                {
                    "n": 155,
                    "title": "Trace aware random testing for distributed systems",
                    "url": "https://consensus.app/papers/details/w:9ad0bd73-a42c-4bc3-accc-d1fc395ab4b0/?utm_source=claude_desktop",
                    "authors": "Burcu Kulahcioglu Ozkan",
                    "year": 2019
                }
            ]
        }
    ],
    "What raised throughput under medium and high contention?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-97",
            "claim": "Compare-and-swap degrades badly on a contended hot spot, because failed attempts congest the interconnect and slow the successful ones, and a light software back-off layer greatly improves throughput under medium and high contention",
            "grade": "moderate",
            "boundary": "Java classes that wrap AtomicReference, on stacks, queues and a micro-benchmark [130]. Overhead was small under low contention. In some cases a simple structure with contention management beat a highly optimised one that used raw CAS",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Software‐based contention management for efficient compare‐and‐swap operations",
                    "url": "https://consensus.app/papers/details/w:72fe8cb2-54d9-41d5-a17a-90ab2bc06468/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2014
                }
            ]
        }
    ],
    "What reason did they give for avoiding them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-134",
            "claim": "Parallelizing streams pays only where the stream is safe and suited to it: an automated refactoring found about a third of candidate streams refactorable, with an average speedup of 3.49 on those",
            "grade": "moderate",
            "boundary": "57 of 157 candidate streams (36.31 percent) in 11 Java projects with about 642K lines [171]. Profile-guided changes of a few lines gave up to 5x on two Renaissance workloads [172]. Developers also avoided parallel streams in servers because of shared thread pools [169]",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Safe Automated Refactoring for Intelligent Parallelization of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:ff862a09-0569-40a5-859c-c9a625b66917/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "Profiling and Optimizing Java Streams",
                    "url": "https://consensus.app/papers/details/w:afa5242b-ad6b-49eb-9181-26929782d85f/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                }
            ]
        }
    ],
    "What removed the collapse for most such workloads?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-125",
            "claim": "Under heavy lock contention, adding cores or threads can lower total throughput, a scalability collapse that changes to the lock admission or wait policy can remove",
            "grade": "moderate",
            "boundary": "Linux kernel locks on AMD 32-core and Intel 40-core machines, where new lock schemes removed the collapse for four of five collapsing workloads [177] and for most applications [179]. Overthreaded applications with contended locks [178]. Mostly kernel and microbenchmark code. Narrower than concurrency-45, which covers slowdown in general",
            "role": "key",
            "sources": [
                {
                    "n": 177,
                    "title": "Towards scalability collapse behavior on multicores",
                    "url": "https://consensus.app/papers/details/w:2c64e4cb-dd2c-4c2c-a212-f4c548475ca4/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2012
                },
                {
                    "n": 179,
                    "title": "Requester-Based Spin Lock: A Scalable and Energy Efficient Locking Scheme on Multicore Systems",
                    "url": "https://consensus.app/papers/details/w:0fcb3515-547e-4b5b-8da4-0d222516a8ea/?utm_source=claude_desktop",
                    "authors": "Yan Cui",
                    "year": 2013
                },
                {
                    "n": 178,
                    "title": "Malthusian Locks",
                    "url": "https://consensus.app/papers/details/w:9074109e-834d-41e0-83b7-b41e9b6d0d14/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2017
                }
            ]
        }
    ],
    "What runtime overhead did SyncPerf cost?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-135",
            "claim": "Synchronization causes performance bugs as well as correctness bugs: over-synchronization fixes are a sizable share of synchronization changes, and fixing detected issues gave 2.5 to 42 percent speedups",
            "grade": "moderate",
            "boundary": "Performance issues caused more than 22 percent of synchronization fixes in server programs, cited in [183]. SyncPerf ran at 2.3 percent overhead on widely used applications [183]. Over 250,000 revisions of four open-source projects showed over-synchronization problems [184]",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "SyncPerf: Categorizing, Detecting, and Diagnosing Synchronization Performance Bugs",
                    "url": "https://consensus.app/papers/details/w:6f301121-1cce-41ff-af03-6a2ac844df1a/?utm_source=claude_desktop",
                    "authors": "Mohammad Mejbah ul Alam",
                    "year": 2017
                },
                {
                    "n": 184,
                    "title": "What change history tells us about thread synchronization",
                    "url": "https://consensus.app/papers/details/w:23bd9812-9449-469a-a67b-6519921c1e8d/?utm_source=claude_desktop",
                    "authors": "Rui Gu",
                    "year": 2015
                }
            ]
        }
    ],
    "What share appeared only under a specific interrupt?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-111",
            "claim": "Kernel concurrency bugs differ from user-space ones: about 28 percent appear only when a specific interrupt occurs, and nearly half sit in device drivers",
            "grade": "moderate",
            "boundary": "200 real Linux kernel concurrency bugs [154]. 69.3 percent of the driver bugs came from concurrent device operations on control paths such as registration. The study says existing discovery tools often overlook the interrupt bugs",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Comprehensive Study of Concurrency Bugs in the Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:2333576f-679d-4b11-8fcb-652d7a6a568c/?utm_source=claude_desktop",
                    "authors": "Sishuai Gong",
                    "year": 2026
                }
            ]
        }
    ],
    "What share did chaos scheduling and the model checker find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-16",
            "claim": "Controlled concurrency testing finds more bugs than chaos scheduling or a model checker: one platform found 87 percent of 53 known bugs against 49 to 51 percent, and 18 new bugs in Kafka, Lucene and Guava",
            "grade": "moderate",
            "boundary": "Two Java benchmark suites and 2,664 tests from three mature projects",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of 105 real non-deadlock bugs spanned several variables?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-02",
            "claim": "About one third of non-deadlock concurrency bugs involve more than one variable, which single-variable race detectors do not address",
            "grade": "moderate",
            "boundary": "The same 105 bugs",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        }
    ],
    "What share of 2,227 Java projects used concurrency?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-09",
            "claim": "Most Java projects use concurrency, but only a minority use the higher-level java.util.concurrent library",
            "grade": "moderate",
            "boundary": "77 percent of 2,227 open-source Java projects create threads or use concurrency control, and 23 percent of those use java.util.concurrent [9]. A 2007 Microsoft survey of 684 staff also found concurrency widespread [10]",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "A large-scale study on the usage of Java's concurrent programming constructs",
                    "url": "https://consensus.app/papers/details/w:30626db5-c1ce-4a72-8659-ad4367de8b9c/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto",
                    "year": 2015
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "What share of 90 Go bugs used shared memory?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-11",
            "claim": "Go programs remain prone to data races on shared memory: a race detector at one company found more than 2,000 races in six months",
            "grade": "moderate",
            "boundary": "46 million lines of Go and 2,100 services at one company [15]. 72 percent of 90 bugs in three open-source Go applications used shared memory [16]",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                },
                {
                    "n": 16,
                    "title": "Um estudo sobre bugs de concorrência em aplicações Go open-source",
                    "url": "https://consensus.app/papers/details/w:558f967e-3b48-415b-a0ee-d810547a6f34/?utm_source=claude_desktop",
                    "authors": "Alonso L. Fritz",
                    "year": 2024
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of async methods held such calls?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-41",
            "claim": "Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock",
            "grade": "moderate",
            "boundary": "1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51]",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "A study and toolkit for asynchronous programming in c#",
                    "url": "https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2014
                },
                {
                    "n": 51,
                    "title": "Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks",
                    "url": "https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop",
                    "authors": "Abhinav Tarigoppula",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of candidate streams were fit to run in parallel?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-134",
            "claim": "Parallelizing streams pays only where the stream is safe and suited to it: an automated refactoring found about a third of candidate streams refactorable, with an average speedup of 3.49 on those",
            "grade": "moderate",
            "boundary": "57 of 157 candidate streams (36.31 percent) in 11 Java projects with about 642K lines [171]. Profile-guided changes of a few lines gave up to 5x on two Renaissance workloads [172]. Developers also avoided parallel streams in servers because of shared thread pools [169]",
            "role": "key",
            "sources": [
                {
                    "n": 171,
                    "title": "Safe Automated Refactoring for Intelligent Parallelization of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:ff862a09-0569-40a5-859c-c9a625b66917/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2019
                },
                {
                    "n": 172,
                    "title": "Profiling and Optimizing Java Streams",
                    "url": "https://consensus.app/papers/details/w:afa5242b-ad6b-49eb-9181-26929782d85f/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                },
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-139",
            "claim": "Parallelizing a program gives a dramatic speedup for modest effort",
            "grade": "folklore",
            "boundary": "Documented as common by [190], where 326 potential parallel programmers expected very dramatic performance gains and underestimated the effort. Contradicted by [171], where only 36.31 percent of candidate Java streams could be parallelized safely and with benefit, and by [174], where scalability saturated so that extra threads gave little or no benefit. [190] is from 1994. Distinct from concurrency-46, which is about adding threads, not about effort",
            "role": "distractor",
            "sources": [
                {
                    "n": 190,
                    "title": "Are expectations for parallelism too high? a survey of potential parallel users",
                    "url": "https://consensus.app/papers/details/w:63361124-3d10-4c62-b610-894a9a60062e/?utm_source=claude_desktop",
                    "authors": "Curtis R. Cook",
                    "year": 1994
                },
                {
                    "n": 171,
                    "title": "Safe Automated Refactoring for Intelligent Parallelization of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:ff862a09-0569-40a5-859c-c9a625b66917/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2019
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of function definitions took a callback?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-76",
            "claim": "Callback-style asynchrony is common and deeply nested in JavaScript code",
            "grade": "moderate",
            "boundary": "138 JavaScript programs with over 5 million lines: about every tenth function definition takes a callback, over 43 percent of callback-accepting call sites pass an anonymous function, most callbacks are nested, and more than half are asynchronous, 72 percent on the client and 55 percent on the server [104]. Published in 2015, before async/await",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Don't Call Us, We'll Call You: Characterizing Callbacks in Javascript",
                    "url": "https://consensus.app/papers/details/w:1c9998e4-b5fe-48b6-aa12-c0293887723e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of its alerts were false positives?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-104",
            "claim": "Even recent static race detectors report a noticeable share of false positives, about 11 to 20 percent of reports",
            "grade": "moderate",
            "boundary": "110 of 1,024 manually analysed alerts on thread-safe Java classes in the top 1,000 GitHub repositories, a preprint [137]. 19.9 percent of 306 kernel races in Linux and FreeBSD [140]",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Scalable Thread-Safety Analysis of Java Classes with CodeQL",
                    "url": "https://consensus.app/papers/details/w:64c3737b-512e-4db7-83df-103de11136f6/?utm_source=claude_desktop",
                    "authors": "Bjørnar Haugstad Jåtten",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of its reports did developers fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-25",
            "claim": "Static deadlock detection at code review is practical at industrial scale: about 54 percent of its reports were fixed",
            "grade": "moderate",
            "boundary": "Android Java applications at one company, over two years",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "A Compositional Deadlock Detector for Android Java",
                    "url": "https://consensus.app/papers/details/w:2bd06c9b-aec1-4270-b200-48a5ff832a24/?utm_source=claude_desktop",
                    "authors": "James Brotherston",
                    "year": 2021
                }
            ]
        }
    ],
    "What share of its threads waited behind global locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-61",
            "claim": "Lock contention in real applications can be extreme, with most threads of a program waiting behind one or two global locks",
            "grade": "moderate",
            "boundary": "In seven lock-sensitive applications, including MySQL and Kyoto Cabinet, more than 40 threads waited for the same lock instance on a 64-core machine. In one key-value cache, on average 80 percent of the threads waited behind a global hash-table lock or the allocator lock [84]. One study, server and benchmark applications",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "What share of non-deadlock bugs broke an intended order?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-01",
            "claim": "About one third of non-deadlock concurrency bugs are order violations, which locks and transactional memory do not express easily",
            "grade": "moderate",
            "boundary": "105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, published in 2008",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        }
    ],
    "What share of reports did replay classify automatically?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-65",
            "claim": "Most potential deadlocks that analysis tools report are not real, so each report needs confirmation before a developer acts on it",
            "grade": "moderate",
            "boundary": "Of 1,275 deadlock candidates in 4.5 million lines of Java, 146 were real deadlocks [97]. Static analyzers such as Chord and RacerX produce many false positives [96]. Existing dynamic analyses are imprecise, and replay classified 74 percent of reports automatically [98]. Java programs, research tools",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                },
                {
                    "n": 96,
                    "title": "Sound deadlock prediction",
                    "url": "https://consensus.app/papers/details/w:a3924a76-859f-4f2c-8eb6-e4b45a3deeb4/?utm_source=claude_desktop",
                    "authors": "Christian Gram Kalhauge and Jens Palsberg",
                    "year": 2018
                },
                {
                    "n": 98,
                    "title": "Trace driven dynamic deadlock detection and reproduction",
                    "url": "https://consensus.app/papers/details/w:5e8da7ea-81e8-4297-b2f9-fcea79aa9feb/?utm_source=claude_desktop",
                    "authors": "Malavika Samak and Murali Krishna Ramanathan",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of streams in 34 Java projects were parallel?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-133",
            "claim": "Java developers rarely use parallel streams, and most streams are ordered, which can limit parallel speedup when they are used",
            "grade": "strong",
            "boundary": "1.25 percent of streams were parallel in 34 projects with 5.53 million lines, and 86.42 percent of streams were ordered [169]. 94.54 percent of 2,653,467 executed streams ran sequentially in a large dynamic study of GitHub projects [170], consistent with a 610-project study it cites",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                },
                {
                    "n": 170,
                    "title": "Large‐scale characterization of Java streams",
                    "url": "https://consensus.app/papers/details/w:fd7aa7f8-3f34-47e9-a137-b3095f192102/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of studied bugs does it not fix?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-24",
            "claim": "Transactional memory would not have fixed 29 percent of the studied concurrency bugs, especially long critical sections and deadlocks with condition variables and I/O",
            "grade": "moderate",
            "boundary": "Bugs from three concurrent programs",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "What share of surveyed engineers found the detector useful?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-59",
            "claim": "Dynamic race detectors miss every race outside the executions they observe and slow a program by 2x to 20x, which keeps them in testing and out of production",
            "grade": "strong",
            "boundary": "ThreadSanitizer and similar tools on C, C++ and Go [77][78]. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful [15]",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Instrumentation Optimization for Practical Dynamic Race Detection",
                    "url": "https://consensus.app/papers/details/w:b2b34217-4774-47e5-8b9d-877f6f95d28c/?utm_source=claude_desktop",
                    "authors": "Alexey A. Paznikov",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "RaceMob: crowdsourced data race detection",
                    "url": "https://consensus.app/papers/details/w:291dc45a-931a-468e-afb3-df88c2011ff8/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2013
                },
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                }
            ]
        }
    ],
    "What share of the executed streams ran sequentially?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-133",
            "claim": "Java developers rarely use parallel streams, and most streams are ordered, which can limit parallel speedup when they are used",
            "grade": "strong",
            "boundary": "1.25 percent of streams were parallel in 34 projects with 5.53 million lines, and 86.42 percent of streams were ordered [169]. 94.54 percent of 2,653,467 executed streams ran sequentially in a large dynamic study of GitHub projects [170], consistent with a 610-project study it cites",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                },
                {
                    "n": 170,
                    "title": "Large‐scale characterization of Java streams",
                    "url": "https://consensus.app/papers/details/w:fd7aa7f8-3f34-47e9-a137-b3095f192102/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of the reported races were harmful?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-80",
            "claim": "Most event races that Android race detectors report are not harmful",
            "grade": "moderate",
            "boundary": "Only 3 percent of reported races were harmful across 16 apps, after verification and replay [91]. Detection on low-level memory accesses gives many false positives, so detection must check high-level operations [94]",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Automatically verifying and reproducing event-based races in Android apps",
                    "url": "https://consensus.app/papers/details/w:97297f8a-2f00-4855-b184-a69f8d388a31/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu",
                    "year": 2016
                },
                {
                    "n": 94,
                    "title": "Race detection for event-driven mobile applications",
                    "url": "https://consensus.app/papers/details/w:f4c661c9-4bb9-4e30-b3b1-3d7f005859e0/?utm_source=claude_desktop",
                    "authors": "Chun-Hung Hsiao",
                    "year": 2014
                }
            ]
        }
    ],
    "What share of the reports were concurrency bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-06",
            "claim": "Concurrency bugs differ from other bugs in severity and in fixing time, but they are about as reproducible from their bug reports",
            "grade": "moderate",
            "boundary": "11,860 bug reports, 351 of them concurrency bugs, from five open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "What share of their callbacks were asynchronous?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-76",
            "claim": "Callback-style asynchrony is common and deeply nested in JavaScript code",
            "grade": "moderate",
            "boundary": "138 JavaScript programs with over 5 million lines: about every tenth function definition takes a callback, over 43 percent of callback-accepting call sites pass an anonymous function, most callbacks are nested, and more than half are asynchronous, 72 percent on the client and 55 percent on the server [104]. Published in 2015, before async/await",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Don't Call Us, We'll Call You: Characterizing Callbacks in Javascript",
                    "url": "https://consensus.app/papers/details/w:1c9998e4-b5fe-48b6-aa12-c0293887723e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of them sat in unsafe code?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-32",
            "claim": "Memory-safe languages do not remove concurrency bugs: data races still occur in safe Rust code, and most memory and concurrency vulnerabilities sit in unsafe code",
            "grade": "moderate",
            "boundary": "100 and 170 Rust bugs from open-source projects [40][41]. 433 ecosystem vulnerabilities, 77 percent of the memory and concurrency ones in unsafe code [42]",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Understanding memory and thread safety practices and issues in real-world Rust programs",
                    "url": "https://consensus.app/papers/details/w:3c61f7d6-29b8-4745-beb8-648134252534/?utm_source=claude_desktop",
                    "authors": "Boqin Qin",
                    "year": 2020
                },
                {
                    "n": 41,
                    "title": "Fearless Concurrency? Understanding Concurrent Programming Safety in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:0e8d6cbc-4f0b-4484-b2ce-283a891ea87a/?utm_source=claude_desktop",
                    "authors": "Zeming Yu",
                    "year": 2019
                },
                {
                    "n": 42,
                    "title": "A Closer Look at the Security Risks in the Rust Ecosystem",
                    "url": "https://consensus.app/papers/details/w:dc3f2f28-17e6-4317-a820-1c0a5100ace6/?utm_source=claude_desktop",
                    "authors": "Xiaoye Zheng",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of them were specific to Go?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-10",
            "claim": "Message passing does not remove concurrency bugs: in large Go systems more than half of the studied concurrency bugs are specific to Go, and channel misuse causes many blocking bugs",
            "grade": "strong",
            "boundary": "171 bugs in Docker, Kubernetes, gRPC and three more [11]. 149 and 184 new channel bugs found by two tools [12][13]. 857 goroutine leaks in one industrial monorepo [14]",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Understanding Real-World Concurrency Bugs in Go",
                    "url": "https://consensus.app/papers/details/w:1e4e9e69-d47c-48e8-ba19-81af40a20464/?utm_source=claude_desktop",
                    "authors": "Tengfei Tu",
                    "year": 2019
                },
                {
                    "n": 12,
                    "title": "Automatically detecting and fixing concurrency bugs in go software systems",
                    "url": "https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2021
                },
                {
                    "n": 13,
                    "title": "Who goes first? detecting go concurrency bugs via message reordering",
                    "url": "https://consensus.app/papers/details/w:d44922cd-8282-4298-a3e9-1a2402b210d3/?utm_source=claude_desktop",
                    "authors": "Ziheng Liu",
                    "year": 2022
                },
                {
                    "n": 14,
                    "title": "Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach",
                    "url": "https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop",
                    "authors": "Georgian-Vlad Saioc",
                    "year": 2024
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share of those 53 known bugs did it find?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-16",
            "claim": "Controlled concurrency testing finds more bugs than chaos scheduling or a model checker: one platform found 87 percent of 53 known bugs against 49 to 51 percent, and 18 new bugs in Kafka, Lucene and Guava",
            "grade": "moderate",
            "boundary": "Two Java benchmark suites and 2,664 tests from three mature projects",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of those bugs were concurrency bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-57",
            "claim": "Concurrency bugs are a minority of bugs, but they take the longest to reproduce and locate, often several days",
            "grade": "moderate",
            "boundary": "102 programmers reporting a recent bug: 8.8 percent were concurrency bugs, with the longest times to reproduce and locate [74]. 684 Microsoft engineers in 2007, more than 60 percent of whom met concurrency issues monthly [10]",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "What we can learn from how programmers debug their code",
                    "url": "https://consensus.app/papers/details/w:8f56a4df-f670-4e24-bacb-8d00c9c8693a/?utm_source=claude_desktop",
                    "authors": "Thomas Hirsch and Birgit Hofer",
                    "year": 2021
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "What share of those fixes targeted performance?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-135",
            "claim": "Synchronization causes performance bugs as well as correctness bugs: over-synchronization fixes are a sizable share of synchronization changes, and fixing detected issues gave 2.5 to 42 percent speedups",
            "grade": "moderate",
            "boundary": "Performance issues caused more than 22 percent of synchronization fixes in server programs, cited in [183]. SyncPerf ran at 2.3 percent overhead on widely used applications [183]. Over 250,000 revisions of four open-source projects showed over-synchronization problems [184]",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "SyncPerf: Categorizing, Detecting, and Diagnosing Synchronization Performance Bugs",
                    "url": "https://consensus.app/papers/details/w:6f301121-1cce-41ff-af03-6a2ac844df1a/?utm_source=claude_desktop",
                    "authors": "Mohammad Mejbah ul Alam",
                    "year": 2017
                },
                {
                    "n": 184,
                    "title": "What change history tells us about thread synchronization",
                    "url": "https://consensus.app/papers/details/w:23bd9812-9449-469a-a67b-6519921c1e8d/?utm_source=claude_desktop",
                    "authors": "Rui Gu",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of those race reports were false positives?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-104",
            "claim": "Even recent static race detectors report a noticeable share of false positives, about 11 to 20 percent of reports",
            "grade": "moderate",
            "boundary": "110 of 1,024 manually analysed alerts on thread-safe Java classes in the top 1,000 GitHub repositories, a preprint [137]. 19.9 percent of 306 kernel races in Linux and FreeBSD [140]",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Scalable Thread-Safety Analysis of Java Classes with CodeQL",
                    "url": "https://consensus.app/papers/details/w:64c3737b-512e-4db7-83df-103de11136f6/?utm_source=claude_desktop",
                    "authors": "Bjørnar Haugstad Jåtten",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "LR-Miner: Static Race Detection in OS Kernels by Mining Locking Rules",
                    "url": "https://consensus.app/papers/details/w:69a4d457-ea78-4491-8902-e894791bea17/?utm_source=claude_desktop",
                    "authors": "Tuo Li",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of those sites passed an anonymous function?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-76",
            "claim": "Callback-style asynchrony is common and deeply nested in JavaScript code",
            "grade": "moderate",
            "boundary": "138 JavaScript programs with over 5 million lines: about every tenth function definition takes a callback, over 43 percent of callback-accepting call sites pass an anonymous function, most callbacks are nested, and more than half are asynchronous, 72 percent on the client and 55 percent on the server [104]. Published in 2015, before async/await",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Don't Call Us, We'll Call You: Characterizing Callbacks in Javascript",
                    "url": "https://consensus.app/papers/details/w:1c9998e4-b5fe-48b6-aa12-c0293887723e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba",
                    "year": 2015
                }
            ]
        }
    ],
    "What share of those streams were ordered?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-133",
            "claim": "Java developers rarely use parallel streams, and most streams are ordered, which can limit parallel speedup when they are used",
            "grade": "strong",
            "boundary": "1.25 percent of streams were parallel in 34 projects with 5.53 million lines, and 86.42 percent of streams were ordered [169]. 94.54 percent of 2,653,467 executed streams ran sequentially in a large dynamic study of GitHub projects [170], consistent with a 610-project study it cites",
            "role": "key",
            "sources": [
                {
                    "n": 169,
                    "title": "An Empirical Study on the Use and Misuse of Java 8 Streams",
                    "url": "https://consensus.app/papers/details/w:01daca07-060d-42ee-9737-681c4a515abc/?utm_source=claude_desktop",
                    "authors": "Raffi Khatchadourian",
                    "year": 2020
                },
                {
                    "n": 170,
                    "title": "Large‐scale characterization of Java streams",
                    "url": "https://consensus.app/papers/details/w:fd7aa7f8-3f34-47e9-a137-b3095f192102/?utm_source=claude_desktop",
                    "authors": "Eduardo Rosales",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of those used java.util.concurrent?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-09",
            "claim": "Most Java projects use concurrency, but only a minority use the higher-level java.util.concurrent library",
            "grade": "moderate",
            "boundary": "77 percent of 2,227 open-source Java projects create threads or use concurrency control, and 23 percent of those use java.util.concurrent [9]. A 2007 Microsoft survey of 684 staff also found concurrency widespread [10]",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "A large-scale study on the usage of Java's concurrent programming constructs",
                    "url": "https://consensus.app/papers/details/w:30626db5-c1ce-4a72-8659-ad4367de8b9c/?utm_source=claude_desktop",
                    "authors": "Gustavo Pinto",
                    "year": 2015
                },
                {
                    "n": 10,
                    "title": "Concurrency at Microsoft – An Exploratory Survey",
                    "url": "https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop",
                    "authors": "Patrice Godefroid and Nachiappan Nagappan"
                }
            ]
        }
    ],
    "What share of workloads did any one lock win?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-60",
            "claim": "No single mutex algorithm is best for real applications, and every optimized lock harms some of them",
            "grade": "moderate",
            "boundary": "19 lock algorithms on 36 realistic applications: no lock was best for more than 50 percent of workloads, and every lock was harmful for several applications [82]. A follow-up with 28 locks on 40 applications and four multicore machines found that no lock is systematically the best and that choosing one is difficult [84]. Same research group. Throughput, energy and tail latency on NUMA multicore machines",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Multicore Locks: The Case Is Not Closed Yet",
                    "url": "https://consensus.app/papers/details/w:56ee5c08-6cc3-48a0-b9e3-c88e92b5aa4a/?utm_source=claude_desktop",
                    "authors": "Hugo Guiroux",
                    "year": 2016
                },
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "What share were asynchrony and event-handling bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-75",
            "claim": "Language support for async/await does not remove asynchronous bugs: asynchrony and event handling bugs remain a measurable share of bugs in TypeScript projects",
            "grade": "moderate",
            "boundary": "633 bug reports from 16 open-source TypeScript repositories: asynchrony and event-handling bugs were 3.6 percent, and asynchronous error handling was among the dominant fault themes [90]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "From Logic to Toolchains: An Empirical Study of Bugs in the TypeScript Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a5770342-f71a-4682-9cf9-85725224345f/?utm_source=claude_desktop",
                    "authors": "TianYi Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "What share were atomicity violations across callbacks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-13",
            "claim": "A single-threaded event loop still has concurrency bugs: two thirds of the studied Node.js concurrency bugs are atomicity violations across callbacks",
            "grade": "moderate",
            "boundary": "57 bugs from open-source Node.js applications",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "A comprehensive study on real world concurrency bugs in Node.js",
                    "url": "https://consensus.app/papers/details/w:f293fe5d-9e63-4a86-bb64-c707d89ef16d/?utm_source=claude_desktop",
                    "authors": "Jie Wang",
                    "year": 2017
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-42",
            "claim": "A single-threaded event loop cannot have race conditions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [17], where two thirds of the studied Node.js concurrency bugs were atomicity violations",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share were fixed without adding or changing locks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-04",
            "claim": "Most non-deadlock concurrency bugs are not fixed by adding or changing locks",
            "grade": "moderate",
            "boundary": "About 73 percent of the non-deadlock bugs in the same 105",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-30",
            "claim": "Adding a lock, or more locks, fixes a race condition",
            "grade": "folklore",
            "boundary": "The default remedy. Searched for and contradicted by [1], where most non-deadlock bugs were not fixed with locks, and by [38], where only 44 percent of learners synchronised the code correctly with locks",
            "role": "distractor",
            "sources": []
        }
    ],
    "What share were instruction-level reorderings?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-51",
            "claim": "Concurrent code that works on x86 can fail on a weaker memory model: in 58 real bugs, 55 percent were instruction-level reorderings that show as stale reads or missed signals",
            "grade": "moderate",
            "boundary": "58 bugs from Linux and open-source systems [61]. Compiler transformations do the same at source level [34]",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                },
                {
                    "n": 34,
                    "title": "How to miscompile programs with benign data races",
                    "url": "https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop",
                    "authors": "Hans-J. Boehm",
                    "year": 2011
                }
            ]
        }
    ],
    "What share were object lifecycle ordering violations?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-90",
            "claim": "Cross-architecture ordering bugs are not only instruction reorderings: about 41 percent of 58 real bugs were object lifecycle ordering violations, often with use-after-free",
            "grade": "moderate",
            "boundary": "24 of 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others [61]. The same study found mismatches between root causes and the repairs developers chose. Complements concurrency-51, which keys the 55 percent instruction-level share",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings",
                    "url": "https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop",
                    "authors": "Wang Shaohao",
                    "year": 2026
                }
            ]
        }
    ],
    "What slows that lock under read-heavy load?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-63",
            "claim": "Reader-writer locks with a shared reader indicator stop scaling when many readers acquire them at once, even though readers do not exclude each other",
            "grade": "moderate",
            "boundary": "Reported and measured by three groups of lock designers: earlier reader-writer locks degraded under concurrent read acquisition on 256 hardware threads [85], a compact reader indicator suffers cache coherence traffic under read-dominated loads [86], and many rwlocks make readers contend [87]. The scalable fixes trade a larger lock footprint. [86] is a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Scalable reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:387d05e7-f91c-4ee8-996e-997be1a3b764/?utm_source=claude_desktop",
                    "authors": "Yossi Lev",
                    "year": 2009
                },
                {
                    "n": 86,
                    "title": "BRAVO -- Biased Locking for Reader-Writer Locks",
                    "url": "https://consensus.app/papers/details/w:d3d3c21b-c179-4701-88f0-a6bba7c569c7/?utm_source=claude_desktop",
                    "authors": "David Dice and Alex Kogan",
                    "year": 2018
                },
                {
                    "n": 87,
                    "title": "Scalable read-mostly synchronization using passive reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:27aba5e8-a2aa-4055-90ea-e46cf4a4fe3f/?utm_source=claude_desktop",
                    "authors": "Ran Liu",
                    "year": 2014
                }
            ]
        }
    ],
    "What speedup did Memcached gain from the faster lock?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-126",
            "claim": "Locks stop many multithreaded applications from scaling: on a 48-thread machine, 8 of 18 benchmark applications could not scale because of locks, and a faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB",
            "grade": "moderate",
            "boundary": "SPLASH-2, Phoenix 2, Memcached and Berkeley DB with TPC-C on AMD Opteron. On a 128-thread SPARC machine only three applications benefited [180]. The other 10 of 18 were not lock-bound on that machine",
            "role": "key",
            "sources": [
                {
                    "n": 180,
                    "title": "Fast and Portable Locking for Multicore Architectures",
                    "url": "https://consensus.app/papers/details/w:bdcb8593-9692-414c-902a-20e348e21d41/?utm_source=claude_desktop",
                    "authors": "Jean-Pierre Lozi",
                    "year": 2016
                }
            ]
        }
    ],
    "What speedup did removing false sharing give?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-34",
            "claim": "False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected programs",
            "grade": "strong",
            "boundary": "Benchmark and research programs. Mature programs often pad against it already [43]",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                },
                {
                    "n": 44,
                    "title": "Featherlight on-the-fly false-sharing detection",
                    "url": "https://consensus.app/papers/details/w:b4ef61f6-b5a0-48b7-9a40-abf67b9367cc/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                }
            ]
        }
    ],
    "What speedup did that give over the original hazard pointers?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-95",
            "claim": "Hazard pointers are consistently slower than epoch-based reclamation, because each protected read must publish a reservation and fence it before use",
            "grade": "strong",
            "boundary": "A signal-based epoch scheme beat a highly efficient hazard pointer implementation by 75 percent on average [65]. Removing the per-read publication gave 1.2x to 4x over the original hazard pointers [126]. Hazard pointers are described as much slower than epochs [127]. Epochs buy that speed with unbounded memory when a thread stalls, which concurrency-54 keys",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 126,
                    "title": "Publish on Ping: A Better Way to Publish Reservations in Memory Reclamation for Concurrent Data Structures",
                    "url": "https://consensus.app/papers/details/w:4f8a8168-4f6b-4256-8163-439c061ab101/?utm_source=claude_desktop",
                    "authors": "Ajay Singh and Trevor Alexander Brown",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "A Family of Fast and Memory Efficient Lock- and Wait-Free Reclamation",
                    "url": "https://consensus.app/papers/details/w:8792f40a-1654-486c-9c89-3d778e4b0de0/?utm_source=claude_desktop",
                    "authors": "Ruslan Nikolaev and Binoy Ravindran",
                    "year": 2024
                }
            ]
        }
    ],
    "What was the largest bound any of those bugs needed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-03",
            "claim": "Almost all concurrency bugs can be triggered by forcing an order among a few memory accesses or scheduling points, so a small interleaving bound exposes most of them",
            "grade": "strong",
            "boundary": "About 92 percent of 105 real bugs needed an order among no more than four memory accesses [1]. Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                },
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "What were most studied Node.js concurrency bugs?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-13",
            "claim": "A single-threaded event loop still has concurrency bugs: two thirds of the studied Node.js concurrency bugs are atomicity violations across callbacks",
            "grade": "moderate",
            "boundary": "57 bugs from open-source Node.js applications",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "A comprehensive study on real world concurrency bugs in Node.js",
                    "url": "https://consensus.app/papers/details/w:f293fe5d-9e63-4a86-bb64-c707d89ef16d/?utm_source=claude_desktop",
                    "authors": "Jie Wang",
                    "year": 2017
                }
            ]
        }
    ],
    "When does such a miscompilation show itself?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-89",
            "claim": "Mainstream compilers and runtimes miscompile concurrent code against their own memory model, in ways that only show when the miscompiled code runs beside other threads",
            "grade": "moderate",
            "boundary": "Mistaken write introductions in the latest gcc release of 2013 [132]. A tool deployed in industry regression testing at Arm found bugs that other techniques missed [133]. The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report [117]. Counts of such bugs are not given",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Compiler testing via a theory of sound optimisations in the C11/C++11 memory model",
                    "url": "https://consensus.app/papers/details/w:6b866764-6187-4039-8a49-e89e61ba053e/?utm_source=claude_desktop",
                    "authors": "Robin Morisset",
                    "year": 2013
                },
                {
                    "n": 133,
                    "title": "Compiler Testing with Relaxed Memory Models",
                    "url": "https://consensus.app/papers/details/w:c547bc23-d970-4994-9c4b-f0e2e9671dac/?utm_source=claude_desktop",
                    "authors": "Luke Geeson and Lee Smith",
                    "year": 2024
                },
                {
                    "n": 117,
                    "title": "Compiling Volatile Correctly in Java",
                    "url": "https://consensus.app/papers/details/w:c94e2037-2f45-4071-b04b-7dc508069612/?utm_source=claude_desktop",
                    "authors": "Siqi Liu",
                    "year": 2022
                }
            ]
        }
    ],
    "Where did 33 of the real deadlocks found appear?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-66",
            "claim": "Some real deadlocks appear only deep into an execution, beyond what short test runs reach",
            "grade": "moderate",
            "boundary": "In 4.5 million lines of Java, 33 of the real deadlocks found happened after more than one million computation steps, and 27 of those were new [97]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Sherlock: scalable deadlock detection for concurrent programs",
                    "url": "https://consensus.app/papers/details/w:6195ed3a-563b-4a0d-8335-07a6d7eff75f/?utm_source=claude_desktop",
                    "authors": "Mahdi Eslamimehr and Jens Palsberg",
                    "year": 2014
                }
            ]
        }
    ],
    "Where did a study find the drastic slowdowns came from?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-129",
            "claim": "The direct cost of a context switch is small on modern processors, about 1 to 2 microseconds, and the drastic slowdowns under oversubscription come from the kernel sleep and wakeup path and from busy-waiting",
            "grade": "moderate",
            "boundary": "One comprehensive study [187]. Its fixes gave up to 77 percent for blocking and 19x for busy-waiting applications against vanilla Linux. Oversubscription can help or hurt cache and TLB behaviour [187]",
            "role": "key",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-138",
            "claim": "Running more threads than cores is slow because context switches are expensive",
            "grade": "folklore",
            "boundary": "Documented as common by [187], which states that oversubscription is widely believed to bring prohibitive overhead from excessive context switches. Contradicted by [187], where the direct switch cost of 1 to 2 microseconds caused no noticeable slowdown for most applications and the real causes were the sleep and wakeup path and busy-waiting, and by [185], where modest oversubscription raised system throughput by 27 percent",
            "role": "distractor",
            "sources": [
                {
                    "n": 187,
                    "title": "Towards Exploiting CPU Elasticity via Efficient Thread Oversubscription",
                    "url": "https://consensus.app/papers/details/w:bf048868-ecda-46aa-94e4-be77722dd003/?utm_source=claude_desktop",
                    "authors": "Hang Huang",
                    "year": 2021
                },
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                }
            ]
        }
    ],
    "Where did Coyote reach routine industrial use?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-114",
            "claim": "Controlled concurrency testing has reached routine industrial use in at least one large setting: the Coyote tool was downloaded about a million times and is used routinely to test Azure infrastructure services",
            "grade": "moderate",
            "boundary": "C# services at Microsoft [23][150]. Reported by the tool builders, not by an independent survey. It does not contradict concurrency-18, which says rerun and stress testing remain the usual practice elsewhere. A5 is already ledger source [23]",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did lock-free structures actually win?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-20",
            "claim": "Lock-free data structures are not uniformly faster: with one thread a core, lock-based ones are as fast or slightly faster, and lock-free ones win under oversubscription or high contention",
            "grade": "strong",
            "boundary": "Tree, list and big-atomic benchmarks on 72 to 192 cores [25][26][27]. Highly contentious workloads [28]. Search structures [29]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Lock-free locks revisited",
                    "url": "https://consensus.app/papers/details/w:52fd73ca-d0dd-409d-896a-f215f52e090f/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "Lock-Free Locks Revisited (Abstract)",
                    "url": "https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop",
                    "authors": "Naama Ben-David",
                    "year": 2024
                },
                {
                    "n": 27,
                    "title": "Big Atomics: Non-Blocking Algorithms with a Direct Fast Path",
                    "url": "https://consensus.app/papers/details/w:57899571-58f2-4b7c-a5c0-96988d9a0e53/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Characterizing the Performance and Energy Efficiency of Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:b76c87c2-2d1e-444e-ad61-6f33ba727219/?utm_source=claude_desktop",
                    "authors": "Nicholas Hunt",
                    "year": 2011
                },
                {
                    "n": 29,
                    "title": "Practical lock-freedom",
                    "url": "https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop",
                    "authors": "Keir A. Fraser",
                    "year": 2004
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-50",
            "claim": "Lock-free code is always faster than lock-based code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by [26] and [27], where lock-based code was as fast or faster with one thread a core",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did most Rust memory and concurrency vulnerabilities sit?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-32",
            "claim": "Memory-safe languages do not remove concurrency bugs: data races still occur in safe Rust code, and most memory and concurrency vulnerabilities sit in unsafe code",
            "grade": "moderate",
            "boundary": "100 and 170 Rust bugs from open-source projects [40][41]. 433 ecosystem vulnerabilities, 77 percent of the memory and concurrency ones in unsafe code [42]",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Understanding memory and thread safety practices and issues in real-world Rust programs",
                    "url": "https://consensus.app/papers/details/w:3c61f7d6-29b8-4745-beb8-648134252534/?utm_source=claude_desktop",
                    "authors": "Boqin Qin",
                    "year": 2020
                },
                {
                    "n": 41,
                    "title": "Fearless Concurrency? Understanding Concurrent Programming Safety in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:0e8d6cbc-4f0b-4484-b2ce-283a891ea87a/?utm_source=claude_desktop",
                    "authors": "Zeming Yu",
                    "year": 2019
                },
                {
                    "n": 42,
                    "title": "A Closer Look at the Security Risks in the Rust Ecosystem",
                    "url": "https://consensus.app/papers/details/w:dc3f2f28-17e6-4317-a820-1c0a5100ace6/?utm_source=claude_desktop",
                    "authors": "Xiaoye Zheng",
                    "year": 2023
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did nearly half of those bugs sit?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-111",
            "claim": "Kernel concurrency bugs differ from user-space ones: about 28 percent appear only when a specific interrupt occurs, and nearly half sit in device drivers",
            "grade": "moderate",
            "boundary": "200 real Linux kernel concurrency bugs [154]. 69.3 percent of the driver bugs came from concurrent device operations on control paths such as registration. The study says existing discovery tools often overlook the interrupt bugs",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "A Comprehensive Study of Concurrency Bugs in the Linux Kernel",
                    "url": "https://consensus.app/papers/details/w:2333576f-679d-4b11-8fcb-652d7a6a568c/?utm_source=claude_desktop",
                    "authors": "Sishuai Gong",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did that autoscaler settle?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-128",
            "claim": "An oversized thread pool lowers throughput: past an optimum, more threads give less work done and higher tail latency",
            "grade": "moderate",
            "boundary": "A Python pool lost 40.2 percent of peak throughput at 2,048 threads against an optimum of 32, with P99 latency 2.0x to 4.8x higher, and a queue-depth autoscaler settled at 254 threads for lower throughput [173]. Tuned thread counts beat maximum threads by up to 16.0 percent geometric-mean runtime over 20 OpenMP applications on five platforms [174]. Oversubscribed inference on a laptop degraded latency [188]. The Python result involves the GIL",
            "role": "key",
            "sources": [
                {
                    "n": 173,
                    "title": "Mitigating GIL bottlenecks in edge AI systems",
                    "url": "https://consensus.app/papers/details/w:886a2421-14eb-451a-9da9-e74136c64111/?utm_source=claude_desktop",
                    "authors": "Mridankan Mandal and Smit Sanjay Shende",
                    "year": 2026
                },
                {
                    "n": 174,
                    "title": "Thread-Count Tuning for Carbon-Efficient Multicore HPC Applications",
                    "url": "https://consensus.app/papers/details/w:7b5a73bd-b729-4574-9749-73b020806c1a/?utm_source=claude_desktop",
                    "authors": "Arthur Silveira",
                    "year": 2026
                },
                {
                    "n": 188,
                    "title": "Optimizing Deep Learning Inference on Multi-Core Laptop CPUs with Scheduling and Thread Affinity Strategies",
                    "url": "https://consensus.app/papers/details/w:5d022434-8f58-46f9-b83b-1859a7e246a1/?utm_source=claude_desktop",
                    "authors": "Mohammod Akib Khan and Sahidul Islam",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did the concurrency bugs differ from the rest?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-06",
            "claim": "Concurrency bugs differ from other bugs in severity and in fixing time, but they are about as reproducible from their bug reports",
            "grade": "moderate",
            "boundary": "11,860 bug reports, 351 of them concurrency bugs, from five open-source projects",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "Where did those 186 Akka bugs come from?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-14",
            "claim": "Actor-model programs avoid low-level data races but have their own concurrency bugs, most of them logic errors",
            "grade": "moderate",
            "boundary": "186 Akka bugs from Stack Overflow and GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Actor concurrency bugs: a comprehensive study on symptoms, root causes, API usages, and differences",
                    "url": "https://consensus.app/papers/details/w:2e4f6ce4-6a2b-44a7-9f1a-e0efd6aefda2/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2020
                }
            ]
        }
    ],
    "Where were more of the callbacks asynchronous?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-76",
            "claim": "Callback-style asynchrony is common and deeply nested in JavaScript code",
            "grade": "moderate",
            "boundary": "138 JavaScript programs with over 5 million lines: about every tenth function definition takes a callback, over 43 percent of callback-accepting call sites pass an anonymous function, most callbacks are nested, and more than half are asynchronous, 72 percent on the client and 55 percent on the server [104]. Published in 2015, before async/await",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Don't Call Us, We'll Call You: Characterizing Callbacks in Javascript",
                    "url": "https://consensus.app/papers/details/w:1c9998e4-b5fe-48b6-aa12-c0293887723e/?utm_source=claude_desktop",
                    "authors": "Keheliya Gallaba",
                    "year": 2015
                }
            ]
        }
    ],
    "Where were those queue results measured?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-56",
            "claim": "When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system crashes or drops messages, and bounded queues with flow control keep it stable",
            "grade": "moderate",
            "boundary": "Measured across processes, not inside one program: an edge orchestrator where backpressure cut the backlog by 73 percent [71], an MQTT broker testbed [72], and an LLM pipeline on 16 nodes where bounded queues cut P99 latency by 57 percent [73]",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "SlotFlow: In-Memory File-Slot Orchestration and Adaptive Backpressure Mechanism for Constrained Edge Environments",
                    "url": "https://consensus.app/papers/details/w:36c7d348-28f6-4ea9-8635-1a9b0db97c77/?utm_source=claude_desktop",
                    "authors": "Jingyang Liu",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "A backpressure-driven flow control model for stabilizing MQTT communication in IoT systems",
                    "url": "https://consensus.app/papers/details/w:af16d8b3-4e57-446c-b319-356bba3b3f85/?utm_source=claude_desktop",
                    "authors": "Nael M. Radwan",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning",
                    "url": "https://consensus.app/papers/details/w:46c35627-c4bc-4e4f-b966-62d04080f988/?utm_source=claude_desktop",
                    "authors": "Jun Liu",
                    "year": 2026
                }
            ]
        }
    ],
    "Which .NET types did that team name?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-105",
            "claim": "Calling thread-unsafe library methods from concurrent code is a common defect: one detector found more than 1,000 thread-safety violations across thousands of projects at one company",
            "grade": "moderate",
            "boundary": "Microsoft, during testing, mostly within one test run [149]. The prevalence of such errors on .NET Dictionary and List is restated by the Coyote tool team [150]",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Efficient scalable thread-safety-violation detection: finding thousands of concurrency bugs during testing",
                    "url": "https://consensus.app/papers/details/w:555fd625-f7a5-46b2-96e6-03847c8e1624/?utm_source=claude_desktop",
                    "authors": "Guangpu Li",
                    "year": 2019
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "Which actor bugs do current tools leave unaddressed?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-84",
            "claim": "Actor programs show message order violations and communication deadlocks, and current analysis and testing tools do not address livelocks and behavioral deadlocks",
            "grade": "moderate",
            "boundary": "A taxonomy of actor concurrency bugs reported in the literature. Process-actor languages such as Erlang and Scala show communication deadlocks, message order violations and memory inconsistencies. Tools focus on communication deadlocks and message protocol violations [109]. Literature taxonomy, not a bug-frequency count",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "A Study of Concurrency Bugs and Advanced Development Support for Actor-based Programs",
                    "url": "https://consensus.app/papers/details/w:4aab95d9-2ad4-4ae9-8e5e-defb2459e15f/?utm_source=claude_desktop",
                    "authors": "Carmen Torres Lopez",
                    "year": 2018
                }
            ]
        }
    ],
    "Which async theme was among the dominant faults?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-75",
            "claim": "Language support for async/await does not remove asynchronous bugs: asynchrony and event handling bugs remain a measurable share of bugs in TypeScript projects",
            "grade": "moderate",
            "boundary": "633 bug reports from 16 open-source TypeScript repositories: asynchrony and event-handling bugs were 3.6 percent, and asynchronous error handling was among the dominant fault themes [90]. One study",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "From Logic to Toolchains: An Empirical Study of Bugs in the TypeScript Ecosystem",
                    "url": "https://consensus.app/papers/details/w:a5770342-f71a-4682-9cf9-85725224345f/?utm_source=claude_desktop",
                    "authors": "TianYi Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which atomic operation was the most expensive there?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-99",
            "claim": "The cost of an atomic operation depends on where its cache line sits: core choice and cache-line state changed latency by about 1.5x and 1.3x on average, and tuning them raised throughput by 1.1x to 7.2x",
            "grade": "moderate",
            "boundary": "x86-64 processors from K10 to Westmere-EP, one benchmark [128]. Load was the cheapest operation and successful CAS and store the most expensive",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Evaluating the performance of atomic operations on modern multicore systems",
                    "url": "https://consensus.app/papers/details/w:0438634c-9adc-47c9-a02d-6d2623f2fc64/?utm_source=claude_desktop",
                    "authors": "Evgeniy A. Goncharenko",
                    "year": 2019
                }
            ]
        }
    ],
    "Which bug type do locks fail to express easily?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-01",
            "claim": "About one third of non-deadlock concurrency bugs are order violations, which locks and transactional memory do not express easily",
            "grade": "moderate",
            "boundary": "105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, published in 2008",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        }
    ],
    "Which bug type was the least common?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-07",
            "claim": "Data races are the most common type of reported concurrency bug, about half of them, and livelock is the least common",
            "grade": "moderate",
            "boundary": "The same five open-source projects, classified from bug reports",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "Which bugs did they report TLA+ finding?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-120",
            "claim": "In industrial use, TLA+ model checking is applied mostly at early design and in debugging, and practitioners report that it finds subtle bugs such as race conditions and deadlocks, but a steep learning curve hinders adoption",
            "grade": "moderate",
            "boundary": "16 industrial papers over a decade: early design in 81 percent, debugging in 44 percent, implementation in 38 percent. Only 3 papers (19 percent) linked the model to the code automatically [157]. Self-reported benefits, not measured against a control",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "A Systematic Literature Review on a Decade of Industrial TLA+ Practice",
                    "url": "https://consensus.app/papers/details/w:b43c4e9e-4db0-4804-b13e-2f040a89e216/?utm_source=claude_desktop",
                    "authors": "Roman Bögli",
                    "year": 2024
                }
            ]
        }
    ],
    "Which bugs did transactional memory fail to fix in one study?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-24",
            "claim": "Transactional memory would not have fixed 29 percent of the studied concurrency bugs, especially long critical sections and deadlocks with condition variables and I/O",
            "grade": "moderate",
            "boundary": "Bugs from three concurrent programs",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Applying transactional memory to concurrency bugs",
                    "url": "https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop",
                    "authors": "Haris I. Volos",
                    "year": 2012
                }
            ]
        }
    ],
    "Which bugs do actor programs largely avoid?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-14",
            "claim": "Actor-model programs avoid low-level data races but have their own concurrency bugs, most of them logic errors",
            "grade": "moderate",
            "boundary": "186 Akka bugs from Stack Overflow and GitHub",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Actor concurrency bugs: a comprehensive study on symptoms, root causes, API usages, and differences",
                    "url": "https://consensus.app/papers/details/w:2e4f6ce4-6a2b-44a7-9f1a-e0efd6aefda2/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2020
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "grade": "folklore",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which code did expert inspectors find harder to understand?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-23",
            "claim": "Code with many fine-grained locks is harder for experts to understand than transactional code that does the same job",
            "grade": "moderate",
            "boundary": "Code inspections of six student teams' search engines, where lock teams used up to thousands of locks",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "A study of transactional memory vs. locks in practice",
                    "url": "https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop",
                    "authors": "Victor Pankratius and Ali-Reza Adl-Tabatabai",
                    "year": 2011
                }
            ]
        }
    ],
    "Which deadlocks will this detector miss?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-64",
            "claim": "Deadlocks are not only lock-order cycles: deadlocks that involve condition variables occur in real programs, and detectors that model only locks miss them",
            "grade": "moderate",
            "boundary": "A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real-world multithreaded Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones [95]. One study, Java",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "An effective dynamic analysis for detecting generalized deadlocks",
                    "url": "https://consensus.app/papers/details/w:e045cf40-23c8-4a67-ae60-a5330e004247/?utm_source=claude_desktop",
                    "authors": "Pallavi Joshi",
                    "year": 2010
                }
            ]
        }
    ],
    "Which design decisions did the runtimes disagree on?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-77",
            "claim": "Code that looks the same under async/await in different languages can run in a different order, because languages disagree on when an async call starts and what happens on cancellation",
            "grade": "moderate",
            "boundary": "Seven runtimes compared: C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. No two agree on all design decisions that affect the presence and ordering of execution, and the same pseudocode printed different outputs across them [99]. Demonstrated by construction, not measured in developers",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        },
        {
            "area": "concurrency",
            "claimId": "concurrency-86",
            "claim": "Async/await code runs in the order that it reads, like the synchronous code that it resembles",
            "grade": "folklore",
            "boundary": "Documented as common by [100], where misuses make C# developers think that their code runs sequentially when it runs concurrently, and by [101], where novice Kotlin programmers showed sequential-thinking misconceptions. Contradicted by [99], where the same async program gave different execution orders in seven runtimes, and by [100], where the misuse caused unintended behavior and wrong results",
            "role": "distractor",
            "sources": [
                {
                    "n": 100,
                    "title": "Enabling modern concurrency through program transformations",
                    "url": "https://consensus.app/papers/details/w:a4985024-1e9d-4bff-a961-9dd6d895a681/?utm_source=claude_desktop",
                    "authors": "Semih Okur",
                    "year": 2016
                },
                {
                    "n": 101,
                    "title": "A Qualitative Exploration of Concurrency Misconceptions Among Novice Kotlin Programmers",
                    "url": "https://consensus.app/papers/details/w:570dfd32-7ae4-48f0-b5e1-cce48616f932/?utm_source=claude_desktop",
                    "authors": "Hatzke",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "A Design Space Exploration of Async/Await",
                    "url": "https://consensus.app/papers/details/w:4e6c0170-59a7-4570-8d57-f571b06c60ed/?utm_source=claude_desktop",
                    "authors": "Gavin Gray",
                    "year": 2026
                }
            ]
        }
    ],
    "Which evidence backs that debugging statement?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-58",
            "claim": "Professional developers name the mismatch between sequential reasoning and concurrent execution as a main source of debugging difficulty, and irreproducible behaviour is among the hardest concurrency topics they ask about",
            "grade": "moderate",
            "boundary": "Interviews with 15 Microsoft engineers [75]. Stack Overflow questions, a preprint [76]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Debugging Revisited: Toward Understanding the Debugging Needs of Contemporary Software Developers",
                    "url": "https://consensus.app/papers/details/w:99b05e4d-6f87-4146-af3b-57040cf6d4c5/?utm_source=claude_desktop",
                    "authors": "Lucas M. Layman",
                    "year": 2013
                },
                {
                    "n": 76,
                    "title": "Interests, Difficulties, Sentiments, and Tool Usages of Concurrency Developers: A Large-Scale Study on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:02c8698c-1701-4a2b-8bdb-54149e687d46/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2021
                }
            ]
        }
    ],
    "Which hardware behaviors does that fragment include?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-100",
            "claim": "Code that uses C and C++11 atomics is hard to get right: a tool that explores a larger part of the C/C++ memory model found bugs in every benchmark application, including bugs that other tools missed",
            "grade": "moderate",
            "boundary": "Benchmark applications only, compared against tsan11 and tsan11rec [134]. The fragment includes behaviours that ARM processors exhibit",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "C11Tester: a race detector for C/C++ atomics",
                    "url": "https://consensus.app/papers/details/w:3ce26bf9-6c7d-45f6-8747-67c3e9da88a9/?utm_source=claude_desktop",
                    "authors": "Weiyu Luo and Brian Charles Demsky",
                    "year": 2021
                }
            ]
        }
    ],
    "Which JDK collection held that bug?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-38",
            "claim": "Standard library concurrent collections ship concurrency bugs, and a violation can show in only tens of executions out of millions",
            "grade": "moderate",
            "boundary": "A bug in Java's ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer [47]. The rate is from a preprint on JDK objects [48]",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM",
                    "url": "https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop",
                    "authors": "Nikita Koval",
                    "year": 2023
                },
                {
                    "n": 48,
                    "title": "Exposing Non-Atomic Methods of Concurrent Objects",
                    "url": "https://consensus.app/papers/details/w:bbc0968c-7337-439e-ab37-e7a2d28e528f/?utm_source=claude_desktop",
                    "authors": "Michael Emmi and Constantin Enea",
                    "year": 2017
                }
            ]
        }
    ],
    "Which kernel workloads did RCU speed up most?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-92",
            "claim": "For read-mostly kernel workloads, read-copy-update gave performance gains from tens of percent to an order of magnitude over traditional locking, with little or no increase in code complexity",
            "grade": "moderate",
            "boundary": "Micro-benchmarks and system-level benchmarks in one dissertation by the inventor of RCU [122]. Writers pay substantial overhead, so it does not cover write-heavy workloads",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "Which locks held most of those waiting threads?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-61",
            "claim": "Lock contention in real applications can be extreme, with most threads of a program waiting behind one or two global locks",
            "grade": "moderate",
            "boundary": "In seven lock-sensitive applications, including MySQL and Kyoto Cabinet, more than 40 threads waited for the same lock instance on a 64-core machine. In one key-value cache, on average 80 percent of the threads waited behind a global hash-table lock or the allocator lock [84]. One study, server and benchmark applications",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Lock–Unlock: Is That All? A Pragmatic Analysis of Locking in Software Systems",
                    "url": "https://consensus.app/papers/details/w:6e462d87-6a3c-4f65-a72f-46a590b8d5b3/?utm_source=claude_desktop",
                    "authors": "Rachid Guerraoui",
                    "year": 2018
                }
            ]
        }
    ],
    "Which of those bugs does such a detector not address?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-02",
            "claim": "About one third of non-deadlock concurrency bugs involve more than one variable, which single-variable race detectors do not address",
            "grade": "moderate",
            "boundary": "The same 105 bugs",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
                    "url": "https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop",
                    "authors": "Shan Lu",
                    "year": 2008
                }
            ]
        }
    ],
    "Which problem did they find about ten times as often?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-53",
            "claim": "Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance",
            "grade": "moderate",
            "boundary": "2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64]",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Understanding Atomics and Memory Ordering Issues in Real-World Rust Software",
                    "url": "https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop",
                    "authors": "Cheng Wang",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "Miri: Practical Undefined Behavior Detection for Rust",
                    "url": "https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop",
                    "authors": "Ralf Jung",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Dynamic race detection for C++11",
                    "url": "https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop",
                    "authors": "Christopher Lidbury and Alastair F. Donaldson",
                    "year": 2017
                }
            ]
        }
    ],
    "Which problem did they know best?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-136",
            "claim": "Developers know lock contention best of all parallel performance problems, while under- and oversubscription are moderately common but not well recognized as problems",
            "grade": "moderate",
            "boundary": "Survey of 71 participants, mostly professional programmers, many with 10 or more years of experience, recruited on LinkedIn [189]. Lock contention was the most familiar and the most often encountered. Lock convoy was the least familiar",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                }
            ]
        }
    ],
    "Which problem did they not recognize well?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-136",
            "claim": "Developers know lock contention best of all parallel performance problems, while under- and oversubscription are moderately common but not well recognized as problems",
            "grade": "moderate",
            "boundary": "Survey of 71 participants, mostly professional programmers, many with 10 or more years of experience, recruited on LinkedIn [189]. Lock contention was the most familiar and the most often encountered. Lock convoy was the least familiar",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                }
            ]
        }
    ],
    "Which problem was the least familiar to them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-136",
            "claim": "Developers know lock contention best of all parallel performance problems, while under- and oversubscription are moderately common but not well recognized as problems",
            "grade": "moderate",
            "boundary": "Survey of 71 participants, mostly professional programmers, many with 10 or more years of experience, recruited on LinkedIn [189]. Lock contention was the most familiar and the most often encountered. Lock convoy was the least familiar",
            "role": "key",
            "sources": [
                {
                    "n": 189,
                    "title": "Parallel Performance Problems on Shared-Memory Multicore Systems: Taxonomy and Observation",
                    "url": "https://consensus.app/papers/details/w:b302fff6-0573-4647-9750-f1681e03cbf4/?utm_source=claude_desktop",
                    "authors": "Roman Atachiants",
                    "year": 2016
                }
            ]
        }
    ],
    "Which profiling strategy pointed at the guilty lock?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-62",
            "claim": "Ordinary call-stack profiling of idle time does not show which lock causes contention, while blaming the lock holder for waiting threads does",
            "grade": "moderate",
            "boundary": "Three profiling strategies compared on a quantum chemistry code with 65 million distinct locks. Idle-time call-stack profiling failed to give insight, and the lock-holder strategy attributed contention to full calling contexts at no more than 5 percent overhead [83]. One study, one HPC application",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Analyzing lock contention in multithreaded applications",
                    "url": "https://consensus.app/papers/details/w:b7534033-5f50-405c-8dc0-435bf02a4d1f/?utm_source=claude_desktop",
                    "authors": "Nathan R. Tallent",
                    "year": 2010
                }
            ]
        }
    ],
    "Which programs showed those large false sharing gains?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-34",
            "claim": "False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected programs",
            "grade": "strong",
            "boundary": "Benchmark and research programs. Mature programs often pad against it already [43]",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                },
                {
                    "n": 44,
                    "title": "Featherlight on-the-fly false-sharing detection",
                    "url": "https://consensus.app/papers/details/w:b4ef61f6-b5a0-48b7-9a40-abf67b9367cc/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                }
            ]
        }
    ],
    "Which races can that detector never report?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-59",
            "claim": "Dynamic race detectors miss every race outside the executions they observe and slow a program by 2x to 20x, which keeps them in testing and out of production",
            "grade": "strong",
            "boundary": "ThreadSanitizer and similar tools on C, C++ and Go [77][78]. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful [15]",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Instrumentation Optimization for Practical Dynamic Race Detection",
                    "url": "https://consensus.app/papers/details/w:b2b34217-4774-47e5-8b9d-877f6f95d28c/?utm_source=claude_desktop",
                    "authors": "Alexey A. Paznikov",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "RaceMob: crowdsourced data race detection",
                    "url": "https://consensus.app/papers/details/w:291dc45a-931a-468e-afb3-df88c2011ff8/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2013
                },
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                }
            ]
        }
    ],
    "Which reclamation risk does the garbage collector remove?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-54",
            "claim": "Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code: freeing a removed node at once risks a use-after-free, and epoch schemes let unfreed memory grow when one thread stalls",
            "grade": "moderate",
            "boundary": "C and C++ data structures, from the designers of reclamation schemes [65][66]. Batch freeing interacted badly with allocators on 192 threads [67]. A garbage-collected runtime removes the use-after-free risk",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 66,
                    "title": "Pointer life cycle types for lock-free data structures with memory reclamation",
                    "url": "https://consensus.app/papers/details/w:12a635a8-0590-4daf-9761-79f2c9c5c18f/?utm_source=claude_desktop",
                    "authors": "Roland Meyer and Sebastian Wolff",
                    "year": 2019
                },
                {
                    "n": 67,
                    "title": "Are Your Epochs Too Epic? Batch Free Can Be Harmful",
                    "url": "https://consensus.app/papers/details/w:8c20056d-483d-4e34-95c6-c013eff74cb6/?utm_source=claude_desktop",
                    "authors": "Daewoo Kim",
                    "year": 2024
                }
            ]
        }
    ],
    "Which runtime activity was a major tail latency source?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-49",
            "claim": "Garbage collection is a major source of tail latency in managed-runtime services, and concurrent collector threads compete with worker threads",
            "grade": "moderate",
            "boundary": "Cassandra, HBase and Solr in a multi-tenant setting [60]. Lucene [59]",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Improving Concurrent GC for Latency Critical Services in Multi-tenant Systems",
                    "url": "https://consensus.app/papers/details/w:6f072dcd-c12c-4085-bd15-f117e7ecebce/?utm_source=claude_desktop",
                    "authors": "Junxian Zhao",
                    "year": 2022
                },
                {
                    "n": 59,
                    "title": "Low-latency, high-throughput garbage collection",
                    "url": "https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop",
                    "authors": "Wenyu Zhao",
                    "year": 2022
                }
            ]
        }
    ],
    "Which scheme ran consistently faster in benchmarks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-95",
            "claim": "Hazard pointers are consistently slower than epoch-based reclamation, because each protected read must publish a reservation and fence it before use",
            "grade": "strong",
            "boundary": "A signal-based epoch scheme beat a highly efficient hazard pointer implementation by 75 percent on average [65]. Removing the per-read publication gave 1.2x to 4x over the original hazard pointers [126]. Hazard pointers are described as much slower than epochs [127]. Epochs buy that speed with unbounded memory when a thread stalls, which concurrency-54 keys",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 126,
                    "title": "Publish on Ping: A Better Way to Publish Reservations in Memory Reclamation for Concurrent Data Structures",
                    "url": "https://consensus.app/papers/details/w:4f8a8168-4f6b-4256-8163-439c061ab101/?utm_source=claude_desktop",
                    "authors": "Ajay Singh and Trevor Alexander Brown",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "A Family of Fast and Memory Efficient Lock- and Wait-Free Reclamation",
                    "url": "https://consensus.app/papers/details/w:8792f40a-1654-486c-9c89-3d778e4b0de0/?utm_source=claude_desktop",
                    "authors": "Ruslan Nikolaev and Binoy Ravindran",
                    "year": 2024
                }
            ]
        }
    ],
    "Which side pays substantial overhead under RCU?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-92",
            "claim": "For read-mostly kernel workloads, read-copy-update gave performance gains from tens of percent to an order of magnitude over traditional locking, with little or no increase in code complexity",
            "grade": "moderate",
            "boundary": "Micro-benchmarks and system-level benchmarks in one dissertation by the inventor of RCU [122]. Writers pay substantial overhead, so it does not cover write-heavy workloads",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "Which single change could alter the fastest scheme?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-94",
            "claim": "No memory reclamation scheme for lock-free code is best everywhere: the data structure, the workload and the execution environment each change which of quiescent-state, epoch or hazard-pointer reclamation is fastest",
            "grade": "moderate",
            "boundary": "The first fair comparison of the three schemes on one microbenchmark [125]. 2007 hardware",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Performance of memory reclamation for lockless synchronization",
                    "url": "https://consensus.app/papers/details/w:ac37d1f2-1337-4a61-b6a6-814d5369244e/?utm_source=claude_desktop",
                    "authors": "Thomas E. Hart",
                    "year": 2007
                }
            ]
        }
    ],
    "Which synchronization problem did those revisions show?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-135",
            "claim": "Synchronization causes performance bugs as well as correctness bugs: over-synchronization fixes are a sizable share of synchronization changes, and fixing detected issues gave 2.5 to 42 percent speedups",
            "grade": "moderate",
            "boundary": "Performance issues caused more than 22 percent of synchronization fixes in server programs, cited in [183]. SyncPerf ran at 2.3 percent overhead on widely used applications [183]. Over 250,000 revisions of four open-source projects showed over-synchronization problems [184]",
            "role": "key",
            "sources": [
                {
                    "n": 183,
                    "title": "SyncPerf: Categorizing, Detecting, and Diagnosing Synchronization Performance Bugs",
                    "url": "https://consensus.app/papers/details/w:6f301121-1cce-41ff-af03-6a2ac844df1a/?utm_source=claude_desktop",
                    "authors": "Mohammad Mejbah ul Alam",
                    "year": 2017
                },
                {
                    "n": 184,
                    "title": "What change history tells us about thread synchronization",
                    "url": "https://consensus.app/papers/details/w:23bd9812-9449-469a-a67b-6519921c1e8d/?utm_source=claude_desktop",
                    "authors": "Rui Gu",
                    "year": 2015
                }
            ]
        }
    ],
    "Which technique found the most bugs there?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-17",
            "claim": "Even a naive controlled random scheduler finds most benchmark concurrency bugs, close to the schedule-bounding techniques",
            "grade": "moderate",
            "boundary": "49 benchmark programs. The probabilistic technique with depth three found the most",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Concurrency Testing Using Controlled Schedulers: An Empirical Study",
                    "url": "https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop",
                    "authors": "Paul Thomson",
                    "year": 2016
                }
            ]
        }
    ],
    "Which topic was among the hardest for them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-58",
            "claim": "Professional developers name the mismatch between sequential reasoning and concurrent execution as a main source of debugging difficulty, and irreproducible behaviour is among the hardest concurrency topics they ask about",
            "grade": "moderate",
            "boundary": "Interviews with 15 Microsoft engineers [75]. Stack Overflow questions, a preprint [76]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Debugging Revisited: Toward Understanding the Debugging Needs of Contemporary Software Developers",
                    "url": "https://consensus.app/papers/details/w:99b05e4d-6f87-4146-af3b-57040cf6d4c5/?utm_source=claude_desktop",
                    "authors": "Lucas M. Layman",
                    "year": 2013
                },
                {
                    "n": 76,
                    "title": "Interests, Difficulties, Sentiments, and Tool Usages of Concurrency Developers: A Large-Scale Study on Stack Overflow",
                    "url": "https://consensus.app/papers/details/w:02c8698c-1701-4a2b-8bdb-54149e687d46/?utm_source=claude_desktop",
                    "authors": "Mehdi Bagherzadeh",
                    "year": 2021
                }
            ]
        }
    ],
    "Which type made up about half of them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-07",
            "claim": "Data races are the most common type of reported concurrency bug, about half of them, and livelock is the least common",
            "grade": "moderate",
            "boundary": "The same five open-source projects, classified from bug reports",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Concurrency bugs in open source software: a case study",
                    "url": "https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop",
                    "authors": "Sara Abbaspour Asadollah",
                    "year": 2017
                }
            ]
        }
    ],
    "Which won there, sharing cores or partitioning them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-131",
            "claim": "Modest oversubscription can raise system throughput when parallel applications share a machine, and cooperative scheduling removes most of the cost of more ready threads than cores",
            "grade": "moderate",
            "boundary": "NAS Parallel Benchmarks in MPI, OpenMP and UPC: modest oversubscription improved system throughput by 27 percent, and sharing cores beat partitioning [185]. A user-space cooperative scheduler gave up to 2.4x in oversubscribed multi-process workloads [186]. HPC workloads, not request-serving services",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                },
                {
                    "n": 186,
                    "title": "Rethinking Thread Scheduling under Oversubscription: A User-Space Framework for Coordinating Multi-runtime and Multi-process Workloads",
                    "url": "https://consensus.app/papers/details/w:0527c5a9-dbd6-459c-88b5-a939b41e0766/?utm_source=claude_desktop",
                    "authors": "Aleix Roca and Vicenç Beltrán",
                    "year": 2026
                }
            ]
        }
    ],
    "Which work did virtual threads speed up in benchmarks?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-132",
            "claim": "Java virtual threads help blocking, I/O-bound thread-per-request work, and the evidence for CPU-bound parallel work is mixed: one benchmark matched platform threads and a parallel prime count ran slightly slower",
            "grade": "moderate",
            "boundary": "I/O-bound benchmark: 60.79 percent more throughput and 28.8 percent lower latency, with similar results on CPU-bound work [165]. A Spring Boot portal at 2,000 users: platform threads hit an 81.22 percent error rate from pool exhaustion, virtual threads 0 percent and 3x throughput [167]. A parallel prime count ran slightly slower on virtual threads [166]. A bounded platform pool degraded past its pool size, a preprint [168]. Small single benchmarks, mostly student or practitioner work",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "Benchmarking the Performance of Java Virtual Threads in High-Throughput Workloads",
                    "url": "https://consensus.app/papers/details/w:fa0e5b3b-083e-454e-8b90-c1167aad038b/?utm_source=claude_desktop",
                    "authors": "Pandita",
                    "year": 2024
                },
                {
                    "n": 167,
                    "title": "Evaluating the Sustainability and Scalability of Java Virtual Threads and R2DBC in High Concurrency Web Portal Architecture",
                    "url": "https://consensus.app/papers/details/w:85bdb291-55b7-4af8-8b37-b2b1a880ac85/?utm_source=claude_desktop",
                    "authors": "E N Sirisha",
                    "year": 2026
                },
                {
                    "n": 166,
                    "title": "Comparison of Java Virtual and Non-Virtual Threads in Parallel Programming",
                    "url": "https://consensus.app/papers/details/w:796284b4-7682-4616-beee-c34f355d7486/?utm_source=claude_desktop",
                    "authors": "Zlatko Sirotić",
                    "year": 2025
                },
                {
                    "n": 168,
                    "title": "Choosing a Concurrency Model for Agentic AI Orchestration in Java: A Benchmarked Comparison of Platform Threads, Virtual Threads, and Reactive Pipelines Under Retry Storms",
                    "url": "https://consensus.app/papers/details/w:296cf247-0306-4520-b4c4-0d59cd5b20d2/?utm_source=claude_desktop",
                    "authors": "Raghavendra Venkateshappa",
                    "year": 2026
                }
            ]
        }
    ],
    "Which workloads does that oversubscription result cover?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-131",
            "claim": "Modest oversubscription can raise system throughput when parallel applications share a machine, and cooperative scheduling removes most of the cost of more ready threads than cores",
            "grade": "moderate",
            "boundary": "NAS Parallel Benchmarks in MPI, OpenMP and UPC: modest oversubscription improved system throughput by 27 percent, and sharing cores beat partitioning [185]. A user-space cooperative scheduler gave up to 2.4x in oversubscribed multi-process workloads [186]. HPC workloads, not request-serving services",
            "role": "key",
            "sources": [
                {
                    "n": 185,
                    "title": "Oversubscription on multicore processors",
                    "url": "https://consensus.app/papers/details/w:3582f894-866e-4687-b2ac-b3b724262563/?utm_source=claude_desktop",
                    "authors": "Costin Iancu",
                    "year": 2010
                },
                {
                    "n": 186,
                    "title": "Rethinking Thread Scheduling under Oversubscription: A User-Space Framework for Coordinating Multi-runtime and Multi-process Workloads",
                    "url": "https://consensus.app/papers/details/w:0527c5a9-dbd6-459c-88b5-a939b41e0766/?utm_source=claude_desktop",
                    "authors": "Aleix Roca and Vicenç Beltrán",
                    "year": 2026
                }
            ]
        }
    ],
    "Who made that statement about industrial practice?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-18",
            "claim": "The usual industrial practice for concurrency testing is still to rerun tests or stress the system, despite decades of research on controlled testing",
            "grade": "moderate",
            "boundary": "Stated by tool builders at a university and at Microsoft, with mature Java projects as the example",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM",
                    "url": "https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop",
                    "authors": "Ao Li",
                    "year": 2025
                },
                {
                    "n": 21,
                    "title": "Nekara: Generalized Concurrency Testing",
                    "url": "https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop",
                    "authors": "Udit Agarwal",
                    "year": 2021
                },
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                }
            ]
        }
    ],
    "Who produced those NUMA lock results?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-127",
            "claim": "On multi-socket machines, locks that keep ownership on one NUMA node outperform NUMA-oblivious locks under contention and can speed up real applications",
            "grade": "moderate",
            "boundary": "Linux kernel mutex and read-write semaphore variants gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations on 120 cores [182]. A compact NUMA-aware lock matched MCS on one thread and beat it under contention [181]. Lock designers' own evaluations",
            "role": "key",
            "sources": [
                {
                    "n": 182,
                    "title": "Scalable NUMA-aware Blocking Synchronization Primitives.",
                    "url": "https://consensus.app/papers/details/w:7c223360-6055-47e0-b3b4-98479d990579/?utm_source=claude_desktop",
                    "authors": "Sanidhya Kashyap",
                    "year": 2017
                },
                {
                    "n": 181,
                    "title": "Compact NUMA-aware Locks",
                    "url": "https://consensus.app/papers/details/w:c20dab56-0a56-4fdd-a7e5-1cb92112cb57/?utm_source=claude_desktop",
                    "authors": "Dave Dice and Alex Kogan",
                    "year": 2019
                }
            ]
        }
    ],
    "Who ran the benchmarks behind that result?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-96",
            "claim": "Automatic reference counting for lock-free code, long argued to be too slow, now matches hazard pointers and in many cases the fastest manual reclamation schemes",
            "grade": "moderate",
            "boundary": "Recent work closed the gap to hazard pointers, and a gap of up to 2x to epoch-based reclamation remained until this C++ library [124]. Benchmarks by the authors of the technique",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Turning manual concurrent memory reclamation into automatic reference counting",
                    "url": "https://consensus.app/papers/details/w:6b21a346-b1c4-4579-a5da-47db9762e0df/?utm_source=claude_desktop",
                    "authors": "Daniel K. Anderson",
                    "year": 2022
                }
            ]
        }
    ],
    "Who reported and measured that scaling problem?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-63",
            "claim": "Reader-writer locks with a shared reader indicator stop scaling when many readers acquire them at once, even though readers do not exclude each other",
            "grade": "moderate",
            "boundary": "Reported and measured by three groups of lock designers: earlier reader-writer locks degraded under concurrent read acquisition on 256 hardware threads [85], a compact reader indicator suffers cache coherence traffic under read-dominated loads [86], and many rwlocks make readers contend [87]. The scalable fixes trade a larger lock footprint. [86] is a preprint",
            "role": "key",
            "sources": [
                {
                    "n": 85,
                    "title": "Scalable reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:387d05e7-f91c-4ee8-996e-997be1a3b764/?utm_source=claude_desktop",
                    "authors": "Yossi Lev",
                    "year": 2009
                },
                {
                    "n": 86,
                    "title": "BRAVO -- Biased Locking for Reader-Writer Locks",
                    "url": "https://consensus.app/papers/details/w:d3d3c21b-c179-4701-88f0-a6bba7c569c7/?utm_source=claude_desktop",
                    "authors": "David Dice and Alex Kogan",
                    "year": 2018
                },
                {
                    "n": 87,
                    "title": "Scalable read-mostly synchronization using passive reader-writer locks",
                    "url": "https://consensus.app/papers/details/w:27aba5e8-a2aa-4055-90ea-e46cf4a4fe3f/?utm_source=claude_desktop",
                    "authors": "Ran Liu",
                    "year": 2014
                }
            ]
        }
    ],
    "Who reported that routine industrial use?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-114",
            "claim": "Controlled concurrency testing has reached routine industrial use in at least one large setting: the Coyote tool was downloaded about a million times and is used routinely to test Azure infrastructure services",
            "grade": "moderate",
            "boundary": "C# services at Microsoft [23][150]. Reported by the tool builders, not by an independent survey. It does not contradict concurrency-18, which says rerun and stress testing remain the usual practice elsewhere. A5 is already ledger source [23]",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "Concurrency Testing: A Journey from Research to Practice",
                    "url": "https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop",
                    "authors": "Akash Lal",
                    "year": 2024
                },
                {
                    "n": 150,
                    "title": "Industrial-Strength Controlled Concurrency Testing for C# Programs with Coyote",
                    "url": "https://consensus.app/papers/details/w:d06712e2-4717-45f3-8b2b-c29c61e72549/?utm_source=claude_desktop",
                    "authors": "Pantazis Deligiannis",
                    "year": 2023
                }
            ]
        }
    ],
    "Who wrote the sources that document that spread?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-91",
            "claim": "Read-copy-update spread from a specialised technique to most subsystems of the Linux kernel within eighteen years",
            "grade": "moderate",
            "boundary": "RCU entered Linux in 2002 [121]. Widespread use was already documented in Linux 2.6 [122]. Kernel code only, written by the inventors of RCU",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "RCU Usage In the Linux Kernel: Eighteen Years Later",
                    "url": "https://consensus.app/papers/details/w:6071b369-e0c8-4d4f-8dc7-4c92ed556524/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2020
                },
                {
                    "n": 122,
                    "title": "Exploiting deferred destruction an analysis of read-copy-update techniques in operating system kernels",
                    "url": "https://consensus.app/papers/details/w:8da4c694-ec7a-4e1d-9c50-5fe2eec1a69c/?utm_source=claude_desktop",
                    "authors": "Paul E. McKenney",
                    "year": 2004
                }
            ]
        }
    ],
    "Why are hazard pointers slower than epoch-based reclamation?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-95",
            "claim": "Hazard pointers are consistently slower than epoch-based reclamation, because each protected read must publish a reservation and fence it before use",
            "grade": "strong",
            "boundary": "A signal-based epoch scheme beat a highly efficient hazard pointer implementation by 75 percent on average [65]. Removing the per-read publication gave 1.2x to 4x over the original hazard pointers [126]. Hazard pointers are described as much slower than epochs [127]. Epochs buy that speed with unbounded memory when a thread stalls, which concurrency-54 keys",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Reclaiming Memory for Lock-Free Data Structures",
                    "url": "https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop",
                    "authors": "Trevor Alexander Brown",
                    "year": 2015
                },
                {
                    "n": 126,
                    "title": "Publish on Ping: A Better Way to Publish Reservations in Memory Reclamation for Concurrent Data Structures",
                    "url": "https://consensus.app/papers/details/w:4f8a8168-4f6b-4256-8163-439c061ab101/?utm_source=claude_desktop",
                    "authors": "Ajay Singh and Trevor Alexander Brown",
                    "year": 2025
                },
                {
                    "n": 127,
                    "title": "A Family of Fast and Memory Efficient Lock- and Wait-Free Reclamation",
                    "url": "https://consensus.app/papers/details/w:8792f40a-1654-486c-9c89-3d778e4b0de0/?utm_source=claude_desktop",
                    "authors": "Ruslan Nikolaev and Binoy Ravindran",
                    "year": 2024
                }
            ]
        }
    ],
    "Why can it not show how often hardware errata occur?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-87",
            "claim": "Systematic litmus testing of real multiprocessors finds behaviour that vendor documents do not settle, and it found a rare implementation error in the Power 5 memory barriers",
            "grade": "moderate",
            "boundary": "Automatically generated litmus tests run on Power hardware [118]. IBM provided a workaround, and Power 6 did not show the error. One processor family, so it does not say how often hardware errata occur",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Fences in Weak Memory Models",
                    "url": "https://consensus.app/papers/details/w:3d6a6513-c693-4c62-9a8c-4b0b116c6f60/?utm_source=claude_desktop",
                    "authors": "Jade Alglave",
                    "year": 2010
                }
            ]
        }
    ],
    "Why did the dynamic detector miss them?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-79",
            "claim": "Dynamic race detectors miss most event-based races in Android apps, because they see only the events that a run triggers",
            "grade": "moderate",
            "boundary": "Across 20 Android apps, a static detector found an average of 29.5 true races with 3.5 false positives per app, where the dynamic detector found 4, missing 25.5 races per app [93]. One study by the tool authors",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Static Detection of Event-based Races in Android Apps",
                    "url": "https://consensus.app/papers/details/w:c28c39ce-b329-4b14-a57a-8888345f12ae/?utm_source=claude_desktop",
                    "authors": "Yongjian Hu and Iulian Neamtiu",
                    "year": 2018
                }
            ]
        }
    ],
    "Why do teams keep such detectors out of production?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-59",
            "claim": "Dynamic race detectors miss every race outside the executions they observe and slow a program by 2x to 20x, which keeps them in testing and out of production",
            "grade": "strong",
            "boundary": "ThreadSanitizer and similar tools on C, C++ and Go [77][78]. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful [15]",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Instrumentation Optimization for Practical Dynamic Race Detection",
                    "url": "https://consensus.app/papers/details/w:b2b34217-4774-47e5-8b9d-877f6f95d28c/?utm_source=claude_desktop",
                    "authors": "Alexey A. Paznikov",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "RaceMob: crowdsourced data race detection",
                    "url": "https://consensus.app/papers/details/w:291dc45a-931a-468e-afb3-df88c2011ff8/?utm_source=claude_desktop",
                    "authors": "Baris Kasikci",
                    "year": 2013
                },
                {
                    "n": 15,
                    "title": "A study of real-world data races in Golang",
                    "url": "https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi and Murali Krishna Ramanathan",
                    "year": 2022
                }
            ]
        }
    ],
    "Why do the failed attempts slow the successful ones?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-97",
            "claim": "Compare-and-swap degrades badly on a contended hot spot, because failed attempts congest the interconnect and slow the successful ones, and a light software back-off layer greatly improves throughput under medium and high contention",
            "grade": "moderate",
            "boundary": "Java classes that wrap AtomicReference, on stacks, queues and a micro-benchmark [130]. Overhead was small under low contention. In some cases a simple structure with contention management beat a highly optimised one that used raw CAS",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Software‐based contention management for efficient compare‐and‐swap operations",
                    "url": "https://consensus.app/papers/details/w:72fe8cb2-54d9-41d5-a17a-90ab2bc06468/?utm_source=claude_desktop",
                    "authors": "Dave Dice",
                    "year": 2014
                }
            ]
        }
    ],
    "Why does CAS cost more inside a concurrent counter?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-98",
            "claim": "Compare-and-swap and fetch-and-add have comparable latency as single instructions, but inside a concurrent data structure CAS costs more because its retry loop wastes work",
            "grade": "moderate",
            "boundary": "Instruction-level benchmarks on Haswell, Xeon Phi, Ivy Bridge and Bulldozer, where atomics also allowed no instruction-level parallelism [129]. Counter, stack and queue models on 72-core and 14-core Xeons [131]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Evaluating the Cost of Atomic Operations on Modern Architectures",
                    "url": "https://consensus.app/papers/details/w:2c966180-3ee0-4167-945c-0c2dc6c36562/?utm_source=claude_desktop",
                    "authors": "Hermann Schweizer",
                    "year": 2015
                },
                {
                    "n": 131,
                    "title": "Performance Analysis and Modelling of Concurrent Multi-access Data Structures",
                    "url": "https://consensus.app/papers/details/w:febbf117-b235-49ab-a83b-5bed9baee68e/?utm_source=claude_desktop",
                    "authors": "Adones Rukundo",
                    "year": 2022
                }
            ]
        }
    ],
    "Why does such a program rarely show large gains?": [
        {
            "area": "concurrency",
            "claimId": "concurrency-34",
            "claim": "False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected programs",
            "grade": "strong",
            "boundary": "Benchmark and research programs. Mature programs often pad against it already [43]",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Dynamic cache contention detection in multi-threaded applications",
                    "url": "https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop",
                    "authors": "Qin Zhao",
                    "year": 2011
                },
                {
                    "n": 44,
                    "title": "Featherlight on-the-fly false-sharing detection",
                    "url": "https://consensus.app/papers/details/w:b4ef61f6-b5a0-48b7-9a40-abf67b9367cc/?utm_source=claude_desktop",
                    "authors": "Milind Chabbi",
                    "year": 2018
                },
                {
                    "n": 45,
                    "title": "Cheetah: detecting false sharing efficiently and effectively",
                    "url": "https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop",
                    "authors": "Tongping Liu and Xu Liu",
                    "year": 2016
                }
            ]
        }
    ],
};
