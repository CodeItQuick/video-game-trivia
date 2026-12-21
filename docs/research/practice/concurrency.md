# Concurrency: Practice Evidence

- **Area:** `concurrency`
- **Banks:** `domain/src/concurrency-questions/{concurrent-novice,concurrent-developer,systems-engineer,principal-systems-engineer}.ts`
- **Maturity:** L3
- **Passes:** 3
- **Last researched:** 2026-12-21

This area was opened on 2026-12-21 by QUIZ-1077, the first ticket of E75. All
four tiers are in scope, on the reasoning that `security`, `system_design` and
`databases` use: every candidate starts at the entry tier and most never leave
it. No question keys a claim yet.

**The boundary that bounds this ledger.** The area is concurrency inside one
program: threads, locks, atomics, the memory model, lock-free code, async code
on an event loop, message passing between the tasks of one process, how
concurrent code is tested, and how it scales on a multicore machine. Most of
the bank is vocabulary: what a race condition, a deadlock, a memory barrier or
the ABA problem is. None of that is an empirical claim and none of it belongs
here, as in `security` and `databases`. What has literature is what happens
when developers write and run concurrent code: which bugs they make, how often
their fixes are wrong, what a testing technique finds, and what a
synchronisation choice measurably costs.

**The overlap lines (ADR 0003), drawn before any claim was graded.** The ledger
that grades a claim owns its subject. A source that a neighbour ledger already
cites is not cited here.

- **Against `databases`.** That ledger owns transactions, isolation levels,
  database deadlocks, lock managers and concurrency control inside an engine
  (`databases-18` to `-26`, `-88` to `-90`, `-111` to `-119`, folklore `-80`,
  `-82` and `-120`). This ledger owns the locks, atomics and threads of
  application code. A race in an application that the database could have
  prevented stays with `databases`.
- **Against `system_design`.** That ledger owns isolation anomalies across
  databases (`system_design-78` to `-87`), distributed consistency, consensus
  and the architecture of a distributed system. Linearizability against
  serialisability as a definition is vocabulary for both ledgers. A lock held
  across machines, such as a lease with a time to live, stays with
  `system_design`.
- **Against `software_testing`.** That ledger owns flaky tests, including the
  flakiness that async waits and concurrency cause (`software_testing-14` to
  `-20`, `-46` to `-57`, `-83`, `-113`). This ledger owns how a technique
  explores thread interleavings to find a concurrency bug: stress testing,
  controlled scheduling and systematic testing.
- **Against `systems_integration`.** That ledger owns timeouts, retries,
  backoff with jitter and network partitions at an integration point
  (`systems_integration-61` to `-68`, `-181` to `-200`). The jitter question in
  this bank sits on that ground.
- **Against `observability`.** That ledger owns how a team sees a latency
  problem. This ledger owns what a runtime pause, such as a garbage collection,
  does to the concurrent work of a service.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| concurrency-01 | About one third of non-deadlock concurrency bugs are order violations, which locks and transactional memory do not express easily | moderate | 105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, published in 2008 | [1] | — |
