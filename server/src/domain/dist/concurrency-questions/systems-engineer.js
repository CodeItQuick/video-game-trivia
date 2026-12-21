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
    }
];
exports.default = systemsEngineerQuestions;
