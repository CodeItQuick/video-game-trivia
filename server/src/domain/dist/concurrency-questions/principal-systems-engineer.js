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
        format: 'standard',
        setup: 'Your team plans to replace its locks with transactional memory. Each critical section, with or without a lock today, becomes one transaction. After a conflict, a transaction is undone and repeated. A teammate expects this change to fix all four known bugs. A study of three programs judged that it would not have fixed 29 percent of their concurrency bugs.',
        question: 'Which bug most likely requires a different fix?',
        a: 'Two threads take the same two locks in opposite orders, and both stop',
        b: 'Two threads add to one counter together, and one update is lost',
        c: 'A thread waits for a network reply under a lock that the reply handler needs',
        e: 'A thread changes two related fields, and another reads between the changes',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Transactional Memory'],
        explanation: 'A transaction can undo a change in memory, but it cannot take back a message on the network. The reply handler also cannot finish its part while the first transaction waits for it. So this deadlock needs a new design, such as a network call outside the critical section. The study judged that transactional memory would not have fixed 29 percent of the bugs. Long critical sections and deadlocks with condition variables and I/O were the main cases. The deadlock from two lock orders is tempting, but transactions remove the locks and their order. The bugs came from only three programs, so the share in your code can differ. The match with these four bugs is our conclusion. Sort your known bugs by cause before you pay for such a change.',
        intent: {
            learningObjective: 'Recognize a concurrency bug that transactional memory does not fix, because its critical section does I/O.',
            assessmentType: 'conceptual-understanding',
            intendedAudience: 'a principal systems engineer',
            requiredKnowledge: ['what a critical section is', 'a network message cannot be undone'],
            essentialContext: ['a transaction is undone and repeated after a conflict', 'the change replaces the locks', 'one of the bugs has a network call inside the critical section'],
            misconceptionTested: 'transactional memory fixes each concurrency bug that involves locks',
            evidenceClaimIds: ['concurrency-24'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'Transactional memory does not help with deadlocks.',
                    whyPlausible: 'The study does name some deadlocks among the bugs that stayed.',
                    whyIncorrect: 'This deadlock comes only from the order of two locks. Transactions replace the locks, and a conflict makes one transaction repeat.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A lost update needs an atomic counter, and a transaction does not prevent it.',
                    whyPlausible: 'An atomic counter is the usual fix for this bug.',
                    whyIncorrect: 'Two transactions that change one counter conflict, so one repeats and no update is lost.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A transaction protects one variable, and not two related ones.',
                    whyPlausible: 'Atomic operations of a processor often do cover one variable only.',
                    whyIncorrect: 'A transaction makes all its changes visible together, so no thread reads between them.',
                    isInvented: true,
                },
            ],
        },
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
    {
        setup: 'A study found 282 check-then-act misuses of thread-safe collections in 28 open-source Java projects.',
        question: 'How many of those did developers confirm as bugs?',
        a: 'About two hundred',
        b: 'About five',
        c: 'About sixty',
        e: 'All 282',
        mmr: 400,
        tags: ['Races & Atomicity', 'Check Then Act'],
        explanation: 'In 28 open-source Java projects, researchers found 282 buggy check-then-act uses of thread-safe collections, and developers confirmed 60. A thread-safe collection does not make a composed check and act atomic.'
    },
    {
        setup: 'At Microsoft, a detector found over 1,000 thread-safety violations in thousands of projects. The Coyote team restated the finding.',
        question: 'Which .NET types did that team name?',
        a: 'Immutable array types',
        b: 'Concurrent queue types',
        c: 'Dictionary and List',
        e: 'Concurrent dictionary types',
        mmr: 400,
        tags: ['Races & Atomicity', 'Unsafe Libraries'],
        explanation: 'Calling thread-unsafe library methods from concurrent code is a common defect. One detector found more than 1,000 thread-safety violations across thousands of projects at Microsoft, mostly within one test run. The Coyote team restated how common such errors are on the .NET Dictionary and List.'
    },
    {
        setup: 'CPython is moving toward builds without the global interpreter lock, the GIL. A teammate says the GIL made locks unneeded.',
        question: 'What does removing the GIL do to hidden races?',
        a: 'Removes them all',
        b: 'Changes nothing here',
        c: 'Shows them more',
        e: 'None exist anyway',
        mmr: 400,
        tags: ['Races & Atomicity', 'Python GIL'],
        explanation: 'A dynamic detector found 29 races in the CPython 3.10 standard library test suite, and two had hidden for over 10 years. The GIL does not make Python code thread-safe. Removing the GIL makes such races much more likely to show.'
    },
    {
        setup: 'One company ran static deadlock detection on Android Java apps for two years.',
        question: 'At which point in the workflow did it run?',
        a: 'After each release',
        b: 'Only in nightlies',
        c: 'At code review',
        e: 'Only in production',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Static Deadlock Detection'],
        explanation: 'At one company, static deadlock detection ran at code review on Android Java applications for two years. Developers fixed about 54 percent of its reports. Static deadlock detection at code review is practical at industrial scale.'
    },
    {
        setup: 'Undergraduates wrote programs with coarse locks, fine-grained locks and transactions.',
        question: 'How did they rate transactions against coarse locks?',
        a: 'Far easier',
        b: 'About equal',
        c: 'Harder to use',
        e: 'Easiest of all',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Transactions'],
        explanation: 'In a study of 237 undergraduates, more than 70 percent made errors with fine-grained locks, and less than 10 percent with transactions. Yet the students rated transactions harder to use than coarse locks. Fewer errors did not feel easier.'
    },
    {
        setup: 'A dynamic analysis modeled wait, notify and lock operations in 12 real Java programs. It found condition-variable deadlocks.',
        question: 'How common were they against lock-only deadlocks?',
        a: 'Far rarer',
        b: 'Only theoretical',
        c: 'Just as common',
        e: 'Only in tests',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Condition Variables'],
        explanation: 'A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real Java programs. The authors describe condition-variable deadlocks as no less widespread than lock-only ones. A detector that models only locks misses them.'
    },
    {
        setup: 'Your team writes lock-free code for IBM Power servers and reads the vendor memory model documents.',
        question: 'What did researchers find those Power documents to be?',
        a: 'Formal and exact',
        b: 'Machine-checked',
        c: 'Ambiguous prose',
        e: 'Executable models',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Hardware Models'],
        explanation: 'Vendor memory model documents for x86 and Power are ambiguous prose. For x86, a formal model built from the Intel and AMD specifications of the time was unsound against real hardware, and x86-TSO replaced it. The finding is about architecture specifications, not application code.'
    },
    {
        setup: 'RCU gave large gains over traditional locking on read-mostly kernel workloads.',
        question: 'Which side pays substantial overhead under RCU?',
        a: 'Readers',
        b: 'Nobody',
        c: 'Writers',
        e: 'The scheduler',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'RCU Cost'],
        explanation: 'For read-mostly kernel workloads, RCU gave gains from tens of percent to an order of magnitude over traditional locking, with little increase in code complexity. Writers pay substantial overhead, so the result does not cover write-heavy workloads. The evidence is one dissertation by the inventor of RCU.'
    },
    {
        setup: 'A simple Java data structure added light back-off around compare-and-swap. A highly optimized one used raw compare-and-swap.',
        question: 'Under contention, which one sometimes won?',
        a: 'The optimized one',
        b: 'Always a tie',
        c: 'The simple one',
        e: 'Neither finished',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'CAS Contention'],
        explanation: 'Compare-and-swap degrades on a contended hot spot, because failed attempts congest the interconnect. A light software back-off layer greatly improved throughput under medium and high contention, with small overhead under low contention. In some cases a simple structure with contention management beat a highly optimized one that used raw CAS.'
    },
    {
        setup: 'A PhD thesis ran static analysis on 100 popular npm packages for missing promise rejection handlers.',
        question: 'In how many projects were undocumented missing handlers?',
        a: 'None of them',
        b: 'Seventy of them',
        c: 'Seven of them',
        e: 'All of them',
        mmr: 400,
        tags: ['Async & Message Passing', 'Promises'],
        explanation: 'A static analysis of 100 popular npm packages found 15 undocumented missing rejection handlers in 7 projects. A dynamic analysis of 12 Node.js applications found missing reject reactions that silently ignore raised exceptions. The npm result is from a PhD thesis.'
    },
    {
        setup: 'A teammate says Go channels prevent blocking bugs, because messages replace shared memory and locks.',
        question: 'How many new channel bugs did two tools find?',
        a: 'None at all',
        b: 'About five each',
        c: 'Over 140 each',
        e: 'About one each',
        mmr: 400,
        tags: ['Async & Message Passing', 'Go Channels'],
        explanation: 'Two tools found 149 and 184 new channel bugs in Go programs. In 171 bugs from Docker, Kubernetes, gRPC and three more systems, more than half were specific to Go, and channel misuse caused many blocking bugs. Message passing does not remove concurrency bugs.'
    },
    {
        setup: 'A scan of 20 popular JavaScript repositories found 2,600 instances of 8 async anti-patterns, such as await inside loops.',
        question: 'How many examined instances could be refactored away?',
        a: 'None of them',
        b: 'Very few',
        c: 'Most of them',
        e: 'Exactly half',
        mmr: 400,
        tags: ['Async & Message Passing', 'Async Anti-Patterns'],
        explanation: 'In 20 popular repositories, researchers found 2.6K static instances of 8 promise and async/await anti-patterns, such as redundant await and await inside loops. Most examined instances could be refactored away, and in a few cases the refactoring reduced execution time. One study.'
    },
    {
        setup: 'PCT is a depth-bounded random scheduler. It was tested on message-passing systems such as Zookeeper and Cassandra.',
        question: 'How did it compare with naive random exploration?',
        a: 'Found fewer bugs',
        b: 'Found the same',
        c: 'Found bugs it missed',
        e: 'Found no bugs',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Random Scheduling'],
        explanation: 'On Zookeeper, Cassandra and P# benchmarks, which are distributed message-passing programs, depth-bounded random schedulers such as PCT found bugs that naive random exploration missed. Their measured hit rate exceeded the guaranteed lower bound, partly because some benchmarks had more than one bug.'
    },
    {
        setup: 'Some concurrent C and C++ libraries are linearizable under sequential consistency. A bounded model checker ran them under weak memory.',
        question: 'What happened to those known-linearizable structures?',
        a: 'All passed',
        b: 'Ran faster',
        c: 'Some failed',
        e: 'Never terminated',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Linearizability'],
        explanation: 'Bounded model checking of C and C++ concurrent libraries found that data structures known to be linearizable under sequential consistency failed under weak memory. The minimal counterexamples needed only 4 to 7 calls. It also found an unknown bug in libcds. One tool, one study.'
    },
    {
        setup: 'A tool checks C and C++ compilers for concurrency bugs with litmus tests, tiny concurrent test programs.',
        question: 'How many threads do such tests usually need?',
        a: 'Several hundred',
        b: 'A few dozen',
        c: 'About two',
        e: 'Exactly one',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Litmus Tests'],
        explanation: 'Small litmus tests of about two threads are enough to expose concurrency bugs in compilers. On hardware, such a bug can show only once in thousands of runs. The small-scope idea is the authors\' working hypothesis, backed by a decade of litmus-test results. The tool is deployed in industry regression testing.'
    },
    {
        setup: 'A profiler reports false sharing in a mature, tuned program. False sharing is threads writing different variables on one cache line.',
        question: 'Why does such a program rarely show large gains?',
        a: 'Caches got bigger',
        b: 'Compilers remove it',
        c: 'It pads its data',
        e: 'Threads never share',
        mmr: 400,
        tags: ['Performance & Scaling', 'False Sharing'],
        explanation: 'False sharing can degrade multithreaded performance by up to an order of magnitude, and removing it gave 12x to 16x speedups in affected benchmark and research programs. Mature programs often pad their data against it already, so a tuned program rarely shows such a gain.'
    },
    {
        setup: 'Over 20 OpenMP applications on five platforms, researchers compared tuned thread counts with the maximum thread count.',
        question: 'How did the tuned counts compare?',
        a: 'Slower than maximum threads',
        b: 'Exactly the same speed',
        c: 'Up to 16 percent faster',
        e: 'Ten times faster overall',
        mmr: 400,
        tags: ['Performance & Scaling', 'Thread Counts'],
        explanation: 'Over 20 OpenMP applications on five platforms, tuned thread counts beat maximum thread counts by up to 16.0 percent in geometric-mean runtime. A Python pool lost 40.2 percent of its peak throughput at 2,048 threads against an optimum of 32. Past an optimum, more threads give less work done.'
    },
    {
        setup: 'A parallel prime count is CPU-bound work. Researchers ran it on Java virtual threads and on platform threads.',
        question: 'How did virtual threads do on the prime count?',
        a: 'Far faster',
        b: 'Twice as fast',
        c: 'Slightly slower',
        e: 'Failed outright',
        mmr: 400,
        tags: ['Performance & Scaling', 'Virtual Threads'],
        explanation: 'Java virtual threads help blocking, I/O-bound thread-per-request work. For CPU-bound parallel work the evidence is mixed. One benchmark matched platform threads, and a parallel prime count ran slightly slower on virtual threads. These are small single benchmarks.'
    },
    {
        setup: 'Your team adopts RacerD, a static race detector built at Facebook for Java code.',
        question: 'What does RacerD favor over proving no race exists?',
        a: 'Exhaustive proofs',
        b: 'Full coverage',
        c: 'High-confidence reports',
        e: 'Runtime sampling',
        mmr: 400,
        tags: ['Races & Atomicity', 'Detector Design Tradeoff'],
        explanation: 'RacerD favors high-confidence reports over a proof that no race exists. In its first year at Facebook, developers fixed more than 2,500 issues it flagged before production. Static race detection is practical at industrial scale, but a clean RacerD run is not a proof of safety.'
    },
    {
        setup: 'At one company, a tool paired program analysis with a language model and patched 224 of 404 data races.',
        question: 'How many of those 224 patches did developers accept?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'Most of them',
        e: 'None of them',
        mmr: 400,
        tags: ['Races & Atomicity', 'Patch Acceptance Rate'],
        explanation: 'Over 18 months, 404 data races arrived in the codebase of one company. The tool produced patches for 224 of them, and developers accepted 193. That is about half of all the races, and most of the patches it wrote.'
    },
    {
        setup: 'A detector reported 640 JavaScript event races on 26 sites, and only 19 were harmful.',
        question: 'What decides the harmful share that such a study reports?',
        a: 'The browser vendor',
        b: 'The page size',
        c: 'The harm definition',
        e: 'The detector speed',
        mmr: 400,
        tags: ['Races & Atomicity', 'Defining Harm'],
        explanation: 'On 26 sites, 19 event races were harmful and 621 benign, where harmful means the race changes persistent browser or server state. Earlier browser tools also reported mostly harmless races. The definition of harm decides the ratio, so a raw race count overstates the harm.'
    },
    {
        setup: 'A deadlock tool replays each reported potential deadlock to check whether it is real.',
        question: 'What share of reports did replay classify automatically?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'About three quarters',
        e: 'Nearly none',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Replay Classification'],
        explanation: 'Existing dynamic deadlock analyses are imprecise, so their reports need confirmation. A replay approach classified 74 percent of the reports automatically. In 4.5 million lines of Java, only 146 of 1,275 deadlock candidates were real.'
    },
    {
        setup: 'A tool found 76 previously unknown interrupt-based deadlocks in the Linux kernel, and maintainers confirmed 53.',
        question: 'How many of those deadlocks did the maintainers fix?',
        a: 'Only two of them',
        b: 'About ten of them',
        c: 'Forty-six of them',
        e: 'All 76 of them',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Interrupt Deadlock Fixes'],
        explanation: 'The tool found 76 previously unknown interrupt-based deadlocks in the Linux kernel. Maintainers confirmed 53, fixed 46, and two received CVE IDs. Lock misuse in C systems code causes denial of service and memory corruption.'
    },
    {
        setup: 'Your team fixes a concurrency bug in an open-source project, and the first fix passes review.',
        question: 'What else can such a first concurrency fix bring?',
        a: 'Faster build times',
        b: 'Shorter log output',
        c: 'New concurrency bugs',
        e: 'Lower memory use',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Fixes That Add Bugs'],
        explanation: 'Concurrency fixes are wrong more often than other fixes. In open-source bug databases, a fix often needed several attempts or introduced a new concurrency bug. In four operating systems, 39 percent of concurrency fixes were incorrect.'
    },
    {
        setup: 'Read-copy-update, or RCU, spread from a specialized technique to most Linux subsystems within eighteen years.',
        question: 'Who wrote the sources that document that spread?',
        a: 'Independent surveyors',
        b: 'Linux distributors',
        c: 'RCU\'s inventors',
        e: 'Hardware vendors',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'RCU Spread Sources'],
        explanation: 'RCU entered Linux in 2002, and widespread use was already documented in Linux 2.6. Eighteen years later it was in most subsystems of the kernel. The inventors of RCU wrote the sources, and the claim covers kernel code only.'
    },
    {
        setup: 'A stateless model checker reproduced reported Linux RCU bugs within seconds.',
        question: 'What else did the checker find about production failures?',
        a: 'No new insight',
        b: 'Only test bugs',
        c: 'Their real cause',
        e: 'Only false alarms',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Production Root Cause'],
        explanation: 'Researchers modeled Tree RCU under sequential consistency and weak memory. The checker reproduced reported safety and liveness bugs within seconds, and found the real cause of some failures seen in production. Those bugs had survived the RCU torture test suite. The study covers one subsystem.'
    },
    {
        setup: 'OpenJDK 9 HotSpot used one scheme to compile volatile accesses, and a bug report named a major problem in it.',
        question: 'What happened to that problem after the report?',
        a: 'Fixed at once',
        b: 'Proved harmless',
        c: 'It persisted',
        e: 'Never confirmed',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'HotSpot Volatile Scheme'],
        explanation: 'The OpenJDK 9 HotSpot scheme for volatile accesses had a major problem that persisted after a bug report. Gcc also introduced mistaken writes in its 2013 release. Mainstream compilers and runtimes miscompile concurrent code against their own memory model. Counts of such bugs are not given.'
    },
    {
        setup: 'The same async/await pseudocode printed different outputs in seven runtimes, such as C#, Swift and Trio.',
        question: 'What kind of evidence shows that difference?',
        a: 'A developer survey',
        b: 'A field outage',
        c: 'Constructed example programs',
        e: 'A bug database',
        mmr: 400,
        tags: ['Async & Message Passing', 'Constructed Order Evidence'],
        explanation: 'Researchers compared C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. No two agreed on all the design decisions that affect the order of execution, and the same pseudocode printed different outputs. The result is demonstrated by construction, not measured in developers.'
    },
    {
        setup: 'A static analyzer for Go blocking bugs on mutexes and wait groups ran on 8 benchmark programs.',
        question: 'How many of the known bugs there did it find?',
        a: 'None of them',
        b: 'About a third',
        c: 'All of them',
        e: 'Only one',
        mmr: 400,
        tags: ['Async & Message Passing', 'Benchmark Recall'],
        explanation: 'The analyzer found all the shared-memory blocking bugs in 8 benchmark programs. It also found 17 such bugs in 21 large real-world Go projects. Go programs block on mutexes and wait groups, not only on channels. This is one study.'
    },
    {
        setup: 'A 2015 study read 138 JavaScript programs and looked at call sites that accept a callback.',
        question: 'What share of those sites passed an anonymous function?',
        a: 'Under 5 percent',
        b: 'About 10 percent',
        c: 'Over 40 percent',
        e: 'Every single one',
        mmr: 400,
        tags: ['Async & Message Passing', 'Anonymous Callbacks'],
        explanation: 'In 138 JavaScript programs, over 43 percent of callback-accepting call sites passed an anonymous function. About every tenth function definition took a callback, and most callbacks were nested. The study dates from 2015, before async/await.'
    },
    {
        setup: 'Controlled scheduling found 18 bugs behind 371 failing tests in Kafka, Lucene and Guava. Developers confirmed 16.',
        question: 'How many of the 18 bugs did developers fix?',
        a: 'None of them',
        b: 'Only two',
        c: 'Twelve of them',
        e: 'All eighteen',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Confirmed and Fixed'],
        explanation: 'One platform found 18 bugs in Kafka, Lucene and Guava that made 371 existing tests fail under specific interleavings. Developers confirmed 16 and fixed 12. Some of those tests had shown up before as flaky failures with no known root cause. This is one tool and one study.'
    },
    {
        setup: 'Researchers matched concurrency keywords in 70,438 CVE records, and 202 matched. The source is a preprint.',
        question: 'What does that count of 202 represent?',
        a: 'An exact total',
        b: 'An upper bound',
        c: 'A rough floor',
        e: 'A sample mean',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Keyword Count Floor'],
        explanation: 'Only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords. A keyword match is not a classification, so the count is a rough floor. The drivers on Google\'s OSS-Fuzz platform all run single-threaded, so mainstream fuzzing barely exercises concurrency.'
    },
    {
        setup: 'Four concurrency tools, including TSan, ran on 1,500 bugs injected into 15 real C and C++ programs.',
        question: 'What limits that benchmark as evidence?',
        a: 'Too many tools',
        b: 'Only Java code',
        c: 'Synthetic injected bugs',
        e: 'No TSan run',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Synthetic Bug Benchmark'],
        explanation: 'The 1,500 bugs were injected and modeled on 122 real bugs, so they are synthetic. The tools missed most of them, and the abstract gives no single detection rate. A clean run of one tool says little about safety.'
    },
    {
        setup: 'A static analyzer found 50 new executor misuses, such as tasks that wait on other tasks, in open-source Java systems.',
        question: 'How many of those 50 did developers confirm?',
        a: 'None of them',
        b: 'Only two',
        c: 'About half',
        e: 'All fifty',
        mmr: 400,
        tags: ['Performance & Scaling', 'Executor Misuse Confirmed'],
        explanation: 'The analyzer found 50 new executor misuses in open-source Java systems, and developers confirmed 24. Tasks that block while they wait for other tasks in a bounded pool can deadlock the pool. Executor misuse is a defect class of its own.'
    },
    {
        setup: 'A faster lock helped lock-bound applications on a 48-thread AMD machine. Researchers repeated the test on a 128-thread SPARC machine.',
        question: 'How many applications benefited on the SPARC machine?',
        a: 'All eighteen',
        b: 'Eight of them',
        c: 'Only three',
        e: 'None of them',
        mmr: 400,
        tags: ['Performance & Scaling', 'Results Across Machines'],
        explanation: 'On a 48-thread AMD Opteron machine, 8 of 18 applications did not scale because of locks. A faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB. On a 128-thread SPARC machine, only three applications benefited.'
    },
    {
        setup: 'Your team cites a survey of 71 programmers on parallel performance problems as broad evidence.',
        question: 'How were those survey participants recruited?',
        a: 'A random census',
        b: 'Company payroll lists',
        c: 'Through LinkedIn',
        e: 'Conference attendees',
        mmr: 400,
        tags: ['Performance & Scaling', 'Survey Recruitment'],
        explanation: 'The 71 participants were mostly professional programmers, recruited on LinkedIn, and many had ten or more years of experience. They knew lock contention best and lock convoy least. A LinkedIn sample is not a random sample of developers.'
    },
    {
        setup: 'A teammate plans to fix an order violation, where one thread uses a value before another thread sets it, with transactional memory.',
        question: 'How easily does transactional memory express that intended order?',
        a: 'Very easily',
        b: 'Fully automatically',
        c: 'Not easily',
        e: 'Better than locks',
        mmr: 400,
        tags: ['Races & Atomicity', 'Order Violation Fixes'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about a third of the non-deadlock bugs were order violations. The study found that neither locks nor transactional memory express such an order easily.'
    },
    {
        setup: 'A detector found 1,085 initialization races on 100 websites. Researchers inspected 218 of them, and 111 caused uncaught exceptions.',
        question: 'What did at least 47 of the inspected races do?',
        a: 'Nothing visible',
        b: 'Sped up loading',
        c: 'Broke page functionality',
        e: 'Crashed the server',
        mmr: 400,
        tags: ['Races & Atomicity', 'Broken Page Functions'],
        explanation: 'Of 218 inspected initialization races on 100 websites, 111 led to uncaught exceptions and at least 47 broke functionality. Event races in real JavaScript web pages are common and cause visible harm.'
    },
    {
        setup: 'LR-Miner, a tool that mines Linux kernel code for races, found 200 harmful races. A CVE ID is a public vulnerability record.',
        question: 'How many of those 200 races received CVE IDs?',
        a: 'None of them',
        b: 'All of them',
        c: 'Ten of them',
        e: 'About 150',
        mmr: 400,
        tags: ['Races & Atomicity', 'Race CVE Counts'],
        explanation: 'LR-Miner found 200 harmful races in the Linux kernel, and 10 of them received CVE IDs. A preprint counted 101 race-condition CVEs in Linux from 2007 to 2017. Kernel races are a recurring source of exploitable vulnerabilities.'
    },
    {
        setup: 'Expert inspectors found code with many fine-grained locks harder to understand than transactional code.',
        question: 'What limits how far that inspection result reaches?',
        a: 'One tiny program',
        b: 'Industrial kernel code',
        c: 'Student search engines',
        e: 'An opinion poll',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Inspection Scope'],
        explanation: 'Experts inspected the search engines of six student teams. The lock teams used up to thousands of locks, and their code was harder to understand. The result comes from student projects, not from industrial code.'
    },
    {
        setup: 'Ada real-time experiments found priority inversion, a high-priority task waiting on a low-priority one, to be a principal obstacle.',
        question: 'What did inversion control do in those experiments?',
        a: 'Made no difference',
        b: 'Caused new deadlocks',
        c: 'Improved the results',
        e: 'Slowed every task',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Inversion Control'],
        explanation: 'In Ada real-time experiments, priority inversion was a principal obstacle, and inversion control improved the results. On Android phones, inversion also blocks the UI thread and drops frames, so it is not only a real-time problem.'
    },
    {
        setup: 'Your team checks C++11 atomics code with the usual C and C++ race detector.',
        question: 'What did that detector get wrong, per one study?',
        a: 'Its lock tracking',
        b: 'Its thread naming',
        c: 'Its model of atomics',
        e: 'Its report format',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Detector Atomics Model'],
        explanation: 'One study found that the usual C and C++ race detector did not model C++11 atomics correctly. Other work found memory ordering misuse in real Rust code. Code with atomics is hard to check with general tools.'
    },
    {
        setup: 'A variant of hazard pointers removed the publication and fence that each protected read needs.',
        question: 'What speedup did that give over the original hazard pointers?',
        a: 'No speedup measured',
        b: 'About 100x faster',
        c: '1.2x to 4x',
        e: 'A clear slowdown',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Publication Fence Cost'],
        explanation: 'Hazard pointers are slower than epochs because each protected read must publish a reservation and fence it. Removing that per-read publication gave 1.2x to 4x over the original hazard pointers.'
    },
    {
        setup: 'Researchers tested the 2013 release of gcc against the C11 memory model.',
        question: 'What kind of concurrency miscompilation did they find?',
        a: 'Removed every lock',
        b: 'Renamed atomic types',
        c: 'Introduced extra writes',
        e: 'Dropped all threads',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Write Introductions'],
        explanation: 'The latest gcc release of 2013 introduced writes that the C11 memory model does not allow. Such bugs show only when the compiled code runs beside other threads. The studies do not count how often such bugs occur.'
    },
    {
        setup: 'Two thirds of studied Node.js concurrency bugs were atomicity violations across callbacks.',
        question: 'What limits how far that Node.js share reaches?',
        a: 'One closed product',
        b: 'A single bug',
        c: '57 open-source bugs',
        e: 'Only browser code',
        mmr: 400,
        tags: ['Async & Message Passing', 'Node Study Scope'],
        explanation: 'The two-thirds share comes from 57 bugs in open-source Node.js applications. One thread runs every callback, and races still happen between callbacks. A sample of 57 bugs limits how precise the share is.'
    },
    {
        setup: 'C# async code captures a context, such as the UI thread, so that it can resume there after an await.',
        question: 'What can that captured context cause when misused?',
        a: 'A compile error',
        b: 'Faster resumes',
        c: 'A deadlock',
        e: 'A type error',
        mmr: 400,
        tags: ['Async & Message Passing', 'Captured Context Deadlock'],
        explanation: 'Captured contexts that can deadlock are one of the common misuses of async and await in C#. Fire-and-forget calls and needless async methods are others. Code that reads like synchronous code does not behave like it.'
    },
    {
        setup: 'Across 20 Android apps, a static detector found about 30 true event races per app, where a dynamic detector found 4.',
        question: 'How many false positives per app did the static detector report?',
        a: 'About 50',
        b: 'About 300',
        c: 'About 3.5',
        e: 'Exactly zero',
        mmr: 400,
        tags: ['Async & Message Passing', 'Static Detector Noise'],
        explanation: 'The static detector found 29.5 true races with 3.5 false positives per app, and the dynamic detector missed 25.5 races per app. A dynamic detector sees only the events that a run triggers. The tool authors ran the study.'
    },
    {
        setup: 'Researchers say that rerunning tests and stressing the system remain the usual industrial way to test concurrency.',
        question: 'Who made that statement about industrial practice?',
        a: 'A firm census',
        b: 'Industry regulators',
        c: 'Testing tool builders',
        e: 'Product customers',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Practice Statement Source'],
        explanation: 'Tool builders at a university and at Microsoft state that reruns and stress tests remain the usual practice. They name mature Java projects as the example. The statement is not a survey of industry.'
    },
    {
        setup: 'In a survey, 102 programmers described a recent bug, and the concurrency bugs took the longest to reproduce and locate.',
        question: 'How long did locating those concurrency bugs often take?',
        a: 'A few seconds',
        b: 'A few minutes',
        c: 'Several days',
        e: 'Several years',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Locating Time'],
        explanation: 'In a survey of 102 programmers, 8.8 percent of the recent bugs were concurrency bugs. They took the longest to reproduce and locate, often several days. Concurrency bugs are a minority with a high cost.'
    },
    {
        setup: 'One company turned on a dynamic race detector for its Go tests, and the tests ran about four times longer.',
        question: 'What share of surveyed engineers found the detector useful?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About half',
        e: 'About a tenth',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Detector Usefulness'],
        explanation: 'At one company, tests ran about four times longer with the race detector on, and 52 percent of surveyed engineers found it useful. Dynamic detectors slow a program by 2x to 20x, which keeps them in testing.'
    },
    {
        setup: 'NUMA-aware locks, which keep lock ownership on one socket, gave 1.2x to 1.6x on real applications.',
        question: 'Who produced those NUMA lock results?',
        a: 'Independent auditors',
        b: 'A user survey',
        c: 'The lock designers',
        e: 'Hardware vendors',
        mmr: 400,
        tags: ['Performance & Scaling', 'NUMA Lock Sources'],
        explanation: 'The NUMA-aware lock results come from the lock designers\' own evaluations. Linux variants gave 1.2x to 1.6x on real applications on 120 cores. No independent group repeated them in these sources.'
    },
    {
        setup: 'A large dynamic study ran about 2.6 million streams from GitHub Java projects and recorded how each one ran.',
        question: 'What share of the executed streams ran sequentially?',
        a: 'About 10 percent',
        b: 'About half',
        c: 'About 95 percent',
        e: 'About 70 percent',
        mmr: 400,
        tags: ['Performance & Scaling', 'Sequential Stream Share'],
        explanation: 'In a large dynamic study, 94.54 percent of 2,653,467 executed streams ran sequentially. A static study of 34 projects found about 1 percent of streams parallel. Java developers rarely use parallel streams.'
    },
    {
        setup: 'Researchers mined over 250,000 revisions of four open-source projects for changes to synchronization code.',
        question: 'Which synchronization problem did those revisions show?',
        a: 'Only missing locks',
        b: 'No problems at all',
        c: 'Too much synchronization',
        e: 'Only lock-order cycles',
        mmr: 400,
        tags: ['Performance & Scaling', 'Over-Synchronization History'],
        explanation: 'Over 250,000 revisions of four open-source projects showed over-synchronization problems, where code holds more synchronization than it needs. Performance issues also caused more than 22 percent of synchronization fixes in server programs. Synchronization causes performance bugs as well as correctness bugs.'
    },
    {
        setup: 'Researchers manually analyzed 1,024 alerts that a recent static race detector raised on thread-safe Java classes in top GitHub repositories.',
        question: 'What kind of source reports that Java false-positive share?',
        a: 'A vendor whitepaper',
        b: 'A meta-analysis',
        c: 'A preprint study',
        e: 'A user survey',
        mmr: 400,
        tags: ['Races & Atomicity', 'Static Race Alarm Source'],
        explanation: 'The Java share, 110 false positives in 1,024 manually analyzed alerts, comes from a preprint. A study of 306 races reported in the Linux and FreeBSD kernels found 19.9 percent false. Even recent static race detectors report a noticeable share of false alarms.'
    },
];
exports.default = principalSystemsEngineerQuestions;
