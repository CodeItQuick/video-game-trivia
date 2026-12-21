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
    },
    {
        setup: 'A teammate says the global interpreter lock makes threaded Python code safe without locks.',
        question: 'What did a race detector find in the CPython test suite?',
        a: 'No races at all',
        b: 'Only false alarms',
        c: 'Long-hidden data races',
        e: 'Only deadlocks',
        mmr: 200,
        tags: ['Races & Atomicity', 'Python GIL'],
        explanation: 'A dynamic detector found 29 races in the CPython 3.10 standard library test suite, and two had stayed hidden for over ten years. A static analysis, a preprint, found 34 bugs that occur in conventional GIL builds. Removing the GIL makes such races more likely to show.'
    },
    {
        setup: 'A detector at Microsoft watched test runs for concurrent calls into thread-unsafe library methods, such as .NET Dictionary.',
        question: 'How many thread-safety violations did it find?',
        a: 'None at all',
        b: 'A handful',
        c: 'Over a thousand',
        e: 'About a hundred',
        mmr: 200,
        tags: ['Races & Atomicity', 'Thread-Unsafe Calls'],
        explanation: 'A detector at Microsoft found more than 1,000 thread-safety violations across thousands of projects, mostly within one test run. The cause was concurrent calls into library methods that are not thread-safe, such as .NET Dictionary and List.'
    },
    {
        setup: 'In a 2008 study of 105 real bugs, one thread often used a field before another thread set it.',
        question: 'What share of non-deadlock bugs broke an intended order?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a third',
        e: 'About a tenth',
        mmr: 200,
        tags: ['Races & Atomicity', 'Order Violations'],
        explanation: 'In 105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, about one third of the non-deadlock bugs were order violations. Locks and transactional memory do not express an intended order easily, so a lock is not the natural fix. The study is from 2008.'
    },
    {
        setup: 'Single-variable race detectors check accesses to one shared variable at a time.',
        question: 'What share of 105 real non-deadlock bugs spanned several variables?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a third',
        e: 'About a tenth',
        mmr: 200,
        tags: ['Races & Atomicity', 'Multi-Variable Bugs'],
        explanation: 'In 105 randomly selected bugs from MySQL, Apache, Mozilla and OpenOffice, about one third of the non-deadlock concurrency bugs involved more than one variable. Detectors that check one variable at a time do not address them. The study is from 2008.'
    },
    {
        setup: 'A Java teammate swaps every synchronized block for ReentrantReadWriteLock, expecting faster collection code.',
        question: 'How did ReentrantReadWriteLock compare in ArrayList benchmarks?',
        a: 'Fastest of three',
        b: 'Equal to both',
        c: 'Often the slowest',
        e: 'Faster for writes',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Java Locks'],
        explanation: 'In collection benchmarks with 10 to 100 threads, synchronized won some read and write mixes and ReentrantLock won others. ReentrantReadWriteLock took more time than both in most ArrayList cases. These are microbenchmarks and SPECjbb2005, not production services.'
    },
    {
        setup: 'Compare-and-swap, or CAS, and fetch-and-add are atomic instructions. As single instructions they cost about the same.',
        question: 'Why does CAS cost more inside a concurrent counter?',
        a: 'It locks the bus',
        b: 'It skips the cache',
        c: 'Its retries waste work',
        e: 'It needs a syscall',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'CAS Cost'],
        explanation: 'Instruction-level benchmarks on four processor families gave CAS and fetch-and-add comparable latency. Inside a counter, stack or queue, CAS cost more, because a failed CAS repeats its loop and wastes the work. Models on 72-core and 14-core Xeons showed the same effect.'
    },
    {
        setup: 'A kernel table is mostly read and rarely written. Read-copy-update, or RCU, lets its readers skip locks.',
        question: 'What gain did RCU give over locking there?',
        a: 'A slowdown',
        b: 'No change',
        c: 'Up to tenfold',
        e: 'About 1 percent',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'RCU Performance'],
        explanation: 'In one dissertation by the inventor of RCU, read-mostly kernel workloads ran from tens of percent to an order of magnitude faster than with traditional locking. The code was not much more complex. Writers pay substantial overhead, so the gain does not cover write-heavy work.'
    },
    {
        setup: 'A linter flags redundant await and await inside loops across 20 popular JavaScript repositories.',
        question: 'What did refactoring those async anti-patterns do?',
        a: 'Usually broke code',
        b: 'Always ran slower',
        c: 'Sometimes ran faster',
        e: 'Never changed speed',
        mmr: 200,
        tags: ['Async & Message Passing', 'Async Anti-Patterns'],
        explanation: 'A study found 2,600 static instances of eight async anti-patterns in 20 popular JavaScript repositories, such as redundant await and await inside loops. Most examined instances were refactorable. In a few cases the refactoring reduced execution time.'
    },
    {
        setup: 'A company runs 2,100 Go services, about 46 million lines, and turns on a race detector in testing.',
        question: 'How many Go data races did it find in six months?',
        a: 'None at all',
        b: 'About twenty',
        c: 'Over two thousand',
        e: 'About two hundred',
        mmr: 200,
        tags: ['Async & Message Passing', 'Go Data Races'],
        explanation: 'At one company with 46 million lines of Go in 2,100 services, a race detector found more than 2,000 data races in six months. In three open-source Go applications, 72 percent of 90 bugs used shared memory. Go programs still share memory, and they still race.'
    },
    {
        setup: 'A goroutine leaks when it blocks forever on a channel operation that no other goroutine completes.',
        question: 'How many leaks did one industrial Go monorepo hold?',
        a: 'None found',
        b: 'About five',
        c: 'Over 800',
        e: 'About fifty',
        mmr: 200,
        tags: ['Async & Message Passing', 'Goroutine Leaks'],
        explanation: 'A tool found 857 goroutine leaks in one industrial Go monorepo of about 75 million lines. A leaked goroutine keeps its memory while it stays blocked. Fixing the leaks recovered memory and speed in some services.'
    },
    {
        setup: 'A Kotlin team assumes that coroutines only bring the usual data races and deadlocks of threads.',
        question: 'What did a study of 55 coroutine bugs find?',
        a: 'Only data races',
        b: 'Only deadlocks',
        c: 'New bug patterns',
        e: 'No real bugs',
        mmr: 200,
        tags: ['Async & Message Passing', 'Kotlin Coroutines'],
        explanation: 'A study of 55 concurrency bugs in seven repositories that use Kotlin coroutines, including IntelliJ IDEA and Ktor, found bug patterns beyond data races and deadlocks. They came from misconceptions about coroutine semantics. A thesis found the same misconceptions in novice Kotlin programmers.'
    },
    {
        setup: 'You compare three tools on 53 known Java concurrency bugs: controlled testing, chaos scheduling and a model checker.',
        question: 'How did controlled testing compare with the other two?',
        a: 'Found far fewer',
        b: 'Found the same',
        c: 'Found the most',
        e: 'Found none',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Controlled Testing'],
        explanation: 'On two Java benchmark suites, a controlled concurrency testing platform found 87 percent of 53 known bugs, against 49 to 51 percent for chaos scheduling and a model checker. It also found 18 new bugs in Kafka, Lucene and Guava.'
    },
    {
        setup: 'A naive random scheduler picks the next thread at random, with no search strategy.',
        question: 'How did it do on 49 benchmark concurrency bugs?',
        a: 'Found almost none',
        b: 'Found only one',
        c: 'Found most of them',
        e: 'Crashed the programs',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Random Scheduling'],
        explanation: 'On 49 benchmark programs, even a naive controlled random scheduler found most of the concurrency bugs, close to the schedule-bounding techniques. A probabilistic technique with depth three found the most.'
    },
    {
        setup: 'Some Kafka, Lucene and Guava tests failed now and then, and reruns passed. Developers called them flaky.',
        question: 'What did controlled scheduling reveal behind those tests?',
        a: 'No real bugs',
        b: 'Only bad tests',
        c: 'Real concurrency bugs',
        e: 'Hardware faults',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Flaky Failures'],
        explanation: 'In Kafka, Lucene and Guava, a controlled scheduling platform found 18 bugs that made 371 existing tests fail under specific interleavings. Developers confirmed 16 and fixed 12. Some of those tests had failed before as flaky with no known root cause.'
    },
    {
        setup: 'OSS-Fuzz is the Google platform that fuzzes, or feeds random inputs to, open-source projects all day.',
        question: 'How many threads do its fuzzing drivers run?',
        a: 'One per core',
        b: 'Hundreds each',
        c: 'Just one',
        e: 'Two each',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Fuzzing Reach'],
        explanation: 'A preprint reports that the drivers on the Google OSS-Fuzz platform all run single-threaded. Only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords, which is a rough floor. Mainstream fuzzing barely exercises concurrency.'
    },
    {
        setup: 'Record and replay logs a multithreaded run so that you can rerun the exact same interleaving later.',
        question: 'What overhead can modern record and replay reach?',
        a: 'Over tenfold',
        b: 'About double',
        c: 'About 3 percent',
        e: 'About 50 percent',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Record and Replay'],
        explanation: 'iReplayer averaged 3 percent overhead on C and C++ programs, low enough to stay on in production. Older record and replay systems cost more than 10x. Castor ran in production in a commercial Go memcached, though it did not replay every data race. These are the tool authors\' own benchmarks.'
    },
    {
        setup: 'Researchers ran 18 benchmark applications on a 48-thread machine and looked for what stopped them from scaling.',
        question: 'How many could not scale because of locks?',
        a: 'None of them',
        b: 'All eighteen',
        c: 'Eight of them',
        e: 'Just one',
        mmr: 200,
        tags: ['Performance & Scaling', 'Lock Scalability'],
        explanation: 'On a 48-thread AMD Opteron machine, 8 of 18 benchmark applications could not scale because of locks. A faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB. On a 128-thread SPARC machine only three applications benefited.'
    },
    {
        setup: 'A teammate says synchronization bugs are always correctness bugs, like races and deadlocks.',
        question: 'What did fixing detected over-synchronization issues give?',
        a: 'No change',
        b: 'Slower code',
        c: 'Real speedups',
        e: 'More deadlocks',
        mmr: 200,
        tags: ['Performance & Scaling', 'Over-Synchronization'],
        explanation: 'Performance issues caused more than 22 percent of synchronization fixes in server programs. A tool that found such issues in widely used applications led to fixes with speedups from 2.5 to 42 percent. Over-synchronization is a performance bug, not only a correctness one.'
    },
];
exports.default = concurrentDeveloperQuestions;
