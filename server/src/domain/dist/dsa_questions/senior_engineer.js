"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorEngineerQuestions = [
    {
        question: 'Some edges in your cost graph are negative (cashback). Dijkstra now returns wrong paths. Why?',
        a: 'Dijkstra needs an undirected graph, and cashback made yours directed',
        b: 'Dijkstra solves all-pairs paths, so a single source was the wrong query',
        c: 'It settles each node greedily, so a later negative edge cannot revise it',
        d: 'Its greedy choice assumes costs only rise, so Bellman-Ford is needed',
        e: 'Dijkstra is dynamic programming and cannot express a negative transition',
        f: 'Dijkstra requires an acyclic graph, and negative edges introduce cycles',
        mmr: 350,
        tags: ['Graphs', 'Shortest Path']
    },
    {
        question: 'Range sums over an array that is also being updated constantly. Prefix sums no longer work.',
        a: 'A trie over the array segments, searched as though they were strings',
        b: 'A B-tree, which is tuned for range queries against on-disk data',
        c: 'A segment tree, giving O(log n) for both the query and the update',
        d: 'A tree whose nodes each cache an aggregate over one slice',
        e: 'A balanced BST indexing the segments to keep prefix sums at O(1)',
        f: 'A structure recursively partitioning the plane into quadrants',
        mmr: 350,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'A build system must order tasks so nothing runs before its dependencies. What is it computing?',
        a: 'An ordering of the tasks by the weights attached to their edges',
        b: 'A breadth-first traversal visiting the tasks in alphabetical order',
        c: 'A topological sort — a DAG ordering where every edge points forward',
        d: 'An order placing each dependency ahead of whatever needs it',
        e: 'An arrangement by descending degree, ready for a greedy colouring',
        f: 'The strongly connected components, which reveal the build groups',
        mmr: 350,
        tags: ['Graphs', 'Algorithms']
    },
    {
        question: 'What is the 0/1 knapsack problem?',
        a: 'A sorting problem ordering items greedily by their weight-to-value ratio',
        b: 'A graph problem seeking the cheapest path through items of varying cost',
        c: 'Maximise value under a capacity limit, taking each item at most once',
        d: 'A DP problem solved in O(n·W) over items and remaining capacity',
        e: 'A problem solved optimally by always taking the best value-per-weight item',
        f: 'A divide-and-conquer problem splitting the sack into independent halves',
        mmr: 350,
        tags: ['Dynamic Programming', 'Classic Problems']
    },
    {
        question: 'What are the time complexities of heap operations?',
        a: 'Insert O(1), extract-min O(1), and build-heap O(n log n) overall',
        b: 'Insert O(log n), extract-min O(1), and build-heap O(n log n) overall',
        c: 'Insert and extract are O(log n), peek is O(1), and build-heap is O(n)',
        d: 'Everything is logarithmic except peek, and except building the heap',
        e: 'Insert O(n), extract-min O(log n), peek O(1), build-heap O(n log n)',
        f: 'Every operation is O(log n), and build-heap is O(n log n) from n inserts',
        mmr: 350,
        tags: ['Data Structures', 'Heap', 'Complexity']
    },
    {
        question: 'Millions of "these two accounts are the same person" merges, then "same group?" queries.',
        a: 'Merge two sorted arrays each time, using ordinary merge sort logic',
        b: 'A hash table grouping the accounts by separate chaining on the key',
        c: 'Union-find, where path compression keeps both operations near constant',
        d: 'A forest where find returns a representative and union joins two trees',
        e: 'A balanced BST supporting the merges in O(log n) per operation',
        f: 'A linked list of groups, concatenated in O(1) by swapping pointers',
        mmr: 350,
        tags: ['Data Structures', 'Graphs']
    },
    {
        question: 'Appending to a dynamic array is usually O(1) but occasionally O(n). How do you state its cost?',
        a: 'Average the best and worst case to get an expected complexity',
        b: 'Compute the average across random inputs, as a probabilistic bound',
        c: 'Amortised O(1) — the rare resize is paid for by cheap appends',
        d: 'O(1) amortised, since doubling makes resizes exponentially rarer',
        e: 'O(1) outright, because every operation is guaranteed constant time',
        f: 'O(n) worst case plus a constant covering the allocation overhead',
        mmr: 350,
        tags: ['Complexity', 'Analysis']
    },
    {
        question: 'A Sudoku solver must try values and undo them when a row later becomes unsatisfiable.',
        a: 'Reverting recent commits to restore the grid to an earlier state',
        b: 'Storing each iteration\'s result so the next pass can skip recomputation',
        c: 'Backtracking — abandon a candidate the moment it cannot be completed',
        d: 'Recursive search that prunes as soon as a constraint is violated',
        e: 'A traversal returning to the start once every reachable cell is seen',
        f: 'Reconstructing the optimal path once the DP table has been filled',
        mmr: 350,
        tags: ['Algorithms', 'Patterns']
    },
    {
        question: 'What is a red-black tree?',
        a: 'A binary tree colouring nodes alternately to speed up level-order traversal',
        b: 'A complete binary tree whose red nodes are leaves and black nodes internal',
        c: 'A self-balancing BST whose colour rules keep any path within twice any other',
        d: 'A BST with one colour bit per node, whose invariants bound the height',
        e: 'A B-tree variant alternating red and black levels to cut down on disk I/O',
        f: 'A trie with red leaves and black internal nodes for faster prefix search',
        mmr: 350,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'You need the distance between every pair of 400 cities, and some routes have negative cost.',
        a: 'A single-source pass over the dense graph using matrix multiplication',
        b: 'A greedy pass building the minimum spanning tree over the cities',
        c: 'Floyd-Warshall — all pairs in O(V³), and negative edges are fine',
        d: 'A triple loop relaxing each pair through every intermediate city',
        e: 'A divide-and-conquer pass running in O(V² log V) by exponentiation',
        f: 'A breadth-first pass, which handles all pairs in O(V+E) per source',
        mmr: 350,
        tags: ['Graphs', 'Dynamic Programming']
    }
];
exports.default = seniorEngineerQuestions;
