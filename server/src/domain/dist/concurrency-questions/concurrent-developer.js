"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const concurrentDeveloperQuestions = [
    {
        setup: 'Linux kernel code checks a value, then uses it, and the value can change in between.',
        question: 'What most often caused such time-of-check bugs in kernels?',
        a: 'Integer overflow',
        b: 'Missing permission checks',
        c: 'Kernel races',
        e: 'Compiler optimizations',
        mmr: 200,
        tags: ['Races & Atomicity', 'TOCTOU'],
        explanation: 'A study of Linux kernel patches found that kernel races were the most common root cause of ' +
            'time-of-check to time-of-use bugs. A static tool built on that finding found 351 real bugs in Linux and ' +
            'FreeBSD. Each bug is an atomicity violation on a check followed by a use.'
    },
    {
        setup: 'A read-mostly cache on a 256-thread machine uses a reader-writer lock, where readers share access.',
        question: 'What happens when many readers acquire it at once?',
        a: 'Throughput scales linearly',
        b: 'Readers deadlock',
        c: 'Throughput stops scaling',
        e: 'Writers speed up',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Reader-Writer Locks'],
        explanation: 'Three groups of lock designers measured that reader-writer locks with a shared reader count ' +
            'stop scaling when many readers acquire them at once. Every reader writes to the same counter, so its ' +
            'cache line moves between cores. The scalable designs use more memory per lock.'
    },
    {
        setup: 'Your deadlock detector models only lock acquisition order, in a Java program that also waits on condition variables.',
        question: 'Which deadlocks will this detector miss?',
        a: 'Lock-order cycles',
        b: 'None at all',
        c: 'Condition variable waits',
        e: 'Only rare ones',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Condition Variables'],
        explanation: 'A dynamic analysis that modelled wait, notify and lock operations found 13 known and four new ' +
            'deadlocks in 12 Java programs. The authors describe condition variable deadlocks as no less widespread ' +
            'than lock-only ones. A detector that sees only locks cannot see them.'
    },
    {
        setup: 'A Rust crate uses atomics and picks a memory ordering, the rule for what other threads see, for each one.',
        question: 'What did a study of 2,883 Rust atomic uses find?',
        a: 'No misuse',
        b: 'Only style issues',
        c: 'Bugs and slowdowns',
        e: 'Compiler-caught errors',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Memory Ordering'],
        explanation: 'In 2,883 uses of atomics in real Rust applications, a study found 15 thread bugs and 150 ' +
            'performance issues from the choice of memory ordering. The misuse appears in safe Rust too. A wrong ' +
            'ordering costs correctness in one place and speed in another.'
    },
    {
        setup: 'Between two services, a producer outruns its consumer, and the queue between them has no bound.',
        question: 'What happens as that backlog keeps growing?',
        a: 'It corrects itself',
        b: 'Throughput keeps rising',
        c: 'Latency, then crashes',
        e: 'Nothing changes',
        mmr: 200,
        tags: ['Performance & Scaling', 'Backpressure'],
        explanation: 'Across processes, measurements on an edge orchestrator, an MQTT broker and an LLM pipeline found ' +
            'the same pattern. With no backpressure, the queue grows until latency climbs and the system crashes or ' +
            'drops messages. Bounded queues with flow control kept the systems stable and cut tail latency.'
    },
    {
        setup: 'Your C++ lock-free list unlinks a node while another thread can still be reading it.',
        question: 'What goes wrong if you free that node at once?',
        a: 'A memory leak',
        b: 'A deadlock',
        c: 'A use-after-free',
        e: 'Nothing at all',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Memory Reclamation'],
        explanation: 'Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code. ' +
            'Freeing a removed node at once lets a slower reader touch freed memory. Epoch schemes avoid that, but ' +
            'their unfreed memory grows when one thread stalls.'
    },
    {
        setup: 'A study read the async methods of 1,378 C# apps, looking for calls that nobody awaits.',
        question: 'In how many of the apps did such calls appear?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About three quarters',
        e: 'About a third',
        mmr: 200,
        tags: ['Async & Message Passing', 'Async Misuse'],
        explanation: 'In 1,378 C# apps, fire-and-forget async calls appeared in 19 percent of async methods and in 76 ' +
            'percent of the apps. The same study found needless async methods and captured contexts that can ' +
            'deadlock. Async and await make concurrency easy to write and easy to misuse.'
    },
    {
        setup: 'A deadlock analysis tool reports 1,275 potential deadlocks in 4.5 million lines of Java.',
        question: 'About how many of those reports were real deadlocks?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a ninth',
        e: 'About two thirds',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Deadlock Reports'],
        explanation: 'Of 1,275 deadlock candidates in 4.5 million lines of Java, 146 were real deadlocks. Other static ' +
            'and dynamic analyzers also produce many false positives. Each report needs confirmation, for example by ' +
            'replay, before a developer acts on it.'
    },
    {
        setup: 'Two threads update separate counters that happen to share one cache line.',
        question: 'How large a slowdown can that sharing cause?',
        a: 'None at all',
        b: 'A few percent',
        c: 'Up to tenfold',
        e: 'Exactly double',
        mmr: 200,
        tags: ['Performance & Scaling', 'False Sharing'],
        explanation: 'This is false sharing. Each write takes the cache line away from the other core, although the ' +
            'data is separate. In benchmark and research programs it degraded performance by up to an order of ' +
            'magnitude, and removing it gave speedups of 12 to 16 times.'
    },
    {
        setup: 'You fix a concurrency bug in an operating system kernel, and the tests pass.',
        question: 'How often were such concurrency fixes incorrect?',
        a: 'About one in fifty',
        b: 'About one in twenty',
        c: 'About two in five',
        e: 'About one in ten',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Fix Quality'],
        explanation: 'In Linux, OpenSolaris, FreeBSD and a commercial operating system, 39 percent of concurrency bug ' +
            'fixes were incorrect, the worst rate of the common bug types. Studies of open-source bug databases also ' +
            'found fixes that needed several attempts or added a new concurrency bug.'
    }
];
exports.default = concurrentDeveloperQuestions;
