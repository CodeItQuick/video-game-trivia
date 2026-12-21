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
        setup: 'A read-mostly cache on a 256-thread machine uses a reader-writer lock with one shared reader count.',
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
    {
        setup: 'Researchers classified 351 concurrency bug reports from five open-source projects by type.',
        question: 'Which bug type was the least common?',
        a: 'Data races',
        b: 'Lock deadlocks',
        c: 'Thread livelocks',
        e: 'Atomicity violations',
        mmr: 200,
        tags: ['Races & Atomicity', 'Bug Types'],
        explanation: 'In 351 concurrency bug reports from five open-source projects, data races were the most common type, about half, and livelock was the least common. The counts come from bug reports, so they show what developers report.'
    },
    {
        setup: 'Your Java code calls containsKey, then put, on a thread-safe ConcurrentHashMap as two separate steps.',
        question: 'How many such buggy uses did 28 Java projects hold?',
        a: 'None at all',
        b: 'About five',
        c: 'About 280',
        e: 'Over 10,000',
        mmr: 200,
        tags: ['Races & Atomicity', 'Check Then Act'],
        explanation: 'Researchers found 282 buggy check-then-act uses of thread-safe collections in 28 open-source Java projects, and developers confirmed 60 of them. Each call is atomic, but the pair is not, so another thread can act between them. A thread-safe class does not make the calling code thread-safe.'
    },
    {
        setup: 'A detector found 1,085 initialization races on 100 websites, and researchers inspected 218 of them.',
        question: 'What did about half of the inspected races cause?',
        a: 'Nothing visible',
        b: 'Only slow loads',
        c: 'Uncaught exceptions',
        e: 'Server crashes',
        mmr: 200,
        tags: ['Races & Atomicity', 'Web Races'],
        explanation: 'On 100 websites, a detector found 1,085 initialization races. Of 218 that researchers inspected, 111 led to uncaught exceptions and at least 47 broke functionality. Event races are common in real web applications even though JavaScript runs one event at a time.'
    },
    {
        setup: 'You review the fixes for 105 real non-deadlock concurrency bugs in MySQL, Apache, Mozilla and OpenOffice.',
        question: 'What share were fixed without adding or changing locks?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'None of them',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Fixes'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about 73 percent of the non-deadlock bugs were not fixed by adding or changing locks. Developers chose other changes. A lock is one fix among several. The study is from 2008.'
    },
    {
        setup: 'Students in two university courses named the cause of a concurrency bug, but many failed to fix it.',
        question: 'What mistake did their lock fixes often make?',
        a: 'Too many threads',
        b: 'Locks held too long',
        c: 'Sections too short',
        e: 'No threads used',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Placement'],
        explanation: 'In 216 exam answers from two university courses, about half of the students failed to remove the cause that they had named. They tied locks to code rather than to the data, and they made critical sections too short. Student teams showed the same pattern.'
    },
    {
        setup: 'Researchers profiled one key-value cache that runs many threads on a multicore machine.',
        question: 'What share of its threads waited behind global locks?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 80 percent',
        e: 'None of them',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Contention'],
        explanation: 'In one key-value cache, on average 80 percent of the threads waited behind a global hash-table lock or the allocator lock. In seven lock-sensitive applications, including MySQL, more than 40 threads waited for the same lock on a 64-core machine. One study measured this.'
    },
    {
        setup: 'Mainstream compilers such as gcc sometimes miscompile concurrent code against their own memory model.',
        question: 'When does such a miscompilation show itself?',
        a: 'At compile time',
        b: 'In single-threaded tests',
        c: 'Beside other threads',
        e: 'Never in practice',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Compiler Bugs'],
        explanation: 'Researchers found mistaken write introductions in a 2013 gcc release, and a tool used in regression testing at Arm found bugs that other techniques missed. The miscompiled code shows the bug only when it runs beside other threads, so single-threaded tests pass. The studies do not count such bugs.'
    },
    {
        setup: 'Your lock-free queue passes every test on x86 laptops. The team now ships it on Arm servers.',
        question: 'How did the reordering bugs among 58 real ones show?',
        a: 'No failures on Arm',
        b: 'Only compiler warnings',
        c: 'Stale reads, missed signals',
        e: 'Disk corruption errors',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Weak Memory'],
        explanation: 'In 58 real bugs from Linux and open-source systems, 55 percent were instruction-level reorderings that showed as stale reads or missed signals. x86 keeps more ordering than weaker architectures such as Arm, so a pass on x86 does not carry over. Compiler transformations cause the same effect at source level.'
    },
    {
        setup: 'Hazard pointers and epochs are two ways to free nodes safely in lock-free C and C++ code.',
        question: 'Why are hazard pointers slower than epoch-based reclamation?',
        a: 'They leak memory',
        b: 'They use locks',
        c: 'Each read fences',
        e: 'They copy nodes',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Hazard Pointers'],
        explanation: 'Each read under hazard pointers must publish a reservation and fence it before use. A signal-based epoch scheme beat an efficient hazard pointer implementation by 75 percent on average. Epochs buy that speed with memory that can grow without bound when a thread stalls.'
    },
    {
        setup: 'Researchers studied 57 concurrency bugs from open-source Node.js applications.',
        question: 'What share were atomicity violations across callbacks?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'About two thirds',
        e: 'About a third',
        mmr: 200,
        tags: ['Async & Message Passing', 'Event Loop'],
        explanation: 'In 57 concurrency bugs from open-source Node.js applications, two thirds were atomicity violations across callbacks. One thread runs one callback at a time, but other callbacks can run between the steps of one operation. A single-threaded event loop still has races.'
    },
    {
        setup: 'A teammate says safe Rust code, which the compiler checks for ownership, cannot have concurrency bugs.',
        question: 'What did studies of real Rust bugs find in safe code?',
        a: 'No bugs at all',
        b: 'Only memory leaks',
        c: 'Real data races',
        e: 'Only style issues',
        mmr: 200,
        tags: ['Async & Message Passing', 'Safe Languages'],
        explanation: 'Studies of 100 and 170 Rust bugs from open-source projects found data races in safe Rust code. In 433 ecosystem vulnerabilities, 77 percent of the memory and concurrency ones sat in unsafe code. A memory-safe language narrows concurrency bugs, but it does not remove them.'
    },
    {
        setup: 'You run a dynamic race detector on an Android app. It sees only the events that one run triggers.',
        question: 'How many true event races per app did it miss?',
        a: 'None of them',
        b: 'About one',
        c: 'Most of them',
        e: 'Exactly half',
        mmr: 200,
        tags: ['Async & Message Passing', 'Android Races'],
        explanation: 'Across 20 Android apps, a static detector found 29.5 true races per app on average, with 3.5 false positives. The dynamic detector found 4 and missed 25.5. A dynamic detector sees only the events that a run triggers. One study by the tool authors measured this.'
    },
    {
        setup: 'In a survey, 102 programmers each described a recent bug that they had fixed.',
        question: 'What share of those bugs were concurrency bugs?',
        a: 'About half',
        b: 'About a third',
        c: 'Under a tenth',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Debugging Cost'],
        explanation: 'Of 102 programmers who reported a recent bug, 8.8 percent described a concurrency bug. Those bugs took the longest to reproduce and to locate, often several days. A 2007 survey of Microsoft engineers found that more than 60 percent met concurrency issues every month.'
    },
    {
        setup: 'Your team runs ThreadSanitizer, a dynamic race detector, on its C++ test suite every night.',
        question: 'Which races can that detector never report?',
        a: 'Races on globals',
        b: 'Races inside loops',
        c: 'Races never executed',
        e: 'Races in libraries',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Dynamic Detectors'],
        explanation: 'Dynamic race detectors such as ThreadSanitizer see only the executions that they observe, so they miss every race outside them. They also slow a program by 2x to 20x. At one company, tests ran about four times longer with the detector on, which keeps such tools in testing.'
    },
    {
        setup: 'Cassandra, HBase and Solr run on shared machines in a multi-tenant setting, and their tail latency spikes.',
        question: 'Which runtime activity was a major tail latency source?',
        a: 'Class loading',
        b: 'String interning',
        c: 'Garbage collection',
        e: 'Thread naming',
        mmr: 200,
        tags: ['Performance & Scaling', 'Tail Latency'],
        explanation: 'In Cassandra, HBase and Solr running in a multi-tenant setting, garbage collection was a major source of tail latency. Concurrent collector threads competed with worker threads for the cores. A study on Lucene found the same effect.'
    },
    {
        setup: 'A static analyzer looked for executor misuse, such as tasks that wait on other tasks, in open-source Java systems.',
        question: 'What did that executor analyzer find?',
        a: 'No real misuse',
        b: 'Only test code',
        c: 'Fifty new misuses',
        e: 'Only old bugs',
        mmr: 200,
        tags: ['Performance & Scaling', 'Executor Misuse'],
        explanation: 'A static analyzer found 50 new executor misuses in open-source Java systems, and developers confirmed 24. A task that blocks while it waits for other tasks in a bounded pool can deadlock the pool, as a real-time task model and a bounded-buffer example show. Executor misuse is a defect class of its own.'
    },
    {
        setup: 'A teammate says more threads always make a parallel program faster, up to the limit that Amdahl\'s law predicts.',
        question: 'What did multicore experiments show past some thread count?',
        a: 'Exactly as predicted',
        b: 'Superlinear speedup',
        c: 'Slower runs',
        e: 'Ever faster runs',
        mmr: 200,
        tags: ['Performance & Scaling', 'Amdahl Limits'],
        explanation: 'A model with simulation, repeatable multicore experiments and a cross-language benchmark found that synchronization, communication and shared hardware cut speedup below what Amdahl\'s law predicts. Past some point, more threads even ran slower. Amdahl\'s law is an upper bound, not a forecast.'
    },
    {
        setup: 'A survey asked 71 mostly professional programmers about common parallel performance problems.',
        question: 'Which problem did they not recognize well?',
        a: 'Lock contention',
        b: 'Slow disks',
        c: 'Thread oversubscription',
        e: 'Memory leaks',
        mmr: 200,
        tags: ['Performance & Scaling', 'Developer Awareness'],
        explanation: 'In a survey of 71 programmers, mostly professionals with many years of experience, lock contention was the most familiar parallel performance problem. Under- and oversubscription, which mean too few or too many threads for the cores, were moderately common but not well recognized as problems. Lock convoy was the least familiar.'
    },
    {
        setup: 'A teammate says a concurrency bug always shows itself quickly, with a crash or a hang.',
        question: 'What can a MySQL concurrency bug do unseen?',
        a: 'Nothing at all',
        b: 'Only slow queries',
        c: 'Corrupt stored data',
        e: 'Only log errors',
        mmr: 200,
        tags: ['Races & Atomicity', 'Silent Corruption'],
        explanation: 'Concurrency defects stay latent for a long time. Confirmed lock misuses hid for 7.4 years on average, and interrupt deadlocks in Linux for 9.9 years. In MySQL, concurrency bugs corrupted data silently before any user saw a symptom.'
    },
    {
        setup: 'A teammate leaves a "benign" data race in C++ code, because it passes every test on x86.',
        question: 'What can break that race later?',
        a: 'Nothing ever',
        b: 'Only heavy load',
        c: 'Compiler transformations',
        e: 'Only debug builds',
        mmr: 200,
        tags: ['Races & Atomicity', 'Benign Races'],
        explanation: 'In C and C++, a source-level data race has no defined meaning. Researchers showed by construction that every kind of benign race in the literature can break under legal compiler transformations or on other hardware. A race that passes its tests today is not safe.'
    },
    {
        setup: 'A study checked 306 races that static tools reported in the Linux and FreeBSD kernels.',
        question: 'What share of those race reports were false positives?',
        a: 'About two thirds',
        b: 'About half',
        c: 'About a fifth',
        e: 'About 1 percent',
        mmr: 200,
        tags: ['Races & Atomicity', 'False Positives'],
        explanation: 'In 306 kernel races in Linux and FreeBSD, 19.9 percent of the reports were false positives. A preprint on thread-safe Java classes found about 11 percent. Even recent static race detectors report a noticeable share of false alarms, so each report needs a check.'
    },
    {
        setup: 'A profiler blamed lock holders for other threads\' waiting time, on a chemistry code with 65 million locks.',
        question: 'What overhead did that profiling strategy cost?',
        a: 'About 50 percent',
        b: 'About 100 percent',
        c: 'Under 5 percent',
        e: 'About 500 percent',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Contention Profiling'],
        explanation: 'Researchers compared three profiling strategies on a quantum chemistry code with 65 million distinct locks. Idle-time call-stack profiling gave no insight. Blaming the lock holder for waiting threads pointed at the guilty contexts at no more than 5 percent overhead. One study, one HPC application.'
    },
    {
        setup: 'A tool found real deadlocks in 4.5 million lines of Java. 33 of them happened past one million computation steps.',
        question: 'How many of those 33 deep deadlocks were new?',
        a: 'About 3',
        b: 'About 10',
        c: 'About 27',
        e: 'All 33',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Deep Deadlocks'],
        explanation: 'In 4.5 million lines of Java, 33 of the real deadlocks found happened after more than one million computation steps, and 27 of those were new. Short test runs do not reach such deadlocks.'
    },
    {
        setup: 'Hardware lock elision runs a critical section as a hardware transaction instead of taking the lock.',
        question: 'What did elision do for PBZip2 and x265?',
        a: 'Crashed both',
        b: 'Changed nothing',
        c: 'Beat the locks',
        e: 'Ran fully serially',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Elision'],
        explanation: 'Lock elision did beat the original locks in PBZip2 and x265. It is fragile, though. Repeated aborts fall back to a serial path, and one thread on a second socket could wreck performance. Results are from Intel and POWER hardware transactional memory.'
    },
    {
        setup: 'Lock-free library designers say lock-free algorithms are much harder to design correctly than lock-based ones.',
        question: 'What kind of evidence backs that statement?',
        a: 'Controlled experiments',
        b: 'Large surveys',
        c: 'Designer statements',
        e: 'Bug databases',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Design'],
        explanation: 'Designers of lock-free libraries state that lock-free algorithms are significantly more complex to design correctly than lock-based ones. The claim is their judgment, not a measurement in developers.'
    },
    {
        setup: 'The Linux RCU implementation, a kernel synchronization mechanism, has a torture test suite that stresses it.',
        question: 'How did RCU bugs fare against that suite?',
        a: 'Caught them all',
        b: 'Found no bugs',
        c: 'Some survived it',
        e: 'Caught all races',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'RCU Testing'],
        explanation: 'Concurrency bugs in Tree RCU survived its torture test suite. A stateless model checker reproduced reported safety and liveness bugs within seconds and found the real cause of some production failures. The study covered one subsystem.'
    },
    {
        setup: 'A study analyzed 58 confirmed cross-architecture ordering bugs in Linux, MySQL, MariaDB and DPDK.',
        question: 'How well did developer repairs match the root causes?',
        a: 'Every one matched',
        b: 'A tool chose them',
        c: 'Some did not match',
        e: 'None were fixed',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Repair Mismatch'],
        explanation: 'In 58 confirmed bugs from Linux, MySQL, MariaDB, DPDK and others, 55 percent were instruction-level reorderings and about 41 percent were object lifecycle ordering violations, often with use-after-free. The study found mismatches between root causes and the repairs that developers chose.'
    },
    {
        setup: 'Researchers read 633 bug reports from 16 open-source TypeScript repositories, which use async/await.',
        question: 'What share were asynchrony and event-handling bugs?',
        a: 'About 40 percent',
        b: 'Under 0.1 percent',
        c: 'About 3.6 percent',
        e: 'About 25 percent',
        mmr: 200,
        tags: ['Async & Message Passing', 'TypeScript Bugs'],
        explanation: 'In 633 bug reports from 16 open-source TypeScript repositories, asynchrony and event-handling bugs were 3.6 percent. Asynchronous error handling was among the dominant fault themes. Language support for async/await does not remove asynchronous bugs.'
    },
    {
        setup: 'A 2015 study read 138 JavaScript programs with over 5 million lines, before async/await existed.',
        question: 'What share of their callbacks were asynchronous?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'More than half',
        e: 'Every one',
        mmr: 200,
        tags: ['Async & Message Passing', 'Callbacks'],
        explanation: 'In 138 JavaScript programs with over 5 million lines, about every tenth function definition took a callback. Most callbacks were nested, and more than half were asynchronous, 72 percent on the client and 55 percent on the server. The study was published in 2015, before async/await.'
    },
    {
        setup: 'A static analyzer searched 21 large real-world Go projects for blocking bugs on mutexes and wait groups.',
        question: 'How many such shared-memory blocking bugs did it find?',
        a: 'None at all',
        b: 'About two',
        c: 'About seventeen',
        e: 'About two thousand',
        mmr: 200,
        tags: ['Async & Message Passing', 'Go Mutexes'],
        explanation: 'A static analyzer found 17 blocking concurrency bugs on shared-memory synchronization in 21 large Go projects, and all such bugs in 8 benchmark programs. Go programs block on mutexes and wait groups as well as on channels.'
    },
    {
        setup: 'Researchers compared 351 concurrency bugs with other bugs among 11,860 reports from five open-source projects.',
        question: 'Where did the concurrency bugs differ from the rest?',
        a: 'Reproducibility only',
        b: 'Nowhere at all',
        c: 'Severity, fixing time',
        e: 'Report length only',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Bug Reports'],
        explanation: 'Among 11,860 bug reports from five open-source projects, 351 were concurrency bugs. They differed from other bugs in severity and in fixing time, but they were about as reproducible from their bug reports.'
    },
    {
        setup: '16 industrial papers over a decade reported how teams used TLA+, a language for modeling concurrent designs.',
        question: 'How many linked the model to the code automatically?',
        a: 'All of them',
        b: 'About half',
        c: 'Only three',
        e: 'Most of them',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Model Checking'],
        explanation: 'In 16 industrial papers over a decade, teams used TLA+ model checking mostly at early design and in debugging. Only 3 papers linked the model to the code automatically. Practitioners reported that it found subtle bugs such as races and deadlocks. These benefits are self-reported.'
    },
    {
        setup: 'A study selected mutants for concurrent code by operator, and compared that with picking mutants at random.',
        question: 'How much better was operator-based selection?',
        a: 'Ten times better',
        b: 'Much worse',
        c: 'Slightly better',
        e: 'Twice as good',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Mutation Testing'],
        explanation: 'One study of selective mutation for concurrent code found that concurrency mutation operators are independent of sequential ones. It also found operator-based selection only slightly better than random selection. A suite that kills sequential mutants is not shown to catch concurrency faults.'
    },
    {
        setup: 'Parallel NAS benchmarks in MPI, OpenMP and UPC shared one HPC machine. They ran slightly more threads than cores.',
        question: 'Which won there, sharing cores or partitioning them?',
        a: 'Partitioning cores',
        b: 'A dead tie',
        c: 'Sharing cores',
        e: 'Neither finished',
        mmr: 200,
        tags: ['Performance & Scaling', 'Oversubscription'],
        explanation: 'In NAS Parallel Benchmarks in MPI, OpenMP and UPC, modest oversubscription raised system throughput by 27 percent, and sharing cores beat partitioning them. A cooperative user-space scheduler gave up to 2.4x in oversubscribed workloads. These are HPC workloads, not request-serving services.'
    },
    {
        setup: 'In open-source Java projects, developers rarely parallelized streams in server code.',
        question: 'What reason did they give for avoiding them?',
        a: 'Compiler bans them',
        b: 'Streams are deprecated',
        c: 'Shared thread pools',
        e: 'Licensing costs',
        mmr: 200,
        tags: ['Performance & Scaling', 'Parallel Streams'],
        explanation: 'An automated refactoring found only about a third of candidate streams in 11 Java projects safe and suited to run in parallel, with an average speedup of 3.49 on those. Developers also avoided parallel streams in servers because of shared thread pools.'
    },
    {
        setup: 'A static study of 34 Java projects with 5.53 million lines found that 86 percent of streams were ordered.',
        question: 'What can that ordering limit when a stream runs in parallel?',
        a: 'Its result type',
        b: 'Its thread safety',
        c: 'Its parallel speedup',
        e: 'Its compile time',
        mmr: 200,
        tags: ['Performance & Scaling', 'Sequential Streams'],
        explanation: 'In 34 Java projects with 5.53 million lines, 86.42 percent of streams were ordered and only 1.25 percent were parallel. Ordering can limit parallel speedup when a stream does run in parallel. A large dynamic study also found 94.54 percent of executed streams sequential.'
    },
    {
        setup: 'A systematic tester bounds how often the scheduler can preempt, or interrupt, a thread. It ran on 49 benchmark bugs.',
        question: 'What was the largest bound any of those bugs needed?',
        a: 'About twenty',
        b: 'About fifty',
        c: 'Only five',
        e: 'About ninety',
        mmr: 200,
        tags: ['Races & Atomicity', 'Largest Schedule Bound'],
        explanation: 'On 49 benchmark programs, most bugs needed a preemption bound of one or two, and the hardest one needed five. Almost all concurrency bugs appear once a few scheduling points take a forced order. A small bound reaches most of them.'
    },
    {
        setup: 'Researchers reported 75 harmful data races to developers. Ten were confirmed at once.',
        question: 'How many more did developers confirm only after an explanation?',
        a: 'None more',
        b: 'About five',
        c: 'Over thirty',
        e: 'All 65',
        mmr: 200,
        tags: ['Races & Atomicity', 'Confirmed After Explanation'],
        explanation: 'Of 75 harmful races in eight applications and four kernel file systems, developers confirmed 10 at once. They confirmed 34 more only after the researchers explained them. Developers often misjudge race reports, and many confirmed races stayed unfixed.'
    },
    {
        setup: 'Nearly half of 200 real Linux kernel concurrency bugs sat in device drivers.',
        question: 'What caused most of those driver bugs?',
        a: 'Packet data paths',
        b: 'Memory allocator calls',
        c: 'Concurrent control-path operations',
        e: 'Logging and tracing',
        mmr: 200,
        tags: ['Races & Atomicity', 'Driver Control Paths'],
        explanation: 'A study of 200 real Linux kernel concurrency bugs found nearly half in device drivers. Of those driver bugs, 69.3 percent came from concurrent device operations on control paths, such as registration. About 28 percent of all the bugs appeared only under a specific interrupt.'
    },
    {
        setup: 'Your team benchmarks 19 optimized mutex algorithms against 36 real applications, hoping one lock is safe everywhere.',
        question: 'How many of those locks harmed some applications?',
        a: 'None of them',
        b: 'Only one',
        c: 'Every one',
        e: 'About half',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Every Lock Harms Some'],
        explanation: 'Across 36 realistic applications, no single lock was best for more than half of the workloads. Every one of the 19 locks was harmful for several applications. A follow-up with 28 locks on 40 applications from the same group also found no lock that is systematically the best.'
    },
    {
        setup: 'A study confirmed 203 lock misuses in OpenSSL, the Linux kernel, PostgreSQL and MariaDB.',
        question: 'How many CVE IDs, public vulnerability records, did they receive?',
        a: 'None assigned',
        b: 'About two hundred',
        c: 'About sixteen',
        e: 'Just one',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Misuse CVEs'],
        explanation: 'The 203 confirmed lock misuses in C systems code received 16 CVE IDs. Misplaced or missing locks caused denial of service and memory corruption, not only slowdowns. Lock misuse is a security problem as well as a correctness one.'
    },
    {
        setup: 'On a Google Pixel 8 phone, researchers counted priority inversions and janky, dropped frames. The source is a preprint.',
        question: 'How closely did inversions track janky frames?',
        a: 'No relation',
        b: 'Weak relation',
        c: 'Strong relation',
        e: 'Inverse relation',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Inversion and Jank'],
        explanation: 'On a Google Pixel 8, priority inversions correlated strongly with janky frames, with a Pearson correlation of 0.79. Low-priority threads blocked the UI thread for up to 210 milliseconds. The source is a preprint, and an older Ada real-time study also found priority inversion a main obstacle.'
    },
    {
        setup: 'Systematic litmus tests found a rare error in the memory barriers of IBM Power 5 processors.',
        question: 'What did IBM do about that barrier error?',
        a: 'Recalled the chips',
        b: 'Denied the error',
        c: 'Provided a workaround',
        e: 'Removed the barriers',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Power 5 Workaround'],
        explanation: 'Automatically generated litmus tests on Power hardware found a rare implementation error in the Power 5 memory barriers. IBM provided a workaround, and Power 6 did not show the error. The finding covers one processor family, so it does not say how often hardware errata occur.'
    },
    {
        setup: 'An early formal x86 model, x86-CC, came from the Intel and AMD specifications of its time. It proved unsound on real hardware.',
        question: 'What model replaced x86-CC?',
        a: 'Sequential consistency',
        b: 'The Power model',
        c: 'The x86-TSO model',
        e: 'No model at all',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Replacing x86-CC'],
        explanation: 'The x86-CC model, built from the Intel and AMD specifications of the time, was unsound against real hardware. The x86-TSO model replaced it. In TSO, each core has a local write buffer, so x86 is not sequentially consistent. Vendor documents for x86 and Power are ambiguous prose.'
    },
    {
        setup: 'Your team tests C++11 atomics code with a model checker that covers a large fragment of the memory model.',
        question: 'Which hardware behaviors does that fragment include?',
        a: 'GPU shader behaviors',
        b: 'Disk cache behaviors',
        c: 'ARM processor behaviors',
        e: 'Network card behaviors',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'ARM Behaviors Modeled'],
        explanation: 'The tool explores a larger part of the C and C++ memory model than tsan11 and tsan11rec. That fragment includes behaviors that ARM processors exhibit. It found bugs in every benchmark application, including bugs that the other tools missed. The evaluation used benchmark applications only.'
    },
    {
        setup: 'Researchers checked 15 Android apps, including Facebook, Twitter and K-9 Mail, for data races.',
        question: 'How common were data races in those apps?',
        a: 'Entirely absent',
        b: 'Very rare',
        c: 'Widely prevalent',
        e: 'Only in tests',
        mmr: 200,
        tags: ['Async & Message Passing', 'Android Race Prevalence'],
        explanation: 'Data races were prevalent in 15 Android apps, including Facebook, Twitter and K-9 Mail. Event-based races are named the main source of Android concurrency errors. An event loop on one main thread does not prevent races.'
    },
    {
        setup: 'Android race detectors that check low-level memory accesses report many false positives.',
        question: 'What must race detection check instead?',
        a: 'Every memory access',
        b: 'CPU cache lines',
        c: 'High-level app operations',
        e: 'Thread names only',
        mmr: 200,
        tags: ['Async & Message Passing', 'High-Level Detection'],
        explanation: 'Detection on low-level memory accesses gives many false positives in Android apps, so detection must check high-level operations. Across 16 apps, only 3 percent of reported races were harmful after verification and replay.'
    },
    {
        setup: 'On 24 benchmark kernels of real Go channel bugs, one static tool found 12 and GCatch found 10.',
        question: 'What does that say about relying on one tool?',
        a: 'It finds them all',
        b: 'Channels need none',
        c: 'It misses some',
        e: 'It finds none',
        mmr: 200,
        tags: ['Async & Message Passing', 'Tool Coverage Gaps'],
        explanation: 'GCatch found 149 unknown channel blocking bugs in 21 Go applications. A second tool found 104 more that GCatch missed, and on 24 benchmark kernels it found 12 where GCatch found 10. Channel blocking bugs outrun the static tools built to find them.'
    },
    {
        setup: 'A teammate stresses a concurrent service for months to cover its thread interleavings.',
        question: 'What interleaving coverage does stress testing give?',
        a: 'Complete coverage',
        b: 'Predictable coverage',
        c: 'Unpredictable coverage',
        e: 'Exhaustive coverage',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Stress Coverage'],
        explanation: 'Stress testing gives inadequate and unpredictable interleaving coverage. Systematic testing found bugs in Microsoft, Azure and open-source systems, and in mature Java projects, that had been stress-tested for months. A pass under stress does not show that the code has no concurrency bug.'
    },
    {
        setup: 'MUZZ is a fuzzer that tracks thread interleavings. It ran on 12 programs where AFL found fewer bugs.',
        question: 'How many new concurrency vulnerabilities did MUZZ find?',
        a: 'None at all',
        b: 'Over a thousand',
        c: 'About eight',
        e: 'About one',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Interleaving Fuzzer Finds'],
        explanation: 'MUZZ found 8 new concurrency vulnerabilities and 19 new concurrency bugs in 12 programs, where AFL found fewer. The source is a preprint by the tool authors. Fuzzers that track thread interleavings find concurrency bugs that general coverage-guided fuzzers miss.'
    },
    {
        setup: 'PCT, a depth-bounded random scheduler, beat its guaranteed hit rate on Zookeeper, Cassandra and P# message-passing benchmarks.',
        question: 'What partly explains the higher measured rate?',
        a: 'Faster hardware',
        b: 'Fewer threads',
        c: 'Multiple bugs',
        e: 'Shorter tests',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Bound Versus Measured'],
        explanation: 'On Zookeeper, Cassandra and P# benchmarks, the measured probability of finding a bug was higher than the guarantee. Part of the reason was that some benchmarks had more than one bug. These are distributed message-passing programs.'
    },
    {
        setup: 'A false sharing detector flags threads that write separate data on one cache line. You run it on mature, tuned programs.',
        question: 'How often did such programs show false sharing?',
        a: 'In most hot loops',
        b: 'In nearly all of them',
        c: 'In only a few of them',
        e: 'In about half of them',
        mmr: 200,
        tags: ['Performance & Scaling', 'Why Predict Impact'],
        explanation: 'Mature, tuned programs rarely show false sharing. Many instances that detectors flag are not worth fixing, because the fix often gives a trivial improvement. That is the reason tool builders predict the impact of a fix first.'
    },
    {
        setup: 'Your team picks a garbage collector for a Lucene search service by its pause times alone.',
        question: 'What must you measure to judge the collector?',
        a: 'Longest single pause',
        b: 'Total heap size alone',
        c: 'Application request latency',
        e: 'Collector thread count',
        mmr: 200,
        tags: ['Performance & Scaling', 'Lucene Collector Choice'],
        explanation: 'Studies of five OpenJDK 17 collectors and of Lucene across 17 workloads found that low-pause collectors cost more CPU and sometimes gave worse latency than stop-the-world collectors. A short pause does not guarantee low application latency. Only a latency measurement shows it.'
    },
    {
        setup: 'A compact NUMA-aware lock keeps lock ownership on one socket. You compare it with MCS, a common queue lock.',
        question: 'How did the NUMA-aware lock compare with MCS?',
        a: 'Slower everywhere',
        b: 'Equal under contention',
        c: 'Faster under contention',
        e: 'Failed on one thread',
        mmr: 200,
        tags: ['Performance & Scaling', 'NUMA Lock Versus MCS'],
        explanation: 'A compact NUMA-aware lock matched MCS on one thread and beat it under contention. Linux kernel lock variants that keep ownership on one node gave 1.2x to 1.6x on real applications on 120 cores. These are the lock designers\' own evaluations.'
    },
    {
        setup: 'In 2007, Microsoft surveyed 684 of its staff about the concurrent code in their products.',
        question: 'How common did that survey find concurrent code to be?',
        a: 'Almost unknown',
        b: 'Only in research',
        c: 'Widespread in practice',
        e: 'Only in drivers',
        mmr: 200,
        tags: ['Races & Atomicity', 'Concurrency Prevalence'],
        explanation: 'A 2007 survey of 684 Microsoft staff found concurrency widespread in their work. A later study of 2,227 open-source Java projects agrees: about three quarters of them create threads or use concurrency control.'
    },
    {
        setup: 'Systematic testing ran Java standard library concurrent collections under many thread schedules, and it found a concurrency bug in one of them.',
        question: 'Which JDK collection held that bug?',
        a: 'ConcurrentHashMap',
        b: 'CopyOnWriteArrayList',
        c: 'ConcurrentLinkedDeque',
        e: 'LinkedBlockingQueue',
        mmr: 200,
        tags: ['Races & Atomicity', 'JDK Collection Bugs'],
        explanation: 'Systematic testing of JDK concurrent classes found a concurrency bug in ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer. Millions of programs use these classes, and the bugs still shipped.'
    },
    {
        setup: 'A static analysis found 144 concurrency bugs in CPython releases, a preprint. CPython builds normally run with the global interpreter lock (GIL).',
        question: 'How many of the 144 occurred in conventional GIL builds?',
        a: 'None of them',
        b: 'All of them',
        c: 'About a quarter',
        e: 'Only one',
        mmr: 200,
        tags: ['Races & Atomicity', 'GIL Build Bugs'],
        explanation: 'A static analysis, reported in a preprint, found 144 concurrency bugs in CPython releases, and 34 of them occurred in conventional builds with the GIL. The GIL does not make Python code free of races.'
    },
    {
        setup: 'A study found that transactional memory leaves 29 percent of the studied concurrency bugs unfixed.',
        question: 'What limits how far that share reaches?',
        a: 'A single bug',
        b: 'A developer survey',
        c: 'Three programs only',
        e: 'Thousands of programs',
        mmr: 200,
        tags: ['Locks & Deadlock', 'TM Study Scope'],
        explanation: 'The 29 percent share comes from bugs in three concurrent programs. Transactional memory did not fix long critical sections or deadlocks with condition variables and I/O. A small sample of programs limits how far the share applies.'
    },
    {
        setup: 'A tool found 76 previously unknown interrupt-based deadlocks in the Linux kernel, and 46 of them were fixed. A CVE ID is a public vulnerability record.',
        question: 'How many of those deadlocks received CVE IDs?',
        a: 'None of them',
        b: 'All 76',
        c: 'Two of them',
        e: 'About forty',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Interrupt Deadlock CVEs'],
        explanation: 'The tool found 76 unknown interrupt-based deadlocks in Linux. Maintainers confirmed 53, fixed 46, and two received CVE IDs. Lock misuse in C systems code is a security problem as well as a correctness one.'
    },
    {
        setup: 'Automatic reference counting frees a lock-free node when no thread holds a reference to it. It was long argued too slow.',
        question: 'How does a recent library compare with the fastest manual schemes?',
        a: 'Ten times slower',
        b: 'Always far slower',
        c: 'Often matches them',
        e: 'Fails on C++',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Reference Count Speed'],
        explanation: 'A recent C++ library makes automatic reference counting match hazard pointers, and in many cases the fastest manual reclamation schemes. The benchmarks come from the authors of the technique.'
    },
    {
        setup: 'Many Java threads retry compare-and-swap on one hot AtomicReference, and most of their attempts fail.',
        question: 'Why do the failed attempts slow the successful ones?',
        a: 'They hold a lock',
        b: 'They flush the disk',
        c: 'They congest the interconnect',
        e: 'They pause the collector',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'CAS Interconnect Traffic'],
        explanation: 'On a contended hot spot, failed compare-and-swap attempts congest the interconnect between cores and slow the successful attempts. A light software back-off layer greatly improved throughput under medium and high contention.'
    },
    {
        setup: 'Researchers seeded runs of Rust code that held a memory ordering bug on relaxed atomics, the weakest ordering.',
        question: 'In what share of the seeded runs did it show?',
        a: 'Every single run',
        b: 'Almost never',
        c: 'About a quarter',
        e: 'About 90 percent',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Relaxed Ordering Bugs'],
        explanation: 'A relaxed-ordering bug in Rust showed in about a quarter of seeded runs, and the Rust standard library had a weak-memory ABA bug. Memory ordering on atomics is misused in real code, even in safe Rust.'
    },
    {
        setup: 'A taxonomy lists the concurrency bugs of actor programs in Erlang and Scala, such as message order violations.',
        question: 'What kind of evidence is that actor taxonomy?',
        a: 'A frequency count',
        b: 'A developer survey',
        c: 'A literature review',
        e: 'A controlled experiment',
        mmr: 200,
        tags: ['Async & Message Passing', 'Actor Taxonomy Evidence'],
        explanation: 'The taxonomy collects actor concurrency bugs reported in the literature. It shows which bugs exist, such as communication deadlocks and message order violations, but it does not count how often each one occurs.'
    },
    {
        setup: 'Researchers compared async and await design decisions across seven runtimes, including Swift, Trio and Smol.',
        question: 'How many runtimes agreed on every design decision?',
        a: 'All seven',
        b: 'Six of seven',
        c: 'No two agreed',
        e: 'Most of them',
        mmr: 200,
        tags: ['Async & Message Passing', 'Runtime Agreement'],
        explanation: 'In seven runtimes, no two agreed on all the design decisions that affect when async code runs and in what order. The same pseudocode printed different outputs across them. The evidence comes from constructed examples.'
    },
    {
        setup: 'Researchers read the async methods of 1,378 open-source C# apps for misuse of async and await.',
        question: 'Besides fire-and-forget calls, which misuse did they find?',
        a: 'Long method names',
        b: 'Unused imports',
        c: 'Needless async methods',
        e: 'Tabs over spaces',
        mmr: 200,
        tags: ['Async & Message Passing', 'Needless Async'],
        explanation: 'In 1,378 C# apps, fire-and-forget calls were in about a fifth of async methods. The apps also held needless async methods and captured contexts that can deadlock. Async and await are commonly misused.'
    },
    {
        setup: 'A compiler testing tool assumes that litmus tests of about two threads are enough to expose compiler concurrency bugs.',
        question: 'What backs that small-scope assumption?',
        a: 'A formal proof',
        b: 'A developer survey',
        c: 'Cited litmus results',
        e: 'One production outage',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Small Scope Backing'],
        explanation: 'The small-scope idea is the working hypothesis of the tool authors. They back it with a decade of litmus-test results that they cite. On hardware, such a compiler bug can show only once in thousands of runs.'
    },
    {
        setup: 'Practitioners in sixteen industrial papers described what TLA+ model checking found in their concurrent designs.',
        question: 'Which bugs did they report TLA+ finding?',
        a: 'Typos in docs',
        b: 'Slow SQL queries',
        c: 'Races and deadlocks',
        e: 'CSS layout bugs',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'TLA+ Bugs Found'],
        explanation: 'Practitioners report that TLA+ model checking finds subtle bugs such as race conditions and deadlocks. They used it mostly at early design and in debugging. These benefits are self-reported, not measured against a control.'
    },
    {
        setup: 'SegFuzz is a fuzzer that tracks thread interleavings in the Linux kernel. You compare it with general fuzzers.',
        question: 'How fast did SegFuzz reach known kernel concurrency bugs?',
        a: 'No faster at all',
        b: 'About twice as slow',
        c: 'About four times faster',
        e: 'A hundred times faster',
        mmr: 200,
        tags: ['Testing Concurrent Code', 'Kernel Fuzzer Yield'],
        explanation: 'SegFuzz found 21 new Linux kernel concurrency bugs and reached known bugs 4.1 times faster than general fuzzers. Fuzzers that track interleavings find bugs that coverage-guided fuzzers miss.'
    },
    {
        setup: 'Bounded queues with flow control cut P99 latency in an LLM pipeline, and backpressure cut an edge backlog.',
        question: 'Where were those queue results measured?',
        a: 'Inside one program',
        b: 'On one thread',
        c: 'Across separate processes',
        e: 'In a simulator',
        mmr: 200,
        tags: ['Performance & Scaling', 'Queue Result Scope'],
        explanation: 'The backpressure results come from an edge orchestrator, an MQTT broker testbed and an LLM pipeline on 16 nodes. All of them pass work between processes, not between the tasks of one program.'
    },
    {
        setup: 'A study ran more threads than cores and measured cache and TLB behavior. The TLB caches address translations.',
        question: 'What did oversubscription do to that cache behavior?',
        a: 'Always hurt it',
        b: 'Never changed it',
        c: 'Helped or hurt',
        e: 'Always helped it',
        mmr: 200,
        tags: ['Performance & Scaling', 'Cache and TLB Effects'],
        explanation: 'One study found that oversubscription can help or hurt cache and TLB behavior. The direct cost of a context switch was about 1 to 2 microseconds. The drastic slowdowns came from the kernel sleep and wakeup path and from busy-waiting.'
    },
    {
        setup: 'Under heavy lock contention, more cores can lower the total throughput of Linux kernel workloads, a scalability collapse.',
        question: 'Besides more cores, what else triggered such a collapse?',
        a: 'Too few threads',
        b: 'Bigger caches',
        c: 'Too many threads',
        e: 'Faster disks',
        mmr: 200,
        tags: ['Performance & Scaling', 'Overthreading Collapse'],
        explanation: 'Overthreaded applications with contended locks also collapsed, so more threads gave less work done. New lock admission and wait policies removed the collapse for most workloads. The evidence is mostly kernel and microbenchmark code.'
    },
    {
        setup: 'Lock-free data structures beat lock-based ones under heavy oversubscription, with more threads than cores.',
        question: 'Besides oversubscription, where else did lock-free structures win?',
        a: 'With one thread a core',
        b: 'Under light load',
        c: 'Under high contention',
        e: 'With idle cores',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Contention Wins'],
        explanation: 'On 72 to 192 cores with one thread a core, lock-based structures were as fast as lock-free ones or slightly faster. Lock-free structures won under oversubscription and on highly contentious workloads. The evidence comes from tree, list, atomic and search structure benchmarks.'
    },
];
exports.default = concurrentDeveloperQuestions;
