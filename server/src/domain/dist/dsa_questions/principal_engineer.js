"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalEngineerQuestions = [
    {
        setup: 'You are designing hiring for entry-level engineers and want the single most predictive signal.',
        question: 'What predicts job performance best?',
        a: 'Years of experience',
        b: 'Education level',
        c: 'General mental ability',
        d: 'Interview rapport',
        e: 'Referral source',
        f: 'Portfolio depth',
        mmr: 400,
        tags: ['Interviewing', 'Assessment'],
        explanation: 'The meta-analysis that settled this for entry-level jobs puts general mental ability at a mean ' +
            'validity around .53, with no other predictor equalling it. Work sample tests come in marginally higher at ' +
            '.54 when selecting on current performance, which is the argument for asking candidates to do the job rather ' +
            'than talk about it. Two boundaries: this is jobs in general, not software specifically, and the same ' +
            'authors record adverse impact on minority groups as a finding rather than a footnote.'
    },
    {
        setup: 'You have the recurrence T(n) = 2T(n/2) + O(n) and want its complexity quickly.',
        question: 'What gets you there fastest?',
        a: 'Manual substitution',
        b: 'Formal induction',
        c: 'The master theorem',
        d: 'Recursion trees',
        e: 'Amortised analysis',
        f: 'Direct expansion',
        mmr: 400,
        tags: ['Complexity', 'Algorithms'],
        explanation: 'The recurrence matches the master theorem pattern directly and the answer falls out in one step, ' +
            'n log n. A recursion tree gets the same result and is worth drawing when the recurrence does not fit the ' +
            'pattern, which is often. Induction proves a bound you already guessed rather than finding one, so it is the ' +
            'tool for confirming, not for arriving.'
    },
    {
        setup: 'Building a heap from an unsorted array costs linear time, not n log n.',
        question: 'Why is that?',
        a: 'Fewer comparisons',
        b: 'Better locality',
        c: 'Shallow nodes',
        d: 'Sorted input',
        e: 'Lazy evaluation',
        f: 'Parallel sifting',
        mmr: 400,
        tags: ['Complexity', 'Data Structures'],
        explanation: 'Half the nodes are leaves and sift down zero levels, a quarter sift at most one, and so on. The ' +
            'expensive nodes are the rare ones near the root, and the sum over the whole tree converges to linear. The ' +
            'n log n figure comes from assuming every node pays the full height, which is the intuitive reading and ' +
            'counts the cheap majority as though it were expensive.'
    },
    {
        setup: 'You want ordered set operations at balanced-tree speed without writing rotation code.',
        question: 'What do you reach for?',
        a: 'A hash map',
        b: 'A sorted array',
        c: 'A skip list',
        d: 'A heap',
        e: 'A trie',
        f: 'A B-tree',
        mmr: 400,
        tags: ['Data Structures', 'Algorithms'],
        explanation: 'A skip list reaches the same expected logarithmic bounds using randomised levels instead of ' +
            'rebalancing, so the insert and delete paths are short enough to read and get right. The cost is that the ' +
            'bound is expected rather than guaranteed. A hash map is faster for single lookups and cannot answer an ' +
            'ordered range, which is the requirement doing the work here.'
    },
    {
        setup: 'An intrusion detector must match ten thousand signatures against a stream in one pass.',
        question: 'Which approach fits?',
        a: 'A repeated search',
        b: 'A regex each',
        c: 'An automaton',
        d: 'A suffix array',
        e: 'A bloom filter',
        f: 'A parallel scan',
        mmr: 400,
        tags: ['Algorithms', 'Performance'],
        explanation: 'Compiling all the signatures into a single automaton means the stream is read once and the cost ' +
            'does not grow with the number of patterns, which is exactly the requirement. Running one search or one ' +
            'regex per signature multiplies the work by ten thousand. A suffix array indexes a fixed text you can ' +
            'preprocess, and a stream is the opposite situation.'
    },
    {
        setup: 'Your benchmark times each map method separately, then picks the fastest implementation from that.',
        question: 'What does a realistic sequence change?',
        a: 'Nothing at all',
        b: 'Only the margin',
        c: 'The winner',
        d: 'The memory use',
        e: 'The variance',
        f: 'The compiler',
        mmr: 400,
        tags: ['Performance', 'Measurement'],
        explanation: 'Benchmarking with sequences of random method calls rather than one method at a time reversed the ' +
            'usual result: tree-based and insertion-ordered maps beat the hash map in 84 percent of cases. Measuring ' +
            'methods in isolation removes the interference between operations, which is most of what a real workload ' +
            'is. The lesson generalises past maps: a benchmark that does not resemble the use is measuring something ' +
            'else carefully.'
    },
    {
        setup: 'A colleague asks why databases index with B-trees when red-black trees are also logarithmic.',
        question: 'What does the B-tree win?',
        a: 'Fewer comparisons',
        b: 'Simpler code',
        c: 'Fewer fetches',
        d: 'Better balance',
        e: 'Lower memory',
        f: 'Faster inserts',
        mmr: 400,
        tags: ['Data Structures', 'Performance'],
        explanation: 'Both are logarithmic and that is the point: the complexities agree, so the complexity cannot be ' +
            'what decides. A B-tree node holds many keys and fills a page, so one fetch from storage brings back many ' +
            'keys and the tree is shallow in fetches rather than in comparisons. A red-black tree holds one key per node ' +
            'and chases a pointer per level. This is the general lesson in miniature: array-based layouts beat ' +
            'pointer-chasing ones for the same asymptotics, because locality is what the analysis leaves out.'
    },
    {
        setup: 'You are comparing a document against a corpus to find reused passages.',
        question: 'Which matching approach fits?',
        a: 'Exact substring search',
        b: 'Edit distance',
        c: 'Rolling hashes',
        d: 'Regular expressions',
        e: 'Suffix automaton',
        f: 'Token counting',
        mmr: 400,
        tags: ['Algorithms', 'Performance'],
        explanation: 'A rolling hash gives every window of the document a fingerprint that updates in constant time as ' +
            'the window slides, so candidate matches fall out of a hash comparison and only those get verified. Edit ' +
            'distance against every document in a corpus is quadratic per pair and does not scale to a corpus. Exact ' +
            'substring search finds passages copied perfectly and misses everything lightly edited.'
    },
    {
        setup: 'You are choosing how to teach recursion and find dozens of methods published over four decades.',
        question: 'What does the review report?',
        a: 'One clear winner',
        b: 'Two rival methods',
        c: 'Little efficacy evidence',
        d: 'All methods work',
        e: 'Steady improvement',
        f: 'Consistent replication',
        mmr: 400,
        tags: ['Learning', 'Assessment'],
        explanation: 'A systematic review of 224 papers found that while many teaching methods have been proposed, ' +
            'evidence for whether they work is largely missing: most articles present the method and never evaluate it. ' +
            'Read that precisely. It does not say the methods fail, it says nobody checked, which is a different and ' +
            'more awkward problem, because it means picking one is a judgement rather than a decision you can defend ' +
            'from the literature.'
    },
    {
        setup: 'A vendor claims a general-purpose comparison sort that runs in linear time.',
        question: 'What is your response?',
        a: 'Ask for benchmarks',
        b: 'Ask the constant',
        c: 'It is impossible',
        d: 'Ask the language',
        e: 'Try it first',
        f: 'Ask for source',
        mmr: 400,
        tags: ['Complexity', 'Algorithms'],
        explanation: 'Any sort that only compares elements must distinguish every possible ordering, and there are n ' +
            'factorial of them, which forces at least n log n comparisons. That is a proof, not a measurement, so no ' +
            'benchmark can overturn it and asking for one concedes too much. Linear sorts do exist and none of them is ' +
            'general purpose: counting and radix sorts read the keys rather than compare them, and buy their speed by ' +
            'assuming something about the data.'
    }
];
exports.default = principalEngineerQuestions;
