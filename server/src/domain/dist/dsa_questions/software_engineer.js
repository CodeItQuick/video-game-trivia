"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareEngineerQuestions = [
    {
        question: 'What is the average-case time complexity of quicksort?',
        a: 'O(n²), because pivot selection is unreliable and always degrades badly',
        b: 'O(n), since the partition step splits the array exactly in half each time',
        c: 'O(n log n) — balanced pivots give log n levels, each doing O(n) work',
        d: 'O(n log n) on average, degrading to O(n²) when the pivots are poor',
        e: 'O(log n), since the divide step throws away half the data each call',
        f: 'O(n log² n), because merging after the partition adds a second log factor',
        mmr: 300,
        tags: ['Sorting', 'Complexity']
    },
    {
        question: 'A sort must never exceed n log n, even on adversarial input. What does merge sort cost you?',
        a: 'Nothing extra — merge sort achieves the guarantee entirely in place',
        b: 'Its guarantee is only average-case, so adversarial input still hurts',
        c: 'A scratch buffer as large as the input, which the merge step requires',
        d: 'O(n) extra memory, in exchange for the worst-case guarantee',
        e: 'Only the recursion stack, which is O(log n) and rarely a problem',
        f: 'Repeated full-array scans, which push it back towards quadratic time',
        mmr: 300,
        tags: ['Sorting', 'Complexity']
    },
    {
        question: 'Jobs arrive continuously and you always need the highest-priority one next. Which structure?',
        a: 'A sorted array, since it gives O(1) access to both ends at once',
        b: 'A balanced BST kept in heap order so lookups stay fast',
        c: 'A heap — the extreme sits at the root, inserts cost O(log n)',
        d: 'A binary heap, which beats re-sorting the queue on every arrival',
        e: 'A hash-based structure retrieving by priority in constant time',
        f: 'A BST whose in-order traversal happens to yield heap ordering',
        mmr: 300,
        tags: ['Data Structures', 'Heap']
    },
    {
        question: 'Find two values in a sorted array summing to a target, without the nested loop.',
        a: 'Build two hash maps and intersect them to find the matching pair',
        b: 'Split the array in half recursively and solve both sides at once',
        c: 'Two pointers from each end, moving inward by comparing against the target',
        d: 'Walk with two cursors rather than nesting one loop inside another',
        e: 'Process the two halves in parallel and combine the candidate pairs',
        f: 'Cache running sums at checkpoints and look the complement up later',
        mmr: 300,
        tags: ['Patterns', 'Arrays']
    },
    {
        question: 'What is dynamic programming?',
        a: 'A runtime technique compiling the hot code paths during execution',
        b: 'A way of writing recursive algorithms so they always use memoisation',
        c: 'Solving overlapping subproblems once and reusing the stored results',
        d: 'Trading memory for time by caching answers to repeated subproblems',
        e: 'A technique converting any recursive algorithm into an iterative one',
        f: 'A greedy variant that takes the locally optimal choice at every step',
        mmr: 300,
        tags: ['Dynamic Programming', 'Patterns']
    },
    {
        question: 'A naive recursive `fib(40)` runs for minutes. What is the smallest change that fixes it?',
        a: 'Compile the hot path at runtime so the recursion executes faster',
        b: 'Precompute every value bottom-up before the first call is made',
        c: 'Memoise it — cache each result by argument so repeats return at once',
        d: 'Add a lookup table, since the same subproblems recur constantly',
        e: 'Keep recently computed frames alive so the collector cannot reclaim them',
        f: 'Hoist the invariant part of the computation outside the recursive call',
        mmr: 300,
        tags: ['Dynamic Programming', 'Patterns']
    },
    {
        question: 'Autocomplete over a million words, where prefix lookup must not scale with dictionary size.',
        a: 'A balanced BST over the words, compared lexicographically at each node',
        b: 'A hash table bucketing the words by their leading character codes',
        c: 'A trie, where lookup costs O(m) in the prefix length alone',
        d: 'A prefix tree, since shared prefixes are walked once and stored once',
        e: 'A compressed suffix array holding every substring for fast matching',
        f: 'A B-tree indexing each word by its hash for constant-time retrieval',
        mmr: 300,
        tags: ['Data Structures', 'Trie']
    },
    {
        question: 'Longest substring with no repeated character, in a single pass. What is the shape?',
        a: 'Evict the least recently seen character once the window is full',
        b: 'Two pointers moving inward from the two ends of the string',
        c: 'A window whose ends both advance, carrying the seen-set along with it',
        d: 'Grow the right edge and pull the left edge forward on a repeat',
        e: 'Split the string into fixed chunks and solve each of them in parallel',
        f: 'Tabulate the answer for every window of size k and take the maximum',
        mmr: 300,
        tags: ['Patterns', 'Arrays']
    },
    {
        question: 'How is a graph typically represented in code?',
        a: 'Only as a matrix holding the distance between every pair of nodes',
        b: 'As a list of edges sorted by weight, ready for the greedy algorithms',
        c: 'An adjacency matrix costing O(V²) space, or an adjacency list costing O(V+E)',
        d: 'A list of neighbours per node, or a matrix when the graph is dense',
        e: 'As a min-heap of nodes ordered by degree, ready for BFS traversal',
        f: 'As a trie in which each level corresponds to one BFS layer of the graph',
        mmr: 300,
        tags: ['Graphs', 'Data Structures']
    },
    {
        question: 'Cheapest route across a road network where every road has a positive cost. Which algorithm?',
        a: 'A DFS-based search, which finds the longest path through the network',
        b: 'A divide-and-conquer pass locating the strongly connected components',
        c: 'Dijkstra — greedy single-source, and valid because no cost is negative',
        d: 'Repeatedly expand the cheapest unvisited node until all are settled',
        e: 'Floyd-Warshall, computing every pair of shortest paths in O(V³)',
        f: 'A topological-sort-based pass, which needs the graph to be acyclic',
        mmr: 300,
        tags: ['Graphs', 'Shortest Path']
    }
];
exports.default = softwareEngineerQuestions;
