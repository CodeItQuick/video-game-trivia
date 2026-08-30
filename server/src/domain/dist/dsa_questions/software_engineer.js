"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareEngineerQuestions = [
    {
        setup: 'Two container implementations do the same job, and one has the better asymptotic complexity.',
        question: 'What settles it?',
        a: 'The complexity',
        b: 'The newer one',
        c: 'The benchmark',
        d: 'The simpler one',
        e: 'The vendor',
        f: 'The default',
        mmr: 300,
        tags: ['Complexity', 'Performance'],
        explanation: 'The structure with the lowest big O is not always the fastest in practice, and measured rankings ' +
            'can invert between machines, non-linearly. Constant factors, cache behaviour and allocation are real and ' +
            'the analysis does not model them. None of this makes the complexity wrong. It means complexity answers how ' +
            'the cost grows, and you asked which of two implementations is faster on your input, which is a different ' +
            'question that only measurement settles.'
    },
    {
        setup: 'A sort must never exceed n log n, even on adversarial input, so you choose merge sort.',
        question: 'What does that guarantee cost?',
        a: 'Cache locality',
        b: 'Stability',
        c: 'Extra memory',
        d: 'Comparison count',
        e: 'Code size',
        f: 'Parallelism',
        mmr: 300,
        tags: ['Algorithms', 'Performance'],
        explanation: 'Merge sort buys its worst-case guarantee with space: the standard implementation needs a buffer ' +
            'proportional to the input, where quicksort sorts in place and pays instead with a bad worst case. Stability ' +
            'is something merge sort keeps rather than gives up. That is the trade to state out loud, because the ' +
            'guarantee is usually quoted without the cost attached.'
    },
    {
        setup: 'Your service holds millions of entries in standard library collections and memory is the constraint.',
        question: 'What can an alternative library save?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'Most of it',
        d: 'About a fifth',
        e: 'About nothing',
        f: 'About a third',
        mmr: 300,
        tags: ['Data Structures', 'Performance'],
        explanation: 'Benchmarking six alternative collection libraries against the standard framework found memory ' +
            'savings between 60 and 88 percent in almost every scenario, while matching or beating execution time, for ' +
            'minimal code change. The saving comes from reduced per-entry overhead. Read the boundary: this was measured ' +
            'on Java, and library versions age, so treat it as a reason to measure rather than a number to quote.'
    },
    {
        setup: 'You must find two values in a sorted array summing to a target, without a nested loop.',
        question: 'What replaces the inner loop?',
        a: 'A second sort',
        b: 'A hash lookup',
        c: 'Two pointers',
        d: 'A binary search',
        e: 'A prefix sum',
        f: 'A sliding window',
        mmr: 300,
        tags: ['Algorithms', 'Fundamentals'],
        explanation: 'Because the array is already sorted, one pointer at each end and a rule for which to move collapses ' +
            'the search to a single pass with no extra memory. A hash lookup also solves it in one pass and is the right ' +
            'answer when the array is not sorted; here it pays for a table you do not need. The sortedness is the hint, ' +
            'and it is the detail most easily skimmed past.'
    },
    {
        setup: 'Students who have just finished an algorithms course are asked to solve dynamic programming problems.',
        question: 'Where does the difficulty concentrate?',
        a: 'Writing loops',
        b: 'Reading input',
        c: 'Choosing the technique',
        d: 'Naming variables',
        e: 'Testing output',
        f: 'Compiling code',
        mmr: 300,
        tags: ['Algorithms', 'Learning'],
        explanation: 'Observing students solve problems found the struggle concentrated in three places: recognising ' +
            'that the technique applies at all, building the recurrence, and implementing it without losing the ' +
            'efficiency. Recognition comes first and is where most attempts stop, which is an argument for practising ' +
            'problem recognition separately from writing the solution. Replicated across several institution types.'
    },
    {
        setup: 'A naive recursive fib(40) runs for minutes on a modern machine.',
        question: 'What is the smallest fix?',
        a: 'Rewrite iteratively',
        b: 'Add threads',
        c: 'Cache results',
        d: 'Use bigger integers',
        e: 'Raise stack size',
        f: 'Compile natively',
        mmr: 300,
        tags: ['Recursion', 'Performance'],
        explanation: 'The same subproblems are recomputed an exponential number of times, so remembering each answer the ' +
            'first time collapses the work to linear. Rewriting it as a loop also works and is a larger change to the ' +
            'code for the same win. Threads and a native compiler make an exponential amount of work happen faster ' +
            'rather than making it stop being exponential.'
    },
    {
        setup: 'Autocomplete over a million words, where prefix lookup must not scale with dictionary size.',
        question: 'Which structure fits?',
        a: 'A hash map',
        b: 'A sorted array',
        c: 'A trie',
        d: 'A heap',
        e: 'A bloom filter',
        f: 'A balanced tree',
        mmr: 300,
        tags: ['Data Structures', 'Algorithms'],
        explanation: 'A trie walks one node per character of the prefix, so the work depends on how long the prefix is ' +
            'and not on how many words you hold. A hash map finds a whole word you can already spell and cannot answer ' +
            'a prefix at all. A sorted array can binary search to the prefix range and pays a factor in the dictionary ' +
            'size, which is the thing this requirement rules out.'
    },
    {
        setup: 'You need the longest substring with no repeated character, in a single pass.',
        question: 'What is the shape?',
        a: 'Divide and conquer',
        b: 'Binary search',
        c: 'Sliding window',
        d: 'Recursive backtracking',
        e: 'Prefix sums',
        f: 'Union find',
        mmr: 300,
        tags: ['Algorithms', 'Fundamentals'],
        explanation: 'Two indices bound a stretch with no repeat: extend the right edge, and when a repeat appears pull ' +
            'the left edge past it. Every character is visited at most twice, so the pass is linear. The signature to ' +
            'recognise is a contiguous run over a sequence with a condition that can be restored by moving one end, ' +
            'which is a shape rather than a specific problem.'
    },
    {
        setup: 'A company wants to predict who will do well on its algorithmic coding challenge.',
        question: 'What actually predicted performance?',
        a: 'Years employed',
        b: 'Preferred language',
        c: 'Prior experience',
        d: 'Team size',
        e: 'Job title',
        f: 'Interview count',
        mmr: 300,
        tags: ['Interviewing', 'Assessment'],
        explanation: 'The better solvers had more programming experience and better exam grades. The study also found ' +
            'conscientious and sad engineers performed worse, which is worth stating because it is the finding nobody ' +
            'expects and it points at what such a challenge partly measures. It is exploratory work on 32 students, ' +
            'offered by its authors as a theory to test rather than a result to act on.'
    },
    {
        setup: 'You need the cheapest route across a road network where every road has a positive cost.',
        question: 'Which algorithm fits?',
        a: 'Breadth-first',
        b: 'Bellman-Ford',
        c: 'Dijkstra',
        d: 'Depth-first',
        e: 'Topological sort',
        f: 'Kruskal',
        mmr: 300,
        tags: ['Algorithms', 'Graphs'],
        explanation: 'Dijkstra always settles the cheapest unfinished node next, which is exactly the assumption that ' +
            'positive costs let you make. Breadth-first finds the fewest edges and would be right only if every road ' +
            'cost the same. Bellman-Ford also works here and does more work in exchange for tolerating negative costs, ' +
            'which this network does not have.'
    }
];
exports.default = softwareEngineerQuestions;