| concurrency-02 | About one third of non-deadlock concurrency bugs involve more than one variable, which single-variable race detectors do not address | moderate | The same 105 bugs | [1] | — |
| concurrency-03 | Almost all concurrency bugs can be triggered by forcing an order among a few memory accesses or scheduling points, so a small interleaving bound exposes most of them | strong | About 92 percent of 105 real bugs needed an order among no more than four memory accesses [1]. Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five [2] | [1][2] | — |
| concurrency-04 | Most non-deadlock concurrency bugs are not fixed by adding or changing locks | moderate | About 73 percent of the non-deadlock bugs in the same 105 | [1] | — |
| concurrency-05 | Concurrency bug fixes are wrong more often than other fixes, and a fix often needs several attempts or introduces a new concurrency bug | strong | 39 percent of concurrency fixes in Linux, OpenSolaris, FreeBSD and a commercial OS were incorrect, the worst of the common bug types [3]. Fix attempts in open-source bug databases [1][4] | [3][1][4] | — |
| concurrency-06 | Concurrency bugs differ from other bugs in severity and in fixing time, but they are about as reproducible from their bug reports | moderate | 11,860 bug reports, 351 of them concurrency bugs, from five open-source projects | [5] | — |
| concurrency-07 | Data races are the most common type of reported concurrency bug, about half of them, and livelock is the least common | moderate | The same five open-source projects, classified from bug reports | [5] | — |
| concurrency-08 | Concurrency defects stay latent for years and can corrupt data silently before any user sees a symptom | moderate | Confirmed lock misuses had hidden for 7.4 years on average [6], interrupt deadlocks in Linux for 9.9 years [7]. The silent corruption finding is from MySQL [8] | [6][7][8] | — |
| concurrency-09 | Most Java projects use concurrency, but only a minority use the higher-level java.util.concurrent library | moderate | 77 percent of 2,227 open-source Java projects create threads or use concurrency control, and 23 percent of those use java.util.concurrent [9]. A 2007 Microsoft survey of 684 staff also found concurrency widespread [10] | [9][10] | — |
| concurrency-10 | Message passing does not remove concurrency bugs: in large Go systems more than half of the studied concurrency bugs are specific to Go, and channel misuse causes many blocking bugs | strong | 171 bugs in Docker, Kubernetes, gRPC and three more [11]. 149 and 184 new channel bugs found by two tools [12][13]. 857 goroutine leaks in one industrial monorepo [14] | [11][12][13][14] | — |
| concurrency-11 | Go programs remain prone to data races on shared memory: a race detector at one company found more than 2,000 races in six months | moderate | 46 million lines of Go and 2,100 services at one company [15]. 72 percent of 90 bugs in three open-source Go applications used shared memory [16] | [15][16] | — |
| concurrency-12 | Goroutine leaks from blocked channel operations are common in large Go codebases, and fixing them can recover memory and speed | moderate | One industrial monorepo of about 75 million lines. Fixed leaks gave up to 34 percent speedup and 9.2x less memory in some services | [14] | — |
| concurrency-13 | A single-threaded event loop still has concurrency bugs: two thirds of the studied Node.js concurrency bugs are atomicity violations across callbacks | moderate | 57 bugs from open-source Node.js applications | [17] | — |
| concurrency-14 | Actor-model programs avoid low-level data races but have their own concurrency bugs, most of them logic errors | moderate | 186 Akka bugs from Stack Overflow and GitHub | [18] | — |
| concurrency-15 | Stress testing gives inadequate and unpredictable interleaving coverage: systematic testing found bugs in systems that had been stress-tested for months | strong | Microsoft systems [19][20], Azure services and open-source systems [21], and mature Java projects [22] | [19][20][21][22] | — |
| concurrency-16 | Controlled concurrency testing finds more bugs than chaos scheduling or a model checker: one platform found 87 percent of 53 known bugs against 49 to 51 percent, and 18 new bugs in Kafka, Lucene and Guava | moderate | Two Java benchmark suites and 2,664 tests from three mature projects | [22] | — |
| concurrency-17 | Even a naive controlled random scheduler finds most benchmark concurrency bugs, close to the schedule-bounding techniques | moderate | 49 benchmark programs. The probabilistic technique with depth three found the most | [2] | — |
| concurrency-18 | The usual industrial practice for concurrency testing is still to rerun tests or stress the system, despite decades of research on controlled testing | moderate | Stated by tool builders at a university and at Microsoft, with mature Java projects as the example | [22][21][23] | — |
| concurrency-19 | Concurrent software testing techniques lack empirical validation, and controlled experiments are rare | moderate | A systematic mapping study published in 2018 | [24] | — |
| concurrency-20 | Lock-free data structures are not uniformly faster: with one thread a core, lock-based ones are as fast or slightly faster, and lock-free ones win under oversubscription or high contention | strong | Tree, list and big-atomic benchmarks on 72 to 192 cores [25][26][27]. Highly contentious workloads [28]. Search structures [29] | [25][26][27][28][29] | — |
| concurrency-21 | Lock-free algorithms are significantly more complex to design correctly than lock-based ones | moderate | Stated by the designers of lock-free libraries, not measured in developers | [26][29] | — |
| concurrency-22 | Programmers make far fewer synchronisation errors with transactions than with fine-grained locks, though they rate transactions harder to use than coarse locks | moderate | 237 undergraduates: more than 70 percent made errors with fine-grained locks, less than 10 percent with transactions [30]. Six student teams over fifteen weeks [31] | [30][31] | — |
| concurrency-23 | Code with many fine-grained locks is harder for experts to understand than transactional code that does the same job | moderate | Code inspections of six student teams' search engines, where lock teams used up to thousands of locks | [31] | — |
| concurrency-24 | Transactional memory would not have fixed 29 percent of the studied concurrency bugs, especially long critical sections and deadlocks with condition variables and I/O | moderate | Bugs from three concurrent programs | [4] | — |
| concurrency-25 | Static deadlock detection at code review is practical at industrial scale: about 54 percent of its reports were fixed | moderate | Android Java applications at one company, over two years | [32] | — |
| concurrency-26 | A source-level data race has no defined meaning in C and C++, and every kind of "benign" race in the literature can break under legal compiler transformations or on other hardware | moderate | C and C++, with Java's weak racy semantics as the contrast [33]. Demonstrated by construction, not measured across programs [34] | [34][33][35] | — |
| concurrency-27 | Some data races are benign and safe to leave in the code | folklore | The belief is documented in [34], and developers leave such races in place in [36]. Searched for and contradicted by [34] and [33] | | — |
| concurrency-28 | Most data races that tools find in real software are harmful | contested | 6 of 93 races in seven applications were harmful under one classification [37], and 75 of 95 under another [36]. The classification method decides | [37][36] | — |
| concurrency-29 | Developers often misjudge reported data races and find them hard to fix: of 75 harmful races, 10 were confirmed at once and 34 more only after explanation, and many confirmed races stayed unfixed | moderate | Eight applications and four kernel file systems [36]. Fixing races without new bugs is time-consuming [37] | [36][37] | — |
| concurrency-30 | Adding a lock, or more locks, fixes a race condition | folklore | The default remedy. Searched for and contradicted by [1], where most non-deadlock bugs were not fixed with locks, and by [38], where only 44 percent of learners synchronised the code correctly with locks | | — |
| concurrency-31 | Data races keep arriving in a large codebase, and a tool that pairs program analysis with a language model produced accepted fixes for about half of them | moderate | 404 races at one company over 18 months: patches for 224, of which 193 were accepted | [39] | — |
| concurrency-32 | Memory-safe languages do not remove concurrency bugs: data races still occur in safe Rust code, and most memory and concurrency vulnerabilities sit in unsafe code | moderate | 100 and 170 Rust bugs from open-source projects [40][41]. 433 ecosystem vulnerabilities, 77 percent of the memory and concurrency ones in unsafe code [42] | [40][41][42] | — |
| concurrency-33 | A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs | folklore | The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18] | | — |
| concurrency-34 | False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected programs | strong | Benchmark and research programs. Mature programs often pad against it already [43] | [43][44][45] | — |
| concurrency-35 | Many false sharing instances are not worth fixing, because the fix often yields a trivial improvement | moderate | Stated as the motivation for impact prediction [45]. Mature, tuned programs rarely show it [43] | [45][43] | — |
| concurrency-36 | Thread-safe collections are commonly misused through check-then-act compositions that are not atomic | moderate | 282 buggy instances in 28 open-source Java projects, 60 confirmed by developers | [46] | — |
| concurrency-37 | Using a thread-safe class makes the calling code thread-safe | folklore | Searched for and contradicted by [46], where composed calls on concurrent collections broke atomicity, and by [47], where a standard concurrent collection itself had a bug | | — |
| concurrency-38 | Standard library concurrent collections ship concurrency bugs, and a violation can show in only tens of executions out of millions | moderate | A bug in Java's ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer [47]. The rate is from a preprint on JDK objects [48] | [47][48] | — |
| concurrency-39 | Learners can name the cause of a concurrency issue, but about half fail to remove it: they tie locks to code rather than to data, and make critical sections too short | moderate | 216 exam answers in two university courses [38]. Student teams [49] | [38][49] | — |
| concurrency-40 | A shared variable is safe to read without synchronisation, and only its writes need protection | folklore | The belief is documented in [49], where it caused races in the winning programs. Searched for and contradicted by [33] and [34] | | — |
| concurrency-41 | Async and await are commonly misused: fire-and-forget calls, needless async methods and captured contexts that can deadlock | moderate | 1,378 C# apps: fire-and-forget in 19 percent of async methods and 76 percent of apps [50]. 1,377 defects in 24 of 29 Python frameworks, a preprint [51] | [50][51] | — |
| concurrency-42 | A single-threaded event loop cannot have race conditions | folklore | Searched for and contradicted by [17], where two thirds of the studied Node.js concurrency bugs were atomicity violations | | — |
| concurrency-43 | Neither threads nor events win on server performance in general: the result depends on the implementation and the workload | contested | Tuned event-driven servers beat thread-per-connection by about 18 percent [52]. A thread package scaled to 100,000 threads [53]. An event transformation gave 2x speedups and 3x slowdowns on different traffic [54] | [53][52][54] | — |
| concurrency-44 | Event-driven servers always outperform threaded servers | folklore | The belief is documented in [53]. Searched for and contradicted by [53] and [54] | | — |
| concurrency-45 | Synchronisation, communication and shared hardware cut parallel speedup below what Amdahl's law predicts, and more threads can even run slower | moderate | A model with simulation [55], repeatable multicore experiments [56], and a cross-language benchmark [57] | [55][56][57] | — |
| concurrency-46 | Adding threads or cores always makes a parallel program faster | folklore | Searched for and contradicted by [56], where resource sharing caused slowdowns, and by [55] | | — |
| concurrency-47 | Low-pause garbage collectors do not guarantee low application latency: they cost more CPU and sometimes give worse latency than stop-the-world collectors | moderate | Five OpenJDK 17 collectors [58]. Lucene and 17 workloads [59] | [58][59] | — |
| concurrency-48 | A low-pause garbage collector makes the tail latency of a service low | folklore | The belief is documented in [58] as the popular understanding. Searched for and contradicted by [58] and [59] | | — |
| concurrency-49 | Garbage collection is a major source of tail latency in managed-runtime services, and concurrent collector threads compete with worker threads | moderate | Cassandra, HBase and Solr in a multi-tenant setting [60]. Lucene [59] | [60][59] | — |
| concurrency-50 | Lock-free code is always faster than lock-based code | folklore | Searched for and contradicted by [26] and [27], where lock-based code was as fast or faster with one thread a core | | — |
| concurrency-51 | Concurrent code that works on x86 can fail on a weaker memory model: in 58 real bugs, 55 percent were instruction-level reorderings that show as stale reads or missed signals | moderate | 58 bugs from Linux and open-source systems [61]. Compiler transformations do the same at source level [34] | [61][34] | — |
| concurrency-52 | Concurrent code that passes its tests on x86 is correct on other architectures | folklore | Searched for and contradicted by [61] | | — |
| concurrency-53 | Memory ordering on atomics is misused in practice, even in safe Rust code, and the misuse causes both concurrency bugs and lost performance | moderate | 2,883 atomic uses in real Rust applications held 15 thread bugs and 150 performance issues [62]. A relaxed-ordering bug showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug [63]. The usual C and C++ race detector did not model C++11 atomics correctly [64] | [62][63][64] | — |
| concurrency-54 | Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code: freeing a removed node at once risks a use-after-free, and epoch schemes let unfreed memory grow when one thread stalls | moderate | C and C++ data structures, from the designers of reclamation schemes [65][66]. Batch freeing interacted badly with allocators on 192 threads [67]. A garbage-collected runtime removes the use-after-free risk | [65][66][67] | — |
| concurrency-55 | Tasks that block while they wait for other tasks in a bounded thread pool can deadlock the pool, and executor misuse is a defect class of its own | moderate | A real-time task model [68] and a bounded-buffer example [69] show the deadlock. A static analyzer found 50 new executor misuses in open-source Java systems, 24 confirmed [70] | [68][69][70] | — |
| concurrency-56 | When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system crashes or drops messages, and bounded queues with flow control keep it stable | moderate | Measured across processes, not inside one program: an edge orchestrator where backpressure cut the backlog by 73 percent [71], an MQTT broker testbed [72], and an LLM pipeline on 16 nodes where bounded queues cut P99 latency by 57 percent [73] | [71][72][73] | — |
| concurrency-57 | Concurrency bugs are a minority of bugs, but they take the longest to reproduce and locate, often several days | moderate | 102 programmers reporting a recent bug: 8.8 percent were concurrency bugs, with the longest times to reproduce and locate [74]. 684 Microsoft engineers in 2007, more than 60 percent of whom met concurrency issues monthly [10] | [74][10] | — |
| concurrency-58 | Professional developers name the mismatch between sequential reasoning and concurrent execution as a main source of debugging difficulty, and irreproducible behaviour is among the hardest concurrency topics they ask about | moderate | Interviews with 15 Microsoft engineers [75]. Stack Overflow questions, a preprint [76] | [75][76] | — |
| concurrency-59 | Dynamic race detectors miss every race outside the executions they observe and slow a program by 2x to 20x, which keeps them in testing and out of production | strong | ThreadSanitizer and similar tools on C, C++ and Go [77][78]. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful [15] | [77][78][15] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-21 | L1 | 8 | 25 claims (`-01` to `-25`), graded: 5 strong, 20 moderate |
| 2 | 2026-12-21 | L2 | 10 | 27 claims (`-26` to `-52`): 1 strong, 13 moderate, 11 folklore, 2 contested |
| 3 | 2026-12-21 | L3 | 6 | QUIZ-1080. Aimed by the categories and the open gaps, the thinnest line first. 7 claims (`-53` to `-59`): 1 strong, 6 moderate. Memory Model & Lock-Free gained two |

