"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDeveloperQuestions = [
    {
        question: 'What is Big O notation?',
        a: 'A notation for measuring exact CPU cycles an algorithm uses',
        b: 'A grading system used to rank algorithms by code readability',
        c: 'A mathematical notation that describes how the runtime or space requirements of an algorithm grow relative to the input size, expressing the upper bound of complexity',
        d: 'A way to express the worst-case growth rate of an algorithm\'s time or space usage as input size increases, ignoring constants and lower-order terms',
        e: 'A notation used to describe the average case performance of sorting algorithms',
        f: 'A benchmarking standard for comparing algorithm execution times in milliseconds',
        mmr: 250,
        tags: ['Complexity', 'Fundamentals']
    },
    {
        question: 'What is a stack data structure?',
        a: 'A data structure that allows random access to any element by index',
        b: 'A structure that stores elements in sorted order for binary search',
        c: 'A linear data structure that follows the Last-In-First-Out (LIFO) principle, where elements are added and removed from the same end (the top)',
        d: 'An ordered collection where the most recently added element is the first to be removed — supporting push (add) and pop (remove from top) operations',
        e: 'A structure that connects elements via pointers and allows O(1) insertion anywhere',
        f: 'A circular buffer that overwrites the oldest element when full',
        mmr: 250,
        tags: ['Data Structures', 'Stack']
    },
    {
        question: 'What is a queue data structure?',
        a: 'A data structure that removes elements from the same end they were inserted',
        b: 'A structure that stores elements in descending order of priority',
        c: 'A linear data structure following First-In-First-Out (FIFO) order, where elements are added at the back (enqueue) and removed from the front (dequeue)',
        d: 'An ordered collection where the first element added is the first to be removed — like a real-world queue at a ticket counter',
        e: 'A doubly-linked list that supports O(1) random access by index',
        f: 'A structure that always returns the minimum element regardless of insertion order',
        mmr: 250,
        tags: ['Data Structures', 'Queue']
    },
    {
        question: 'What is a linked list?',
        a: 'An array where elements are stored in sorted order with binary search support',
        b: 'A data structure that stores key-value pairs for O(1) average lookup',
        c: 'A linear data structure where each element (node) contains a value and a pointer to the next node, allowing O(1) insertion and deletion at known positions but O(n) random access',
        d: 'A sequence of nodes where each node holds data and a reference to the next node — dynamic in size, efficient for insertions/deletions at the head, but lacking direct indexing',
        e: 'A tree structure where each node has at most two children connected by edges',
        f: 'A contiguous block of memory where elements are stored at fixed-size intervals',
        mmr: 250,
        tags: ['Data Structures', 'Linked List']
    },
    {
        question: 'What is a binary search tree (BST)?',
        a: 'A tree where every node has exactly two children and the root is always the minimum',
        b: 'A balanced tree that guarantees O(log n) for all operations regardless of input',
        c: 'A binary tree where every node\'s left subtree contains only values less than the node, and every node\'s right subtree contains only values greater, enabling efficient search, insert, and delete',
        d: 'An ordered tree structure where left children are smaller and right children are larger than their parent, supporting O(log n) average-case search, insertion, and deletion',
        e: 'A complete binary tree used to implement priority queues with heap ordering',
        f: 'A tree where all leaf nodes are at the same depth and every level is fully filled',
        mmr: 250,
        tags: ['Data Structures', 'Trees']
    },
    {
        question: 'What is the time complexity of binary search?',
        a: 'O(n) — it scans every element in the worst case',
        b: 'O(n log n) — it uses divide and conquer across all elements',
        c: 'O(log n) — because each comparison eliminates half the remaining search space, the number of steps needed grows logarithmically with input size',
        d: 'O(log n) — binary search halves the search space on every comparison, so it takes at most log₂(n) steps to find or rule out an element in a sorted array',
        e: 'O(1) — hash-based lookup enables constant-time retrieval',
        f: 'O(n²) — nested iteration over the array is required in the worst case',
        mmr: 250,
        tags: ['Complexity', 'Searching']
    },
    {
        question: 'What is a hash table?',
        a: 'A sorted array of key-value pairs that supports binary search in O(log n)',
        b: 'A tree structure that maps keys to leaf nodes using a hash path',
        c: 'A data structure that maps keys to values using a hash function, providing O(1) average-case insertion, deletion, and lookup by computing an array index from the key',
        d: 'A key-value store that uses a hash function to compute an index into an underlying array — offering amortised O(1) operations at the cost of unordered storage and occasional collision handling',
        e: 'A linked list of key-value pairs searched sequentially on each lookup',
        f: 'A self-balancing tree that computes key order from a cryptographic hash',
        mmr: 250,
        tags: ['Data Structures', 'Hash Table']
    },
    {
        question: 'What is the difference between breadth-first search (BFS) and depth-first search (DFS)?',
        a: 'BFS uses a stack; DFS uses a queue to explore nodes',
        b: 'BFS finds the deepest path first; DFS explores all nodes at one level before going deeper',
        c: 'BFS explores a graph level by level using a queue, guaranteeing the shortest path in unweighted graphs; DFS explores as far as possible along each branch using a stack before backtracking',
        d: 'BFS visits all neighbours of a node before moving deeper (queue-based); DFS dives deep along one path before backtracking (stack/recursion-based) — BFS is optimal for shortest paths, DFS for cycle detection and topological sort',
        e: 'BFS is only applicable to trees; DFS works on both trees and graphs',
        f: 'BFS has O(n²) complexity; DFS has O(n log n) complexity for all graphs',
        mmr: 250,
        tags: ['Graphs', 'Traversal']
    },
    {
        question: 'What is recursion?',
        a: 'A loop construct that iterates over a collection using an index variable',
        b: 'A compiler optimisation that unrolls repeated function calls into inline code',
        c: 'A programming technique where a function calls itself with a smaller subproblem, relying on a base case to stop the recursion and combining results as the call stack unwinds',
        d: 'A problem-solving approach where a function solves a problem by solving smaller instances of the same problem until reaching a base case — the foundation of divide-and-conquer and dynamic programming',
        e: 'A pattern where two functions call each other alternately to process nested data',
        f: 'A tail-call optimisation strategy that converts loops into recursive calls for readability',
        mmr: 250,
        tags: ['Fundamentals', 'Recursion']
    },
    {
        question: 'What is the time complexity of linear search?',
        a: 'O(log n) — it uses divide and conquer to eliminate half the array each step',
        b: 'O(1) — it accesses the target element directly using an index',
        c: 'O(n) — in the worst case, it must examine every element in the collection before finding the target or determining it is absent',
        d: 'O(n) — linear search iterates through the list sequentially without any shortcut, so performance scales linearly with input size',
        e: 'O(n log n) — it sorts the array before scanning for the target element',
        f: 'O(n²) — it compares every element against every other element in the array',
        mmr: 250,
        tags: ['Complexity', 'Searching']
    }
];
exports.default = juniorDeveloperQuestions;
