"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const uiDeveloperQuestions = [
    {
        question: 'What is the CSS box model?',
        a: 'A layout algorithm that arranges elements in a grid using rows and columns',
        b: 'A JavaScript API for measuring element dimensions at runtime',
        c: 'The model that describes how every HTML element is rendered as a rectangular box consisting of content, padding, border, and margin — controlling spacing and sizing on the page',
        d: 'A fundamental CSS concept where each element\'s total size is determined by its content area surrounded by padding, border, and margin layers — understanding it is essential for predictable layouts',
        e: 'A system for defining reusable UI component boundaries and encapsulating styles',
        f: 'A CSS property that controls whether an element generates a block or inline formatting context',
        mmr: 250,
        tags: ['CSS', 'Fundamentals']
    },
    {
        question: 'What is the difference between `display: block` and `display: inline` in CSS?',
        a: 'Block elements are visible; inline elements are hidden by default',
        b: 'Block elements use flexbox; inline elements use the normal flow algorithm',
        c: 'Block elements start on a new line and take the full available width, accepting width/height properties; inline elements flow within text, take only as much width as their content, and ignore width/height',
        d: 'Block elements create a new line and respect box model dimensions fully; inline elements sit within the text flow, cannot have explicit width/height set, and only respect horizontal (not vertical) margins',
        e: 'Block elements are for layout; inline elements are deprecated in favour of flex children',
        f: 'Block elements require explicit width; inline elements auto-size based on viewport',
        mmr: 250,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'What is semantic HTML?',
        a: 'HTML that is minified and obfuscated for production performance',
        b: 'HTML written using only CSS class names without element-specific styles',
        c: 'The use of HTML elements that convey meaning about the content they contain — such as `<article>`, `<nav>`, `<header>`, and `<button>` — rather than relying on generic `<div>` and `<span>` elements for everything',
        d: 'Writing HTML with elements whose names describe the role of their content, improving accessibility for screen readers, SEO for search engines, and maintainability for developers',
        e: 'An HTML linting standard that enforces consistent indentation and attribute quoting',
        f: 'A templating approach that separates HTML structure from JavaScript behaviour',
        mmr: 250,
        tags: ['HTML', 'Accessibility', 'Semantics']
    },
    {
        question: 'What is the purpose of the `alt` attribute on an `<img>` element?',
        a: 'To provide a tooltip that appears when the user hovers over the image',
        b: 'To specify a fallback image URL if the primary image fails to load',
        c: 'To provide a text alternative that describes the image content for screen readers, search engines, and situations where the image cannot be displayed',
        d: 'An accessibility attribute that conveys the meaning or purpose of an image to assistive technologies and serves as fallback text when the image is unavailable — essential for WCAG compliance',
        e: 'To set the accessible name of the image as an ARIA label override',
        f: 'To define the image\'s role in the document outline for SEO purposes',
        mmr: 250,
        tags: ['Accessibility', 'HTML']
    },
    {
        question: 'What is CSS specificity?',
        a: 'The order in which CSS files are loaded and applied by the browser',
        b: 'A browser algorithm that chooses styles based on file modification timestamps',
        c: 'A weighting system that determines which CSS rule takes precedence when multiple rules target the same element — calculated from the selector\'s composition of IDs, classes, and element types',
        d: 'A hierarchy that browsers use to resolve conflicting CSS rules: inline styles beat IDs, IDs beat classes, classes beat element selectors — higher specificity wins regardless of source order',
        e: 'A CSS property that controls how tightly scoped a style rule is to its parent component',
        f: 'The degree to which a CSS rule applies to child elements via inheritance',
        mmr: 250,
        tags: ['CSS', 'Fundamentals']
    },
    {
        question: 'What is the difference between `==` and `===` in JavaScript?',
        a: '`==` is for numbers; `===` is for strings and objects',
        b: '`==` checks value and type; `===` checks only value',
        c: '`==` performs type coercion before comparison (loose equality), so `"5" == 5` is true; `===` checks both value and type without coercion (strict equality), so `"5" === 5` is false',
        d: 'The `==` operator coerces operands to the same type before comparing, leading to surprising results; `===` requires both value and type to match with no implicit conversion — nearly always preferred in modern JavaScript',
        e: '`==` is the assignment operator; `===` checks reference equality for objects',
        f: '`==` is deprecated; `===` is the only equality operator in strict mode',
        mmr: 250,
        tags: ['JavaScript', 'Fundamentals']
    },
    {
        question: 'What is the DOM (Document Object Model)?',
        a: 'A JavaScript runtime that executes scripts in a sandboxed browser environment',
        b: 'A CSS specification that models the visual layout of a web page as a tree',
        c: 'A programming interface that represents an HTML or XML document as a tree of nodes, allowing JavaScript to dynamically read, modify, add, or remove elements and attributes',
        d: 'A platform-neutral API that browsers expose to scripts, modelling the document as a live node tree — each HTML element, attribute, and text node is accessible and mutable via methods like `getElementById` and `querySelector`',
        e: 'A virtual representation of the UI used by frameworks like React to optimise re-renders',
        f: 'A browser security model that isolates documents from each other across origins',
        mmr: 250,
        tags: ['JavaScript', 'Browser', 'DOM']
    },
    {
        question: 'What is responsive web design?',
        a: 'A design technique that loads different HTML pages for mobile and desktop users',
        b: 'A performance strategy that defers image loading until they enter the viewport',
        c: 'An approach to web design that makes pages render and function well across a range of devices and screen sizes, typically using fluid grids, flexible images, and CSS media queries',
        d: 'A design philosophy where a single codebase adapts its layout and content to different viewport sizes using CSS techniques like media queries, flexbox, and relative units — eliminating the need for separate mobile sites',
        e: 'A JavaScript framework pattern that re-renders components only when screen size changes',
        f: 'A browser feature that automatically scales page content to fit the device display',
        mmr: 250,
        tags: ['CSS', 'Responsive Design']
    },
    {
        question: 'What is a CSS media query?',
        a: 'A JavaScript API for listening to CSS class change events on elements',
        b: 'A browser API that fetches CSS files conditionally based on connection speed',
        c: 'A CSS feature that applies styles conditionally based on characteristics of the device or viewport, such as screen width, height, orientation, or colour scheme',
        d: 'A CSS at-rule (`@media`) that wraps style rules with conditions — e.g., `@media (max-width: 768px)` — enabling different layouts for different screen sizes, the core tool of responsive design',
        e: 'A selector that targets elements only when a specific CSS custom property is defined',
        f: 'A PostCSS plugin that generates breakpoint-specific utility classes at build time',
        mmr: 250,
        tags: ['CSS', 'Responsive Design']
    },
    {
        question: 'What is event delegation in JavaScript?',
        a: 'A pattern where child components notify parent components of state changes via callbacks',
        b: 'A browser security policy that restricts event listeners to the same origin as the document',
        c: 'A technique of attaching a single event listener to a parent element rather than to each child, relying on event bubbling so the parent handles events triggered on its descendants',
        d: 'An efficient DOM event handling pattern where one listener on an ancestor element handles events from many children — useful for dynamically added elements and reduces memory overhead from hundreds of individual listeners',
        e: 'A design pattern where DOM events are dispatched to the nearest enclosing web component',
        f: 'A browser API that queues event handlers for deferred execution after the current task',
        mmr: 250,
        tags: ['JavaScript', 'DOM', 'Events']
    }
];
exports.default = uiDeveloperQuestions;