Both passes ran for QUIZ-1077 and hit no rate limit. Pass 1 asked for the
landscape: bug characteristics, the Go, Node.js and actor models, deadlocks,
testing techniques, lock-free code and transactional memory. Pass 2 aimed at
practitioner beliefs and at the bank's own lines: benign races, wrong fixes,
safe languages, false sharing, thread-safe collections, learner mistakes,
async code, server architectures, scaling and runtime pauses. One source that
pass 1 returned was dropped because a neighbour ledger owns it: the JavaScript
flaky test study stays with `software_testing`.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `empirical study of real-world concurrency bug characteristics`
- `concurrent programming systematic literature review`
- `Go concurrency bugs message passing versus shared memory`
- `Node.js JavaScript asynchronous concurrency bugs empirical study`
- `deadlock bugs empirical study real-world software lock ordering`
- `controlled concurrency testing versus stress testing bug finding effectiveness`
- `lock-free versus lock-based data structures performance comparison under contention`
- `transactional memory versus locks programmer study errors`
- `benign data races harmful study C++ Java memory model`
- `concurrency bug fixes incorrect patches empirical study`
- `Rust concurrency bugs safe language empirical study`
- `false sharing performance degradation real applications detection`
- `thread-safe collection misuse atomicity violation check-then-act Java concurrent library`
- `developers misconceptions about concurrency and memory models survey`
- `async await misuse bugs C# Python asyncio empirical study`
- `thread-per-request versus event-driven server performance comparison threads scalability`
- `multicore scalability bottlenecks applications fail to scale serial fraction Amdahl empirical`
- `garbage collection pauses tail latency server applications measurement`
- `memory model misuse atomics ordering bugs developers C++ Rust empirical study`
- `lock-free data structure bugs correctness memory reclamation real-world study`
- `thread pool starvation deadlock blocking tasks waiting on same pool empirical`
- `backpressure unbounded queue overload latency memory reactive systems evaluation`
- `professional developers concurrency debugging difficulty industrial interview study`
- `data race detector effectiveness overhead production deployment ThreadSanitizer false negatives`

