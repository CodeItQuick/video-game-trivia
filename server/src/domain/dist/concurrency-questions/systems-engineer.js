"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const systemsEngineerQuestions = [
    {
        setup: 'Your team reasons about x86 memory ordering from the Intel and AMD manuals alone.',
        question: 'What did formal modelling of the earlier manuals show?',
        a: 'Precise and complete',
        b: 'Identical across vendors',
        c: 'Ambiguous and unsound',
        e: 'Formally verified',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Vendor Specifications'],
        explanation: 'Vendor memory model documents for x86 and Power are ambiguous prose. A formal x86 model built ' +
            'from the Intel and AMD specifications of the time was unsound against real hardware, and the x86-TSO ' +
            'model replaced it. The manuals alone do not settle what the hardware does.'
    },
    {
        setup: 'A detector reports false sharing, where threads write separate data on one cache line, in a mature program.',
        question: 'What does fixing such a report often gain?',
        a: 'A tenfold speedup',
        b: 'A crash fix',
        c: 'A trivial speedup',
        e: 'Lower memory use',
        mmr: 300,
        tags: ['Performance & Scaling', 'False Sharing Impact'],
        explanation: 'Tool builders report that many false sharing instances are not worth fixing, because the fix ' +
            'often gives a trivial improvement. Mature, tuned programs rarely show false sharing at all, since they ' +
            'often pad their data already. The large speedups come from programs that nobody tuned.'
    },
    {
        setup: 'Many threads update one hot reference with compare-and-swap, an atomic write that fails if the value changed.',
        question: 'What raised throughput under medium and high contention?',
        a: 'More retry loops',
        b: 'Removing the fences',
        c: 'Software back-off',
        e: 'A larger cache',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Contention Management'],
        explanation: 'On Java stacks, queues and a micro-benchmark, failed compare-and-swap attempts congested the ' +
            'interconnect and slowed the successful ones. A light software back-off layer greatly improved ' +
            'throughput under medium and high contention, with small overhead under low contention.'
    },
    {
        setup: 'On an Android phone, a low-priority thread holds a lock that the UI thread needs.',
        question: 'What did measurement on a Pixel 8 phone show?',
        a: 'No visible effect',
        b: 'An immediate crash',
        c: 'Dropped frames',
        e: 'Faster scrolling',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Priority Inversion'],
        explanation: 'On a Google Pixel 8, low-priority threads blocked the UI thread for up to 210 milliseconds, and ' +
            'the priority inversions correlated strongly with janky frames. Priority inheritance did not remove the ' +
            'long blockings. The source is a preprint, and an older real-time study also found inversion a principal ' +
            'obstacle.'
    },
    {
        setup: 'Your lock-free structure must free removed nodes safely, and you compare hazard pointers with epoch-based reclamation.',
        question: 'Which scheme ran consistently faster in benchmarks?',
        a: 'Hazard pointers',
        b: 'Roughly equal',
        c: 'Epoch-based reclamation',
        e: 'Neither one worked',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Reclamation Schemes'],
        explanation: 'Hazard pointers must publish a reservation and fence it on each protected read, and that cost ' +
            'made them consistently slower than epoch-based reclamation. One signal-based epoch scheme beat a highly ' +
            'efficient hazard pointer implementation by 75 percent on average. Epochs pay with unbounded memory when ' +
            'a thread stalls.'
    },
    {
        setup: 'A teammate says running more threads than cores is slow because each context switch is expensive.',
        question: 'What did measurement find one direct switch costs?',
        a: 'A few milliseconds',
        b: 'About one second',
        c: 'A few microseconds',
        e: 'Hundreds of milliseconds',
        mmr: 300,
        tags: ['Performance & Scaling', 'Context Switches'],
        explanation: 'One comprehensive study measured the direct cost of a context switch at about 1 to 2 ' +
            'microseconds on modern processors. The large slowdowns under oversubscription came from the kernel sleep ' +
            'and wakeup path and from busy-waiting. Its fixes gave up to 77 percent for blocking applications.'
    },
    {
        setup: 'Your C11 atomics follow the memory model exactly, so a teammate says the compiled code is correct too.',
        question: 'What has research on gcc and HotSpot found?',
        a: 'No such bugs',
        b: 'Only crash bugs',
        c: 'Concurrency miscompilations',
        e: 'Only slow code',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Compiler Bugs'],
        explanation: 'Compiler testing found that gcc introduced writes that the C11 memory model forbids, and a tool ' +
            'at Arm found bugs that other techniques missed. The OpenJDK 9 HotSpot scheme for volatile accesses also ' +
            'had a major problem. These bugs show only when the compiled code runs beside other threads.'
    },
    {
        setup: 'A teammate raises a Python service thread pool from 32 to 2,048 threads to gain throughput.',
        question: 'What happened to throughput in that measurement?',
        a: 'It doubled',
        b: 'It rose slightly',
        c: 'It fell sharply',
        e: 'It stayed flat',
        mmr: 300,
        tags: ['Performance & Scaling', 'Pool Sizing'],
        explanation: 'A Python pool lost 40.2 percent of its peak throughput at 2,048 threads against an optimum of ' +
            '32, and its P99 latency rose two to five times. Over 20 OpenMP applications, tuned thread counts also ' +
            'beat the maximum count. The Python result involves the global interpreter lock.'
    },
    {
        setup: 'A teammate says Go channels, which pass messages instead of sharing memory, prevent blocking bugs.',
        question: 'What did a study of 171 Go concurrency bugs find?',
        a: 'Channels prevented them',
        b: 'No blocking bugs',
        c: 'Channels caused many',
        e: 'Only mutexes blocked',
        mmr: 300,
        tags: ['Async & Message Passing', 'Channels'],
        explanation: 'In 171 concurrency bugs from Docker, Kubernetes, gRPC and three more Go systems, more than half ' +
            'were specific to Go, and channel misuse caused many of the blocking bugs. Two later tools found hundreds ' +
            'of new channel bugs. Message passing changes the kind of bug. It does not remove the bugs.'
    },
    {
        setup: 'A static deadlock detector comments on code reviews of Android Java apps at one company.',
        question: 'What share of its reports did developers fix?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'All of them',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Static Detection'],
        explanation: 'At one company, a compositional static deadlock detector ran at code review on Android Java ' +
            'apps for two years. Developers fixed about 54 percent of its reports. Static deadlock detection at ' +
            'review time is practical at industrial scale.'
    },
    {
        setup: 'You plan to test a service by forcing orders among a few memory accesses at a time.',
        question: 'How many accesses did most of 105 real bugs need?',
        a: 'About twenty',
        b: 'Over a hundred',
        c: 'Four or fewer',
        e: 'Exactly one',
        mmr: 300,
        tags: ['Races & Atomicity', 'Interleaving Bound'],
        explanation: 'About 92 percent of 105 real concurrency bugs needed an order among no more than four memory accesses. Most of 49 benchmark bugs needed a schedule bound of one or two. A small interleaving bound exposes most concurrency bugs.'
    },
    {
        setup: 'RacerD is a static race detector that Facebook ran on its Java code before production.',
        question: 'How many flagged issues did developers fix in its first year?',
        a: 'Almost none',
        b: 'About fifty',
        c: 'Over 2,500',
        e: 'About two hundred',
        mmr: 300,
        tags: ['Races & Atomicity', 'Static Race Detection'],
        explanation: 'In its first year at Facebook, RacerD flagged more than 2,500 issues that developers fixed before production. Other static tools found new races in every codebase they evaluated, including Linux, Redis and Firefox Android. RacerD favors high-confidence reports over proof that no race exists.'
    },
    {
        setup: 'A recent static race detector flags races in thread-safe Java classes from popular GitHub repositories.',
        question: 'What share of its alerts were false positives?',
        a: 'Almost none',
        b: 'About one half',
        c: 'About a tenth',
        e: 'Nearly all alerts',
        mmr: 300,
        tags: ['Races & Atomicity', 'False Positives'],
        explanation: 'Manual analysis of 1,024 alerts on thread-safe Java classes in the top 1,000 GitHub repositories found 110 false positives, about 11 percent. That study is a preprint. A kernel study found 19.9 percent false positives among 306 races.'
    },
    {
        setup: 'At one company, 404 data races arrived over 18 months. A tool paired program analysis with a language model to patch them.',
        question: 'How many races got an accepted fix?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About half',
        e: 'About a tenth',
        mmr: 300,
        tags: ['Races & Atomicity', 'Automated Fixes'],
        explanation: 'At one company, 404 data races arrived over 18 months. The tool produced patches for 224 of them, and developers accepted 193, about half. Data races keep arriving in a large codebase.'
    },
    {
        setup: 'A detector reports 640 event races on 26 websites. Harmful means that a race changes persistent browser or server state.',
        question: 'How many of those races were harmful?',
        a: 'About half',
        b: 'Nearly all',
        c: 'About 3 percent',
        e: 'About a third',
        mmr: 300,
        tags: ['Races & Atomicity', 'Benign Web Races'],
        explanation: 'On 26 websites, 19 races were harmful against 621 benign ones, where harmful means the race affects persistent browser or server state. Earlier browser tools also reported mostly harmless races. The definition of harm decides the ratio, so a raw race count overstates the harm.'
    },
    {
        setup: 'A team runs short tests to find deadlocks in 4.5 million lines of Java.',
        question: 'Where did 33 of the real deadlocks found appear?',
        a: 'At startup',
        b: 'In the first second',
        c: 'Past a million steps',
        e: 'Only in tests',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Deep Deadlocks'],
        explanation: 'In 4.5 million lines of Java, 33 of the real deadlocks that analysis found happened after more than one million computation steps, and 27 of those were new. Short test runs do not reach them. This is one study.'
    },
    {
        setup: 'Hardware lock elision runs a critical section as a hardware transaction and takes the lock only if the transaction aborts.',
        question: 'What happened when one thread ran on another socket?',
        a: 'Speed doubled',
        b: 'Nothing changed',
        c: 'Performance collapsed',
        e: 'It deadlocked',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Lock Elision'],
        explanation: 'Transactional lock elision scaled while all threads ran on one socket, but a single thread on a second socket wrecked performance. Repeated aborts fall back to a serial path. Elision did beat the original locks in PBZip2 and x265. The studies used Intel and POWER hardware.'
    },
    {
        setup: 'You benchmark one atomic operation while you vary the core that runs it and the state of its cache line.',
        question: 'What did tuning core choice and line state give?',
        a: 'No measurable change',
        b: 'Lower throughput',
        c: 'Large throughput gains',
        e: 'Only lower power',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Atomic Placement'],
        explanation: 'On x86-64 processors from K10 to Westmere-EP, core choice and cache-line state changed the latency of an atomic by about 1.5x and 1.3x on average. Tuning them raised throughput by 1.1x to 7.2x. Load was the cheapest operation, and successful CAS and store were the most expensive.'
    },
    {
        setup: 'A teammate ports async and await code from C# to Python asyncio and Rust Tokio, expecting the same order.',
        question: 'What did a comparison of seven async runtimes find?',
        a: 'Same order everywhere',
        b: 'Only Rust differs',
        c: 'Orders can differ',
        e: 'Only timing differs',
        mmr: 300,
        tags: ['Async & Message Passing', 'Async Semantics'],
        explanation: 'A comparison of seven runtimes, including C#, JavaScript, Python asyncio and Rust Tokio, found that no two agree on every design decision that affects execution order. The same pseudocode printed different outputs across them. Languages disagree on when an async call starts and on cancellation.'
    },
    {
        setup: 'You run a dynamic race detector over 20 Android apps, and it sees only the events that each run triggers.',
        question: 'How did it compare with a static detector there?',
        a: 'Found more races',
        b: 'Found the same',
        c: 'Missed most races',
        e: 'Found no races',
        mmr: 300,
        tags: ['Async & Message Passing', 'Android Detection'],
        explanation: 'Across 20 Android apps, a static detector found an average of 29.5 true races per app with 3.5 false positives. The dynamic detector found 4 per app and missed 25.5. This is one study by the static tool authors.'
    },
    {
        setup: 'GCatch is a static tool that finds Go channel blocking bugs. A second tool ran on the same kind of code.',
        question: 'What did the second tool find that GCatch missed?',
        a: 'Nothing new',
        b: 'Only false alarms',
        c: 'Over 100 bugs',
        e: 'Only mutex bugs',
        mmr: 300,
        tags: ['Async & Message Passing', 'Channel Tools'],
        explanation: 'GCatch found 149 unknown channel blocking bugs in 21 Go applications. A second tool found 104 blocking errors that GCatch missed in six large Go programs. Channel bugs outrun the tools built to find them, so each tool catches only part of them.'
    },
    {
        setup: 'A teammate reviews only the channel code of a Go service to hunt blocking bugs.',
        question: 'What else blocked in 21 large Go projects?',
        a: 'Nothing else',
        b: 'Only file I/O',
        c: 'Mutexes, wait groups',
        e: 'Only timers',
        mmr: 300,
        tags: ['Async & Message Passing', 'Go Blocking'],
        explanation: 'A static analyzer found 17 blocking concurrency bugs related to shared-memory synchronization, such as mutexes and wait groups, in 21 large Go projects. Go programs block on these primitives as well as on channels. This is one study.'
    },
    {
        setup: 'A coverage-guided fuzzer such as AFL mutates inputs to reach new code, but it ignores thread interleavings.',
        question: 'What did fuzzers that track interleavings find?',
        a: 'Nothing extra',
        b: 'Only AFL crashes',
        c: 'New concurrency bugs',
        e: 'Fewer bugs',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Concurrency Fuzzing'],
        explanation: 'MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs where AFL found fewer, a preprint. SegFuzz found 21 new Linux kernel concurrency bugs and found known bugs 4.1 times faster. The tool authors measured these results, mostly on C and kernel code.'
    },
    {
        setup: 'PCT is a depth-bounded random scheduler with a guaranteed lower bound to find a bug. It ran on Zookeeper and Cassandra.',
        question: 'How did its measured hit rate compare with the bound?',
        a: 'Far below it',
        b: 'Exactly equal',
        c: 'Above the bound',
        e: 'No bugs found',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'PCT Scheduling'],
        explanation: 'On Zookeeper, Cassandra and P# benchmarks, depth-bounded schedulers such as PCT found bugs that naive random exploration missed. The measured probability was higher than the guarantee, partly because some benchmarks held more than one bug. These are distributed message-passing programs.'
    },
    {
        setup: 'Bounded model checking of a concurrent C library explores every interleaving of a short client program under weak memory.',
        question: 'How many calls did the minimal counterexamples need?',
        a: 'Several thousand',
        b: 'Over a hundred',
        c: 'Four to seven',
        e: 'About fifty',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Model Checking'],
        explanation: 'Bounded model checking of C and C++ concurrent libraries found linearizability bugs under weak memory in structures known to be correct under sequential consistency. The minimal counterexamples needed only 4 to 7 calls. It also found an unknown bug in libcds.'
    },
    {
        setup: 'A compiler bug breaks concurrent code only when the compiled code runs beside other threads.',
        question: 'How often can such a bug show on real hardware?',
        a: 'Every run',
        b: 'Half the runs',
        c: 'Once in thousands',
        e: 'Never at all',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Litmus Tests'],
        explanation: 'A compiler testing tool deployed at Arm uses small litmus tests of about two threads to expose concurrency bugs in C and C++ compilers. Running the compiled code on hardware showed such a bug as rarely as once in thousands of runs. The small-test claim is the working hypothesis of the authors.'
    },
    {
        setup: 'Researchers injected 1,500 concurrency bugs into 15 real C and C++ programs and ran four tools, including TSan.',
        question: 'How did those tools do on the injected bugs?',
        a: 'Found nearly all',
        b: 'Agreed perfectly',
        c: 'Missed most bugs',
        e: 'Crashed on all',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Tool Coverage'],
        explanation: 'Researchers injected 1,500 bugs, modeled on 122 real ones, into 15 C and C++ programs. Four concurrency tools, including TSan, and the AFL++ fuzzer still missed most of them. A clean run of one tool says little. The bugs were synthetic.'
    },
    {
        setup: 'A 120-core machine has several NUMA nodes, each with its own memory. You compare NUMA-aware and oblivious kernel locks.',
        question: 'What did NUMA-aware locks give on real applications?',
        a: 'A clear slowdown',
        b: 'No measurable change',
        c: 'Up to 1.6x',
        e: 'Over 100x',
        mmr: 300,
        tags: ['Performance & Scaling', 'NUMA Locks'],
        explanation: 'On 120 cores, NUMA-aware Linux kernel mutex and read-write semaphore variants gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations. A compact NUMA-aware lock beat MCS under contention. These are the lock designers\' own evaluations.'
    },
    {
        setup: 'Your race detector checks one shared variable at a time. You study 105 real non-deadlock concurrency bugs.',
        question: 'Which of those bugs does such a detector not address?',
        a: 'Single-variable races',
        b: 'Torn single writes',
        c: 'Multi-variable bugs',
        e: 'Simple lost updates',
        mmr: 300,
        tags: ['Races & Atomicity', 'Multi-Variable Bugs'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about one third of the non-deadlock bugs involved more than one variable. A detector that checks one variable at a time does not address them, because each access can look safe on its own. The study is from 2008.'
    },
    {
        setup: 'A detector at Microsoft looked for concurrent calls into thread-unsafe .NET classes such as Dictionary and List.',
        question: 'How quickly did it usually expose such violations?',
        a: 'After weeks of stress',
        b: 'Only in production',
        c: 'Within one test run',
        e: 'Never in testing',
        mmr: 300,
        tags: ['Races & Atomicity', 'Thread-Unsafe Calls'],
        explanation: 'A detector at Microsoft found more than 1,000 thread-safety violations across thousands of projects, mostly within one test run. The violations were concurrent calls into thread-unsafe library methods. The Coyote tool team restates how common such errors are on .NET Dictionary and List.'
    },
    {
        setup: 'Your team ships a Linux kernel module and treats its races as reliability bugs only.',
        question: 'How many Linux race CVEs appeared from 2007 to 2017?',
        a: 'None at all',
        b: 'About five',
        c: 'About a hundred',
        e: 'Over ten thousand',
        mmr: 300,
        tags: ['Races & Atomicity', 'Kernel Security'],
        explanation: 'Linux received 101 race-condition CVEs from 2007 to 2017, and the Dirty COW race went unnoticed for years. Other tools found harmful kernel races that received CVE IDs, some with use-after-free writes that can escalate privilege. The CVE count comes from a preprint. Kernel races are a security problem.'
    },
    {
        setup: '237 undergraduates wrote the same program with fine-grained locks and with transactions.',
        question: 'How many made synchronization errors with transactions?',
        a: 'Over two thirds',
        b: 'About half',
        c: 'Under a tenth',
        e: 'All of them',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Transactions'],
        explanation: 'Of 237 undergraduates, more than 70 percent made synchronization errors with fine-grained locks, and less than 10 percent with transactions. The students still rated transactions harder to use than coarse locks. A fifteen-week study of six student teams pointed the same way.'
    },
    {
        setup: 'A tool searched the Linux kernel for deadlocks that interrupt handlers cause.',
        question: 'How many previously unknown interrupt deadlocks did it find?',
        a: 'None at all',
        b: 'About five',
        c: 'Over seventy',
        e: 'Over ten thousand',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Interrupt Deadlocks'],
        explanation: 'A tool found 76 previously unknown interrupt-based deadlocks in the Linux kernel. Developers confirmed 53 and fixed 46, and two received CVE IDs. In 203 confirmed lock misuses across OpenSSL, Linux, PostgreSQL and others, 16 received CVE IDs. Lock misuse is a security problem in C systems code.'
    },
    {
        setup: 'Your team plans to replace its locks with transactional memory to remove its concurrency bugs.',
        question: 'Which bugs did transactional memory fail to fix in one study?',
        a: 'Short data races',
        b: 'Single lost updates',
        c: 'Deadlocks with I/O',
        e: 'Small atomic sections',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Transactional Memory'],
        explanation: 'In bugs from three concurrent programs, 29 percent were out of reach of transactional memory. The hardest cases were long critical sections and deadlocks that involved condition variables and I/O.'
    },
    {
        setup: 'Linux RCU passes its own torture test suite. Researchers then modelled Tree RCU in a stateless model checker.',
        question: 'How fast did the checker reproduce known RCU bugs?',
        a: 'Never at all',
        b: 'Within weeks',
        c: 'Within seconds',
        e: 'Within days',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'RCU Verification'],
        explanation: 'A stateless model checker modelled Tree RCU under sequential consistency and weak memory. It reproduced reported safety and liveness bugs within seconds, bugs that had survived the torture test suite. It also found the real cause of some failures seen in production. The study covers one subsystem.'
    },
    {
        setup: 'Researchers generated litmus tests, tiny multi-thread programs, and ran them on real Power multiprocessors.',
        question: 'What did those litmus tests find beyond the vendor documents?',
        a: 'Nothing new',
        b: 'Only known errata',
        c: 'Undocumented behavior',
        e: 'Faster barriers',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Hardware Testing'],
        explanation: 'Automatically generated litmus tests on Power hardware found behavior that the vendor documents do not settle. They also found a rare error in the Power 5 memory barriers, which IBM worked around. The work covers one processor family, so it does not show how often hardware errata occur.'
    },
    {
        setup: 'You study 58 real cross-architecture ordering bugs from Linux, MySQL, MariaDB and DPDK.',
        question: 'What share were object lifecycle ordering violations?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About two fifths',
        e: 'About a tenth',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Lifecycle Ordering'],
        explanation: 'Of 58 confirmed cross-architecture ordering bugs from Linux, MySQL, MariaDB, DPDK and others, 24, about 41 percent, were object lifecycle ordering violations, often with use-after-free. Most of the rest were instruction-level reorderings. The study also found mismatches between root causes and the repairs that developers chose.'
    },
    {
        setup: 'A teammate says actors, which share no memory and only send messages, cannot deadlock.',
        question: 'What do Erlang and Scala actor programs still show?',
        a: 'No blocking',
        b: 'Lock-order cycles',
        c: 'Communication deadlocks',
        e: 'Memory leaks',
        mmr: 300,
        tags: ['Async & Message Passing', 'Actor Deadlocks'],
        explanation: 'A taxonomy of actor concurrency bugs from the literature found communication deadlocks, message order violations and behavioral deadlocks in process-actor languages such as Erlang and Scala. Current tools focus on communication deadlocks and message protocol violations, and they do not address livelocks. The taxonomy is not a frequency count.'
    },
    {
        setup: 'In JavaScript, a promise that fails with no rejection handler drops its error silently.',
        question: 'What did static analysis of 100 popular npm packages find?',
        a: 'No missing handlers',
        b: 'Only test failures',
        c: 'Missing rejection handlers',
        e: 'Only callback nesting',
        mmr: 300,
        tags: ['Async & Message Passing', 'Promise Errors'],
        explanation: 'A static analysis of 100 popular npm packages found 15 undocumented missing rejection handlers in 7 projects. A dynamic analysis of 12 Node.js applications found the same anti-pattern, where an exception becomes a rejected promise that no code reports. The static result comes from a PhD thesis.'
    },
    {
        setup: 'Researchers scanned 20 popular JavaScript repositories for anti-patterns such as redundant await and await inside loops.',
        question: 'How many anti-pattern instances did that scan find?',
        a: 'None at all',
        b: 'About twenty',
        c: 'About 2,600',
        e: 'Over a million',
        mmr: 300,
        tags: ['Async & Message Passing', 'Async Anti-Patterns'],
        explanation: 'A static scan of 20 popular JavaScript repositories found 2.6K instances of 8 promise and async/await anti-patterns, such as redundant await and await inside loops. The instances ran 24K times. Developers can refactor most examined instances away, and in a few cases the refactoring cut execution time. One study measured this.'
    },
    {
        setup: 'One controlled concurrency testing platform ran on two Java benchmark suites with 53 known bugs.',
        question: 'What share of those 53 known bugs did it find?',
        a: 'About half',
        b: 'About a tenth',
        c: 'About 87 percent',
        e: 'All of them',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Controlled Testing'],
        explanation: 'On two Java benchmark suites, one controlled concurrency testing platform found 87 percent of 53 known bugs. Chaos scheduling and a model checker found 49 to 51 percent. The same platform found 18 new bugs in Kafka, Lucene and Guava.'
    },
    {
        setup: 'Sixteen industrial papers over a decade reported on teams that used TLA+ model checking.',
        question: 'What did practitioners report hinders TLA+ adoption?',
        a: 'License costs',
        b: 'No bugs found',
        c: 'Steep learning curve',
        e: 'Slow hardware',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Model Checking'],
        explanation: 'In 16 industrial papers over a decade, teams used TLA+ mostly at early design and in debugging. Practitioners reported that it found subtle bugs such as race conditions and deadlocks, but a steep learning curve hindered adoption. The benefits are self-reported, not measured against a control.'
    },
    {
        setup: 'A controlled scheduling platform reran 2,664 existing tests from Kafka, Lucene and Guava under chosen interleavings.',
        question: 'How many existing tests failed under specific interleavings?',
        a: 'None of them',
        b: 'About ten',
        c: 'About 370',
        e: 'Every test',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Flaky Failures'],
        explanation: 'Under specific interleavings, 371 of 2,664 existing tests in Kafka, Lucene and Guava failed, and they exposed 18 bugs. Developers confirmed 16 and fixed 12. Some of the failing tests had shown up before as flaky failures with no known root cause. One tool and one study measured this.'
    },
    {
        setup: 'On a 40-core machine, a kernel workload gets slower as you add cores, because threads fight over one lock.',
        question: 'What removed the collapse for most such workloads?',
        a: 'Adding more threads',
        b: 'A faster disk',
        c: 'New lock policies',
        e: 'Bigger CPU caches',
        mmr: 300,
        tags: ['Performance & Scaling', 'Scalability Collapse'],
        explanation: 'On AMD 32-core and Intel 40-core machines, heavy contention on Linux kernel locks lowered total throughput as cores grew. New lock schemes that changed the admission or wait policy removed the collapse for four of five collapsing workloads. The evidence is mostly kernel and microbenchmark code.'
    },
    {
        setup: 'On a 48-thread AMD machine, Memcached and Berkeley DB could not scale because of their locks.',
        question: 'What did a faster lock give Berkeley DB?',
        a: 'No change',
        b: 'A slowdown',
        c: 'Up to 11.6x',
        e: 'About 1 percent',
        mmr: 300,
        tags: ['Performance & Scaling', 'Lock Bottlenecks'],
        explanation: 'On a 48-thread machine, locks stopped 8 of 18 benchmark applications from scaling. A faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB with TPC-C. On a 128-thread SPARC machine only three applications benefited, so the gain depends on the machine.'
    },
    {
        setup: 'A Spring Boot portal served 2,000 users on a bounded pool of platform threads, then on Java virtual threads.',
        question: 'What error rate did the platform threads reach?',
        a: 'None at all',
        b: 'About 1 percent',
        c: 'About 80 percent',
        e: 'All requests',
        mmr: 300,
        tags: ['Performance & Scaling', 'Virtual Threads'],
        explanation: 'In a Spring Boot portal at 2,000 users, platform threads reached an 81 percent error rate from pool exhaustion, and virtual threads reached 0 percent with three times the throughput. For CPU-bound work the evidence is mixed, and a parallel prime count ran slightly slower on virtual threads. These are small single benchmarks.'
    },
    {
        setup: 'Researchers studied 2,227 open-source Java projects. Most of them created threads or used concurrency control.',
        question: 'What share of those used java.util.concurrent?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'About half',
        mmr: 300,
        tags: ['Races & Atomicity', 'Library Use'],
        explanation: 'In 2,227 open-source Java projects, 77 percent created threads or used concurrency control. Only 23 percent of those used the higher-level java.util.concurrent library. A 2007 Microsoft survey of 684 staff also found concurrency widespread.'
    },
    {
        setup: 'Researchers reported 75 harmful data races to the developers of eight applications and four kernel file systems.',
        question: 'What happened to many of the confirmed races?',
        a: 'Fixed at once',
        b: 'Proved benign',
        c: 'Stayed unfixed',
        e: 'Fixed within days',
        mmr: 300,
        tags: ['Races & Atomicity', 'Race Fixing'],
        explanation: 'Of 75 harmful races, developers confirmed 10 at once and 34 more only after an explanation. Many confirmed races stayed unfixed. Developers often misjudge race reports, and fixing a race without a new bug takes time.'
    },
    {
        setup: 'A study examined 200 real concurrency bugs in the Linux kernel.',
        question: 'What share appeared only under a specific interrupt?',
        a: 'About 2 percent',
        b: 'About 65 percent',
        c: 'About 28 percent',
        e: 'About 95 percent',
        mmr: 300,
        tags: ['Races & Atomicity', 'Kernel Bugs'],
        explanation: 'In 200 real Linux kernel concurrency bugs, about 28 percent appeared only when a specific interrupt occurred, and nearly half sat in device drivers. The study says existing discovery tools often overlook the interrupt bugs. Kernel bugs differ from user-space ones.'
    },
    {
        setup: '19 mutex lock algorithms ran on 36 realistic applications on multicore machines.',
        question: 'What share of workloads did any one lock win?',
        a: 'Nearly all',
        b: 'About three quarters',
        c: 'Half or fewer',
        e: 'Every workload',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Lock Choice'],
        explanation: 'Researchers ran 19 lock algorithms on 36 realistic applications. No lock was best for more than half of the workloads, and every lock harmed several applications. A follow-up with 28 locks on 40 applications found no systematic winner.'
    },
    {
        setup: 'In open-source bug databases, researchers followed concurrency bug fixes through their history.',
        question: 'What often followed the first concurrency fix?',
        a: 'No more work',
        b: 'A faster build',
        c: 'More fix attempts',
        e: 'A full rewrite',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Fix Attempts'],
        explanation: 'Concurrency bug fixes are wrong more often than other fixes. In four operating systems, 39 percent of concurrency fixes were incorrect. In open-source bug databases, a fix often needed several attempts or introduced a new concurrency bug.'
    },
    {
        setup: 'In 216 exam answers, students tried to fix a concurrency issue with locks.',
        question: 'What did their locks often protect?',
        a: 'The shared data',
        b: 'Every variable',
        c: 'Code, not data',
        e: 'Nothing at all',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Learner Fixes'],
        explanation: 'In 216 exam answers from two university courses, learners could name the cause of a concurrency issue, but about half failed to remove it. They tied locks to code rather than to data, and they made critical sections too short.'
    },
    {
        setup: 'A model checker explored more of the C/C++ memory model than tsan11 and tsan11rec.',
        question: 'What did it find that those tools missed?',
        a: 'Nothing new',
        b: 'Only false alarms',
        c: 'Additional real bugs',
        e: 'Only deadlocks',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'C++ Atomics'],
        explanation: 'A tool that explores a larger part of the C/C++ memory model, including behaviors that ARM processors exhibit, found bugs in every benchmark application. Some of them tsan11 and tsan11rec missed. Code that uses C and C++11 atomics is hard to get right. The study used benchmark applications only.'
    },
    {
        setup: 'A C++ lock-free structure frees removed nodes in batches. It runs on 192 threads.',
        question: 'What did batch freeing interact badly with?',
        a: 'The compiler',
        b: 'The scheduler',
        c: 'The allocator',
        e: 'The disk',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Memory Reclamation'],
        explanation: 'Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code. Freeing a node at once risks a use-after-free, and epoch schemes let memory grow when a thread stalls. On 192 threads, batch freeing interacted badly with memory allocators.'
    },
    {
        setup: 'A teammate says lock-free data structures are always faster than lock-based ones.',
        question: 'Where did lock-free structures actually win?',
        a: 'In every setting',
        b: 'One thread a core',
        c: 'Under heavy oversubscription',
        e: 'In no setting',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Speed'],
        explanation: 'On benchmarks with 72 to 192 cores, lock-based structures were as fast or slightly faster with one thread a core. Lock-free structures won under oversubscription or high contention. Lock-free code is not uniformly faster.'
    },
    {
        setup: 'A static tool searched 20 Android apps for event-based races, which happen on one main thread.',
        question: 'How many true races did it find per app?',
        a: 'None',
        b: 'About one',
        c: 'About thirty',
        e: 'About a thousand',
        mmr: 300,
        tags: ['Async & Message Passing', 'Event Races'],
        explanation: 'Event-based races are the main source of concurrency errors in Android apps. A static tool found an average of 29.5 true races per app across 20 apps. Data races were also prevalent in 15 apps, including Facebook, Twitter and K-9 Mail.'
    },
    {
        setup: 'A preprint examined Python async frameworks for misuse of async and await.',
        question: 'How many of 29 frameworks held such defects?',
        a: 'None of them',
        b: 'Two of them',
        c: 'Twenty-four of them',
        e: 'All 29 of them',
        mmr: 300,
        tags: ['Async & Message Passing', 'Async Misuse'],
        explanation: 'A preprint found 1,377 async defects in 24 of 29 Python frameworks. In 1,378 C# apps, fire-and-forget calls appeared in 19 percent of async methods and 76 percent of apps. Async and await are commonly misused.'
    },
    {
        setup: 'One industrial Go monorepo of about 75 million lines held hundreds of goroutine leaks.',
        question: 'What kept those goroutines from ever ending?',
        a: 'Deep stack overflows',
        b: 'Unhandled runtime panics',
        c: 'Blocked channel operations',
        e: 'Garbage collector pauses',
        mmr: 300,
        tags: ['Async & Message Passing', 'Goroutine Leaks'],
        explanation: 'In one industrial monorepo of about 75 million lines of Go, goroutine leaks from blocked channel operations were common. Fixing them gave up to 34 percent speedup and 9.2x less memory in some services.'
    },
    {
        setup: 'A preprint studied the concurrency questions that developers ask on Stack Overflow.',
        question: 'Which topic was among the hardest for them?',
        a: 'Thread naming',
        b: 'Lock syntax',
        c: 'Irreproducible behavior',
        e: 'Library installation',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Debugging Difficulty'],
        explanation: 'In interviews, 15 Microsoft engineers named the mismatch between sequential reasoning and concurrent execution as a main source of debugging difficulty. A preprint on Stack Overflow questions found irreproducible behavior among the hardest concurrency topics.'
    },
    {
        setup: 'In 2007, Microsoft surveyed 684 engineers about concurrency issues.',
        question: 'How often did most of them meet those issues?',
        a: 'Almost never',
        b: 'Once a year',
        c: 'Every month',
        e: 'Every hour',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Bug Frequency'],
        explanation: 'In a 2007 survey, more than 60 percent of 684 Microsoft engineers met concurrency issues monthly. Among 102 programmers who reported a recent bug, 8.8 percent were concurrency bugs, and those took the longest to reproduce and locate.'
    },
    {
        setup: 'One company turned on a dynamic race detector for its Go tests.',
        question: 'How much longer did the tests run with it on?',
        a: 'No longer',
        b: 'About 5 percent',
        c: 'About four times',
        e: 'About 100 times',
        mmr: 300,
        tags: ['Testing Concurrent Code', 'Race Detectors'],
        explanation: 'Dynamic race detectors such as ThreadSanitizer slow a program by 2x to 20x and miss every race outside the executions they see. At one company, tests ran about four times longer with the detector on, and 52 percent of surveyed engineers found it useful.'
    },
    {
        setup: 'Amdahl\'s law predicts speedup from the serial share of a program. A teammate says more threads always help.',
        question: 'What cut real speedup below the prediction?',
        a: 'Nothing at all',
        b: 'Too few threads',
        c: 'Synchronization and sharing',
        e: 'Faster cores',
        mmr: 300,
        tags: ['Performance & Scaling', 'Speedup Limits'],
        explanation: 'Synchronization, communication and shared hardware cut parallel speedup below what Amdahl\'s law predicts. In repeatable multicore experiments, more threads even ran slower past some point. A model with simulation and a cross-language benchmark found the same.'
    },
    {
        setup: 'An edge orchestrator added backpressure, so a slow consumer could tell the producer to slow down.',
        question: 'What did backpressure do to the backlog?',
        a: 'Doubled it',
        b: 'Left it unchanged',
        c: 'Cut it sharply',
        e: 'Grew it slightly',
        mmr: 300,
        tags: ['Performance & Scaling', 'Backpressure'],
        explanation: 'When a producer outruns its consumer with no pushback, the queue grows until latency climbs and the system crashes or drops messages. In an edge orchestrator, backpressure cut the backlog by 73 percent. These measurements are across processes, not inside one program.'
    },
    {
        setup: 'A survey asked 71 mostly professional programmers about parallel performance problems.',
        question: 'Which problem was the least familiar to them?',
        a: 'Lock contention',
        b: 'Thread oversubscription',
        c: 'Lock convoy',
        e: 'Thread undersubscription',
        mmr: 300,
        tags: ['Performance & Scaling', 'Developer Awareness'],
        explanation: 'In a survey of 71 participants, mostly professional programmers, lock contention was the most familiar and most often met parallel performance problem. Lock convoy was the least familiar. Under- and oversubscription were moderately common but not well recognized as problems.'
    },
];
exports.default = systemsEngineerQuestions;
