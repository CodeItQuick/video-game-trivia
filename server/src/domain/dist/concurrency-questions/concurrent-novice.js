"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const concurrentNoviceQuestions = [
    {
        setup: 'A teammate expects most Java streams in large open-source projects to run in parallel.',
        question: 'What share of streams in 34 Java projects were parallel?',
        a: 'About half',
        b: 'Nearly all',
        c: 'About one percent',
        e: 'About a quarter',
        mmr: 100,
        tags: ['Performance & Scaling', 'Parallel Streams'],
        explanation: 'In 34 Java projects with 5.5 million lines, only about 1 percent of streams were parallel, and ' +
            'most streams were ordered. A large dynamic study of GitHub projects found that nearly 95 percent of ' +
            'executed streams ran sequentially. Developers rarely reach for parallel streams.'
    },
    {
        setup: 'Researchers classified 351 concurrency bug reports from five open-source projects by bug type.',
        question: 'Which type made up about half of them?',
        a: 'Lock deadlocks',
        b: 'Thread livelocks',
        c: 'Data races',
        e: 'Thread starvation',
        mmr: 100,
        tags: ['Races & Atomicity', 'Bug Types'],
        explanation: 'In 351 concurrency bugs from five open-source projects, data races were the most common type, ' +
            'about half of the reports. Livelock was the least common. The counts come from bug reports, so they show ' +
            'what developers report, not every bug that exists.'
    },
    {
        setup: 'A teammate says a lock misuse bug in mature C code like OpenSSL or Linux surfaces within weeks.',
        question: 'How long did confirmed lock misuses stay hidden on average?',
        a: 'A few weeks',
        b: 'About six months',
        c: 'Over seven years',
        e: 'About two years',
        mmr: 100,
        tags: ['Races & Atomicity', 'Latent Defects'],
        explanation: 'In systems code such as OpenSSL, the Linux kernel and PostgreSQL, confirmed lock misuses had ' +
            'hidden for 7.4 years on average. Interrupt deadlocks in Linux hid for almost ten years. A study of MySQL ' +
            'found that concurrency bugs can also corrupt data silently before any user sees a symptom.'
    },
    {
        setup: 'In two university courses, students named the cause of a concurrency bug, then tried to fix it with locks.',
        question: 'How many of them failed to remove the cause?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Placement'],
        explanation: 'In 216 exam answers from two university courses, students could name the cause of a ' +
            'concurrency issue, but about half failed to remove it. They tied locks to code rather than to the data, ' +
            'and they made critical sections too short. A lock is not a fix by itself.'
    },
    {
        setup: 'A teammate says most concurrency bugs, other than deadlocks, are fixed by adding a lock.',
        question: 'How were most fixed in MySQL, Apache and Mozilla?',
        a: 'Adding a lock',
        b: 'Removing the threads',
        c: 'Changing other code',
        e: 'Widening the lock',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Fixes'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about 73 percent of the ' +
            'non-deadlock concurrency bugs were not fixed by adding or changing locks. A lock is one fix among ' +
            'several, and usually not the one that developers chose. The study is from 2008.'
    },
    {
        setup: 'A teammate says Node.js code cannot race, because one thread runs every callback.',
        question: 'What were most studied Node.js concurrency bugs?',
        a: 'Memory leaks',
        b: 'Thread deadlocks',
        c: 'Atomicity violations',
        e: 'Torn writes',
        mmr: 100,
        tags: ['Async & Message Passing', 'Event Loop'],
        explanation: 'In 57 concurrency bugs from open-source Node.js applications, two thirds were atomicity ' +
            'violations across callbacks. One thread means that two callbacks never run at the same instant. It does ' +
            'not stop other callbacks from running between the steps of one operation.'
    },
    {
        setup: 'Your Java code calls containsKey, then put, on a ConcurrentHashMap, a thread-safe map.',
        question: 'What did a study of 28 Java projects find?',
        a: 'Safe by design',
        b: 'Only slower code',
        c: 'Common atomicity bugs',
        e: 'Compiler warnings',
        mmr: 100,
        tags: ['Races & Atomicity', 'Check-Then-Act'],
        explanation: 'In 28 open-source Java projects, a study found 282 buggy check-then-act uses of concurrent ' +
            'collections, and developers confirmed 60 of them. Each call on the map is atomic. Two calls in a row are ' +
            'not, so another thread can act between them.'
    },
    {
        setup: 'Each task in a fixed pool of eight threads submits a subtask to the same pool and waits.',
        question: 'What happens once all eight tasks are waiting?',
        a: 'The pool grows',
        b: 'Subtasks run inline',
        c: 'The pool deadlocks',
        e: 'Subtasks get rejected',
        mmr: 100,
        tags: ['Performance & Scaling', 'Thread Pools'],
        explanation: 'Every worker waits for a subtask that needs a free worker, so no work can finish. Models of ' +
            'real-time task pools and a bounded-buffer example show this deadlock. A static analyzer found 50 new ' +
            'thread pool misuses in open-source Java systems, and developers confirmed 24.'
    },
    {
        setup: 'Your hand-written flag code passes every test on x86 laptops, and you ship it to ARM servers.',
        question: 'What caused most of 58 real bugs of this kind?',
        a: 'Faulty chips',
        b: 'Memory leaks',
        c: 'Instruction reordering',
        e: 'Lock cycles',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Weak Memory'],
        explanation: 'In 58 real bugs of this kind from Linux and other open-source systems, 55 percent came from ' +
            'instruction-level reorderings that showed as stale reads or missed signals. x86 hides many of these ' +
            'reorderings, and weaker hardware such as ARM allows them. A pass on x86 says little about ARM.'
    },
    {
        setup: 'A teammate says that few open-source Java projects ever create threads or use locks.',
        question: 'What share of 2,227 Java projects used concurrency?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'Almost none',
        mmr: 100,
        tags: ['Races & Atomicity', 'Prevalence'],
        explanation: 'In 2,227 open-source Java projects, 77 percent created threads or used concurrency control. ' +
            'Only 23 percent of those used the higher-level java.util.concurrent library. Concurrency is the normal ' +
            'case, and most of it uses low-level tools.'
    }
];
exports.default = concurrentNoviceQuestions;