Pass 1 ran the first eight. Pass 2 ran the next ten. Pass 3 ran the last six.

## Open gaps

**The parts of the bank that no claim can ever reach.** Definitions stay out of
this ledger: concurrency against parallelism, what a race condition, a deadlock,
livelock, an atomic operation, a happens-before relation, a memory barrier,
compare-and-swap, the ABA problem or priority inversion is, what `volatile`
guarantees in Java, why double-checked locking needs a volatile field, what a
read-write lock buys, the single global lock order, and the statement of
Amdahl's law. Those questions are correct, and they stay uncited. Three
questions sit on neighbour ground: jitter on retry backoff
(`systems_integration`), a lease lock with a time to live (`system_design`),
and linearizability against serialisability (vocabulary for both ledgers).

**The keying moves to QUIZ-1084**, as QUIZ-272 found for databases and QUIZ-1063
for APIs & HTTP. The lines of the bank that this ledger can reach are the
scenario questions: lock fixes (`-04`, `-30`), stress testing (`-15`), event
loops (`-13`, `-42`), thread-safe classes (`-36`, `-37`), scaling (`-45`,
`-46`), runtime pauses (`-47` to `-49`), lock-free choices (`-20`, `-50`), false
sharing (`-34`) and unsynchronised reads (`-40`). The definitional majority will
be replaced, not keyed, when the bank grows.

**What pass 3 settled.** Thread pools (`-55`), backpressure (`-56`) and
professional developers (`-57`, `-58`) now have rows. Memory Model & Lock-Free
gained `-53` and `-54`. `-56` is measured across processes, so a question that
keys it must say so in its setup.

**What the next passes must target.**

- Folklore with a documented belief (QUIZ-1081). `-30`, `-37`, `-42`, `-46`,
  `-50` and `-52` are contradicted, but no source documents how common each
  belief is. Find that source, or regrade the row `unsupported`.
- The thinnest categories (QUIZ-1082). Memory Model & Lock-Free holds about
  five keyable claims and Testing Concurrent Code about eight, against a gate of
  sixteen. Weak memory testing, `volatile` and visibility misconceptions, and
  model checking in practice are not yet queried.
- Boundaries for the strong rows. `-03` and `-15` rest on systems and benchmark
  code. Whether they hold for application code on a managed runtime is not
  known.
- Message passing against shared memory in a controlled comparison. The Go
  rows count bugs, they do not compare error rates.

## Sources

