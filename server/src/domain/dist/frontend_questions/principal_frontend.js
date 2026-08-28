"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalFrontendQuestions = [
    {
        setup: 'An infinite-scroll list calls getBoundingClientRect on every scroll event, and the page janks.',
        question: 'What replaces the measuring?',
        a: 'Scroll animations',
        b: 'Mutation Observer',
        c: 'Intersection Observer',
        d: 'Sentinel polling',
        e: 'Overflow events',
        f: 'Transition hooks',
        mmr: 400,
        tags: ['Web APIs', 'Performance', 'Browser'],
        explanation: 'getBoundingClientRect forces the browser to compute layout, and calling it inside a scroll handler does ' +
            'that on every frame of a scroll. IntersectionObserver answers the same question, whether an element is in ' +
            'view, but the browser computes it off the scroll path and calls you back only when the answer changes. ' +
            'MutationObserver watches the tree for structural changes rather than for visibility, and no CSS feature ' +
            'reports intersection to script.'
    },
    {
        setup: 'A developer adds will-change transform to every card in a long list.',
        question: 'What do you say?',
        a: 'Good move',
        b: 'Deprecated property',
        c: 'Memory cost',
        d: 'Targeted hint',
        e: 'Forced layout',
        f: 'Script-only property',
        mmr: 400,
        tags: ['CSS', 'Performance', 'Rendering'],
        explanation: 'will-change asks the browser to promote an element to its own compositor layer ahead of time. Each layer ' +
            'holds its own texture in GPU memory, so applying it to a long list can exhaust that memory and make ' +
            'rendering slower than doing nothing. It is a hint for the few elements about to animate, not a blanket ' +
            'setting. The property is current rather than deprecated, and it does not force layout.'
    },
    {
        setup: 'A pen test finds reflected XSS. The code fix is shipping, but you want a second layer.',
        question: 'What limits the blast radius?',
        a: 'IP blocking',
        b: 'Input sanitising',
        c: 'CSP header',
        d: 'Output encoding',
        e: 'TLS verification',
        f: 'Sandboxed process',
        mmr: 400,
        tags: ['Security', 'Browser', 'CSP'],
        explanation: 'A Content-Security-Policy header tells the browser which script sources it may execute. An injected ' +
            'script that is inline, or served from a host the policy does not name, simply never runs, so an injection ' +
            'that still gets through does nothing. That is defence in depth behind the code fix rather than a ' +
            'replacement for it. Sanitising is the code fix, and TLS protects the connection rather than the content.'
    },
    {
        setup: 'Your server-rendered page appears instantly but ignores clicks for two seconds.',
        question: 'What is happening?',
        a: 'CSS injection',
        b: 'Compression delay',
        c: 'Pending hydration',
        d: 'Router mismatch',
        e: 'Deliberate deferral',
        f: 'State parsing',
        mmr: 400,
        tags: ['Rendering', 'SSR', 'Frameworks'],
        explanation: 'The server sent finished markup, which is why the page paints at once. The handlers only exist after the ' +
            'framework boots on the client and walks that markup to attach them, and until it does the page is a ' +
            'picture. That gap is hydration, and shrinking it means shipping less client JavaScript or hydrating ' +
            'interactive parts first. Compression would delay the paint too, and nothing here is deliberate.'
    },
    {
        setup: 'A chart must redraw when a splitter resizes its panel, not when the window resizes.',
        question: 'What do you observe?',
        a: 'Viewport dimensions',
        b: 'Media queries',
        c: 'Element size',
        d: 'Container breakpoints',
        e: 'Window events',
        f: 'Render threshold',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance'],
        explanation: 'ResizeObserver reports the size of an element you name, whenever that size changes, whatever caused it. ' +
            'A splitter drag changes the panel without changing the window, so a window resize listener never fires, ' +
            'and throttling one does not help something that is not firing. Media queries answer to the viewport for ' +
            'the same reason. Observing the panel itself is the only thing that sees the drag.'
    },
    {
        setup: 'A marketing site is 95% static but ships a full SPA bundle to hydrate it.',
        question: 'What is the move?',
        a: 'Page caching',
        b: 'Streaming suspense',
        c: 'Selective hydration',
        d: 'Full prerender',
        e: 'Per-team splitting',
        f: 'Idle deferral',
        mmr: 400,
        tags: ['Rendering', 'Performance', 'Architecture'],
        explanation: 'Static markup needs no JavaScript at all, so the bundle is paying to make text interactive that never ' +
            'was. Shipping the HTML as static and hydrating only the few genuinely interactive regions removes most of ' +
            'the bundle rather than rescheduling it. Suspense and idle deferral both change when the same code runs, ' +
            'and caching helps repeat visits while the first one still pays in full.'
    },
    {
        setup: 'A card must stack when narrow. It appears both in a sidebar and in a wide grid.',
        question: 'What does the card respond to?',
        a: 'Scoped classes',
        b: 'Viewport width',
        c: 'Container width',
        d: 'At-rule nesting',
        e: 'Overflow state',
        f: 'Parent selector',
        mmr: 400,
        tags: ['CSS', 'Modern CSS', 'Responsive Design'],
        explanation: 'The same viewport holds both placements at once, so a media query cannot tell the narrow sidebar card ' +
            'from the wide grid card. A container query styles the card by the size of its own containing element, ' +
            'which is the thing that actually differs. Media queries answer to the viewport and always have. Container ' +
            'queries complement them rather than replacing them, since page-level breakpoints are still viewport work.'
    },
    {
        setup: 'Analytics beacons and prefetching are competing with typing latency on your page.',
        question: 'Where do they belong?',
        a: 'Network scheduler',
        b: 'Animation callback',
        c: 'Idle callback',
        d: 'Priority queue',
        e: 'Worker threads',
        f: 'State batching',
        mmr: 400,
        tags: ['Browser', 'Performance', 'Web APIs'],
        explanation: 'requestIdleCallback runs work only when a frame has time left over, and yields as soon as the browser ' +
            'has something better to do, so keystrokes are never queued behind a beacon. requestAnimationFrame is the ' +
            'opposite instinct: it runs before every paint, on the critical path. A worker moves the computation off ' +
            'the main thread but does not decide when the request is issued.'
    },
    {
        setup: 'Your app has a like button and a payment confirmation, both posting to a server.',
        question: 'Which updates optimistically?',
        a: 'Both always',
        b: 'Neither ever',
        c: 'Reversible only',
        d: 'Payment only',
        e: 'Library dependent',
        f: 'Debounced both',
        mmr: 400,
        tags: ['Architecture', 'UX', 'Patterns'],
        explanation: 'An optimistic update shows the result before the server confirms it, so the question is what happens ' +
            'when the guess is wrong. A like that silently un-likes costs nothing. A payment shown as confirmed and ' +
            'then reversed is a support call and possibly a legal problem, so it waits for the server. The deciding ' +
            'factor is the cost of being wrong, not the framework or the debouncing.'
    },
    {
        setup: 'Posting a 200MB ArrayBuffer to a worker freezes the tab for a moment.',
        question: 'What are you missing?',
        a: 'Property sharing',
        b: 'Faster cloning',
        c: 'Transfer list',
        d: 'Chunked posting',
        e: 'Shared buffer',
        f: 'Module caching',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance'],
        explanation: 'postMessage structured-clones its argument by default, so 200MB is copied byte for byte on the main ' +
            'thread and the tab stops until it finishes. Passing the buffer in the transfer list hands ownership over ' +
            'instead: nothing is copied, and the sender can no longer read it. A SharedArrayBuffer shares memory ' +
            'rather than moving it and needs cross-origin isolation, which is a heavier answer than this needs.'
    }
];
exports.default = principalFrontendQuestions;
