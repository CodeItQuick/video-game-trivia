"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareEngineerQuestions = [
    {
        question: 'What is the average-case time complexity of quicksort?',
        a: 'O(n²) — quicksort always performs poorly due to poor pivot selection',
        b: 'O(n) — the partition step divides the array in exactly half every time',
        c: 'O(n log n) — on average, the pivot splits the array into roughly equal halves, leading to log n levels of recursion with O(n) work per level',
        d: 'O(n log n) average case because balanced partitions produce a recursion tree of depth log n, each level doing O(n) comparisons — though worst case degrades to O(n²) with poor pivots',
        e: 'O(log n) — the divide step eliminates half the data on each recursive call',
        f: 'O(n log² n) — the merge step after partitioning adds an extra log factor',
        mmr: 300,
        tags: ['Sorting', 'Complexity']
    },
    {
        question: 'What is the time and space complexity of merge sort?',
        a: 'O(n log n) time, O(1) space — it sorts in-place without extra memory',
        b: 'O(n²) time, O(n) space — nested comparisons make it quadratic',
        c: 'O(n log n) time and O(n) space — it divides the array recursively (log n levels), merges in O(n) per level, but requires O(n) auxiliary space for the merge step',
        d: 'O(n log n) time, O(n) auxiliary space — a stable, divide-and-conquer sort that guarantees O(n log n) in all cases but needs additional memory proportional to input size for merging',
        e: 'O(n log n) time, O(log n) space — recursion only uses stack space proportional to depth',
        f: 'O(n²) time, O(log n) space — each merge pass scans the entire array repeatedly',
        mmr: 300,
        tags: ['Sorting', 'Complexity']
    },
    {
        question: 'What is a heap data structure?',
        a: 'A sorted array that supports O(1) binary search for minimum and maximum',
        b: 'A balanced BST that maintains elements in heap order for fast lookup',
        c: 'A complete binary tree satisfying the heap property: in a max-heap every parent is ≥ its children; in a min-heap every parent is ≤ its children — supporting O(log n) insert and extract-min/max',
        d: 'A tree-based structure (typically implemented as an array) where the root is always the minimum or maximum, enabling O(1) peek and O(log n) insertion and removal — the foundation of priority queues',
        e: 'A hash-based structure that retrieves elements in priority order in O(1) per operation',
        f: 'A self-balancing BST where in-order traversal always yields elements in heap order',
        mmr: 300,
        tags: ['Data Structures', 'Heap']
    },
    {
        question: 'What is the two-pointer technique?',
        a: 'A technique that uses two separate hash maps to find duplicate elements',
        b: 'A recursion strategy that divides a problem into two equal halves simultaneously',
        c: 'An algorithmic pattern using two indices that traverse a data structure — often from both ends toward the middle, or one fast and one slow — to solve problems in O(n) that would naively require O(n²)',
        d: 'A linear-time approach where two pointers move through an array or string simultaneously (e.g., one from each end, or a slow/fast pair) to detect cycles, find pairs summing to a target, or partition elements',
        e: 'A divide-and-conquer method that processes the left and right halves of an array in parallel',
        f: 'A caching technique that stores intermediate results at two checkpoints during traversal',
        mmr: 300,
        tags: ['Patterns', 'Arrays']
    },
    {
        question: 'What is dynamic programming?',
        a: 'A runtime code generation technique that compiles hot paths at execution time',
        b: 'A pattern for building recursive algorithms that always use memoisation',
        c: 'An algorithmic technique that solves complex problems by breaking them into overlapping subproblems, storing results to avoid redundant computation — applicable when a problem has optimal substructure and overlapping subproblems',
        d: 'A method of solving optimisation problems by caching solutions to subproblems (memoisation or tabulation), trading space for time — turning exponential brute-force into polynomial solutions for problems like knapsack, LCS, and shortest paths',
        e: 'A technique for converting any recursive algorithm into an iterative one using an explicit stack',
        f: 'A greedy algorithm variant that always picks the locally optimal choice at each step',
        mmr: 300,
        tags: ['Dynamic Programming', 'Patterns']
    },
    {
        question: 'What is memoisation?',
        a: 'A compiler flag that enables in-memory caching of compiled bytecode',
        b: 'A pattern that pre-computes all subproblem results bottom-up before solving the main problem',
        c: 'A top-down dynamic programming optimisation that caches the result of each function call so that repeated calls with the same arguments return the cached value instead of recomputing',
        d: 'A technique that stores results of expensive function calls in a lookup table (keyed by inputs), so subsequent calls with identical inputs are O(1) — converting exponential recursion to polynomial time',
        e: 'A garbage collection strategy that retains recently used objects in memory',
        f: 'A loop transformation that hoists invariant computations outside the loop body',
        mmr: 300,
        tags: ['Dynamic Programming', 'Patterns']
    },
    {
        question: 'What is a trie (prefix tree)?',
        a: 'A balanced BST optimised for string keys using lexicographic comparisons',
        b: 'A hash table variant that uses character codes to bucket string keys',
        c: 'A tree data structure where each node represents a character, edges spell out strings, and paths from root to leaf encode words — enabling O(m) insert and search where m is the string length',
        d: 'A prefix tree where shared prefixes are stored once, making it ideal for autocomplete, spell-check, and IP routing — with O(m) time complexity per operation independent of the number of stored strings',
        e: 'A compressed suffix array that stores all substrings of a text for pattern matching',
        f: 'A B-tree variant that indexes strings by their hash for O(1) lookup',
        mmr: 300,
        tags: ['Data Structures', 'Trie']
    },
    {
        question: 'What is the sliding window technique?',
        a: 'A cache eviction policy that retains the most recently accessed n elements',
        b: 'A two-pointer variant where both pointers always move in opposite directions',
        c: 'An algorithmic pattern that maintains a window (subarray or substring) of variable or fixed size, sliding it across the data structure to efficiently compute running aggregates without reprocessing overlapping elements',
        d: 'A linear-time technique that avoids nested loops by moving a window\'s start and end pointers forward, reusing previously computed state — used for max subarray sum, longest substring without repeats, and minimum window substring',
        e: 'A divide-and-conquer strategy that splits the input into fixed-size chunks for parallel processing',
        f: 'A dynamic programming pattern that tabulates results for all windows of size k simultaneously',
        mmr: 300,
        tags: ['Patterns', 'Arrays']
    },
    {
        question: 'How is a graph typically represented in code?',
        a: 'Only as a matrix of distances between every pair of nodes',
        b: 'As a sorted list of edges ranked by weight for greedy algorithms',
        c: 'The two primary representations are an adjacency matrix (2D array, O(V²) space, O(1) edge lookup) and an adjacency list (array of lists, O(V+E) space, efficient for sparse graphs)',
        d: 'Graphs are commonly stored as an adjacency list (each node maps to its neighbours — space-efficient for sparse graphs) or an adjacency matrix (fast edge-existence checks — better for dense graphs)',
        e: 'As a min-heap of nodes sorted by their degree for BFS traversal',
        f: 'As a trie where each level represents a graph layer in BFS order',
        mmr: 300,
        tags: ['Graphs', 'Data Structures']
    },
    {
        question: 'What is Dijkstra\'s algorithm?',
        a: 'A DFS-based algorithm that finds the longest path in a directed acyclic graph',
        b: 'A divide-and-conquer algorithm for finding strongly connected components',
        c: 'A greedy shortest-path algorithm that finds the minimum-cost path from a source to all other nodes in a weighted graph with non-negative edge weights, using a priority queue to always expand the cheapest unvisited node',
        d: 'A single-source shortest-path algorithm that greedily selects the next closest unvisited node using a min-heap, running in O((V+E) log V) — correct for graphs with non-negative weights but not for negative edges',
        e: 'A dynamic programming algorithm that computes all-pairs shortest paths in O(V³)',
        f: 'A topological sort-based algorithm for shortest paths in weighted DAGs',
        mmr: 300,
        tags: ['Graphs', 'Shortest Path']
    }
];
exports.default = softwareEngineerQuestions;
