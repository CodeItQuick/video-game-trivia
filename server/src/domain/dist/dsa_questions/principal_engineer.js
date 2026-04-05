"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalEngineerQuestions = [
    {
        question: 'What is the P vs NP problem?',
        a: 'The question of whether polynomial-time algorithms are always faster than linear ones',
        b: 'A sorting complexity question asking whether all comparison sorts can be made O(n)',
        c: 'One of the Millennium Prize Problems asking whether every problem whose solution can be verified in polynomial time (NP) can also be solved in polynomial time (P), with profound implications for cryptography and optimisation',
        d: 'The unsolved question of whether P = NP — i.e., if a solution can be checked quickly (NP), can it always be found quickly (P)? Most researchers believe P ≠ NP; a proof either way would transform mathematics and computing',
        e: 'A question about whether parallel (P) algorithms can simulate non-deterministic (NP) ones in polynomial time',
        f: 'A theorem proving that polynomial algorithms always have better average-case complexity than non-polynomial ones',
        mmr: 400,
        tags: ['Theory', 'Complexity']
    },
    {
        question: 'What is the Master Theorem?',
        a: 'A theorem that proves all divide-and-conquer algorithms run in O(n log n)',
        b: 'A formula that calculates the exact number of recursive calls in a recursion tree',
        c: 'A formula for solving divide-and-conquer recurrences of the form T(n) = aT(n/b) + f(n), giving closed-form complexity based on comparing f(n) to n^(log_b a) — covering merge sort, binary search, and Strassen\'s algorithm',
        d: 'A theorem providing O-notation solutions for recurrences T(n) = aT(n/b) + Θ(n^c): if log_b(a) > c → T(n)=Θ(n^log_b(a)); if equal → Θ(n^c log n); if log_b(a) < c → Θ(n^c) — eliminating the need to unroll recursion trees',
        e: 'A theorem stating that all recursive algorithms with T(n) = T(n-1) + O(1) run in O(n)',
        f: 'A generalisation of the recursion tree method that applies to non-integer branching factors',
        mmr: 400,
        tags: ['Complexity', 'Theory']
    },
    {
        question: 'Why is building a heap O(n) and not O(n log n)?',
        a: 'Because heaps are stored as arrays and array initialisation is always O(n)',
        b: 'Because the heap property only needs to be checked for leaf nodes, which are half the array',
        c: 'Because Floyd\'s heapify-down algorithm starts from the middle of the array and most nodes are near the leaves where sift-down distances are short — the total work sums to O(n) via a geometric series',
        d: 'Building a heap bottom-up (sifting down from n/2 to root) costs O(h) per node at height h; summing over all heights gives Σ n/2^h · h = O(n), because most nodes are at low heights — counterintuitively cheaper than n individual insertions (O(n log n))',
        e: 'Because heapify-down at the root takes O(1) and only the root needs to be heapified',
        f: 'Because heaps are complete binary trees and complete trees can be initialised in linear time using BFS',
        mmr: 400,
        tags: ['Data Structures', 'Heap', 'Complexity']
    },
    {
        question: 'What is a skip list?',
        a: 'A linked list variant that skips deleted nodes without compacting memory',
        b: 'An array structure that skips elements in exponential steps for binary-search-like access',
        c: 'A probabilistic data structure consisting of layered linked lists where higher layers skip over more elements, achieving O(log n) expected time for search, insertion, and deletion — an alternative to balanced BSTs',
        d: 'A randomised layered list where each element appears in successively sparser layers with probability p, enabling O(log n) expected operations with simpler implementation than red-black trees — used in Redis sorted sets',
        e: 'A cache-friendly tree structure that stores elements in contiguous memory blocks for CPU prefetching',
        f: 'A variant of a doubly-linked list that maintains a separate sorted index layer for O(1) lookups',
        mmr: 400,
        tags: ['Data Structures', 'Probabilistic']
    },
    {
        question: 'What is the Aho-Corasick algorithm?',
        a: 'A single-pattern string search algorithm that runs in O(n + m) using a suffix array',
        b: 'A regular expression engine that compiles patterns into a deterministic finite automaton',
        c: 'A multi-pattern string matching algorithm that builds a trie of patterns augmented with failure links (like KMP), enabling simultaneous search for all patterns in O(n + m + z) where z is the number of matches',
        d: 'An algorithm that constructs a finite automaton from a trie of k patterns with failure and output links, then scans the text once in O(n) to find all occurrences of all patterns — used in network intrusion detection and virus scanning',
        e: 'A suffix tree algorithm that preprocesses a text in O(n) for O(m) pattern matching',
        f: 'A dynamic programming algorithm for approximate string matching with edit distance ≤ k',
        mmr: 400,
        tags: ['Strings', 'Algorithms']
    },
    {
        question: 'What is the difference between divide-and-conquer and dynamic programming?',
        a: 'Divide-and-conquer uses iteration; dynamic programming uses recursion',
        b: 'Divide-and-conquer is for sorting; dynamic programming is for graph problems only',
        c: 'Divide-and-conquer splits problems into independent subproblems (solving each once), while dynamic programming handles overlapping subproblems (caching results to avoid recomputation) — both use optimal substructure',
        d: 'Both break problems into subproblems, but divide-and-conquer subproblems do not overlap (e.g., merge sort), while DP subproblems share repeated computations (e.g., Fibonacci, knapsack) — DP adds memoisation/tabulation to avoid the exponential blowup',
        e: 'Divide-and-conquer always achieves O(n log n); DP is typically O(n²) or worse',
        f: 'Divide-and-conquer is a top-down strategy; DP is exclusively bottom-up tabulation',
        mmr: 400,
        tags: ['Algorithms', 'Patterns']
    },
    {
        question: 'What is a B-tree and why is it used in databases?',
        a: 'A binary tree balanced using AVL rotations, chosen for its O(1) disk read performance',
        b: 'A compressed trie used by database engines to index string columns efficiently',
        c: 'A self-balancing tree of order m where each node holds up to m-1 keys and m children, keeping all leaves at the same depth and maximising node fan-out to minimise disk I/O for range queries and lookups',
        d: 'A generalisation of BSTs designed for disk-based storage: wide nodes that fit into disk blocks minimise the tree height, reducing the number of expensive I/O operations — the reason PostgreSQL, InnoDB, and most databases use B-trees/B+ trees for indexes',
        e: 'A balanced BST that caches hot pages in memory using an LRU eviction policy',
        f: 'A hash-tree hybrid that uses B-tree structure for range queries and hashing for point lookups',
        mmr: 400,
        tags: ['Data Structures', 'Trees', 'Databases']
    },
    {
        question: 'What is the Rabin-Karp algorithm?',
        a: 'A suffix array construction algorithm that runs in O(n log n) for pattern matching',
        b: 'A BFS-based algorithm that finds all occurrences of a pattern using a trie',
        c: 'A string search algorithm that uses a rolling hash to compare the pattern\'s hash against each window hash in the text, achieving O(n+m) average-case time and enabling efficient multi-pattern search',
        d: 'A hashing-based pattern matching algorithm where a rolling hash slides over the text in O(1) per step — expected O(n+m) with few hash collisions, and naturally extensible to searching multiple patterns simultaneously',
        e: 'A dynamic programming algorithm for longest common substring that runs in O(n·m)',
        f: 'A divide-and-conquer string algorithm that splits text at delimiters for parallel pattern search',
        mmr: 400,
        tags: ['Strings', 'Algorithms']
    },
    {
        question: 'What is heavy-light decomposition (HLD)?',
        a: 'A graph partitioning technique that separates dense and sparse subgraphs for Dijkstra',
        b: 'A tree balancing method that redistributes heavy subtrees to reduce AVL rotation count',
        c: 'A tree decomposition technique that chains heavy paths (always descending into the heaviest child) to flatten a tree into an array, enabling O(log² n) path queries using a segment tree on top',
        d: 'An HLD decomposes a tree into O(log n) heavy chains by always following the child with the largest subtree — once flattened to an array, segment tree operations on tree paths run in O(log² n), used in competitive programming for path sum/min queries',
        e: 'A divide-and-conquer decomposition that splits a tree at its centroid for O(n log n) distance queries',
        f: 'A tree traversal strategy that processes heavy nodes first to reduce cache misses in DFS',
        mmr: 400,
        tags: ['Trees', 'Advanced Algorithms']
    },
    {
        question: 'What is the significance of the lower bound Ω(n log n) for comparison-based sorting?',
        a: 'It means all sorting algorithms will always be slower than O(n log n) on random inputs',
        b: 'It proves that quicksort is always the fastest comparison sort in the average case',
        c: 'It is an information-theoretic lower bound proving that any comparison-based sorting algorithm must make at least Ω(n log n) comparisons in the worst case, as there are n! possible orderings and each comparison resolves at most one binary decision',
        d: 'Derived from a decision tree argument: sorting n elements requires distinguishing n! permutations; a binary decision tree needs height ≥ log₂(n!) = Ω(n log n) by Stirling\'s approximation — so merge sort and heapsort are asymptotically optimal comparison sorts',
        e: 'It shows that O(n) sorting is impossible for any input, even with extra memory or non-comparison operations',
        f: 'It implies that sorting algorithms using randomisation like quicksort cannot achieve better than O(n log n) expected time',
        mmr: 400,
        tags: ['Sorting', 'Theory', 'Complexity']
    }
];
exports.default = principalEngineerQuestions;
