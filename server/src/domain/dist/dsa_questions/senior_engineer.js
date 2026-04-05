"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorEngineerQuestions = [
    {
        question: 'What is the difference between Dijkstra\'s and Bellman-Ford algorithms?',
        a: 'Dijkstra is for undirected graphs; Bellman-Ford is for directed graphs only',
        b: 'Dijkstra finds all-pairs shortest paths; Bellman-Ford finds single-source paths',
        c: 'Dijkstra is faster (O((V+E) log V)) but requires non-negative edge weights; Bellman-Ford handles negative weights and detects negative cycles but runs in O(VE)',
        d: 'Dijkstra uses a greedy priority queue approach and fails with negative edges; Bellman-Ford relaxes all edges V-1 times, handles negative weights, and can detect negative cycles at the cost of higher time complexity',
        e: 'Dijkstra uses dynamic programming; Bellman-Ford uses a greedy approach',
        f: 'Dijkstra works only on DAGs; Bellman-Ford requires undirected graphs',
        mmr: 350,
        tags: ['Graphs', 'Shortest Path']
    },
    {
        question: 'What is a segment tree?',
        a: 'A trie variant that stores string segments for substring search',
        b: 'A B-tree optimised for range queries on disk-resident data',
        c: 'A binary tree data structure built over an array that enables O(log n) range queries (e.g., sum, min, max over a subarray) and O(log n) point updates by storing aggregate values at each node',
        d: 'A tree where each node stores an aggregate (sum/min/max) over a range of array elements — enabling both range queries and updates in O(log n) by traversing at most O(log n) nodes per operation',
        e: 'A self-balancing BST that indexes array segments for O(1) prefix sum queries',
        f: 'A data structure for 2D range queries that partitions space into quadrants recursively',
        mmr: 350,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'What is topological sorting?',
        a: 'A sorting algorithm that orders nodes in a graph by their edge weights',
        b: 'A BFS-based traversal that visits all nodes in alphabetical order',
        c: 'A linear ordering of vertices in a directed acyclic graph (DAG) such that for every directed edge u→v, u comes before v — used for dependency resolution, build systems, and scheduling',
        d: 'An ordering of nodes in a DAG where every node appears before all nodes it has edges to — computed in O(V+E) via DFS post-order or Kahn\'s algorithm using in-degree counts',
        e: 'A sort that arranges graph nodes by descending degree for greedy colouring',
        f: 'An algorithm that finds the strongly connected components of a directed graph',
        mmr: 350,
        tags: ['Graphs', 'Algorithms']
    },
    {
        question: 'What is the 0/1 knapsack problem?',
        a: 'A sorting problem that arranges items by weight-to-value ratio greedily',
        b: 'A graph problem that finds the shortest path through items of varying cost',
        c: 'A classic dynamic programming problem: given items with weights and values, and a capacity-limited knapsack, find the subset of items that maximises total value without exceeding the capacity — where each item can be taken at most once',
        d: 'An optimisation problem solvable in O(n·W) with DP (n=items, W=capacity), where dp[i][w] = max value using first i items with weight limit w — the "0/1" means each item is either fully included or excluded',
        e: 'A greedy problem solved optimally by always picking the highest value-per-weight item',
        f: 'A divide-and-conquer problem where the knapsack is split into independent subproblems',
        mmr: 350,
        tags: ['Dynamic Programming', 'Classic Problems']
    },
    {
        question: 'What are the time complexities of heap operations?',
        a: 'Insert O(1), extract-min O(1), build-heap O(n log n)',
        b: 'Insert O(log n), extract-min O(1), build-heap O(n log n)',
        c: 'Insert O(log n) (sift-up), extract-min/max O(log n) (sift-down), peek O(1), and build-heap O(n) — the last being non-obvious since sifting down from the middle is cheaper than from the top',
        d: 'Heap operations: insert O(log n) via bubble-up, extract-min O(log n) via heapify-down, find-min O(1) (root access), build-heap O(n) using Floyd\'s bottom-up heapification',
        e: 'Insert O(n), extract-min O(log n), peek O(1), build-heap O(n log n)',
        f: 'All heap operations are O(log n); build-heap is O(n log n) due to n insertions',
        mmr: 350,
        tags: ['Data Structures', 'Heap', 'Complexity']
    },
    {
        question: 'What is a union-find (disjoint set union) data structure?',
        a: 'A sorted set that merges two sorted arrays in O(n) with merge sort logic',
        b: 'A hash table that groups keys into equivalence classes using chaining',
        c: 'A data structure that tracks a partition of elements into disjoint sets, supporting near-O(1) amortised find (which set an element belongs to) and union (merge two sets) operations via path compression and union by rank',
        d: 'A forest-based structure for maintaining connected components — find returns the root representative, union merges two trees; with path compression and union by rank, both operations are effectively O(α(n)) — near constant time',
        e: 'A balanced BST that supports set union in O(log n) by merging sorted sequences',
        f: 'A linked list of sets that concatenates in O(1) using pointer swaps',
        mmr: 350,
        tags: ['Data Structures', 'Graphs']
    },
    {
        question: 'What is amortised analysis?',
        a: 'An analysis technique that averages the best and worst case to get expected complexity',
        b: 'A probabilistic method that computes average complexity over random inputs',
        c: 'A method of analysing the average cost per operation over a sequence of operations, useful when occasional expensive operations are offset by many cheap ones — e.g., dynamic array doubling',
        d: 'An analysis framework (using aggregate, accounting, or potential methods) that spreads the cost of infrequent expensive operations across a sequence — proving O(1) amortised for dynamic array append despite O(n) resize events',
        e: 'A complexity class where all operations are guaranteed to run in O(1) time',
        f: 'A worst-case analysis that adds a constant overhead to account for memory allocation costs',
        mmr: 350,
        tags: ['Complexity', 'Analysis']
    },
    {
        question: 'What is backtracking?',
        a: 'A technique for undoing recent git commits to restore a prior state',
        b: 'A loop optimisation that stores previous iteration results to skip recomputation',
        c: 'An algorithmic technique that incrementally builds candidates for a solution and abandons (backtracks) a candidate as soon as it determines it cannot lead to a valid solution — used for constraint satisfaction problems',
        d: 'A recursive search strategy that explores candidate solutions and prunes branches early when a partial candidate violates constraints — the basis of N-Queens, Sudoku solvers, permutations, and subset generation',
        e: 'A graph traversal that returns to the start node after visiting all reachable nodes',
        f: 'A dynamic programming variant that reconstructs the optimal solution path after tabulation',
        mmr: 350,
        tags: ['Algorithms', 'Patterns']
    },
    {
        question: 'What is a red-black tree?',
        a: 'A binary tree where nodes are coloured alternately to speed up level-order traversal',
        b: 'A complete binary tree where red nodes are leaves and black nodes are internal',
        c: 'A self-balancing binary search tree where each node is coloured red or black, maintaining balance via colouring rules that ensure no path is more than twice as long as any other — guaranteeing O(log n) operations',
        d: 'A BST with an additional colour bit per node and invariants (e.g., no two adjacent red nodes, equal black-height on all paths) that keep the tree height O(log n), ensuring worst-case O(log n) insert, delete, and search',
        e: 'A B-tree variant that alternates between red and black levels to reduce disk I/O',
        f: 'A trie where leaf nodes are red and internal nodes are black for efficient prefix search',
        mmr: 350,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'What is the Floyd-Warshall algorithm?',
        a: 'A single-source shortest-path algorithm for dense graphs using matrix multiplication',
        b: 'A greedy algorithm for finding minimum spanning trees in weighted graphs',
        c: 'A dynamic programming algorithm that computes shortest paths between all pairs of vertices in O(V³) time and O(V²) space, handling negative edge weights and detecting negative cycles',
        d: 'An all-pairs shortest-path algorithm using a 3D DP table where dp[k][i][j] = shortest path from i to j using only vertices 1..k as intermediates — runs in O(V³) and handles negative weights unlike Dijkstra',
        e: 'A divide-and-conquer shortest-path algorithm that runs in O(V² log V) using matrix exponentiation',
        f: 'A BFS-based algorithm that finds shortest paths in unweighted directed graphs in O(V+E)',
        mmr: 350,
        tags: ['Graphs', 'Dynamic Programming']
    }
];
exports.default = seniorEngineerQuestions;
