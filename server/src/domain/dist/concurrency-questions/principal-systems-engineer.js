"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalSystemsEngineerQuestions = [
    {
        setup: 'Your workload has a small serial fraction, and a teammate predicts its multicore speedup from Amdahl\'s law alone.',
        question: 'How did measured speedup compare with that prediction?',
        a: 'Above the prediction',
        b: 'Exactly as predicted',
        c: 'Below the prediction',
        e: 'Linear with cores',
        mmr: 400,
        tags: ['Performance & Scaling', 'Amdahl Limits'],
        explanation: 'A model with simulation, repeatable multicore experiments and a cross-language benchmark all ' +
            'found speedup below what Amdahl\'s law predicts. Synchronization, communication and shared hardware add ' +
            'costs that the law leaves out. In some runs, more threads made the program slower.'
    },
    {
        setup: 'Your team wants to replace the default mutex with one optimized lock algorithm across all its services.',
        question: 'What did tests of 28 locks on 40 applications find?',
        a: 'One clear winner',
        b: 'Spinlocks always win',
        c: 'Winners vary widely',
        e: 'Defaults always win',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Lock Algorithms'],
        explanation: 'Tests of 19 lock algorithms on 36 applications found no lock best for more than half of the ' +
            'workloads, and every lock harmed several applications. A follow-up with 28 locks on 40 applications and ' +
            'four machines found no lock that is systematically best. Both studies come from one research group.'
    },
    {
        setup: 'Your team trusts the JDK concurrent collections without question, because millions of programs use them.',
        question: 'What did systematic testing of JDK concurrent classes find?',
        a: 'No known bugs',
        b: 'Only documentation gaps',
        c: 'Real concurrency bugs',
        e: 'Only performance bugs',
        mmr: 400,
        tags: ['Races & Atomicity', 'Library Bugs'],
        explanation: 'A testing framework found a bug in Java\'s ConcurrentLinkedDeque and a liveness bug in ' +
            'AbstractQueuedSynchronizer. A preprint on JDK objects found that a violation can show in only tens of ' +
            'executions out of millions. Wide use does not prove that a concurrent class is correct.'
    },
    {
        setup: 'A team switches its Java service to a low-pause garbage collector to cut its tail latency.',
        question: 'What did a study of OpenJDK 17 collectors find?',
        a: 'Always lower latency',
        b: 'No extra CPU',
        c: 'Sometimes worse latency',
        e: 'Zero pause time',
        mmr: 400,
        tags: ['Performance & Scaling', 'Garbage Collection'],
        explanation: 'A study of five OpenJDK 17 collectors found that low-pause collectors cost more CPU and ' +
            'sometimes gave worse application latency than stop-the-world collectors. A second study on Lucene and 17 ' +
            'workloads agreed. A short pause is not the same thing as low latency for the request.'
    },
    {
        setup: 'A C++ reviewer calls a data race on a status flag benign, because a stale read does no harm.',
        question: 'What does C++ define a data race to mean?',
        a: 'Stale reads only',
        b: 'Torn writes only',
        c: 'Undefined behavior',
        e: 'Compiler warnings',
        mmr: 400,
        tags: ['Races & Atomicity', 'Benign Races'],
        explanation: 'A source-level data race has no defined meaning in C and C++. Every kind of benign race in the ' +
            'literature can break under legal compiler transformations or on other hardware. This was shown by ' +
            'construction, not measured across programs, and Java gives racy code weak but defined semantics.'
    },
    {
        setup: 'With one thread on each of 72 or more cores, you choose a lock-free or a lock-based tree.',
        question: 'How did the lock-based trees compare in those benchmarks?',
        a: 'Much slower',
        b: 'Never scaled',
        c: 'Equally fast',
        e: 'Always deadlocked',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Performance'],
        explanation: 'On tree, list and big-atomic benchmarks with 72 to 192 cores, lock-based structures were as fast ' +
            'or slightly faster than lock-free ones while each core ran one thread. Lock-free structures won under ' +
            'oversubscription or high contention. The choice depends on the load, not on a rule.'
    },
    {
        setup: 'Under heavy lock contention, your team adds cores to a 40-core Linux server.',
        question: 'What can happen to total throughput as cores grow?',
        a: 'It always rises',
        b: 'It doubles',
        c: 'It can fall',
        e: 'It never changes',
        mmr: 400,
        tags: ['Performance & Scaling', 'Scalability Collapse'],
        explanation: 'On AMD 32-core and Intel 40-core machines, Linux kernel locks under heavy contention showed ' +
            'scalability collapse, where more cores or threads lowered total throughput. New lock admission and wait ' +
            'policies removed the collapse for most of the workloads. Most of the evidence is kernel and ' +
            'microbenchmark code.'
    },
    {
        setup: 'In a large HPC code, threads sit idle, and you need to know which lock causes the contention.',
        question: 'Which profiling strategy pointed at the guilty lock?',
        a: 'Idle call stacks',
        b: 'CPU time samples',
        c: 'Blaming the holder',
        e: 'Counting lock calls',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Contention Profiling'],
        explanation: 'On a quantum chemistry code with 65 million distinct locks, profiling idle time by call stack ' +
            'gave no insight into the contention. Blaming the lock holder for the time that waiting threads lost ' +
            'attributed the contention to full calling contexts, at no more than 5 percent overhead. This is one study ' +
            'of one application.'
    },
    {
        setup: 'A teammate says your concurrent service is safe, because it passed months of stress testing.',
        question: 'What did systematic testing find in such stress-tested systems?',
        a: 'No new bugs',
        b: 'Only test bugs',
        c: 'New concurrency bugs',
        e: 'Only slow paths',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Stress Testing'],
        explanation: 'Systematic concurrency testing, which controls the thread schedule, found bugs in Microsoft ' +
            'systems, Azure services and open-source systems after months of stress testing. Stress testing gives ' +
            'inadequate and unpredictable coverage of thread interleavings. A pass under stress covers only the ' +
            'schedules that happened to run.'
    },
    {
        setup: 'A teammate plans to make every Java stream parallel for a quick, large speedup.',
        question: 'What share of candidate streams were fit to run in parallel?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a third',
        e: 'None at all',
        mmr: 400,
        tags: ['Performance & Scaling', 'Stream Parallelization'],
        explanation: 'An automated refactoring found 57 of 157 candidate streams, about 36 percent, safe and suited to ' +
            'run in parallel across 11 Java projects. Those streams sped up 3.49 times on average. Developers also ' +
            'avoided parallel streams in servers, because the streams share one thread pool.'
    },
    {
        setup: 'A detector reported 75 harmful data races to the developers of eight applications and four kernel file systems.',
        question: 'How many did developers confirm at once?',
        a: 'All of them',
        b: 'About half',
        c: 'Only ten',
        e: 'About sixty',
        mmr: 400,
        tags: ['Races & Atomicity', 'Race Triage'],
        explanation: 'Of 75 harmful races, developers confirmed 10 at once and 34 more only after the researchers explained them. Many confirmed races stayed unfixed. Developers often misjudge reported races, and fixing them without new bugs takes time.'
    },
    {
        setup: 'A teammate says kernel race conditions cause only rare crashes, not security holes.',
        question: 'What did studies of Linux kernel races find?',
        a: 'Only rare crashes',
        b: 'Only slowdowns',
        c: 'Exploitable vulnerabilities',
        e: 'No real harm',
        mmr: 400,
        tags: ['Races & Atomicity', 'Kernel Race Security'],
        explanation: 'A preprint counted 101 race-condition CVEs in Linux from 2007 to 2017, and Dirty COW went unnoticed for years. Other tools found harmful kernel races that received CVE IDs, including use-after-free writes that can escalate privilege. This covers kernel code only.'
    },
    {
        setup: 'You plan a kernel test campaign from a study of 200 real Linux kernel concurrency bugs.',
        question: 'Where did nearly half of those bugs sit?',
        a: 'The scheduler',
        b: 'The file systems',
        c: 'Device drivers',
        e: 'The networking stack',
        mmr: 400,
        tags: ['Races & Atomicity', 'Kernel Bugs'],
        explanation: 'In 200 real Linux kernel concurrency bugs, nearly half sat in device drivers, and about 28 percent appeared only when a specific interrupt occurred. The study says existing tools often overlook the interrupt bugs.'
    },
    {
        setup: 'Six student teams built search engines over fifteen weeks, some with fine-grained locks and some with transactions.',
        question: 'Which code did expert inspectors find harder to understand?',
        a: 'The transactional code',
        b: 'Both the same',
        c: 'The fine-grained locks',
        e: 'The test code',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Lock Readability'],
        explanation: 'Code inspections of six student teams found that code with many fine-grained locks was harder for experts to understand than transactional code that did the same job. Some lock teams used thousands of locks. The programs came from students.'
    },
    {
        setup: 'A teammate proposes transactional memory, which runs critical sections as transactions, to fix all your concurrency bugs.',
        question: 'What share of studied bugs does it not fix?',
        a: 'None of them',
        b: 'Nearly all',
        c: 'Over a quarter',
        e: 'Over three quarters',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Transactional Memory'],
        explanation: 'In bugs from three concurrent programs, transactional memory did not fit 29 percent of them. Long critical sections and deadlocks with condition variables and I/O were the main cases.'
    },
    {
        setup: 'Generated litmus tests, tiny programs of two or more threads, ran on IBM Power hardware.',
        question: 'What did systematic litmus testing find in Power 5?',
        a: 'No surprises',
        b: 'Faster barriers',
        c: 'A barrier bug',
        e: 'A compiler fault',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Hardware Errata'],
        explanation: 'Automatically generated litmus tests on Power hardware found behavior that the vendor documents did not settle, and a rare implementation error in the Power 5 memory barriers. IBM provided a workaround, and Power 6 did not show the error. This is one processor family.'
    },
    {
        setup: 'In 58 real bugs, concurrent code broke when it moved from x86 to a weaker memory model. 55 percent were instruction reorderings.',
        question: 'What made up most of the remaining bugs?',
        a: 'Compiler crashes',
        b: 'Integer overflows',
        c: 'Object lifecycle ordering',
        e: 'Disk write errors',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Lifecycle Ordering'],
        explanation: 'In 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others, about 41 percent were object lifecycle ordering violations, often with use-after-free. The study also found mismatches between root causes and the repairs that developers chose.'
    },
    {
        setup: 'Lock-free code reclaims memory with quiescent-state, epoch or hazard-pointer schemes. A teammate wants the one fastest scheme.',
        question: 'What did a 2007 fair comparison of the three find?',
        a: 'Hazard pointers always',
        b: 'Quiescent state always',
        c: 'Depends on context',
        e: 'All tie',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Reclamation Choice'],
        explanation: 'The first fair comparison of quiescent-state, epoch and hazard-pointer reclamation, on 2007 hardware, found no scheme best everywhere. The data structure, the workload and the execution environment each changed which scheme was fastest.'
    },
    {
        setup: 'A teammate says Akka actors, which share no memory and only exchange messages, end concurrency bugs.',
        question: 'What did a study of 186 Akka bugs find?',
        a: 'No real bugs',
        b: 'Mostly data races',
        c: 'Mostly logic errors',
        e: 'Only crashes',
        mmr: 400,
        tags: ['Async & Message Passing', 'Actor Bugs'],
        explanation: 'In 186 Akka bugs from Stack Overflow and GitHub, actor programs avoided low-level data races but had their own concurrency bugs. Most were logic errors. The actor model changes the kind of bug, not the presence of bugs.'
    },
    {
        setup: 'A teammate says Rust ownership rules end all concurrency bugs, so a Rust rewrite needs no concurrency review.',
        question: 'Where did most Rust memory and concurrency vulnerabilities sit?',
        a: 'None exist at all',
        b: 'Safe code only',
        c: 'In unsafe code',
        e: 'In the compiler',
        mmr: 400,
        tags: ['Async & Message Passing', 'Rust Safety'],
        explanation: 'In 433 Rust ecosystem vulnerabilities, 77 percent of the memory and concurrency ones sat in unsafe code. Studies of 100 and 170 Rust bugs also found data races in safe code. A memory-safe language does not remove concurrency bugs.'
    },
    {
        setup: 'An Android race detector reports hundreds of event races across 16 apps. Each report was verified and replayed.',
        question: 'What share of the reported races were harmful?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About 3 percent',
        e: 'About a third',
        mmr: 400,
        tags: ['Async & Message Passing', 'Event Race Harm'],
        explanation: 'Across 16 Android apps, only 3 percent of reported event races were harmful after verification and replay. Detection on low-level memory accesses gives many false positives, so a detector must check high-level operations.'
    },
    {
        setup: 'Your Erlang team picks analysis tools for actor programs, where processes exchange messages.',
        question: 'Which actor bugs do current tools leave unaddressed?',
        a: 'Communication deadlocks',
        b: 'Protocol violations',
        c: 'Actor livelocks',
        e: 'Type errors',
        mmr: 400,
        tags: ['Async & Message Passing', 'Actor Tooling'],
        explanation: 'A taxonomy of actor concurrency bugs found message order violations and communication deadlocks in languages such as Erlang and Scala. Current tools focus on communication deadlocks and message protocol violations. They do not address livelocks and behavioral deadlocks. This is a literature taxonomy, not a bug count.'
    },
    {
        setup: 'Your team fixes goroutine leaks, goroutines blocked forever on channels, in services of a large Go monorepo.',
        question: 'What did fixing such leaks recover in some services?',
        a: 'Nothing measurable',
        b: 'Only disk space',
        c: 'Memory and speed',
        e: 'Only log volume',
        mmr: 400,
        tags: ['Async & Message Passing', 'Leak Cost'],
        explanation: 'In one industrial Go monorepo of about 75 million lines, fixing goroutine leaks gave up to 34 percent speedup and 9.2 times less memory in some services. A tool found 857 such leaks. Leaks from blocked channel operations are common in large Go code.'
    },
    {
        setup: 'You write a testing strategy for concurrent code and look for controlled experiments that compare the techniques.',
        question: 'What did a 2018 mapping study find about that evidence?',
        a: 'Strong and plentiful',
        b: 'Settled long ago',
        c: 'Rare and thin',
        e: 'Only for Java',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Evidence Base'],
        explanation: 'A systematic mapping study published in 2018 found that concurrent software testing techniques lack empirical validation, and that controlled experiments are rare. A choice between techniques rests on little comparative evidence.'
    },
    {
        setup: 'Coyote is a Microsoft tool for controlled concurrency testing of C# code. Its builders reported how it is used.',
        question: 'Where did Coyote reach routine industrial use?',
        a: 'Nowhere yet',
        b: 'Only in academia',
        c: 'Azure infrastructure services',
        e: 'Only game engines',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Industrial Adoption'],
        explanation: 'The Coyote tool was downloaded about a million times and is used routinely to test Azure infrastructure services at Microsoft. The tool builders reported this, not an independent survey. Elsewhere, rerun and stress testing remain the usual practice.'
    },
    {
        setup: 'Sixteen industrial papers over a decade report how teams used TLA+ model checking on concurrent designs.',
        question: 'At what stage did most of those teams use TLA+?',
        a: 'After release',
        b: 'Only in audits',
        c: 'Early design',
        e: 'Code review',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'TLA+ Use'],
        explanation: 'In 16 industrial papers over a decade, teams applied TLA+ model checking at early design in 81 percent of cases and in debugging in 44 percent. They reported that it found subtle bugs such as races and deadlocks, and that a steep learning curve hindered adoption. These benefits are self-reported.'
    },
    {
        setup: 'Your suite kills every sequential mutant, a seeded fault that a test must catch. A teammate says it catches concurrency faults too.',
        question: 'What did a study of concurrency mutation operators find?',
        a: 'Redundant with sequential',
        b: 'Always killed first',
        c: 'Independent of sequential',
        e: 'Impossible to write',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Mutation Testing'],
        explanation: 'One study of selective mutation for concurrent code found that concurrency mutation operators are independent of sequential ones. A suite that kills the sequential mutants is therefore not shown to catch concurrency faults. Operator-based selection was only slightly better than random selection of mutants.'
    },
    {
        setup: 'Several MPI and OpenMP jobs share one machine, and together they run more threads than cores.',
        question: 'What did modest oversubscription do to system throughput?',
        a: 'Halved it',
        b: 'Stopped it',
        c: 'Raised it',
        e: 'Left it flat',
        mmr: 400,
        tags: ['Performance & Scaling', 'Oversubscription'],
        explanation: 'On NAS Parallel Benchmarks in MPI, OpenMP and UPC, modest oversubscription raised system throughput by 27 percent, and sharing cores beat partitioning them. A cooperative user-space scheduler removed most of the cost of extra ready threads. These are HPC workloads, not request-serving services.'
    },
    {
        setup: 'You plan a systematic tester that bounds how many times the scheduler can preempt a thread.',
        question: 'What bound exposed most of 49 benchmark bugs?',
        a: 'Above twenty',
        b: 'About ten',
        c: 'One or two',
        e: 'No bound helps',
        mmr: 400,
        tags: ['Races & Atomicity', 'Schedule Bounds'],
        explanation: 'Most of 49 benchmark bugs needed a schedule bound of one or two, and one needed five. In 105 real bugs, about 92 percent needed an order among no more than four memory accesses. A small interleaving bound exposes most concurrency bugs.'
    },
    {
        setup: 'A static tool searched Linux 6.8 and FreeBSD 14.1 for time-of-check to time-of-use bugs.',
        question: 'How many of its 351 real bugs were harmful?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'Most of them',
        e: 'Exactly half',
        mmr: 400,
        tags: ['Races & Atomicity', 'Kernel TOCTOU'],
        explanation: 'A study of Linux kernel patches found that kernel races are the most common root cause of time-of-check to time-of-use bugs. A static tool then found 351 real bugs in Linux 6.8 and FreeBSD 14.1, 287 of them harmful and 65 confirmed. These bugs are atomicity violations on check-then-use operations in kernel code.'
    },
    {
        setup: 'Your read-mostly service uses a reader-writer lock, and many readers acquire it at once on 256 hardware threads.',
        question: 'What do the scalable reader-writer lock designs trade away?',
        a: 'Reader parallelism',
        b: 'Writer correctness',
        c: 'A compact footprint',
        e: 'Basic thread safety',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Reader-Writer Locks'],
        explanation: 'Lock designers measured earlier reader-writer locks degrading under concurrent read acquisition on 256 hardware threads. A compact reader indicator suffers cache coherence traffic under read-dominated loads. The scalable fixes trade a larger lock footprint for read scaling. One of the three sources is a preprint.'
    },
    {
        setup: 'You enable hardware lock elision, which runs lock-protected sections as hardware transactions, on Intel and POWER chips.',
        question: 'What happens after repeated transaction aborts?',
        a: 'Locks get skipped',
        b: 'Data gets corrupted',
        c: 'Execution turns serial',
        e: 'Cores run faster',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Lock Elision'],
        explanation: 'Hardware lock elision runs lock-protected code as hardware transactions on Intel and POWER chips. Repeated aborts revert to a fallback path that aborts all hardware transactions and runs serially. Elision beat the original locks in PBZip2 and x265, but one thread on a second socket wrecked performance in one study.'
    },
    {
        setup: 'Low-priority Android threads block the UI thread and drop frames. A teammate proposes priority inheritance as the fix.',
        question: 'What did priority inheritance do to the long blockings?',
        a: 'Removed them all',
        b: 'Crashed the app',
        c: 'Left them in place',
        e: 'Shortened them all',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Priority Inversion'],
        explanation: 'On Android phones, low-priority threads blocked the UI thread for up to 210 ms, and priority inversions correlated strongly with janky frames. Priority inheritance did not remove the long blockings. The phone measurement comes from a preprint on a Google Pixel 8.'
    },
    {
        setup: 'A teammate wants to replace every synchronized block with ReentrantLock, because it is always faster.',
        question: 'What did collection benchmarks with 10 to 100 threads show?',
        a: 'ReentrantLock always won',
        b: 'Synchronized always won',
        c: 'The mix decided',
        e: 'No measurable difference',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Java Locks'],
        explanation: 'In Java collection benchmarks with 10 to 100 threads, synchronized won some read-write mixes and ReentrantLock won others. ReentrantReadWriteLock was often slower than both. The winner depends on the data structure and the mix of read and write threads. These are microbenchmarks and SPECjbb2005, not production services.'
    },
    {
        setup: 'Automatic reference counting for lock-free C++ code was long argued to be too slow for real use.',
        question: 'How does a recent reference counting library now compare?',
        a: 'Ten times slower',
        b: 'Still far slower',
        c: 'Matches hazard pointers',
        e: 'Beats every scheme',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Reference Counting'],
        explanation: 'A recent C++ library made automatic reference counting for lock-free code match hazard pointers, and in many cases the fastest manual reclamation schemes. Earlier work had left a gap of up to 2x to epoch-based reclamation. The benchmarks come from the authors of the technique.'
    },
    {
        setup: 'Your lock-free C++ map uses epoch-based reclamation to free removed nodes. One reader thread stalls for minutes.',
        question: 'What happens to memory while that thread stalls?',
        a: 'It frees early',
        b: 'It stays constant',
        c: 'Unfreed memory grows',
        e: 'It shrinks quickly',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Memory Reclamation'],
        explanation: 'Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code. Freeing a removed node at once risks a use-after-free, and an epoch scheme lets unfreed memory grow while one thread stalls. Batch freeing also interacted badly with allocators on 192 threads.'
    },
    {
        setup: 'You benchmark atomic operations on x86-64 processors from K10 to Westmere-EP.',
        question: 'Which atomic operation was the most expensive there?',
        a: 'Atomic loads',
        b: 'Relaxed loads',
        c: 'Successful CAS',
        e: 'Cached reads',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Atomic Cost'],
        explanation: 'On x86-64 processors from K10 to Westmere-EP, the cost of an atomic operation depended on where its cache line sat. Load was the cheapest operation, and a successful CAS and a store were the most expensive. Tuning core choice and cache-line state raised throughput by 1.1x to 7.2x in one benchmark.'
    },
    {
        setup: 'You compare compare-and-swap and fetch-and-add as single instructions on Haswell, Xeon Phi, Ivy Bridge and Bulldozer.',
        question: 'How did their single-instruction latencies compare?',
        a: 'CAS far slower',
        b: 'Fetch-and-add far slower',
        c: 'About the same',
        e: 'CAS nearly free',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Atomic Latency'],
        explanation: 'On Haswell, Xeon Phi, Ivy Bridge and Bulldozer, CAS and fetch-and-add had comparable latency as single instructions, and atomics allowed no instruction-level parallelism. Inside a concurrent counter, stack or queue, CAS cost more, because its retry loop wasted work.'
    },
    {
        setup: 'A teammate says Go code shares memory through channels, so Go races on shared memory are rare.',
        question: 'What share of 90 Go bugs used shared memory?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'About three quarters',
        e: 'About a third',
        mmr: 400,
        tags: ['Async & Message Passing', 'Go Races'],
        explanation: 'In 90 bugs from three open-source Go applications, 72 percent used shared memory. A race detector at one company with 46 million lines of Go found more than 2,000 races in six months. Go programs stay prone to data races on shared memory.'
    },
    {
        setup: 'You compare two static tools for Go channel blocking bugs on 24 benchmark kernels of real channel bugs.',
        question: 'How many of the 24 did the better tool find?',
        a: 'All 24',
        b: 'None of them',
        c: 'Half of them',
        e: 'Twenty of them',
        mmr: 400,
        tags: ['Async & Message Passing', 'Channel Tools'],
        explanation: 'On 24 benchmark kernels of real channel bugs, a newer tool found 12 and GCatch found 10. GCatch had found 149 unknown blocking bugs in 21 Go applications, and the newer tool found 104 that GCatch missed. Each tool catches only part of the channel bugs.'
    },
    {
        setup: 'In a think-aloud study, novice Kotlin programmers worked on code that launches coroutines, lightweight tasks on shared threads.',
        question: 'What kind of misconception did those programmers show?',
        a: 'Syntax confusion',
        b: 'Type errors',
        c: 'Sequential thinking',
        e: 'Build failures',
        mmr: 400,
        tags: ['Async & Message Passing', 'Kotlin Coroutines'],
        explanation: 'In a think-aloud study, novice Kotlin programmers showed misconceptions about sequential thinking, launching coroutines, synchronization and thread safety. A study of 55 coroutine bugs from 7 repositories found patterns beyond data races and deadlocks. The think-aloud evidence comes from a thesis.'
    },
    {
        setup: 'A thread-aware fuzzer tracks the interleavings it tries. Researchers compared it with general coverage-guided fuzzers on Linux.',
        question: 'How much faster did it reach known kernel bugs?',
        a: 'No faster',
        b: 'Ten percent slower',
        c: 'About four times',
        e: 'A thousand times',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Interleaving Fuzzers'],
        explanation: 'General coverage-guided fuzzers miss bugs that depend on interleavings. SegFuzz found 21 new Linux kernel concurrency bugs and reached known bugs 4.1 times faster. MUZZ found new concurrency vulnerabilities where AFL found fewer, a preprint. The tool authors measured these results, mostly on C and kernel code.'
    },
    {
        setup: 'Castor, a record and replay system, ran in production in a commercial Go memcached service.',
        question: 'What did Castor fail to replay deterministically?',
        a: 'Any incoming request',
        b: 'Recorded network input',
        c: 'Some data races',
        e: 'System calls',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Record and Replay'],
        explanation: 'Castor ran in production in a commercial Go memcached service, but it did not replay every data race deterministically, which its authors found unimportant in practice. iReplayer averaged 3 percent overhead on C and C++ programs. Older record and replay systems cost more than 10x. These are the tool authors\' own benchmarks.'
    },
    {
        setup: 'Your profiler flags fifty false sharing instances, threads writing separate variables on one cache line, in a tuned service.',
        question: 'What do you do before you fix them all?',
        a: 'Fix every instance',
        b: 'Pad every struct',
        c: 'Predict each impact',
        e: 'Ignore the profiler',
        mmr: 400,
        tags: ['Performance & Scaling', 'False Sharing'],
        explanation: 'Many false sharing instances are not worth fixing, because the fix often yields a trivial improvement. That is why researchers built tools that predict the impact of each instance. Mature, tuned programs rarely show it, while benchmark programs gained up to an order of magnitude.'
    },
    {
        setup: 'A teammate blames context switches for the slowdown when threads outnumber cores.',
        question: 'Where did a study find the drastic slowdowns came from?',
        a: 'The switch itself',
        b: 'Disk swapping',
        c: 'Sleep and wakeup',
        e: 'Timer interrupts',
        mmr: 400,
        tags: ['Performance & Scaling', 'Oversubscription'],
        explanation: 'One study measured the direct cost of a context switch at about 1 to 2 microseconds on modern processors. The drastic slowdowns under oversubscription came from the kernel sleep and wakeup path and from busy-waiting. Its fixes gave up to 77 percent for blocking applications and 19x for busy-waiting ones.'
    },
    {
        setup: 'An LLM pipeline on 16 nodes passes work between services through queues. You add bounded queues with flow control.',
        question: 'What happened to P99 latency in that pipeline?',
        a: 'Rose very sharply',
        b: 'Stayed about flat',
        c: 'Fell over half',
        e: 'Doubled at once',
        mmr: 400,
        tags: ['Performance & Scaling', 'Backpressure'],
        explanation: 'In an LLM pipeline on 16 nodes, bounded queues cut P99 latency by 57 percent. In an edge orchestrator, backpressure cut the backlog by 73 percent. When a producer outruns its consumer and nothing pushes back, the queue grows until latency climbs and the system fails. These measurements are across processes, not inside one program.'
    },
];
exports.default = principalSystemsEngineerQuestions;
