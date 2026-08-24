"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorFrontendQuestions = [
    {
        question: 'A loop reads `offsetWidth` then sets `style.width` on each of 200 rows. Why is it slow?',
        a: 'Each write fires an animation frame event that the browser must dispatch',
        b: 'Garbage collection runs between iterations to reclaim the detached nodes',
        c: 'Each read forces the pending write to flush, so layout runs 200 times',
        d: 'Interleaving reads and writes makes the browser recompute geometry repeatedly',
        e: 'The render tree is invalidated once per iteration because a stylesheet reparses',
        f: 'The CSS animations restart every time a layout-affecting property changes',
        mmr: 350,
        tags: ['Browser', 'Performance', 'Rendering']
    },
    {
        question: 'Your bundle is 2MB and users land on a login page needing almost none of it. Fix?',
        a: 'Split the TypeScript so each class compiles into its own separate file',
        b: 'Split the stylesheets by media query so mobile downloads less CSS',
        c: 'Split the bundle by route so each page loads only the chunks it needs',
        d: 'Use dynamic `import()` so the rest arrives after login, not before',
        e: 'Separate the server and client code into two independent build targets',
        f: 'Move vendor dependencies into their own bundle so they cache for longer',
        mmr: 350,
        tags: ['Performance', 'Build Tools']
    },
    {
        question: 'Lighthouse scores 98 in the lab, but your field CLS is failing. How is that possible?',
        a: 'Lighthouse and Core Web Vitals measure entirely unrelated things',
        b: 'Field data is only collected from Chrome DevTools during manual audits',
        c: 'Lab runs use one synthetic profile; field data comes from real users and devices',
        d: 'Real users hit conditions — slow networks, late-loading ads — the lab does not',
        e: 'CLS is a Lighthouse-only aggregate of bundle size and image compression scores',
        f: 'The budget in your config file is stricter than the threshold Google applies',
        mmr: 350,
        tags: ['Performance', 'Core Web Vitals']
    },
    {
        question: 'You ship a widget to third-party sites and their CSS keeps breaking it. What helps?',
        a: 'A virtual DOM, which the browser already uses for elements like `<video>`',
        b: 'A polyfill isolating the component styles from the global CSS cascade',
        c: 'Shadow DOM, which gives the widget its own scoped, isolated style tree',
        d: 'Attaching a shadow root so outside CSS cannot reach in',
        e: 'A CSS feature that stops styles inheriting across component boundaries',
        f: 'Caching the rendered tree so repeated patterns re-render identically each time',
        mmr: 350,
        tags: ['Web Components', 'Browser', 'CSS']
    },
    {
        question: 'You import one helper from a utility package and the whole library lands in the bundle.',
        a: 'A plugin is needed to remove the duplicate copies installed at different depths',
        b: 'The build is retaining CSS classes that appear in none of your HTML',
        c: 'The package ships CommonJS, so its exports cannot be statically analysed',
        d: 'Tree shaking needs real ES modules, and `require()` quietly defeats it',
        e: 'Modules are being deferred until their exports are first accessed at runtime',
        f: 'The compiler inlined the helper at every call site, duplicating it throughout',
        mmr: 350,
        tags: ['Build Tools', 'Performance', 'JavaScript']
    },
    {
        question: 'Marketing reports the site is invisible to search crawlers. It is a client-rendered SPA.',
        a: 'The HTML is being built in a Web Worker, which crawlers cannot execute',
        b: 'Client rendering needs Node.js, which the crawler environment lacks',
        c: 'The server returns an empty shell, so there is nothing to index without JS',
        d: 'Rendering on the server would give crawlers real HTML on first response',
        e: 'CDN caching is serving the crawler a stale copy of the page shell',
        f: 'Only React supports server rendering, so the framework choice caused this',
        mmr: 350,
        tags: ['Rendering', 'Performance', 'Frameworks']
    },
    {
        question: 'A reviewer says your custom dropdown "needs ARIA". What are they asking you to add?',
        a: 'Keyframe definitions so the open and close transitions are declared in markup',
        b: 'Declarative event handlers so the widget works without `addEventListener`',
        c: 'Roles and states that native HTML would have conveyed by itself',
        d: 'Attributes telling a screen reader what the widget currently is',
        e: 'Attributes that enforce the keyboard navigation order between the options',
        f: 'Metadata so search engines can index the dropdown\'s contents correctly',
        mmr: 350,
        tags: ['Accessibility', 'ARIA', 'HTML']
    },
    {
        question: 'The product owner wants the app to work on a train with no signal. What enables that?',
        a: 'A background thread doing the DOM work so the UI never blocks',
        b: 'A Node worker pre-rendering the pages so they arrive fully formed',
        c: 'A Service Worker intercepting fetches and serving responses from a cache',
        d: 'A script that sits between the page and the network, answering requests',
        e: 'Running the heavy JavaScript off the main thread so it survives disconnection',
        f: 'Persisting the application state across sessions using IndexedDB',
        mmr: 350,
        tags: ['Browser', 'Web APIs', 'PWA']
    },
    {
        question: 'A ticker updating every second causes layout work across the whole page. What helps?',
        a: 'Restricting which children are permitted to overflow the ticker\'s bounds',
        b: 'Scoping the styles so nothing leaks out of the ticker\'s CSS module',
        c: '`contain: layout paint`, so changes inside cannot affect anything outside',
        d: 'Telling the browser the subtree is independent of the rest of the page',
        e: 'Preventing the ticker from inheriting custom property values from its ancestors',
        f: 'Batching its paint calls by setting `will-change: transform` on the element',
        mmr: 350,
        tags: ['CSS', 'Performance', 'Rendering']
    },
    {
        question: 'You fetch six dashboard widgets in parallel. One endpoint is flaky. Which combinator?',
        a: '`Promise.all`, since it runs them sequentially and stops at the failure',
        b: '`Promise.race`, which returns as soon as the first widget resolves',
        c: '`Promise.allSettled`, so one failure still leaves five widgets to render',
        d: '`allSettled`, because a partly filled dashboard still beats none',
        e: '`Promise.all`, since only it accepts an iterable of mixed promise types',
        f: '`Promise.all` with a catch, which ignores the rejected promise and continues',
        mmr: 350,
        tags: ['JavaScript', 'Async', 'Promises']
    }
];
exports.default = seniorFrontendQuestions;
