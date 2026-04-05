"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalFrontendQuestions = [
    {
        question: 'What is the Intersection Observer API and what problems does it solve?',
        a: 'A CSS feature that triggers animations when elements enter the viewport',
        b: 'A DOM API that listens for attribute changes on observed elements',
        c: 'A browser API that asynchronously observes when elements intersect with the viewport or a parent element, replacing scroll-event-based visibility checks with a performant, non-blocking callback mechanism',
        d: 'An API that fires callbacks off the main thread when an observed element enters or exits the viewport (or a threshold thereof) — enabling lazy loading, infinite scroll, and analytics tracking without the performance cost of `scroll` event listeners and `getBoundingClientRect` polling',
        e: 'A browser API that detects CSS `overflow` conditions and fires events when content clips',
        f: 'A Web API that intercepts CSS transitions between elements for coordinated animations',
        mmr: 400,
        tags: ['Web APIs', 'Performance', 'Browser']
    },
    {
        question: 'What is the difference between `will-change` and CSS `transform` for GPU compositing?',
        a: '`will-change` triggers GPU rendering; `transform` keeps elements on the CPU layer',
        b: '`will-change` is deprecated; `transform: translateZ(0)` is the correct promotion hack',
        c: '`transform` (and `opacity`) changes are handled by the compositor thread without triggering layout or paint; `will-change` is a hint that promotes an element to its own compositor layer in advance, trading memory for smoother animations — but overuse causes memory pressure',
        d: 'CSS `transform` and `opacity` are the only properties composited off the main thread; `will-change: transform` promotes an element to a GPU layer ahead of time to avoid jank at animation start — but layers consume GPU memory so should be applied sparingly and removed after animation',
        e: '`will-change` forces synchronous layout; `transform` defers reflow to the next paint',
        f: '`will-change` is a JavaScript API; `transform` is the CSS equivalent for the same compositing effect',
        mmr: 400,
        tags: ['CSS', 'Performance', 'Rendering']
    },
    {
        question: 'What is Content Security Policy (CSP) and how does it protect web applications?',
        a: 'A server configuration that blocks requests from unknown IP addresses',
        b: 'A JavaScript API that sanitises user input before inserting it into the DOM',
        c: 'An HTTP response header that tells the browser which content sources are trusted, blocking execution of inline scripts and resources from untrusted origins — significantly reducing the attack surface for XSS and data injection attacks',
        d: 'A declarative browser security mechanism (`Content-Security-Policy` header or `<meta>` tag) that whitelists allowed script, style, and media sources — preventing injected scripts from executing and reducing XSS impact even if injection occurs',
        e: 'A TLS extension that verifies certificate chains before executing page scripts',
        f: 'A browser feature that runs third-party scripts in an isolated sandbox process',
        mmr: 400,
        tags: ['Security', 'Browser', 'CSP']
    },
    {
        question: 'What is hydration in the context of server-side rendered React/Vue apps?',
        a: 'The process of injecting CSS styles into a server-rendered HTML string before delivery',
        b: 'A technique that compresses HTML responses using gzip for faster time-to-first-byte',
        c: 'The client-side process of attaching JavaScript event handlers and state to server-rendered HTML, making the static markup interactive without discarding and re-rendering the DOM',
        d: 'After SSR delivers a fully rendered HTML page, hydration runs the framework client-side to "wake up" the static HTML — reconciling server-produced DOM with the virtual DOM and attaching event listeners — avoiding a full re-render while enabling interactivity',
        e: 'A progressive enhancement technique that loads JavaScript only after the first user interaction',
        f: 'The process of injecting serialised server state as a `<script>` tag into SSR HTML for client pickup',
        mmr: 400,
        tags: ['Rendering', 'SSR', 'Frameworks']
    },
    {
        question: 'What is the ResizeObserver API and how does it differ from window resize events?',
        a: 'A CSS observer that triggers layout recalculation when viewport dimensions change',
        b: 'A JavaScript wrapper around `window.onresize` that throttles resize events automatically',
        c: 'A browser API that observes changes to the dimensions of individual DOM elements, firing a callback when an element\'s size changes — regardless of whether the window resized, enabling responsive component logic without global event listeners',
        d: 'Unlike `window.resize` (which only fires on viewport changes), `ResizeObserver` tracks any element\'s content box or border box dimensions — responding to parent container changes, font size updates, or dynamic content — essential for building truly container-query-like component behaviour',
        e: 'A polyfill for container queries that emits events when an element crosses size breakpoints',
        f: 'A React hook that re-renders components when the observed element\'s size crosses a threshold',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance']
    },
    {
        question: 'What is partial hydration (or islands architecture) and what problem does it solve?',
        a: 'A caching strategy that hydrates only the changed portions of a page on navigation',
        b: 'A React Suspense pattern that hydrates below-fold content after above-fold content',
        c: 'An architecture that delivers mostly static HTML from the server and hydrates only specific interactive "islands" with JavaScript, reducing the JavaScript payload and time-to-interactive compared to full-page SPA hydration',
        d: 'A rendering strategy (used by Astro, Fresh, Marko) where interactive components are hydrated independently on the client while the rest of the page remains static HTML — eliminating the performance cost of hydrating non-interactive page sections',
        e: 'A micro-frontend pattern where each team owns an independently hydrated section of the page',
        f: 'A React Server Components feature that suspends non-critical hydration until the browser is idle',
        mmr: 400,
        tags: ['Rendering', 'Performance', 'Architecture']
    },
    {
        question: 'What are CSS container queries and how do they differ from media queries?',
        a: 'Container queries are scoped media queries that apply only within a specific CSS class',
        b: 'Container queries check the browser viewport; media queries check the parent element size',
        c: 'Container queries apply styles based on the size of a containing element rather than the viewport, enabling components to adapt their own layout based on the space they are given — making truly reusable, context-aware components possible',
        d: 'A CSS feature (`@container`) that styles an element based on its ancestor container\'s inline size — unlike `@media` which is viewport-relative, container queries let a card component reflow based on where it\'s placed, regardless of screen size',
        e: 'A CSS feature that replaces media queries entirely and is required for all responsive layouts in 2024',
        f: 'An advanced CSS selector that targets elements whose content overflows their container',
        mmr: 400,
        tags: ['CSS', 'Modern CSS', 'Responsive Design']
    },
    {
        question: 'What is the purpose of the `scheduler` / `requestIdleCallback` API?',
        a: 'An API that schedules HTTP requests during browser idle periods to reduce latency',
        b: 'A CSS animation API that defers non-visible transitions until the next paint',
        c: 'An API that queues non-urgent work to run during browser idle periods between frames, preventing low-priority tasks (analytics, prefetching, non-critical updates) from blocking user interactions or delaying rendering',
        d: '`requestIdleCallback` invokes a callback when the browser has spare time at the end of a frame — allowing tasks like logging, preloading, or data processing to run without competing with high-priority user input or animation, improving main thread responsiveness',
        e: 'A Web Worker API that distributes JavaScript tasks across CPU cores during idle time',
        f: 'A browser API that batches React state updates during periods of low CPU usage',
        mmr: 400,
        tags: ['Browser', 'Performance', 'Web APIs']
    },
    {
        question: 'What is the difference between optimistic and pessimistic UI updates?',
        a: 'Optimistic updates assume network success and never roll back; pessimistic updates always fail',
        b: 'Optimistic updates are used in real-time apps; pessimistic updates are for batch operations',
        c: 'Optimistic UI updates the interface immediately assuming the server request will succeed, rolling back on failure; pessimistic UI waits for server confirmation before updating, providing guaranteed consistency at the cost of perceived latency',
        d: 'In optimistic updating, the client shows the result instantly (e.g., a liked post) and reverts on error — giving a snappy feel for likely-to-succeed operations; pessimistic updating only applies changes after server acknowledgement — safer for critical operations like payments',
        e: 'Optimistic updates use local state; pessimistic updates use server state management libraries',
        f: 'Optimistic updates apply immediately and queue the network request; pessimistic updates debounce multiple rapid changes before sending any network request',
        mmr: 400,
        tags: ['Architecture', 'UX', 'Patterns']
    },
    {
        question: 'What is the `transferable objects` mechanism in Web Workers?',
        a: 'A browser API for sharing CSS custom properties between a page and its iframe',
        b: 'A JavaScript feature for cloning objects across V8 contexts without serialisation',
        c: 'A mechanism for passing ownership of objects like ArrayBuffers from the main thread to a Web Worker (or vice versa) without copying, transferring the memory reference directly — making large data transfers O(1) instead of O(n)',
        d: 'An optimisation where `postMessage` transfers ownership of a buffer to the worker rather than structured-cloning it — the original reference is neutered (emptied) in the sender, and the worker receives the same memory block, enabling zero-copy transfer of typed arrays for performance-critical workloads',
        e: 'A mechanism for sharing SharedArrayBuffer data between multiple workers simultaneously',
        f: 'A Web Workers API that allows multiple workers to reference the same JavaScript module without re-parsing',
        mmr: 400,
        tags: ['Web APIs', 'Browser', 'Performance']
    }
];
exports.default = principalFrontendQuestions;
