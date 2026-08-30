"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDeveloperQuestions = [
    {
        setup: 'You solve practice problems easily, then freeze when an interviewer watches you at a whiteboard.',
        question: 'How much does being watched cost?',
        a: 'About nothing',
        b: 'About a tenth',
        c: 'Over half',
        d: 'About a fifth',
        e: 'About a quarter',
        f: 'About a third',
        mmr: 250,
        tags: ['Interviewing', 'Assessment'],
        explanation: 'In a randomised trial comparing a private whiteboard against one with an interviewer watching, ' +
            'performance fell by more than half, with significantly higher stress and cognitive load. The authors argue ' +
            'that an interview run this way partly measures who tolerates being observed. Read the size carefully: the ' +
            'subjects were 48 computer science students, so trust the direction more than the exact figure.'
    },
    {
        setup: 'You are implementing undo in a text editor and need the most recent action back first.',
        question: 'Which structure holds the history?',
        a: 'A queue',
        b: 'A heap',
        c: 'A stack',
        d: 'A set',
        e: 'A tree',
        f: 'A ring buffer',
        mmr: 250,
        tags: ['Data Structures', 'Fundamentals'],
        explanation: 'Undo is last in, first out, which is exactly what a stack gives you: the action you push most ' +
            'recently is the one you pop. A queue returns the oldest action first, which would undo your first edit of ' +
            'the session. A ring buffer is a way to bound how much history you keep and says nothing about the order you ' +
            'take it back in.'
    },
    {
        setup: 'A colleague writes a recursive function that never returns on one particular input.',
        question: 'Which part is most often wrong?',
        a: 'The parameters',
        b: 'The return type',
        c: 'The base case',
        d: 'The recursion',
        e: 'The variables',
        f: 'The call order',
        mmr: 250,
        tags: ['Recursion', 'Fundamentals'],
        explanation: 'Recognising the base case is the specific difficulty the research isolates. Learners write ' +
            'redundant base cases, ignore boundary and degenerate values, avoid out-of-range values, and sometimes ' +
            'define no base case at all. The recursive step is usually the part people rehearse, which is why the ' +
            'termination condition is where a working-looking function fails on one input.'
    },
    {
        setup: 'You insert into the middle of a long sequence constantly and rarely read by position.',
        question: 'What do measurements usually favour?',
        a: 'A linked list',
        b: 'A skip list',
        c: 'An array',
        d: 'A tree',
        e: 'A hash map',
        f: 'A deque',
        mmr: 250,
        tags: ['Data Structures', 'Performance'],
        explanation: 'The linked list has the better insertion complexity and usually loses anyway. Array-based lists ' +
            'run much faster for sequential access, often by a factor of ten, because their elements sit next to each ' +
            'other in memory and following pointers around the heap does not. Getting to the middle means walking there, ' +
            'and that walk is where the time goes. Nothing here says the complexity analysis is wrong: it says the ' +
            'analysis does not model the cache, and on real hardware the cache often decides.'
    },
    {
        setup: 'A scheduler must repeatedly take the earliest deadline from a set that keeps growing.',
        question: 'Which structure fits?',
        a: 'A sorted list',
        b: 'A hash map',
        c: 'A heap',
        d: 'A stack',
        e: 'A queue',
        f: 'A plain array',
        mmr: 250,
        tags: ['Data Structures', 'Fundamentals'],
        explanation: 'A heap keeps the smallest element available at the root while letting you add new work cheaply, ' +
            'which is the pair of operations this scheduler needs. Keeping a fully sorted list gives the same answer and ' +
            'pays to sort things you may never reach. A hash map finds a deadline you can already name, which is not the ' +
            'question being asked.'
    },
    {
        setup: 'A lookup over a million sorted records finishes in about twenty comparisons.',
        question: 'Why so few?',
        a: 'Result caching',
        b: 'Prior indexing',
        c: 'Halving each step',
        d: 'Hash lookup',
        e: 'Parallel scanning',
        f: 'Sequential scanning',
        mmr: 250,
        tags: ['Algorithms', 'Fundamentals'],
        explanation: 'Each comparison rules out half of what is left, so a million records take about twenty steps ' +
            'rather than a million. That is the whole reason the records had to be sorted first. Caching and indexing ' +
            'are real techniques and neither is what makes this particular count small, and a hash lookup would not let ' +
            'you ask for a range.'
    },
    {
        setup: 'Every key in your hash table happens to land in the same slot.',
        question: 'What does lookup cost become?',
        a: 'Still constant',
        b: 'Logarithmic',
        c: 'Linear',
        d: 'Quadratic',
        e: 'Faster',
        f: 'Exponential',
        mmr: 250,
        tags: ['Data Structures', 'Performance'],
        explanation: 'With every key in one bucket the table degenerates into a single list, so finding a key means ' +
            'walking all of them. The constant-time behaviour people quote is an average that assumes keys spread out. ' +
            'This is why the hash function matters and why a table fed adversarial keys can be attacked: the worst case ' +
            'was always there, it is just rarely reached by accident.'
    },
    {
        setup: 'You need the fewest moves that solve a puzzle, not merely any solution that works.',
        question: 'Which traversal do you use?',
        a: 'Depth-first',
        b: 'Random walk',
        c: 'Breadth-first',
        d: 'Greedy descent',
        e: 'Backtracking',
        f: 'Iterative deepening',
        mmr: 250,
        tags: ['Algorithms', 'Graphs'],
        explanation: 'Exploring every position one move away, then every position two moves away, means the first ' +
            'solution you reach is a shortest one. Depth-first dives down one branch and finds a solution that may be ' +
            'far longer than necessary. Iterative deepening also finds a shortest solution and is the answer when memory ' +
            'is the constraint; on a puzzle this size it is solving a problem you do not have.'
    },
    {
        setup: 'A tutor is choosing a first recursion exercise and wants to avoid the hardest shape.',
        question: 'Which shape do novices find hardest?',
        a: 'A single call',
        b: 'A loop instead',
        c: 'Two recursive calls',
        d: 'A tail call',
        e: 'A helper function',
        f: 'An early return',
        mmr: 250,
        tags: ['Recursion', 'Learning'],
        explanation: 'Tasks with more than one recursive call are markedly harder for novices than tasks with one, ' +
            'which is why factorial is a gentler starting point than Fibonacci even though the code is barely longer. ' +
            'The related difficulty is the passive flow, meaning what happens on the way back out once the recursion ' +
            'stops, which learners consistently find counterintuitive.'
    },
    {
        setup: 'Your lookup takes twice as long each time the list doubles in length.',
        question: 'What complexity is that?',
        a: 'Constant',
        b: 'Logarithmic',
        c: 'Linear',
        d: 'Quadratic',
        e: 'Exponential',
        f: 'Linearithmic',
        mmr: 250,
        tags: ['Complexity', 'Fundamentals'],
        explanation: 'Doubling the input and doubling the time is the definition of linear growth. Constant time would ' +
            'not move at all, logarithmic would add a fixed step rather than double, and quadratic would take four times ' +
            'as long. Reading the shape off a measurement like this is more useful day to day than reciting the ' +
            'definition, because it is what you actually have when a service slows down.'
    }
];
exports.default = juniorDeveloperQuestions;
