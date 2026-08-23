"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalEngineerQuestions = [
    {
        question: 'What is the P vs NP problem?',
        a: 'Whether polynomial-time algorithms are always faster than linear-time ones',
        b: 'Whether every comparison-based sorting algorithm can be reduced to O(n)',
        c: 'Whether everything verifiable in polynomial time is also solvable in it',
        d: 'Whether checking a solution quickly means finding it quickly',
        e: 'Whether parallel algorithms can simulate non-deterministic ones in polynomial time',
        f: 'A theorem showing polynomial algorithms beat non-polynomial ones on average',
        mmr: 400,
        tags: ['Theory', 'Complexity']
    },
    {
        question: 'You have the recurrence T(n) = 2T(n/2) + O(n). What gets you the complexity fastest?',
        a: 'A theorem stating divide-and-conquer recurrences are all O(n log n)',
        b: 'Counting the recursive calls the tree makes and multiplying through',
        c: 'The Master Theorem, comparing the split cost against the work per level',
        d: 'A standard form that returns the answer without unrolling the tree',
        e: 'The result for T(n) = T(n-1) + O(1) recurrences, which is O(n)',
        f: 'A generalised tree method covering non-integer branching factors',
        mmr: 400,
        tags: ['Complexity', 'Theory']
    },
    {
        question: 'Why is building a heap O(n) and not O(n log n)?',
        a: 'Because heaps live in arrays and array initialisation is linear anyway',
        b: 'Because only the leaf nodes need checking, and they are half the array',
        c: 'Most nodes sit near the leaves, so their sift-downs are short and the sum converges',
        d: 'Sifting down from the middle is cheap because few nodes are tall',
        e: 'Because heapify at the root is O(1) and the root is the only node needing it',
        f: 'Because complete binary trees can always be initialised linearly using BFS',
        mmr: 400,
        tags: ['Data Structures', 'Heap', 'Complexity']
    },
    {
        question: 'You want ordered set operations at balanced-tree speed without writing rotation code.',
        a: 'A linked list that skips over deleted nodes instead of compacting',
        b: 'An array stepped exponentially to imitate binary search access',
        c: 'A skip list — layered lists giving O(log n) expected, no rebalancing',
        d: 'A randomised structure that reaches tree performance probabilistically',
        e: 'A cache-friendly tree laid out contiguously to help CPU prefetching',
        f: 'A doubly-linked list with a sorted side index for O(1) lookups',
        mmr: 400,
        tags: ['Data Structures', 'Probabilistic']
    },
    {
        question: 'An intrusion detector must match 10,000 signatures against a stream in one pass.',
        a: 'A single-pattern search over a suffix array, repeated per signature',
        b: 'A regex engine compiling all the signatures into one large automaton',
        c: 'Aho-Corasick — a trie of the patterns with failure links between them',
        d: 'One scan finding every occurrence of every pattern simultaneously',
        e: 'A suffix tree over the stream, giving O(m) per signature lookup',
        f: 'Approximate matching within a bounded edit distance for each signature',
        mmr: 400,
        tags: ['Strings', 'Algorithms']
    },
    {
        question: 'What is the difference between divide-and-conquer and dynamic programming?',
        a: 'Divide-and-conquer iterates, whereas dynamic programming works recursively',
        b: 'Divide-and-conquer handles sorting and dynamic programming handles graphs',
        c: 'Divide-and-conquer subproblems are independent; DP subproblems overlap and are cached',
        d: 'Both split the problem, but only one repeats the same work',
        e: 'Divide-and-conquer always reaches O(n log n) while DP is O(n²) or worse',
        f: 'Divide-and-conquer works top-down and DP is exclusively bottom-up tabulation',
        mmr: 400,
        tags: ['Algorithms', 'Patterns']
    },
    {
        question: 'Both are O(log n). So why do databases index with B-trees rather than red-black trees?',
        a: 'Because AVL-style balancing gives B-trees constant-time disk reads',
        b: 'Because B-trees compress the string columns that indexes usually cover',
        c: 'High fan-out keeps the tree shallow, and each level is a seek',
        d: 'A node fills a disk block, so fewer reads reach a key',
        e: 'Because B-trees cache their hot pages in memory under an LRU policy',
        f: 'Because B-trees serve ranges while hashing serves the point lookups',
        mmr: 400,
        tags: ['Data Structures', 'Trees', 'Databases']
    },
    {
        question: 'Comparing a document against a corpus for reused passages. Which matching approach?',
        a: 'Build a suffix array over the corpus in O(n log n) beforehand',
        b: 'Traverse a trie of the corpus breadth-first to find each passage',
        c: 'Rabin-Karp — hash each window, and compare hashes instead of text',
        d: 'A rolling hash updated in O(1) as the window slides forward',
        e: 'Longest common substring by dynamic programming, in O(n·m) time',
        f: 'Split both texts at delimiters and search the pieces in parallel',
        mmr: 400,
        tags: ['Strings', 'Algorithms']
    },
    {
        question: 'What is heavy-light decomposition (HLD)?',
        a: 'A partitioning technique separating dense from sparse subgraphs for Dijkstra',
        b: 'A balancing method redistributing heavy subtrees to cut AVL rotation counts',
        c: 'Chaining heavy paths to flatten a tree, giving O(log² n) path queries',
        d: 'Always descending into the largest child, so a tree becomes an array',
        e: 'A decomposition splitting a tree at its centroid for O(n log n) distance queries',
        f: 'A traversal order visiting heavy nodes first to reduce cache misses in DFS',
        mmr: 400,
        tags: ['Trees', 'Advanced Algorithms']
    },
    {
        question: 'A vendor claims an O(n) general-purpose comparison sort. What is your response?',
        a: 'Plausible — the bound only describes random inputs, not engineered ones',
        b: 'Plausible, since quicksort already beats the bound in the average case',
        c: 'Impossible: n! orderings force Ω(n log n) comparisons in the worst case',
        d: 'A decision tree separating n! permutations cannot be shorter than log₂(n!)',
        e: 'Impossible, since no amount of extra memory can ever produce linear sorting',
        f: 'Impossible, because randomised sorts cannot beat the bound in expectation',
        mmr: 400,
        tags: ['Sorting', 'Theory', 'Complexity']
    }
];
exports.default = principalEngineerQuestions;
