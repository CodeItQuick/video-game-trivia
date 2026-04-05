"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorFrontendQuestions = [
    {
        question: 'What is browser reflow (layout) and when does it occur?',
        a: 'A browser event triggered whenever a CSS animation frame is rendered',
        b: 'A garbage collection cycle that reclaims memory from detached DOM nodes',
        c: 'The process where the browser recalculates the geometry (position, size) of elements whenever the DOM or CSS changes in a way that affects layout — an expensive operation that should be batched and minimised',
        d: 'A synchronous browser computation triggered by reading layout properties (offsetWidth, getBoundingClientRect) after DOM mutations, or by style changes that affect element geometry — causes performance problems when reads and writes are interleaved in a loop',
        e: 'A browser process that invalidates the entire render tree when a new stylesheet is parsed',
        f: 'The re-execution of CSS animations after a layout-triggering property like `width` is changed',
        mmr: 350,
        tags: ['Browser', 'Performance', 'Rendering']
    },
    {
        question: 'What is code splitting and why is it important for web performance?',
        a: 'A compiler technique that splits TypeScript into separate files per class definition',
        b: 'A CSS methodology that splits stylesheets by media query for faster mobile loads',
        c: 'A technique of dividing a JavaScript bundle into smaller chunks that are loaded on demand, reducing the initial bundle size and time-to-interactive by only delivering the code needed for the current route or feature',
        d: 'A build optimisation (via Webpack/Vite dynamic `import()`) that splits the app into chunks loaded lazily — route-based splitting means users only download code for the page they visit, drastically improving initial load performance and Core Web Vitals',
        e: 'A Node.js technique that separates server-side and client-side code into independent build targets',
        f: 'A pattern for separating vendor dependencies into a separate bundle for better long-term caching',
        mmr: 350,
        tags: ['Performance', 'Build Tools']
    },
    {
        question: 'What are Core Web Vitals and why do they matter?',
        a: 'A set of Chrome DevTools metrics used internally by Google engineers for performance audits',
        b: 'A W3C specification for minimum browser rendering performance on mobile devices',
        c: 'A set of real-user experience metrics from Google (LCP, INP, CLS) that measure loading performance, interactivity, and visual stability — used as ranking signals in Google Search and benchmarks for perceived page quality',
        d: 'Three user-centric metrics: Largest Contentful Paint (LCP, loading), Interaction to Next Paint (INP, interactivity), and Cumulative Layout Shift (CLS, stability) — Google uses them as search ranking factors and they directly reflect real user experience',
        e: 'A Lighthouse audit category that aggregates JavaScript bundle size, CSS coverage, and image compression scores',
        f: 'Performance budgets defined in a `.vitals.json` config file that fail CI builds when exceeded',
        mmr: 350,
        tags: ['Performance', 'Core Web Vitals']
    },
    {
        question: 'What is the Shadow DOM?',
        a: 'A virtual DOM implementation built into the browser for native elements like `<video>`',
        b: 'A JavaScript polyfill that isolates React component styles from the global cascade',
        c: 'A browser-native encapsulation mechanism that attaches a separate, isolated DOM tree to an element, with scoped styles and a slot-based composition model — the foundation of native Web Components',
        d: 'A part of the Web Components standard that creates an encapsulated sub-tree with its own style scope, preventing global CSS from leaking in or out — used by custom elements to ship self-contained, framework-agnostic UI components',
        e: 'A CSS feature that prevents styles from inheriting across component boundaries in React',
        f: 'A browser API that caches rendered DOM trees to speed up re-renders of repeated patterns',
        mmr: 350,
        tags: ['Web Components', 'Browser', 'CSS']
    },
    {
        question: 'What is tree shaking in JavaScript bundlers?',
        a: 'A Webpack plugin that removes duplicate node_modules installed at different depths',
        b: 'A build step that removes CSS classes that do not appear in any HTML file',
        c: 'A dead code elimination technique used by bundlers (Rollup, Webpack, Vite) that statically analyses ES module import/export graphs and removes unexported, unused code from the final bundle',
        d: 'A static analysis optimisation that traverses the ES module import graph and excludes any export that is never imported anywhere in the app — reliant on ES module static structure (not `require()`) and side-effect-free modules marked in `package.json`',
        e: 'A runtime technique that defers loading of modules until their exports are first accessed',
        f: 'A compiler optimisation that inlines small utility functions at their call sites to eliminate function call overhead',
        mmr: 350,
        tags: ['Build Tools', 'Performance', 'JavaScript']
    },
    {
        question: 'What is the difference between SSR (Server-Side Rendering) and CSR (Client-Side Rendering)?',
        a: 'SSR generates HTML in a Web Worker; CSR generates HTML in the main thread',
        b: 'SSR requires Node.js; CSR is only available in browser environments',
        c: 'SSR generates a full HTML page on the server per request, giving fast first paint and better SEO; CSR sends a minimal HTML shell and renders everything in the browser with JavaScript, giving richer interactivity after load',
        d: 'In SSR the server returns fully rendered HTML (good for SEO and TTFB); in CSR the server returns a bare HTML shell and the browser downloads JS to build the UI — trade-offs between initial load speed, SEO, server cost, and interactivity',
        e: 'SSR caches pages at the CDN level; CSR relies on service workers for offline rendering',
        f: 'SSR is only possible with React; CSR is the default behaviour for all other frameworks',
        mmr: 350,
        tags: ['Rendering', 'Performance', 'Frameworks']
    },
    {
        question: 'What is the purpose of ARIA attributes in HTML?',
        a: 'To provide CSS animation keyframe definitions inside HTML elements',
        b: 'To specify JavaScript event handlers declaratively in HTML without `addEventListener`',
        c: 'Accessible Rich Internet Applications attributes that supplement HTML semantics for assistive technologies — adding roles, states, and properties (e.g., `aria-label`, `aria-expanded`) to make dynamic, interactive content accessible when native semantics are insufficient',
        d: 'A set of HTML attributes that communicate the semantic role, state, and properties of interactive widgets to screen readers — used when native HTML elements don\'t convey enough information (e.g., `role="dialog"`, `aria-live`, `aria-describedby`)',
        e: 'HTML attributes that enforce keyboard navigation order for custom interactive components',
        f: 'A W3C specification for embedding accessibility metadata into HTML for search engine indexing',
        mmr: 350,
        tags: ['Accessibility', 'ARIA', 'HTML']
    },
    {
        question: 'What is a Service Worker?',
        a: 'A background JavaScript thread that runs DOM manipulation without blocking the UI',
        b: 'A Node.js worker that pre-renders pages server-side for faster initial load',
        c: 'A JavaScript script that runs in the background, separate from the web page, intercepting network requests and enabling features like offline caching, push notifications, and background sync via the Cache and Fetch APIs',
        d: 'A browser-managed worker thread that acts as a programmable network proxy — intercepting fetch requests, serving cached responses for offline use, and enabling Progressive Web App capabilities like push notifications and background sync',
        e: 'A browser feature that runs computationally intensive JavaScript in a separate thread to avoid blocking the main thread',
        f: 'A W3C standard for persisting application state across sessions using IndexedDB',
        mmr: 350,
        tags: ['Browser', 'Web APIs', 'PWA']
    },
    {
        question: 'What is CSS containment and why is it a performance optimisation?',
        a: 'A CSS property that restricts which child elements can overflow their parent\'s bounds',
        b: 'A scoping mechanism that prevents styles from leaking out of a CSS module',
        c: 'A CSS feature (`contain` property) that isolates a subtree from the rest of the document, allowing the browser to skip layout, paint, or style recalculations outside the contained element when its internals change',
        d: 'A performance hint that tells the browser an element\'s subtree is independent from the rest of the page — with `contain: layout paint`, changes inside the element cannot affect outside layout, enabling the browser to limit the scope of expensive reflow/repaint operations',
        e: 'A CSS at-rule that prevents child elements from inheriting custom property values from ancestors',
        f: 'A browser feature that batches paint calls for elements with `will-change: transform`',
        mmr: 350,
        tags: ['CSS', 'Performance', 'Rendering']
    },
    {
        question: 'What is the difference between `Promise.all` and `Promise.allSettled`?',
        a: '`Promise.all` runs promises sequentially; `Promise.allSettled` runs them in parallel',
        b: '`Promise.all` returns values; `Promise.allSettled` returns only the first resolved value',
        c: '`Promise.all` rejects immediately if any promise rejects (fail-fast), returning all resolved values only if every promise succeeds; `Promise.allSettled` always waits for all promises and returns an array of outcome objects (`{status, value/reason}`) regardless of failures',
        d: 'Use `Promise.all` when you need all results and any failure should abort (e.g., parallel API calls where all are required); use `Promise.allSettled` when you want results from all promises even if some fail — it never short-circuits and always resolves',
        e: '`Promise.all` is for arrays; `Promise.allSettled` accepts any iterable including Maps',
        f: '`Promise.all` ignores rejected promises; `Promise.allSettled` re-throws the first rejection',
        mmr: 350,
        tags: ['JavaScript', 'Async', 'Promises']
    }
];
exports.default = seniorFrontendQuestions;
