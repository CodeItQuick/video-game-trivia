"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const frontendDeveloperQuestions = [
    {
        question: 'What is the browser\'s critical rendering path?',
        a: 'The JavaScript execution pipeline from script parse to function call',
        b: 'The sequence of HTTP requests needed to load a page\'s above-the-fold content',
        c: 'The sequence of steps a browser takes to convert HTML, CSS, and JavaScript into pixels on screen: parse HTML → build DOM, parse CSS → build CSSOM, combine → render tree, layout, paint, composite',
        d: 'The pipeline from network response to rendered pixels: DOM construction, CSSOM construction, render tree formation, layout (geometry), paint (rasterisation), and compositing — optimising it reduces time-to-first-paint',
        e: 'The sequence of JavaScript tasks that must complete before the browser can accept user input',
        f: 'The waterfall of resource loads (HTML → CSS → fonts → images) that blocks first contentful paint',
        mmr: 300,
        tags: ['Browser', 'Performance', 'Rendering']
    },
    {
        question: 'What is the difference between `null` and `undefined` in JavaScript?',
        a: '`null` is a string representation of nothing; `undefined` is a numeric zero value',
        b: 'They are identical in JavaScript — both represent the absence of a value',
        c: '`undefined` means a variable has been declared but not yet assigned a value; `null` is an explicit assignment representing intentional absence of a value — both are falsy but not strictly equal',
        d: '`undefined` is the default value of uninitialised variables and missing function arguments; `null` is a deliberate "no value" assignment by the developer — `typeof undefined === "undefined"` but `typeof null === "object"` (a historical quirk)',
        e: '`null` is for missing DOM nodes; `undefined` is for missing object properties only',
        f: '`undefined` is thrown as an error; `null` silently passes through all operations',
        mmr: 300,
        tags: ['JavaScript', 'Fundamentals']
    },
    {
        question: 'What are CSS custom properties (CSS variables)?',
        a: 'A PostCSS feature that compiles Sass-like variables to static CSS at build time',
        b: 'A JavaScript API for setting CSS properties dynamically using `element.style`',
        c: 'Native CSS entities defined with `--name: value` syntax and accessed via `var(--name)`, scoped to the cascade, inheritable, and updatable at runtime via JavaScript — enabling dynamic theming without preprocessors',
        d: 'CSS properties defined with double-dash prefix (e.g., `--primary-color`) that are fully native, cascade and inherit like regular properties, and can be read/written by JavaScript via `getComputedStyle` and `setProperty`',
        e: 'A CSS module feature that generates unique scoped variable names to prevent style collisions',
        f: 'A CSS preprocessor syntax for storing reusable values that compiles away before reaching the browser',
        mmr: 300,
        tags: ['CSS', 'Modern CSS']
    },
    {
        question: 'What is the Virtual DOM and why do frameworks like React use it?',
        a: 'A shadow DOM API that isolates component styles from the global stylesheet',
        b: 'A server-side HTML cache that avoids re-rendering unchanged components on navigation',
        c: 'A lightweight in-memory representation of the real DOM; frameworks diff the virtual tree against the previous version and batch only the minimal real DOM mutations needed, improving performance for frequent updates',
        d: 'An abstraction layer where UI state changes are first applied to a JavaScript object tree (virtual DOM), then a diffing algorithm computes the minimal set of real DOM operations — reducing expensive browser reflows and repaints',
        e: 'A browser API that defers DOM mutations to the next animation frame for smoother updates',
        f: 'A compilation target that converts JSX to raw `createElement` calls without a DOM abstraction',
        mmr: 300,
        tags: ['JavaScript', 'Frameworks', 'Performance']
    },
    {
        question: 'What is Flexbox and what problem does it solve?',
        a: 'A JavaScript layout engine for positioning absolutely-placed elements',
        b: 'A CSS grid system with fixed 12-column layout for responsive page structure',
        c: 'A CSS layout model that distributes space and aligns items along a single axis (row or column), solving classic layout problems like vertical centring, equal-height columns, and flexible item sizing with simple declarative properties',
        d: 'A one-dimensional CSS layout algorithm (`display: flex`) that controls how items grow, shrink, and align within a container — replacing float-based hacks for centering, spacing, and wrapping with predictable, responsive behaviour',
        e: 'A CSS module that replaces the normal flow algorithm for block-level containers',
        f: 'A browser layout feature that automatically reorders DOM elements based on visual priority',
        mmr: 300,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'What is WCAG and why is it important for web development?',
        a: 'A JavaScript testing framework for validating UI component accessibility at runtime',
        b: 'A browser vendor agreement on minimum HTML5 feature support across platforms',
        c: 'The Web Content Accessibility Guidelines — a set of internationally recognised standards (published by W3C) that define how to make web content accessible to people with disabilities, organised into four principles: Perceivable, Operable, Understandable, Robust',
        d: 'A W3C specification with success criteria at levels A, AA, and AAA that web developers follow to ensure content is usable by people with visual, auditory, motor, and cognitive disabilities — and legally required in many jurisdictions',
        e: 'A CSS specification for high-contrast colour schemes and large text modes for low-vision users',
        f: 'A WCAG-compliant linting ruleset integrated into ESLint for catching missing ARIA attributes',
        mmr: 300,
        tags: ['Accessibility', 'WCAG']
    },
    {
        question: 'What is the difference between `localStorage` and `sessionStorage`?',
        a: '`localStorage` is encrypted; `sessionStorage` stores data in plaintext cookies',
        b: '`localStorage` is shared between tabs; `sessionStorage` is stored server-side',
        c: 'Both store key-value string data in the browser, but `localStorage` persists indefinitely until explicitly cleared, while `sessionStorage` is cleared when the browser tab or window is closed',
        d: '`localStorage` survives tab closes and browser restarts (until manually cleared); `sessionStorage` is scoped to a single tab/window session and is wiped when that tab is closed — same-origin restriction applies to both',
        e: '`localStorage` has a 5MB limit; `sessionStorage` is unlimited in modern browsers',
        f: '`localStorage` is accessible via Service Workers; `sessionStorage` is only accessible in the main thread',
        mmr: 300,
        tags: ['Browser', 'Web APIs', 'Storage']
    },
    {
        question: 'What is lazy loading and how does it improve web performance?',
        a: 'A server-side technique that delays rendering until all JavaScript is parsed',
        b: 'A build optimisation that removes unused CSS from the critical rendering path',
        c: 'A technique that defers loading of non-critical resources (images, scripts, route components) until they are actually needed — reducing initial page load time, data usage, and time-to-interactive',
        d: 'Deferring the load of resources until needed (e.g., images outside the viewport, route-level code chunks) — achieved natively via `loading="lazy"` on images or via dynamic `import()` for JavaScript modules, improving Core Web Vitals',
        e: 'A CSS technique that hides elements below the fold to prevent layout shifts during load',
        f: 'A browser cache strategy that defers asset validation until the next user session',
        mmr: 300,
        tags: ['Performance', 'Web APIs']
    },
    {
        question: 'What is a CSS Grid and how does it differ from Flexbox?',
        a: 'CSS Grid is one-dimensional; Flexbox is two-dimensional',
        b: 'CSS Grid only works for print layouts; Flexbox is for screen-based layouts',
        c: 'CSS Grid is a two-dimensional layout system that controls both rows and columns simultaneously, making it ideal for page-level structure; Flexbox is one-dimensional, best for distributing items along a single axis',
        d: 'CSS Grid (`display: grid`) lets you define explicit row and column tracks and place items in a 2D matrix — ideal for macro layouts; Flexbox controls a 1D flow of items and excels at alignment and spacing within a component',
        e: 'CSS Grid requires a fixed number of columns; Flexbox auto-wraps to any number of lines',
        f: 'CSS Grid is only supported in modern browsers; Flexbox has universal browser support',
        mmr: 300,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'What is the event loop in JavaScript?',
        a: 'A browser API that schedules DOM event handlers in priority order',
        b: 'A loop that processes HTTP responses and dispatches them to registered fetch callbacks',
        c: 'The mechanism that allows JavaScript\'s single-threaded runtime to handle asynchronous operations: the event loop continuously checks the call stack and, when empty, moves callbacks from the task queue (or microtask queue) into the stack for execution',
        d: 'A concurrency model where JavaScript runs one task at a time on the call stack; when the stack is clear, the event loop picks the next task from the queue — microtasks (Promises) drain before the next macrotask (setTimeout), enabling non-blocking I/O',
        e: 'A Node.js-specific construct that manages I/O threads and worker pool callbacks',
        f: 'A runtime loop that re-renders the UI on every tick to reflect state changes',
        mmr: 300,
        tags: ['JavaScript', 'Async', 'Browser']
    }
];
exports.default = frontendDeveloperQuestions;
