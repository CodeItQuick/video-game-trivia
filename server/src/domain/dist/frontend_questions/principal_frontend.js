"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalFrontendQuestions = [
    {
        question: 'An infinite-scroll list calls `getBoundingClientRect` on every scroll event and janks. Fix?',
        a: 'A CSS feature that triggers the load animation as elements enter the viewport',
        b: 'A DOM observer watching for attribute changes on each list item',
        c: 'Intersection Observer, which reports visibility asynchronously off the scroll path',
        d: 'Observe a sentinel element instead of measuring on every scroll tick',
        e: 'An API detecting overflow and firing events when the content is clipped',
        f: 'Intercepting the CSS transitions so the loads are coordinated with them',
        mmr: 400,
        tags: ['Web APIs', 'Performance', 'Browser']
    },
    {
        question: 'A dev adds `will-change: transform` to every card in a long list. What do you say?',
        a: 'Good — it moves the cards to the GPU where `transform` alone leaves them',
        b: 'Replace it with `transform: translateZ(0)`, since `will-change` is deprecated',
        c: 'Each promoted layer costs GPU memory; hinting everything defeats the purpose',
        d: 'It is a hint meant for elements about to animate, not a blanket setting',
        e: 'It forces synchronous layout, whereas `transform` would defer reflow to next paint',
        f: 'It belongs in JavaScript; the CSS property does not affect compositing at all',
        mmr: 400,
        tags: ['CSS', 'Performance', 'Rendering']
    },
    {
        question: 'A pen-test finds reflected XSS. The fix is shipping, but what limits the blast radius?',
        a: 'A server rule blocking requests from IP addresses you do not recognise',
        b: 'A JavaScript API sanitising input before it is inserted into the DOM',
        c: 'A CSP header naming trusted sources, so an injected script never executes',
        d: 'A policy that stops injected code running even when injection succeeds',
        e: 'A TLS extension verifying the certificate chain before scripts are allowed to run',
        f: 'Running the third-party scripts inside an isolated browser sandbox process',
        mmr: 400,
        tags: ['Security', 'Browser', 'CSP']
    },
    {
        question: 'Your SSR page renders instantly but ignores clicks for two seconds. What is happening?',
        a: 'The CSS is being injected into the HTML string before it is delivered',
        b: 'Gzip compression is delaying the response and with it the time to first byte',
        c: 'The markup is there but hydration has not yet attached the event handlers',
        d: 'The framework has to boot on the client before the HTML becomes interactive',
        e: 'Progressive enhancement is deliberately holding the JavaScript until first interaction',
        f: 'The serialised server state has not finished parsing out of its script tag',
        mmr: 400,
        tags: ['Rendering', 'SSR', 'Frameworks']
    },
    {
        question: 'A chart must redraw when its panel is resized by a splitter, not when the window is.',
        a: 'Force a layout recalculation whenever the viewport dimensions change',
        b: 'Wrap `window.onresize` in a throttle so it fires on the splitter drag too',
        c: 'ResizeObserver, which reports an element\'s own size regardless of the window',
        d: 'Observe the panel itself rather than listening for window resize',
        e: 'A container query polyfill emitting events as the panel crosses breakpoints',
        f: 'A hook that re-renders the chart when its size crosses a set threshold',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance']
    },
    {
        question: 'A marketing site is 95% static but ships a full SPA bundle to hydrate it. What is the move?',
        a: 'Cache the page so navigation only rehydrates the portions that changed',
        b: 'Use Suspense so above-fold content hydrates before anything below it',
        c: 'Ship static HTML and hydrate only the few genuinely interactive islands',
        d: 'Hydrate the interactive parts and leave the static markup untouched',
        e: 'Split it per team, so each owns an independently hydrated page section',
        f: 'Suspend the non-critical hydration until the browser reports itself idle',
        mmr: 400,
        tags: ['Rendering', 'Performance', 'Architecture']
    },
    {
        question: 'A card component must stack when narrow — but it appears in a sidebar and in a wide grid.',
        a: 'Media queries scoped to a class so each placement gets its own rules',
        b: 'Media queries, since they already respond to the parent element\'s size',
        c: 'Container queries, which style the card by its container rather than the viewport',
        d: '`@container`, so the card responds to the space it is actually given',
        e: 'Container queries, which have replaced media queries for all responsive layout',
        f: 'A selector that targets the card when its content overflows the container',
        mmr: 400,
        tags: ['CSS', 'Modern CSS', 'Responsive Design']
    },
    {
        question: 'Analytics beacons and prefetching are competing with typing latency. Where do they belong?',
        a: 'On a scheduler that issues the network requests during idle periods',
        b: 'Behind a CSS animation API that defers anything not currently visible',
        c: 'In `requestIdleCallback`, so they only run when a frame has time to spare',
        d: 'Queued as low priority so user input always goes first',
        e: 'Distributed across CPU cores by a Web Worker whenever the cores are idle',
        f: 'Batched with the framework state updates during periods of low CPU usage',
        mmr: 400,
        tags: ['Browser', 'Performance', 'Web APIs']
    },
    {
        question: 'A "like" button and a payment confirmation. Would you update either optimistically?',
        a: 'Both — optimistic updates assume success and no rollback is ever needed',
        b: 'Both, since optimistic updating is the norm for anything real-time',
        c: 'The like, since it is cheap to reverse; the payment must await confirmation',
        d: 'Only where a wrong guess is cheap to undo in front of the user',
        e: 'Neither, unless the app already uses a server state management library',
        f: 'Both, provided the requests are debounced so rapid changes collapse into one',
        mmr: 400,
        tags: ['Architecture', 'UX', 'Patterns']
    },
    {
        question: 'Posting a 200MB ArrayBuffer to a worker freezes the tab for a moment. What are you missing?',
        a: 'A way to share CSS custom properties between the page and its worker',
        b: 'A cloning API that copies objects across V8 contexts without serialising',
        c: 'The transfer list — pass ownership instead of structured-cloning the buffer',
        d: 'Hand the memory over rather than duplicating it across the boundary',
        e: 'A SharedArrayBuffer, which is the only way several workers can share data',
        f: 'A way to let workers reference the same module without re-parsing it',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance']
    }
];
exports.default = principalFrontendQuestions;
