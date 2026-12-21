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
    }
];
exports.default = principalSystemsEngineerQuestions;
