"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDeveloperQuestions = [
    {
        question: 'What is Big O notation?',
        a: 'A notation for measuring the exact CPU cycles an algorithm will consume',
        b: 'A grading system that ranks algorithms by how readable their code is',
        c: 'A description of how cost grows with input size, ignoring constants',
        d: 'The upper bound on an algorithm\'s time or space as input grows',
        e: 'A notation describing the average-case performance of the sorting algorithms',
        f: 'A benchmarking standard comparing execution times measured in milliseconds',
        mmr: 250,
        tags: ['Complexity', 'Fundamentals']
    },
    {
        question: 'You are implementing undo in an editor. Which structure holds the history?',
        a: 'One giving random access to any past action by its index',
        b: 'One keeping the actions sorted so binary search can find them',
        c: 'A stack, since the most recent action is the one to undo first',
        d: 'Something last-in-first-out, pushed on each edit and popped to undo',
        e: 'A list of pointers allowing an action to be spliced in anywhere',
        f: 'A circular buffer discarding the oldest action whenever it fills up',
        mmr: 250,
        tags: ['Data Structures', 'Stack']
    },
    {
        question: 'What is a queue data structure?',
        a: 'A structure that removes elements from the same end they entered',
        b: 'A structure that keeps its elements in descending order of priority',
        c: 'A linear structure following first-in-first-out, added at the back, removed at the front',
        d: 'A collection where the first item added is the first one out',
        e: 'A doubly-linked list supporting O(1) random access to any index',
        f: 'A structure returning the minimum element regardless of insertion order',
        mmr: 250,
        tags: ['Data Structures', 'Queue']
    },
    {
        question: 'You insert into the middle of a long sequence constantly and rarely read by position.',
        a: 'A sorted array, so that binary search stays available for reads',
        b: 'A hash map, since key-value storage gives constant-time access',
        c: 'A linked list — insertion is cheap once you hold the position',
        d: 'A chain of nodes, accepting that indexing now costs a walk',
        e: 'A binary tree, giving every node at most two children below it',
        f: 'A contiguous array, since fixed intervals make the memory layout simple',
        mmr: 250,
        tags: ['Data Structures', 'Linked List']
    },
    {
        question: 'What is a binary search tree (BST)?',
        a: 'A tree where every node has two children and the root is smallest',
        b: 'A balanced tree guaranteeing O(log n) operations whatever the input order',
        c: 'A tree where everything left of a node is smaller and everything right is larger',
        d: 'An ordered tree giving O(log n) search on average, but not guaranteed',
        e: 'A complete binary tree used to implement priority queues by heap ordering',
        f: 'A tree whose leaves all sit at one depth with every level filled',
        mmr: 250,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'A lookup over a million sorted records finishes in about twenty comparisons. Why so few?',
        a: 'It scans every record, and twenty is simply where the match landed',
        b: 'Divide and conquer still touches all the elements at every level',
        c: 'Each comparison discards half the range, so cost grows logarithmically',
        d: 'Halving a million takes roughly twenty steps to reach one',
        e: 'The key was hashed, so retrieval never depended on the record count',
        f: 'The records were indexed, turning the nested scan into a single pass',
        mmr: 250,
        tags: ['Complexity', 'Searching']
    },
    {
        question: 'What is a hash table?',
        a: 'A sorted array of key-value pairs supporting O(log n) binary search',
        b: 'A tree structure mapping each key to a leaf along a hash path',
        c: 'A structure computing an array index from the key, giving O(1) average lookup',
        d: 'A key-value store where a hash function decides where each entry lives',
        e: 'A linked list of key-value pairs searched sequentially on every lookup',
        f: 'A self-balancing tree that orders keys by a cryptographic hash value',
        mmr: 250,
        tags: ['Data Structures', 'Hash Table']
    },
    {
        question: 'You need the fewest moves that solve a puzzle, not just any solution. BFS or DFS?',
        a: 'DFS, since it uses a stack and stacks reach the goal faster',
        b: 'DFS, because it finds the deepest path and depth means fewer moves',
        c: 'BFS — it finishes each depth before the next, so it reaches the goal first',
        d: 'BFS, because the first time it sees the goal it cannot have gone further',
        e: 'Either works, since only DFS handles graphs rather than plain trees',
        f: 'DFS, because BFS costs O(n²) on the state graph and would be too slow',
        mmr: 250,
        tags: ['Graphs', 'Traversal']
    },
    {
        question: 'What is recursion?',
        a: 'A loop construct that walks a collection using an incrementing index',
        b: 'A compiler optimisation unrolling repeated calls into straight-line code',
        c: 'A function calling itself on a smaller subproblem until a base case',
        d: 'Solving a problem by solving smaller versions of the same problem',
        e: 'A pattern where two functions call each other in turn to process nesting',
        f: 'An optimisation converting loops into recursive calls for better readability',
        mmr: 250,
        tags: ['Fundamentals', 'Recursion']
    },
    {
        question: 'Your lookup takes twice as long when the list doubles. What complexity is that?',
        a: 'O(log n), since doubling the input adds only one extra step',
        b: 'O(1), because the element is reached directly through its index',
        c: 'O(n) — the work rises in direct proportion to the input size',
        d: 'Linear, which is what an unsorted scan gives you',
        e: 'O(n log n), which is what sorting before scanning would cost',
        f: 'O(n²), which is what comparing every pair of elements would cost',
        mmr: 250,
        tags: ['Complexity', 'Searching']
    }
];
exports.default = juniorDeveloperQuestions;
