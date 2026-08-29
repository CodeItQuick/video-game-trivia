"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const frontendDeveloperQuestions = [
    {
        setup: 'A stylesheet in the head delays first paint on your page.',
        question: 'What is paint waiting for?',
        a: 'Script parsing',
        b: 'Request waterfall',
        c: 'CSSOM construction',
        d: 'Layout start',
        e: 'Input handling',
        f: 'Font loading',
        mmr: 300,
        tags: ['Browser', 'Performance', 'Rendering'],
        explanation: 'The browser builds a render tree by combining the DOM with the CSSOM, the object model it parses out of ' +
            'your CSS. It cannot lay anything out or paint anything until the CSSOM exists, which is why CSS in the ' +
            'head is render-blocking by design. Scripts block parsing rather than paint, the request order is a symptom ' +
            'rather than the mechanism, and font loading affects text rendering rather than first paint.'
    },
    {
        setup: 'An API returns null for a missing field. Your own object omits the key entirely.',
        question: 'What is the difference?',
        a: 'Identical results',
        b: 'String versus zero',
        c: 'Explicit versus absent',
        d: 'Author intent',
        e: 'DOM versus object',
        f: 'Throw versus silence',
        mmr: 300,
        tags: ['JavaScript', 'Fundamentals'],
        explanation: 'null is a value somebody chose to put there, meaning the field is known to have no value. A missing key ' +
            'has nothing there at all, and reading it gives undefined. The two are not identical: null equals undefined ' +
            'loosely but not strictly, and JSON round-trips them differently. null is not a string and does not become ' +
            'zero, and reading a missing property is safe rather than an error.'
    },
    {
        setup: 'Users must switch themes at runtime, with no rebuild and no page reload.',
        question: 'What do you reach for?',
        a: 'Sass variables',
        b: 'Inline styles',
        c: 'Custom properties',
        d: 'Class swapping',
        e: 'CSS modules',
        f: 'Build-time constants',
        mmr: 300,
        tags: ['CSS', 'Modern CSS'],
        explanation: 'CSS custom properties are real values in the browser: they cascade, they inherit, and JavaScript can ' +
            'rewrite one on the root element to retheme everything that references it. Preprocessor variables resolve ' +
            'before the CSS ever ships, so nothing is left to change at runtime. Setting every property through inline ' +
            'styles works but has to touch each element, and CSS modules solve name collisions rather than theming.'
    },
    {
        setup: 'A teammate says the Virtual DOM makes React fast.',
        question: 'What would you add?',
        a: 'Nothing needed',
        b: 'Server caching',
        c: 'Convenience over speed',
        d: 'Automatic diffing',
        e: 'Frame batching',
        f: 'JSX compilation',
        mmr: 300,
        tags: ['JavaScript', 'Frameworks', 'Performance'],
        explanation: 'A hand-written targeted DOM update beats the Virtual DOM every time, because the Virtual DOM does extra ' +
            'work first: build a tree, diff it, then apply the result. What it buys is that the minimal update happens ' +
            'automatically, from code that just describes the output. That is a convenience win rather than a speed ' +
            'win. It does not cache on the server, and JSX compiling to function calls is a separate build step.'
    },
    {
        setup: 'You need a row of items evenly spaced and vertically centred, wrapping on narrow screens.',
        question: 'Which layout system fits?',
        a: 'Absolute positioning',
        b: 'Column grid',
        c: 'Single-axis flex',
        d: 'CSS Grid',
        e: 'Normal flow',
        f: 'Automatic reordering',
        mmr: 300,
        tags: ['CSS', 'Layout'],
        explanation: 'Everything asked for happens along one axis: distributing space between items, aligning them across that ' +
            'axis, and wrapping to a new line when the space runs out. That is what flexbox is for, and one container ' +
            'with three properties covers it. Absolute positioning takes the items out of flow and needs JavaScript to ' +
            'keep up with resizing, a fixed column system fights the wrapping, and normal flow does none of it.'
    },
    {
        setup: 'Legal asks whether your site is WCAG AA compliant.',
        question: 'What are they asking about?',
        a: 'Test framework',
        b: 'Browser parity',
        c: 'Conformance level',
        d: 'Published criteria',
        e: 'Contrast modes',
        f: 'Lint rules',
        mmr: 300,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'WCAG is a published W3C standard with three conformance levels, A, AA and AAA, and AA is the middle one ' +
            'that regulation and procurement usually name. The question is therefore whether the site meets that ' +
            'level\'s success criteria. Contrast is one of those criteria rather than the whole of it, and no test ' +
            'framework or lint rule can answer for conformance, since much of it needs human judgement.'
    },
    {
        setup: 'A half-filled form must survive a page refresh but vanish when the tab closes.',
        question: 'Which store fits?',
        a: 'Local storage',
        b: 'Session cookies',
        c: 'Session storage',
        d: 'Memory only',
        e: 'Manual clearing',
        f: 'Worker cache',
        mmr: 300,
        tags: ['Browser', 'Web APIs', 'Storage'],
        explanation: 'sessionStorage is scoped to the tab: it survives a reload and is discarded when that tab closes, which is ' +
            'exactly the lifetime described. localStorage persists until something deletes it, so it needs cleanup code ' +
            'that will not run if the tab is closed abruptly. A session cookie is scoped to the browser session rather ' +
            'than the tab, and it travels with every request. Neither store is encrypted.'
    },
    {
        setup: 'Your product page ships 40 images. Only three are visible when the page loads.',
        question: 'Which fix targets the unseen images?',
        a: 'Blocking render',
        b: 'CSS pruning',
        c: 'Lazy loading',
        d: 'Native attribute',
        e: 'CSS hiding',
        f: 'Cache revalidation',
        mmr: 300,
        tags: ['Performance', 'Web APIs'],
        explanation: 'Thirty-seven of the images are not needed yet, so the fix is to fetch each one only as it approaches the ' +
            'viewport. The loading attribute set to lazy gets this from the browser with no script. Hiding the ' +
            'offscreen images with CSS does not stop the download, since display none still fetches, and blocking ' +
            'render until everything parses makes the problem worse. Trimming CSS helps a different bottleneck.'
    },
    {
        setup: 'You are laying out a page skeleton with a header, sidebar, main region and footer.',
        question: 'Which system fits the frame?',
        a: 'Flexbox alone',
        b: 'Print stylesheet',
        c: 'CSS Grid',
        d: 'Grid plus flex',
        e: 'Nested flexbox',
        f: 'Float layout',
        mmr: 300,
        tags: ['CSS', 'Layout'],
        explanation: 'A page skeleton is a two-dimensional problem: rows and columns have to line up with each other, and grid ' +
            'is the system that controls both at once, with named areas making the frame readable. Flexbox is ' +
            'one-dimensional, so building the same frame from it means nesting containers and re-deriving the ' +
            'alignment by hand. Grid needs no fixed column count and has had browser support for years.'
    },
    {
        setup: 'A setTimeout with a zero delay runs after a .then() you queued later.',
        question: 'Why that order?',
        a: 'Timer deprioritisation',
        b: 'Fetch precedence',
        c: 'Microtask drain',
        d: 'Separate queues',
        e: 'Node behaviour',
        f: 'Render reordering',
        mmr: 300,
        tags: ['JavaScript', 'Async', 'Browser'],
        explanation: 'Promise callbacks go on the microtask queue and timers go on the macrotask queue. After the current task ' +
            'finishes, the engine drains every microtask before it picks up the next macrotask, so a promise queued ' +
            'later still runs first. This is the specified event loop, the same in browsers and in Node rather than ' +
            'peculiar to either, and no scheduler is demoting timers.'
    }
];
exports.default = frontendDeveloperQuestions;
