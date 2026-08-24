"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const frontendDeveloperQuestions = [
    {
        question: 'A stylesheet in the `<head>` delays first paint. Which stage of rendering explains that?',
        a: 'Script parsing, which cannot begin until every stylesheet has downloaded',
        b: 'The HTTP waterfall, which serialises all above-the-fold resource requests',
        c: 'The render tree needs the CSSOM, so paint waits for CSS to parse',
        d: 'CSS blocks rendering because layout cannot start without it',
        e: 'Input handling, which the browser queues until all resources have settled',
        f: 'Font loading, which holds back paint until the text can be measured',
        mmr: 300,
        tags: ['Browser', 'Performance', 'Rendering']
    },
    {
        question: 'An API returns `null` for a missing field, but your object omits the key entirely. Difference?',
        a: '`null` is a string meaning nothing, while a missing key reads as numeric zero',
        b: 'There is none — both come back as `undefined` once parsed into an object',
        c: '`null` is an explicit "no value"; a missing key just reads as `undefined`',
        d: 'One was chosen by whoever wrote the data, the other simply is not there',
        e: '`null` is for missing DOM nodes and `undefined` for missing object properties',
        f: 'Reading the missing key throws, whereas `null` passes through silently',
        mmr: 300,
        tags: ['JavaScript', 'Fundamentals']
    },
    {
        question: 'You need a theme users can switch at runtime, with no rebuild. What do you reach for?',
        a: 'Sass variables compiled into a stylesheet per theme at build time',
        b: 'Setting every affected property directly through `element.style` in JavaScript',
        c: 'CSS custom properties, which cascade, inherit and can be rewritten at runtime',
        d: 'Native `--name` values that JavaScript can set on the root element',
        e: 'CSS modules, generating uniquely scoped names so the themes cannot collide',
        f: 'Preprocessor variables, which resolve before the CSS ever reaches the browser',
        mmr: 300,
        tags: ['CSS', 'Modern CSS']
    },
    {
        question: 'A teammate says the Virtual DOM "makes React fast". What would you add to that?',
        a: 'Nothing — a JavaScript tree is inherently faster to update than the real DOM',
        b: 'That it caches rendered HTML on the server so navigation skips re-rendering',
        c: 'It is not faster than a targeted update — it makes the minimal update automatic',
        d: 'The win is in diffing to avoid needless DOM work, not raw speed',
        e: 'That it defers all mutations to the next animation frame, which smooths updates',
        f: 'That it compiles JSX to `createElement` calls, removing the abstraction entirely',
        mmr: 300,
        tags: ['JavaScript', 'Frameworks', 'Performance']
    },
    {
        question: 'You need a row of items evenly spaced, vertically centred, wrapping on narrow screens.',
        a: 'Absolute positioning driven by a JavaScript layout engine on resize',
        b: 'A twelve-column grid system with fixed breakpoints for each screen size',
        c: 'Flexbox, which distributes space and aligns along a single axis',
        d: 'A flex container, since everything here happens along one row',
        e: 'A CSS module that replaces normal flow for all block-level containers',
        f: 'Letting the browser reorder the elements automatically by visual priority',
        mmr: 300,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'Legal asks whether the site is "WCAG AA compliant". What are they actually asking about?',
        a: 'Whether a JavaScript test framework validates the components as they run',
        b: 'Whether the browsers you support all implement the same HTML5 features',
        c: 'Whether the site meets the W3C success criteria at the middle conformance level',
        d: 'Whether it satisfies a published standard with three levels of conformance',
        e: 'Whether high-contrast colour schemes and large text modes are offered to users',
        f: 'Whether an ESLint ruleset is catching missing ARIA attributes during development',
        mmr: 300,
        tags: ['Accessibility', 'WCAG']
    },
    {
        question: 'A half-filled form must survive a refresh but vanish when the tab closes. Which storage?',
        a: '`localStorage`, which is encrypted and therefore appropriate for form data',
        b: 'Cookies, since only they are scoped to the lifetime of a browsing session',
        c: '`sessionStorage`, which persists across reloads but clears when the tab closes',
        d: 'Session storage, because the tab closing is exactly when it should go',
        e: '`localStorage`, then clear it manually in a `beforeunload` handler',
        f: 'A Service Worker cache, which is the only store scoped to one tab',
        mmr: 300,
        tags: ['Browser', 'Web APIs', 'Storage']
    },
    {
        question: 'Your product page ships 40 images; only three are visible on load. What do you change?',
        a: 'Delay rendering the page until all the images have finished parsing',
        b: 'Strip unused CSS so the critical rendering path gets shorter',
        c: 'Defer the offscreen images so they load only as they approach the viewport',
        d: 'Add `loading="lazy"` so the browser fetches them when needed',
        e: 'Hide the below-fold images with CSS to avoid layout shift during load',
        f: 'Defer revalidating the image cache until the user\'s next session',
        mmr: 300,
        tags: ['Performance', 'Web APIs']
    },
    {
        question: 'You are laying out a page skeleton — header, sidebar, main, footer. Grid or Flexbox?',
        a: 'Flexbox, because it is the two-dimensional system and this is a 2D layout',
        b: 'Neither — page skeletons belong to the print stylesheet, not screen CSS',
        c: 'Grid, since it controls rows and columns together for a 2D structure',
        d: 'Grid for the page frame, leaving Flexbox for the contents of each region',
        e: 'Flexbox, since Grid requires a fixed column count declared up front',
        f: 'Flexbox, because Grid still lacks the browser support a page skeleton needs',
        mmr: 300,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'A `setTimeout(fn, 0)` runs after a `.then()` you queued later. Why that order?',
        a: 'Timers are given the lowest priority by the browser\'s handler scheduler',
        b: 'The fetch queue is drained before any timer callbacks are dispatched',
        c: 'Microtasks from promises drain completely before the next macrotask runs',
        d: 'Promise callbacks sit in a different queue that gets emptied first',
        e: 'This is Node-specific behaviour caused by its I/O thread and worker pool',
        f: 'The runtime re-renders between the two, which reorders the pending callbacks',
        mmr: 300,
        tags: ['JavaScript', 'Async', 'Browser']
    }
];
exports.default = frontendDeveloperQuestions;
