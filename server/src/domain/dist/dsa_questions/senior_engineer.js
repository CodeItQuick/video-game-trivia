"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorEngineerQuestions = [
    {
        setup: 'Some edges in your cost graph are negative because of cashback, and Dijkstra returns wrong paths.',
        question: 'Why does it fail?',
        a: 'Cycles appear',
        b: 'Costs overflow',
        c: 'Settled nodes reopen',
        d: 'The heap breaks',
        e: 'Order reverses',
        f: 'Edges duplicate',
        mmr: 350,
        tags: ['Algorithms', 'Graphs'],
        explanation: 'Dijkstra finalises a node the moment it is the cheapest unfinished one, betting that no later path ' +
            'can improve it. A negative edge makes that bet false: a route discovered afterwards can undercut a node ' +
            'already settled, and nothing goes back to fix it. The algorithm is not buggy, its precondition is. ' +
            'Bellman-Ford drops the assumption and pays for it in running time.'
    },
    {
        setup: 'You need range sums over an array that is updated constantly, so prefix sums no longer work.',
        question: 'Which structure fits?',
        a: 'A hash map',
        b: 'A sorted list',
        c: 'A Fenwick tree',
        d: 'A heap',
        e: 'A trie',
        f: 'A bloom filter',
        mmr: 350,
        tags: ['Data Structures', 'Algorithms'],
        explanation: 'Prefix sums answer a range in one step and cost a full rebuild on every update, which is why they ' +
            'collapse under a write-heavy load. A Fenwick tree keeps partial sums in a shape where both the query and ' +
            'the update touch a logarithmic number of entries. A segment tree does the same and generalises to other ' +
            'operations, at more code; the trade here is read cost against write cost, not one structure being better.'
    },
    {
        setup: 'A build system must order tasks so that nothing runs before its dependencies.',
        question: 'What is it computing?',
        a: 'A shortest path',
        b: 'A spanning tree',
        c: 'A topological order',
        d: 'A maximum flow',
        e: 'A strong component',
        f: 'A minimum cut',
        mmr: 350,
        tags: ['Algorithms', 'Graphs'],
        explanation: 'Every dependency is an edge saying one task precedes another, and a linear order respecting all of ' +
            'them is a topological order. It exists exactly when the graph has no cycle, which is why a build system ' +
            'that cannot order your tasks is usually telling you about a circular dependency rather than about itself. ' +
            'Finding strong components is how you locate that cycle once it exists.'
    },
    {
        setup: 'Two teams benchmark the same pair of concurrent structures and report opposite winners.',
        question: 'What most likely differs?',
        a: 'The hardware',
        b: 'The language',
        c: 'The harness',
        d: 'The compiler',
        e: 'The data',
        f: 'The metric',
        mmr: 350,
        tags: ['Performance', 'Measurement'],
        explanation: 'Comparing three popular microbenchmark suites found that the design of the benchmark itself moves ' +
            'reported concurrent structure performance by 10x to 100x, and can invert which of two implementations looks ' +
            'better. Hardware matters too, and it is the answer people reach for first; the uncomfortable result is that ' +
            'the measuring apparatus alone is enough to flip the conclusion. Publish the harness, not just the numbers.'
    },
    {
        setup: 'You are placing engineers into tiers and ask each of them to rate their own experience.',
        question: 'What does that rating fail to predict?',
        a: 'Their confidence',
        b: 'Their tier',
        c: 'Their performance',
        d: 'Their team fit',
        e: 'Their learning speed',
        f: 'Their code quality',
        mmr: 350,
        tags: ['Assessment', 'Measurement'],
        explanation: 'Aggregated across several experiments, self-rated experience did not correlate with actual ' +
            'performance on comprehension tasks, even though it is routinely used to group people. The near miss is ' +
            'worth knowing: confidence about one specific answer does track whether that answer is right. So people can ' +
            'judge a single attempt and cannot judge themselves in general. The studies used students on model ' +
            'comprehension, so hold the scope loosely.'
    },
    {
        setup: 'Millions of merges say two accounts are the same person, then queries ask if two are grouped.',
        question: 'Which structure fits?',
        a: 'A hash map',
        b: 'A graph search',
        c: 'A disjoint set',
        d: 'A balanced tree',
        e: 'A trie',
        f: 'A bit set',
        mmr: 350,
        tags: ['Data Structures', 'Algorithms'],
        explanation: 'A disjoint set keeps one representative per group, so merging is pointing one representative at ' +
            'another and asking is walking to the top. With path compression and union by rank both are near constant. ' +
            'Running a graph search per query gives the same answers and repeats the work every time, which is what ' +
            'makes it the wrong shape at millions of operations rather than simply slower.'
    },
    {
        setup: 'Appending to a dynamic array is usually constant time and occasionally linear when it resizes.',
        question: 'How do you state its cost?',
        a: 'Worst case',
        b: 'Average case',
        c: 'Amortised constant',
        d: 'Best case',
        e: 'Expected linear',
        f: 'Randomised bound',
        mmr: 350,
        tags: ['Complexity', 'Data Structures'],
        explanation: 'Doubling the capacity means the expensive copy happens rarely enough that its cost, spread over ' +
            'the appends that did not resize, is constant per append. That is a guarantee about any sequence of ' +
            'operations, not a probability, which is what separates it from an average case: there is no randomness ' +
            'here, and no input can defeat it.'
    },
    {
        setup: 'A Sudoku solver must try values and undo them when a row later becomes unsatisfiable.',
        question: 'Which technique is that?',
        a: 'Greedy search',
        b: 'Dynamic programming',
        c: 'Backtracking',
        d: 'Bounded search',
        e: 'Annealing',
        f: 'Relaxation',
        mmr: 350,
        tags: ['Algorithms', 'Fundamentals'],
        explanation: 'Committing to a choice, exploring, and stepping back to the last decision when the constraints ' +
            'break is backtracking, and the undo is its defining half. A greedy method commits and never reconsiders, ' +
            'which cannot solve a Sudoku. Branch and bound is backtracking plus a rule for abandoning branches that ' +
            'cannot beat the best answer so far, which needs an objective this puzzle does not have.'
    },
    {
        setup: 'You keep failing technical interviews although you reach a working solution every time.',
        question: 'What most likely explains it?',
        a: 'Slower coding',
        b: 'Wrong language',
        c: 'Unstated criteria',
        d: 'Weaker algorithms',
        e: 'Fewer optimisations',
        f: 'Nervous delivery',
        mmr: 350,
        tags: ['Interviewing', 'Assessment'],
        explanation: 'Studying real interviewer evaluations found candidates and interviewers disagree about what is ' +
            'being assessed, and that the criteria actually applied vary significantly between companies. Reaching a ' +
            'working solution is the part candidates optimise; walking through the problem, drawing on experience and ' +
            'holding a conversation are what interviewers reported weighing. The mismatch, not the code, is what costs ' +
            'the offer.'
    },
    {
        setup: 'You need the distance between every pair of 400 cities, and some routes have negative cost.',
        question: 'Which algorithm fits?',
        a: 'Repeated Dijkstra',
        b: 'Breadth-first',
        c: 'Floyd-Warshall',
        d: 'Kruskal',
        e: 'Prim',
        f: 'Topological sort',
        mmr: 350,
        tags: ['Algorithms', 'Graphs'],
        explanation: 'Floyd-Warshall fills a table of every pair by asking, for each possible intermediate city, whether ' +
            'routing through it is cheaper. It tolerates negative edges and at 400 cities the cubic work is small. ' +
            'Running Dijkstra from every city would usually be the faster shape and is ruled out by the same ' +
            'precondition that breaks it on a single route: the negative costs.'
    }
];
exports.default = seniorEngineerQuestions;