1. [Learning from mistakes: a comprehensive study on real world concurrency bug characteristics](https://consensus.app/papers/details/w:ef9a2e55-19a3-422e-b318-7f23fb09b33f/?utm_source=claude_desktop) (Shan Lu, Soyeon Park, and 2 others, 2008, ASPLOS)
2. [Concurrency Testing Using Controlled Schedulers: An Empirical Study](https://consensus.app/papers/details/w:da058f97-eb34-4b8a-b4bc-e0e8dea8dfbd/?utm_source=claude_desktop) (Paul Thomson, Alastair F. Donaldson, and Adam Betts, 2016, ACM Transactions on Parallel Computing)
3. [How do fixes become bugs?](https://consensus.app/papers/details/w:821712f5-146b-4f8e-836c-d42fbf1610b3/?utm_source=claude_desktop) (Zuoning Yin, Ding Yuan, and 3 others, 2011, ESEC/FSE)
4. [Applying transactional memory to concurrency bugs](https://consensus.app/papers/details/w:31aada67-484b-4c95-84cb-bede775e0bd4/?utm_source=claude_desktop) (Haris I. Volos, Andres Jaan Tack, and 2 others, 2012, ASPLOS)
5. [Concurrency bugs in open source software: a case study](https://consensus.app/papers/details/w:1db8f5ed-2b4f-4c46-8314-8632a77ee457/?utm_source=claude_desktop) (Sara Abbaspour Asadollah, Daniel Sundmark, and 2 others, 2017, Journal of Internet Services and Applications)
6. [Place Your Locks Well: Understanding and Detecting Lock Misuse Bugs](https://consensus.app/papers/details/w:51fe920e-93af-4b56-aa28-d716684aaecb/?utm_source=claude_desktop) (Yuandao Cai, Peisen Yao, and 2 others, 2023, USENIX Security)
7. [When Threads Meet Interrupts: Effective Static Detection of Interrupt-Based Deadlocks in Linux](https://consensus.app/papers/details/w:b99a5aad-fe92-4925-bd05-6877bbdca1ac/?utm_source=claude_desktop) (Chengfeng Ye, Yuandao Cai, and Charles Zhang, 2024, USENIX Security)
8. [A study of the internal and external effects of concurrency bugs](https://consensus.app/papers/details/w:4e0d340d-242b-4526-a0ec-8b9a71208973/?utm_source=claude_desktop) (Pedro Fonseca, Cheng Li, and 2 others, 2010, DSN)
9. [A large-scale study on the usage of Java's concurrent programming constructs](https://consensus.app/papers/details/w:30626db5-c1ce-4a72-8659-ad4367de8b9c/?utm_source=claude_desktop) (Gustavo Pinto, Weslley Torres, and 3 others, 2015, Journal of Systems and Software)
10. [Concurrency at Microsoft – An Exploratory Survey](https://consensus.app/papers/details/w:aa60eb08-1326-43e6-a53e-124735127bec/?utm_source=claude_desktop) (Patrice Godefroid and Nachiappan Nagappan, 2008)
11. [Understanding Real-World Concurrency Bugs in Go](https://consensus.app/papers/details/w:1e4e9e69-d47c-48e8-ba19-81af40a20464/?utm_source=claude_desktop) (Tengfei Tu, Xiaoyu Liu, and 2 others, 2019, ASPLOS)
12. [Automatically detecting and fixing concurrency bugs in go software systems](https://consensus.app/papers/details/w:6a8eafc7-c557-41e4-80af-9afcb85cd8eb/?utm_source=claude_desktop) (Ziheng Liu, Shuofei Zhu, and 3 others, 2021, ASPLOS)
13. [Who goes first? detecting go concurrency bugs via message reordering](https://consensus.app/papers/details/w:d44922cd-8282-4298-a3e9-1a2402b210d3/?utm_source=claude_desktop) (Ziheng Liu, Shihao Xia, and 3 others, 2022, ASPLOS)
14. [Unveiling and Vanquishing Goroutine Leaks in Enterprise Microservices: A Dynamic Analysis Approach](https://consensus.app/papers/details/w:7ef44d59-2c34-4c19-837d-d17912d7a4db/?utm_source=claude_desktop) (Georgian-Vlad Saioc, Dmitriy Shirchenko, and Milind Chabbi, 2024, CGO)
15. [A study of real-world data races in Golang](https://consensus.app/papers/details/w:9246e967-5375-4f6a-9bc9-93e17c76efad/?utm_source=claude_desktop) (Milind Chabbi and Murali Krishna Ramanathan, 2022, PLDI)
16. [Um estudo sobre bugs de concorrência em aplicações Go open-source](https://consensus.app/papers/details/w:558f967e-3b48-415b-a0ee-d810547a6f34/?utm_source=claude_desktop) (Alonso L. Fritz, Guilherme Galante, and Márcio Seiji Oyamada, 2024, SSCAD)
17. [A comprehensive study on real world concurrency bugs in Node.js](https://consensus.app/papers/details/w:f293fe5d-9e63-4a86-bb64-c707d89ef16d/?utm_source=claude_desktop) (Jie Wang, Wensheng Dou, and 5 others, 2017, ASE)
18. [Actor concurrency bugs: a comprehensive study on symptoms, root causes, API usages, and differences](https://consensus.app/papers/details/w:2e4f6ce4-6a2b-44a7-9f1a-e0efd6aefda2/?utm_source=claude_desktop) (Mehdi Bagherzadeh, Nicholas Fireman, and 2 others, 2020, PACMPL)
19. [CHESS: A Systematic Testing Tool for Concurrent Software](https://consensus.app/papers/details/w:9b28dd48-2db4-41a4-a3f4-c29dd521ce29/?utm_source=claude_desktop) (Madanlal Musuvathi and Shaz Qadeer, 2007)
20. [Systematic concurrency testing using CHESS](https://consensus.app/papers/details/w:f3041232-0470-4e40-bd4e-f1388bc82bdc/?utm_source=claude_desktop) (Madanlal Musuvathi, 2008, PADTAD)
21. [Nekara: Generalized Concurrency Testing](https://consensus.app/papers/details/w:2aeacbeb-22aa-4dc1-8a7b-e0d8b7370cbf/?utm_source=claude_desktop) (Udit Agarwal, Pantazis Deligiannis, and 8 others, 2021, ASE)
22. [Fray: An Efficient General-Purpose Concurrency Testing Platform for the JVM](https://consensus.app/papers/details/w:0e733f41-b8d5-4472-b5c0-cd1ae70c2f39/?utm_source=claude_desktop) (Ao Li, Byeongjee Kang, and 5 others, 2025, PACMPL)
23. [Concurrency Testing: A Journey from Research to Practice](https://consensus.app/papers/details/w:fd1e8813-1190-42b7-8a7b-14d8d82a5f6d/?utm_source=claude_desktop) (Akash Lal, 2024, ISEC)
24. [Empirical research on concurrent software testing: A systematic mapping study](https://consensus.app/papers/details/w:2f65e1f3-2b73-496e-b2cd-98c823ca595c/?utm_source=claude_desktop) (Silvana Morita Melo, Jeffrey C. Carver, and 2 others, 2018, Information and Software Technology)
25. [Lock-free locks revisited](https://consensus.app/papers/details/w:52fd73ca-d0dd-409d-896a-f215f52e090f/?utm_source=claude_desktop) (Naama Ben-David, Guy E. Blelloch, and Yuanhao Wei, 2022, PPoPP)
26. [Lock-Free Locks Revisited (Abstract)](https://consensus.app/papers/details/w:98d8a152-0bba-4bf5-8ed2-651b00935536/?utm_source=claude_desktop) (Naama Ben-David, Guy E. Blelloch, and Yuanhao Wei, 2024, HOPC)
27. [Big Atomics: Non-Blocking Algorithms with a Direct Fast Path](https://consensus.app/papers/details/w:57899571-58f2-4b7c-a5c0-96988d9a0e53/?utm_source=claude_desktop) (Daniel K. Anderson, Guy E. Blelloch, and 2 others, 2026, SPAA)
28. [Characterizing the Performance and Energy Efficiency of Lock-Free Data Structures](https://consensus.app/papers/details/w:b76c87c2-2d1e-444e-ad61-6f33ba727219/?utm_source=claude_desktop) (Nicholas Hunt, Paramjit Singh Sandhu, and Luís Ceze, 2011, INTERACT)
29. [Practical lock-freedom](https://consensus.app/papers/details/w:2722eafb-7379-4543-b109-c23ea6d2cbef/?utm_source=claude_desktop) (Keir A. Fraser, 2004, Cambridge tech report)
30. [Is transactional programming actually easier?](https://consensus.app/papers/details/w:4745a140-8b46-4161-8bbb-888d458d1b53/?utm_source=claude_desktop) (Christopher J. Rossbach, Owen S. Hofmann, and Emmett Witchel, 2010, ACM SIGPLAN Notices)
31. [A study of transactional memory vs. locks in practice](https://consensus.app/papers/details/w:9b3dcdb1-e099-4196-a13a-8c1ca2136133/?utm_source=claude_desktop) (Victor Pankratius and Ali-Reza Adl-Tabatabai, 2011, SPAA)
32. [A Compositional Deadlock Detector for Android Java](https://consensus.app/papers/details/w:2bd06c9b-aec1-4270-b200-48a5ff832a24/?utm_source=claude_desktop) (James Brotherston, Paul Brunet, and 2 others, 2021, ASE)
33. [Data races are evil with no exceptions](https://consensus.app/papers/details/w:fee90a58-72ff-45e1-ab53-67c2d5440cc4/?utm_source=claude_desktop) (Sarita V. Adve, 2010, CACM)
34. [How to miscompile programs with benign data races](https://consensus.app/papers/details/w:da85075b-d5d0-40be-8b00-a21e1398a693/?utm_source=claude_desktop) (Hans-J. Boehm, 2011, HotPar)
35. [Position paper](https://consensus.app/papers/details/w:f173b527-3355-4f76-98a4-e0b6df910ca0/?utm_source=claude_desktop) (Hans-J. Boehm, 2012, RACES workshop)
36. [Context-Sensitive and Directional Concurrency Fuzzing for Data-Race Detection](https://consensus.app/papers/details/w:84134509-7b29-4de5-be58-b1b522cac1b6/?utm_source=claude_desktop) (Zu-Ming Jiang, Jia-Ju Bai, and 2 others, 2022, NDSS)
37. [Automated Classification of Data Races Under Both Strong and Weak Memory Models](https://consensus.app/papers/details/w:74c77148-c09b-4a15-9351-a4bc324ef18c/?utm_source=claude_desktop) (Baris Kasikci, Cristian Zamfir, and George Candea, 2015, TOPLAS)
38. [A Student's View of Concurrency - A Study of Common Mistakes in Introductory Courses on Concurrency](https://consensus.app/papers/details/w:66175c04-ac93-46e9-a100-9bead0710ae2/?utm_source=claude_desktop) (Filip Strömbäck, Linda Mannila, and 2 others, 2019, ICER)
39. [DR.FIX: Automatically Fixing Data Races at Industry Scale](https://consensus.app/papers/details/w:70d2cee6-2cec-4021-9c49-4cf2da97cd41/?utm_source=claude_desktop) (Farnaz Behrang, Zhizhou Zhang, and 3 others, 2025, PACMPL)
40. [Understanding memory and thread safety practices and issues in real-world Rust programs](https://consensus.app/papers/details/w:3c61f7d6-29b8-4745-beb8-648134252534/?utm_source=claude_desktop) (Boqin Qin, Yilun Chen, and 3 others, 2020, PLDI)
41. [Fearless Concurrency? Understanding Concurrent Programming Safety in Real-World Rust Software](https://consensus.app/papers/details/w:0e8d6cbc-4f0b-4484-b2ce-283a891ea87a/?utm_source=claude_desktop) (Zeming Yu, Linhai Song, and Yiying Zhang, 2019, arXiv preprint)
42. [A Closer Look at the Security Risks in the Rust Ecosystem](https://consensus.app/papers/details/w:dc3f2f28-17e6-4317-a820-1c0a5100ace6/?utm_source=claude_desktop) (Xiaoye Zheng, Zhiyuan Wan, and 3 others, 2023, TOSEM)
43. [Dynamic cache contention detection in multi-threaded applications](https://consensus.app/papers/details/w:7199dea5-b910-44b9-8244-6d810459d926/?utm_source=claude_desktop) (Qin Zhao, David Koh, and 4 others, 2011, VEE)
44. [Featherlight on-the-fly false-sharing detection](https://consensus.app/papers/details/w:b4ef61f6-b5a0-48b7-9a40-abf67b9367cc/?utm_source=claude_desktop) (Milind Chabbi, Shasha Wen, and Xu Liu, 2018, PPoPP)
45. [Cheetah: detecting false sharing efficiently and effectively](https://consensus.app/papers/details/w:8a8f410a-8159-40d8-b64a-c743890b279a/?utm_source=claude_desktop) (Tongping Liu and Xu Liu, 2016, CGO)
46. [CHECK-THEN-ACT Misuse of Java Concurrent Collections](https://consensus.app/papers/details/w:4e6e0ba8-bee2-462e-9a90-d8ae7dc17a95/?utm_source=claude_desktop) (Yu-Feng Forrest Lin and Danny Dig, 2013, ICST)
47. [Lincheck: A Practical Framework for Testing Concurrent Data Structures on JVM](https://consensus.app/papers/details/w:0720fc79-51f5-4f8d-aec0-b8650c0b1029/?utm_source=claude_desktop) (Nikita Koval, Alexander Fedorov, and 3 others, 2023, LNCS)
48. [Exposing Non-Atomic Methods of Concurrent Objects](https://consensus.app/papers/details/w:bbc0968c-7337-439e-ab37-e7a2d28e528f/?utm_source=claude_desktop) (Michael Emmi and Constantin Enea, 2017, arXiv preprint)
49. [Does Transactional Memory Keep Its Promises? Results from an Empirical Study](https://consensus.app/papers/details/w:ef9f5de2-4bc3-4ab4-aa83-f7fdc0aa8dcb/?utm_source=claude_desktop) (Pankratius, Viktor, Ali-Reza Adl-Tabatabai, and Frank Otto, 2009)
50. [A study and toolkit for asynchronous programming in c#](https://consensus.app/papers/details/w:137c385a-a105-4da8-817a-a1ed78fa8b6b/?utm_source=claude_desktop) (Semih Okur, David L. Hartveld, and 2 others, 2014, ICSE)
51. [Async Landmines in the AI Stack: An AST-Based Empirical Study of Concurrency and Resource-Management Defects in Popular Python AI/ML Frameworks](https://consensus.app/papers/details/w:ea25b56b-1239-4da0-a37e-ba5ea1de62df/?utm_source=claude_desktop) (Abhinav Tarigoppula, 2026, Zenodo preprint)
52. [Comparing the performance of web server architectures](https://consensus.app/papers/details/w:a2dc728d-e284-4bae-b7d3-054b815306f6/?utm_source=claude_desktop) (David Pariag, Tim B. Brecht, and 4 others, 2007, EuroSys)
53. [Why events are a bad idea (for high-concurrency servers)](https://consensus.app/papers/details/w:3fc348e0-eaa2-4937-bc61-7dc0698afcd8/?utm_source=claude_desktop) (Rob von Behren, Jeremy Condit, and Eric Brewer, 2003, HotOS)
54. [An Empirical Study of Technologies to Implement Servers in Java](https://consensus.app/papers/details/w:51f572fc-1b1b-447e-a7fe-cd1ebcd87b32/?utm_source=claude_desktop) (Brian Charles Demsky, 2001, MIT thesis)
55. [The effect of communication and synchronization on Amdahl's law in multicore systems](https://consensus.app/papers/details/w:ec43458a-4515-4265-a575-b12d68fd7192/?utm_source=claude_desktop) (Leonid Yavits, Amir Morad, and Ran Ginosar, 2013, Parallel Computing)
56. [Empirical study of Amdahl's law on multicore processors](https://consensus.app/papers/details/w:0ae65220-3769-4293-9b7c-2c77fbfdd71d/?utm_source=claude_desktop) (Carsten Bruns and Sid Ahmed Ali Touati, 2019, INRIA research report)
57. [Investigating Parallel Scaling Bottlenecks Across Rust, Julia, Haskell, and Python: Workload–Runtime Signatures](https://consensus.app/papers/details/w:757433be-8223-47cd-9303-64d5d91b83d7/?utm_source=claude_desktop) (Muhammad Hassam Aslam khan, Daniel Stapleton, and 4 others, 2026, Software)
58. [Distilling the Real Cost of Production Garbage Collectors](https://consensus.app/papers/details/w:4ae70122-f34a-4bcb-8e97-4b3ed19eb710/?utm_source=claude_desktop) (Zixian Cai, Stephen Michael Blackburn, and 2 others, 2022, ISPASS)
59. [Low-latency, high-throughput garbage collection](https://consensus.app/papers/details/w:b283812c-5da3-4c59-b180-330112b532b4/?utm_source=claude_desktop) (Wenyu Zhao, Stephen Michael Blackburn, and Kathryn S. McKinley, 2022, PLDI)
60. [Improving Concurrent GC for Latency Critical Services in Multi-tenant Systems](https://consensus.app/papers/details/w:6f072dcd-c12c-4085-bd15-f117e7ecebce/?utm_source=claude_desktop) (Junxian Zhao, Aidi Pi, and 3 others, 2022, Middleware)
61. [Understanding Real-World Ordering-Related Concurrency Bugs under Weak-Memory and Cross-Architecture Settings](https://consensus.app/papers/details/w:0807d3d4-606f-411f-b133-1620b1c60476/?utm_source=claude_desktop) (Wang Shaohao, Cheng Wen, and 6 others, 2026, ASE)
62. [Understanding Atomics and Memory Ordering Issues in Real-World Rust Software](https://consensus.app/papers/details/w:925d2f08-459d-45af-b580-fdb7e9bcea94/?utm_source=claude_desktop) (Cheng Wang, Tengfei Tu, and 4 others, 2024, ISSRE)
63. [Miri: Practical Undefined Behavior Detection for Rust](https://consensus.app/papers/details/w:c3237a6d-d0be-44a0-a206-7aa03db777c8/?utm_source=claude_desktop) (Ralf Jung, Benjamin Joseph Kimock, and 4 others, 2026, PACMPL)
64. [Dynamic race detection for C++11](https://consensus.app/papers/details/w:80092138-93c2-41cb-a96e-17877a306857/?utm_source=claude_desktop) (Christopher Lidbury and Alastair F. Donaldson, 2017, ACM SIGPLAN Notices)
65. [Reclaiming Memory for Lock-Free Data Structures](https://consensus.app/papers/details/w:2e2e5de1-8190-4b7f-bb63-d57ce6e49cdc/?utm_source=claude_desktop) (Trevor Alexander Brown, 2015, PODC)
66. [Pointer life cycle types for lock-free data structures with memory reclamation](https://consensus.app/papers/details/w:12a635a8-0590-4daf-9761-79f2c9c5c18f/?utm_source=claude_desktop) (Roland Meyer and Sebastian Wolff, 2019, PACMPL)
67. [Are Your Epochs Too Epic? Batch Free Can Be Harmful](https://consensus.app/papers/details/w:8c20056d-483d-4e34-95c6-c013eff74cb6/?utm_source=claude_desktop) (Daewoo Kim, Trevor Alexander Brown, and Ajay Singh, 2024, PPoPP)
68. [Analyzing Parallel Real-Time Tasks Implemented with Thread Pools](https://consensus.app/papers/details/w:58fb669f-8523-4173-ad3a-cda3cfad13df/?utm_source=claude_desktop) (Daniel Casini, Alessandro Biondi, and Giorgio Carlo Buttazzo, 2019, DAC)
69. [Synchronization in a Thread-Pool Model and its Application in Parallel Computing.](https://consensus.app/papers/details/w:bdffaad2-40c6-465e-88c8-315683024997/?utm_source=claude_desktop) (Masaaki Mizuno, Liubo Chen, and Virgil Wallentine, 2003, PDPTA)
70. [From Thread to Pool: Modeling and Static Detection of Thread Pool Misuses in Java Programs](https://consensus.app/papers/details/w:34b5d2f6-fae6-472b-b523-cd785cbb20a6/?utm_source=claude_desktop) (Baoquan Cui, Yucheng Qiu, and 3 others, 2026, ASE)
71. [SlotFlow: In-Memory File-Slot Orchestration and Adaptive Backpressure Mechanism for Constrained Edge Environments](https://consensus.app/papers/details/w:36c7d348-28f6-4ea9-8635-1a9b0db97c77/?utm_source=claude_desktop) (Jingyang Liu, 2025, Academic Journal of Computing & Information Science)
72. [A backpressure-driven flow control model for stabilizing MQTT communication in IoT systems](https://consensus.app/papers/details/w:af16d8b3-4e57-446c-b319-356bba3b3f85/?utm_source=claude_desktop) (Nael M. Radwan, Frederick T. Sheldon, and Yong Wang, 2026, Scientific Reports)
73. [SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning](https://consensus.app/papers/details/w:46c35627-c4bc-4e4f-b966-62d04080f988/?utm_source=claude_desktop) (Jun Liu, Peilin Liu, and 9 others, 2026, ICML)
74. [What we can learn from how programmers debug their code](https://consensus.app/papers/details/w:8f56a4df-f670-4e24-bacb-8d00c9c8693a/?utm_source=claude_desktop) (Thomas Hirsch and Birgit Hofer, 2021, SER&IP)
75. [Debugging Revisited: Toward Understanding the Debugging Needs of Contemporary Software Developers](https://consensus.app/papers/details/w:99b05e4d-6f87-4146-af3b-57040cf6d4c5/?utm_source=claude_desktop) (Lucas M. Layman, Madeline M. Diep, and 4 others, 2013, ESEM)
76. [Interests, Difficulties, Sentiments, and Tool Usages of Concurrency Developers: A Large-Scale Study on Stack Overflow](https://consensus.app/papers/details/w:02c8698c-1701-4a2b-8bdb-54149e687d46/?utm_source=claude_desktop) (Mehdi Bagherzadeh, Syed Naeem Ahmed, and 2 others, 2021, arXiv)
77. [Instrumentation Optimization for Practical Dynamic Race Detection](https://consensus.app/papers/details/w:b2b34217-4774-47e5-8b9d-877f6f95d28c/?utm_source=claude_desktop) (Alexey A. Paznikov, Michael Schwarz, and 3 others, 2026, SIGOPS Annual Technical Conference)
78. [RaceMob: crowdsourced data race detection](https://consensus.app/papers/details/w:291dc45a-931a-468e-afb3-df88c2011ff8/?utm_source=claude_desktop) (Baris Kasikci, Cristian Zamfir, and George Candea, 2013, SOSP)
