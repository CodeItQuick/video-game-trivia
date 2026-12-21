// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: concurrency

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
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
};
