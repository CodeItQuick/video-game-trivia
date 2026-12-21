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
];
exports.default = systemsEngineerQuestions;
