"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorFrontendQuestions = [
    {
        setup: 'A loop reads offsetWidth then sets style.width on each of 200 table rows.',
        question: 'Why is it slow?',
        a: 'Frame dispatch',
        b: 'Garbage collection',
        c: 'Forced reflow',
        d: 'Batched writes',
        e: 'Stylesheet reparse',
        f: 'Animation restart',
        mmr: 350,
        tags: ['Browser', 'Performance', 'Rendering'],
        explanation: 'The browser batches style writes and flushes them lazily. Reading a geometric property like offsetWidth ' +
            'needs an up-to-date answer, so it forces that pending work to flush first. Interleaving a read with a ' +
            'write on every iteration therefore runs layout 200 times instead of once. Reading all the widths first, ' +
            'then writing, collapses it back to one pass. No stylesheet is reparsed and no animation is involved.'
    },
    {
        setup: 'Your bundle is 2MB. Users land on a login page that needs almost none of it.',
        question: 'What do you change?',
        a: 'Per-class output',
        b: 'Media-split CSS',
        c: 'Route-based chunks',
        d: 'Vendor chunk',
        e: 'Separate build targets',
        f: 'Minification pass',
        mmr: 350,
        tags: ['Performance', 'Build Tools'],
        explanation: 'Splitting the bundle along route boundaries means the login page downloads only its own chunk, and the ' +
            'rest arrives on demand once the user is in. A dynamic import is how that split is expressed in code. ' +
            'Compiling each class to its own file multiplies requests without reducing what the login page needs. ' +
            'Splitting CSS by media query and separating build targets both address different bottlenecks, and ' +
            'minification shrinks 2MB without changing what is fetched up front.'
    },
    {
        setup: 'Lighthouse scores 98 in the lab. Your field CLS is failing.',
        question: 'How is that possible?',
        a: 'Unrelated metrics',
        b: 'DevTools-only collection',
        c: 'Real-world conditions',
        d: 'Cached results',
        e: 'Lighthouse aggregate',
        f: 'Stricter budget',
        mmr: 350,
        tags: ['Performance', 'Core Web Vitals'],
        explanation: 'A lab run is one synthetic device on one throttled connection with no advertising, no consent banner and ' +
            'a warm cache. Field data is what real users on real devices actually experienced, including the ' +
            'late-loading content that shifts layout. The two measure the same metric under different conditions, so ' +
            'they can disagree without either being wrong. Field data comes from real sessions rather than from ' +
            'DevTools, and CLS is a specified metric rather than a Lighthouse invention.'
    },
    {
        setup: 'You ship a widget to third-party sites, and their CSS keeps breaking its styling.',
        question: 'What keeps the host CSS out?',
        a: 'Virtual DOM',
        b: 'Cascade polyfill',
        c: 'Shadow DOM',
        d: 'Iframe embedding',
        e: 'Inheritance blocking',
        f: 'Render caching',
        mmr: 350,
        tags: ['Web Components', 'Browser', 'CSS'],
        explanation: 'A shadow root gives the widget its own style tree. Selectors written outside cannot reach into it, and ' +
            'the widget\'s own rules cannot leak out, which is exactly the boundary a third-party embed needs. The ' +
            'Virtual DOM is a framework technique for computing updates and does nothing about styling. Inherited ' +
            'properties still cross a shadow boundary, so blocking inheritance alone would not stop the host\'s ' +
            'selectors, and caching the rendered tree changes nothing about which rules apply.'
    },
    {
        setup: 'You import one helper from a utility package, and the whole library lands in the bundle.',
        question: 'What defeated tree shaking?',
        a: 'Duplicate installs',
        b: 'Retained CSS',
        c: 'CommonJS exports',
        d: 'Minifier settings',
        e: 'Lazy evaluation',
        f: 'Inlined helper',
        mmr: 350,
        tags: ['Build Tools', 'Performance', 'JavaScript'],
        explanation: 'Tree shaking works by reading the import and export statements statically, before anything runs. A ' +
            'package published as CommonJS exports through require and module.exports, which are ordinary runtime ' +
            'expressions, so the bundler cannot prove which parts are unused and keeps all of it. Publishing an ES ' +
            'module build fixes it. Duplicate installs inflate a bundle in a different way, and CSS is a separate ' +
            'pipeline.'
    },
    {
        setup: 'Marketing reports the site is invisible to search crawlers. It is a client-rendered SPA.',
        question: 'What does the crawler receive?',
        a: 'Worker output',
        b: 'Node error',
        c: 'Empty shell',
        d: 'Rendered markup',
        e: 'Stale cache',
        f: 'Framework warning',
        mmr: 350,
        tags: ['Rendering', 'Performance', 'Frameworks'],
        explanation: 'A client-rendered app returns an almost empty HTML document with a script tag, and the content only ' +
            'exists once that script has run. A crawler that does not execute JavaScript, or gives up before the app ' +
            'finishes, indexes the shell and finds nothing. Rendering on the server, or prerendering at build time, ' +
            'puts real markup in the first response. Server rendering is not specific to any one framework.'
    },
    {
        setup: 'A reviewer says your custom dropdown needs ARIA before it can ship.',
        question: 'What are they asking for?',
        a: 'Keyframe definitions',
        b: 'Declarative handlers',
        c: 'Roles and states',
        d: 'Style hooks',
        e: 'Tab ordering',
        f: 'Search metadata',
        mmr: 350,
        tags: ['Accessibility', 'ARIA', 'HTML'],
        explanation: 'A div-based dropdown looks like a dropdown and announces as nothing. ARIA supplies the role that says ' +
            'what the widget is and the states that say what it is currently doing, such as expanded or selected, ' +
            'which a native select element would have conveyed by itself. ARIA describes; it does not behave, so the ' +
            'keyboard handling still has to be written. It has no bearing on animation or on search indexing.'
    },
    {
        setup: 'The product owner wants the app to keep working on a train with no signal.',
        question: 'What enables that?',
        a: 'Web Worker',
        b: 'Server prerendering',
        c: 'Service Worker',
        d: 'Local database',
        e: 'Off-thread scripts',
        f: 'State persistence',
        mmr: 350,
        tags: ['Browser', 'Web APIs', 'PWA'],
        explanation: 'A service worker sits between the page and the network as a proxy the site installs. It intercepts each ' +
            'fetch and can answer from a cache it controls, so the app keeps working with no connection at all. A web ' +
            'worker sounds similar and is unrelated: it runs script off the main thread and has no part in the network ' +
            'path. Storing state locally preserves data but does not deliver the application itself.'
    },
    {
        setup: 'A ticker updates every second, and that causes layout work across the whole page.',
        question: 'What helps?',
        a: 'Overflow rules',
        b: 'Scoped styles',
        c: 'CSS containment',
        d: 'Transform hint',
        e: 'Variable isolation',
        f: 'Paint batching',
        mmr: 350,
        tags: ['CSS', 'Performance', 'Rendering'],
        explanation: 'The contain property promises the browser that a subtree is independent, so a change inside it cannot ' +
            'affect geometry or painting outside it. With layout and paint containment the ticker\'s update is scoped ' +
            'to its own box and the rest of the page is skipped. Scoping styles is about which selectors match, not ' +
            'about how far a relayout spreads, and will-change hints at a future change rather than bounding the ' +
            'current one.'
    },
    {
        setup: 'You fetch six dashboard widgets in parallel. One endpoint is flaky.',
        question: 'Which combinator fits?',
        a: 'Promise all',
        b: 'Promise race',
        c: 'Promise allSettled',
        d: 'Promise any',
        e: 'Sequential awaits',
        f: 'Caught all',
        mmr: 350,
        tags: ['JavaScript', 'Async', 'Promises'],
        explanation: 'allSettled waits for every promise and reports each outcome separately, so five widgets render and the ' +
            'sixth shows an error. all rejects the moment any one fails, discarding the five results you already had. ' +
            'race resolves on whichever finishes first and ignores the rest, and awaiting each in turn gives up the ' +
            'parallelism the dashboard needs.'
    }
];
exports.default = seniorFrontendQuestions;
