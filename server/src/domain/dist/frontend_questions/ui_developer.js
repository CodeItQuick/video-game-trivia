"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const uiDeveloperQuestions = [
    {
        question: 'You set a div to `width: 300px`, add 20px padding, and it measures 340px. Why?',
        a: 'The browser added a default 20px margin that you have not overridden',
        b: 'Percentage-based parents always round their children up to the nearest 20px',
        c: 'Width sets the content box, so padding and border are added on top',
        d: 'The declared width covers only part of what the element occupies',
        e: 'The element inherited `box-sizing: content-box` from a parent that set it',
        f: 'Padding is doubled on both axes unless you set `padding-box` explicitly',
        mmr: 250,
        tags: ['CSS', 'Fundamentals']
    },
    {
        question: 'You set `width` and `height` on a `<span>` and nothing happens. What is going on?',
        a: 'The span is hidden by default until you give it a `display` value',
        b: 'Spans lay out with flexbox, which overrides any width you declare',
        c: 'Inline elements flow within text and ignore width and height entirely',
        d: 'A span is inline, so it sizes itself to its content instead',
        e: 'Spans are deprecated for layout and should be replaced by flex children',
        f: 'Inline elements size against the viewport rather than any declared value',
        mmr: 250,
        tags: ['CSS', 'Layout']
    },
    {
        question: 'A colleague builds a whole page out of `<div>` and `<span>`. What has that cost them?',
        a: 'Nothing measurable — divs and semantic tags render identically in every browser',
        b: 'Only file size, since semantic tag names compress better than repeated divs',
        c: 'Screen readers and search engines lose the structure the markup should convey',
        d: 'Anyone navigating by landmark or heading has nothing to navigate by',
        e: 'The page will fail linting rules that enforce indentation and attribute quoting',
        f: 'The structure can no longer be separated from the JavaScript behaviour attached',
        mmr: 250,
        tags: ['HTML', 'Accessibility', 'Semantics']
    },
    {
        question: 'What is the purpose of the `alt` attribute on an `<img>` element?',
        a: 'To supply the tooltip text that appears when a user hovers the image',
        b: 'To name a fallback image URL to use if the primary source fails',
        c: 'To give a text alternative for screen readers and for when the image cannot load',
        d: 'To describe what the image conveys to somebody who cannot see it',
        e: 'To set the accessible name of the image, overriding any ARIA label',
        f: 'To define the image\'s place in the document outline for search engines',
        mmr: 250,
        tags: ['Accessibility', 'HTML']
    },
    {
        question: 'Your `.btn { color: red }` is losing to a rule written earlier in the file. Why?',
        a: 'Rules written earlier in a stylesheet always take priority over later ones',
        b: 'The browser resolved it by comparing the two files\' modification timestamps',
        c: 'The other selector has higher specificity, and that outranks source order',
        d: 'Something with an ID or a longer selector chain is beating your class',
        e: 'Your rule is scoped to a component and cannot escape its parent boundary',
        f: 'The property is inherited from a parent, and inheritance beats direct rules',
        mmr: 250,
        tags: ['CSS', 'Fundamentals']
    },
    {
        question: 'A code review flags `if (userId == null)`. What does the reviewer want you to consider?',
        a: 'That `==` is for numbers and `userId` should be compared as a string',
        b: 'That `==` compares value and type, which is stricter than intended here',
        c: 'That `==` coerces, so this matches `undefined` too — which may be deliberate',
        d: 'That `==` and `===` behave differently on null, so the choice should be intentional',
        e: 'That `==` is the assignment operator and will overwrite `userId` here',
        f: 'That `==` is deprecated and will throw under strict mode in modern engines',
        mmr: 250,
        tags: ['JavaScript', 'Fundamentals']
    },
    {
        question: 'What is the DOM (Document Object Model)?',
        a: 'A JavaScript runtime that executes scripts inside a sandboxed browser environment',
        b: 'A CSS specification modelling the visual layout of a page as a tree',
        c: 'An interface presenting the document as a live tree of nodes scripts can change',
        d: 'The object tree the browser builds from your HTML for JavaScript to reach',
        e: 'A virtual copy of the UI that React keeps in order to optimise re-renders',
        f: 'A browser security model isolating documents from one another across different origins',
        mmr: 250,
        tags: ['JavaScript', 'Browser', 'DOM']
    },
    {
        question: 'A stakeholder asks for "a mobile version of the site". What do you propose instead?',
        a: 'A second set of HTML pages served to mobile user agents from the same backend',
        b: 'Deferring image loads on small screens so the mobile experience feels faster',
        c: 'One codebase whose layout adapts, using fluid grids and media queries',
        d: 'Building the existing site so it responds to width rather than duplicating it',
        e: 'A framework that re-renders the components whenever the screen size changes',
        f: 'Letting the browser scale the desktop page down automatically to fit the display',
        mmr: 250,
        tags: ['CSS', 'Responsive Design']
    },
    {
        question: 'What is a CSS media query?',
        a: 'A JavaScript API for listening to class-change events on a DOM element',
        b: 'A browser API that fetches stylesheets conditionally according to connection speed',
        c: 'A rule applying styles conditionally on viewport or device characteristics',
        d: 'The `@media` at-rule that wraps styles in a width or orientation condition',
        e: 'A selector matching elements only when a given custom property is defined',
        f: 'A PostCSS plugin generating breakpoint-specific utility classes during the build',
        mmr: 250,
        tags: ['CSS', 'Responsive Design']
    },
    {
        question: 'Your click handlers stop working on list rows added after page load. What fixes it?',
        a: 'Re-running the whole page\'s initialisation code after every insertion',
        b: 'Restricting the listeners to the same origin so the browser stops blocking them',
        c: 'Bind one listener on the list and let events bubble to it',
        d: 'Listen on a parent that already exists rather than on each new row',
        e: 'Dispatching the events to the nearest enclosing web component instead',
        f: 'Queueing the handlers so they attach after the current task finishes',
        mmr: 250,
        tags: ['JavaScript', 'DOM', 'Events']
    }
];
exports.default = uiDeveloperQuestions;
