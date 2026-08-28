"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const uiDeveloperQuestions = [
    {
        setup: 'You set a div to width 300px and add 20px of padding. It measures 340px.',
        question: 'What does width actually size?',
        a: 'Default margin',
        b: 'Parent rounding',
        c: 'Content box',
        d: 'Border box',
        e: 'Inherited sizing',
        f: 'Doubled padding',
        mmr: 250,
        tags: ['CSS', 'Fundamentals'],
        explanation: 'Under the default box-sizing of content-box, width sets the content area only, so padding and border are ' +
            'added outside it. Twenty pixels of padding on each side turns 300 into 340. Setting box-sizing to ' +
            'border-box makes width include padding and border instead. A div has no default margin, browsers do not ' +
            'round widths to the nearest 20px, and box-sizing is only inherited if some rule sets it.'
    },
    {
        setup: 'You set width and height on a span. Nothing changes on the page.',
        question: 'Why does the span ignore them?',
        a: 'Hidden default',
        b: 'Flex override',
        c: 'Inline display',
        d: 'Block override',
        e: 'Deprecated element',
        f: 'Viewport sizing',
        mmr: 250,
        tags: ['CSS', 'Layout'],
        explanation: 'A span is display inline by default, and an inline box flows within a line of text, so it takes its size ' +
            'from its content and ignores width and height entirely. Setting display to inline-block or block makes both ' +
            'apply. The span is visible, nothing about flexbox is involved unless a parent declares it, and span is not ' +
            'deprecated.'
    },
    {
        setup: 'A colleague builds a whole page out of div and span elements only.',
        question: 'What has that cost them?',
        a: 'Nothing measurable',
        b: 'File size',
        c: 'Conveyed structure',
        d: 'Landmark navigation',
        e: 'Lint compliance',
        f: 'Behaviour separation',
        mmr: 250,
        tags: ['HTML', 'Accessibility', 'Semantics'],
        explanation: 'A div and a span carry no meaning, so a page built from them alone renders the same but conveys nothing ' +
            'about what any part of it is. Elements like nav, main, header and article are what let a screen reader ' +
            'offer landmark navigation and what search engines read as structure. The rendering really is identical, ' +
            'which is why the cost is easy to miss, and no linter enforces meaning.'
    },
    {
        setup: 'An image fails to load. A screen reader user reaches it, and your img has an alt attribute.',
        question: 'What does alt supply?',
        a: 'Hover tooltip',
        b: 'Fallback URL',
        c: 'Text alternative',
        d: 'Accessible name',
        e: 'Outline entry',
        f: 'Caption text',
        mmr: 250,
        tags: ['Accessibility', 'HTML'],
        explanation: 'The alt attribute is the text that stands in for the image: a screen reader announces it, and a browser ' +
            'shows it when the image cannot load. Both situations are in the scenario. The tooltip on hover comes from ' +
            'the title attribute, a fallback source needs a picture element or an error handler, and alt plays no part ' +
            'in the document outline.'
    },
    {
        setup: 'Your .btn colour rule loses to a rule written earlier in the same file.',
        question: 'What beat source order?',
        a: 'Earlier position',
        b: 'File timestamps',
        c: 'Higher specificity',
        d: 'ID selector',
        e: 'Component scoping',
        f: 'Parent inheritance',
        mmr: 250,
        tags: ['CSS', 'Fundamentals'],
        explanation: 'The cascade compares specificity before it compares source order, so a more specific selector wins no ' +
            'matter where it sits in the file. Something with an id, or a longer chain of classes and elements, is ' +
            'outranking your single class. Source order only decides between selectors of equal specificity, browsers ' +
            'never consult file timestamps, and inheritance loses to any rule that targets the element directly.'
    },
    {
        setup: 'A code review flags your check, written as userId == null rather than a strict comparison.',
        question: 'What does the reviewer want considered?',
        a: 'String comparison',
        b: 'Stricter matching',
        c: 'Undefined coercion',
        d: 'Intentional choice',
        e: 'Assignment mistake',
        f: 'Deprecated operator',
        mmr: 250,
        tags: ['JavaScript', 'Fundamentals'],
        explanation: 'Loose equality against null also matches undefined, so this check catches both. That is often exactly ' +
            'what is wanted, which is why the reviewer asks you to consider it rather than telling you to change it. ' +
            'Loose equality is the looser comparison, not the stricter one, a single equals sign would be assignment ' +
            'but two is not, and the operator is neither deprecated nor an error under strict mode.'
    },
    {
        setup: 'Your script reads and changes the page after it loads, working through something the browser exposes.',
        question: 'What is the DOM?',
        a: 'JavaScript runtime',
        b: 'CSS specification',
        c: 'Live node tree',
        d: 'Object tree',
        e: 'Virtual copy',
        f: 'Security model',
        mmr: 250,
        tags: ['JavaScript', 'Browser', 'DOM'],
        explanation: 'The Document Object Model is the tree of nodes the browser builds from your HTML, and it is live: change ' +
            'a node and the rendered page changes with it. That is the interface a script reaches through. The ' +
            'JavaScript engine that runs the script is a separate thing, the virtual copy kept for efficient re-renders ' +
            'is a framework\'s virtual DOM rather than the DOM itself, and the same-origin policy is a different model ' +
            'again.'
    },
    {
        setup: 'A stakeholder asks you to build a separate mobile version of the existing site.',
        question: 'What do you propose instead?',
        a: 'Duplicate pages',
        b: 'Deferred images',
        c: 'Adaptive layout',
        d: 'Fluid grids',
        e: 'Re-rendering framework',
        f: 'Browser scaling',
        mmr: 250,
        tags: ['CSS', 'Responsive Design'],
        explanation: 'One codebase whose layout responds to the width available serves every screen, using fluid sizing and ' +
            'media queries rather than a second site. A separate mobile version doubles the work and the two copies ' +
            'drift apart. Deferring images speeds a page up but does not make it fit, no framework is required to react ' +
            'to width, and leaving the browser to scale a desktop page down is what produces the pinch-and-zoom ' +
            'experience being complained about.'
    },
    {
        setup: 'Your layout needs different styles below 600px, and you reach for a CSS media query.',
        question: 'What does a media query do?',
        a: 'Class listening',
        b: 'Conditional fetching',
        c: 'Conditional styling',
        d: 'At-rule wrapper',
        e: 'Property selector',
        f: 'Build plugin',
        mmr: 250,
        tags: ['CSS', 'Responsive Design'],
        explanation: 'A media query is an at-rule that wraps a block of styles in a condition about the viewport or the device, ' +
            'so those styles apply only when the condition holds. The stylesheet is still fetched either way, since the ' +
            'query gates the rules rather than the download. It listens to no events, matches no custom properties, and ' +
            'is part of CSS itself rather than a build step.'
    },
    {
        setup: 'Your click handlers stop working on list rows that are added after the page loads.',
        question: 'What fixes it?',
        a: 'Full re-initialisation',
        b: 'Origin restriction',
        c: 'Parent listener',
        d: 'Event delegation',
        e: 'Component dispatch',
        f: 'Handler queueing',
        mmr: 250,
        tags: ['JavaScript', 'DOM', 'Events'],
        explanation: 'A listener is attached to an element that exists at the time, so rows created later never get one. ' +
            'Listening on the list itself, which was already there, catches clicks from any row as the event bubbles up, ' +
            'and new rows work without any further wiring. Re-running the page setup after every insertion does work, ' +
            'at the cost of doing it forever. Origins and task queues have nothing to do with it.'
    }
];
exports.default = uiDeveloperQuestions;
