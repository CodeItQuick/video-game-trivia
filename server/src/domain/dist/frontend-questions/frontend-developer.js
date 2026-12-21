"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const frontendDeveloperQuestions = [
    {
        setup: 'Your page loads quickly on a laptop and slowly on a phone, both on the same network.',
        question: 'What is the main bottleneck of mobile page loads?',
        a: 'Network latency',
        b: 'Server response',
        c: 'Device computation',
        e: 'Font downloads',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Mobile Devices'],
        explanation: 'Three independent lines of evidence agree. On mobile devices, the work that the device does to run ' +
            'scripts and build the page is the main bottleneck of page load, while on desktop the network is. Compute ' +
            'time grows faster than network time on slow processors, and a newer phone changed load time more than a ' +
            'faster network did.'
    },
    {
        setup: 'A linter flags JavaScript that reassigns variables and assigns values inside if conditions.',
        question: 'How did those smells rank for fault hazard?',
        a: 'Lowest of all',
        b: 'About average',
        c: 'Highest of all',
        e: 'Unrelated to faults',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Code Smells'],
        explanation: 'Two studies, the second a large replication of the first, found variable reassignment and assignment ' +
            'inside conditions to carry the highest fault hazard rates among JavaScript smells. Reassignment was also the ' +
            'most common smell. A detection tool defined the smells, so the ranking applies to that definition.'
    },
    {
        setup: 'Your theme hard-codes every color instead of using custom properties, the CSS variables that the browser resolves.',
        question: 'How common were hard-coded values on framework-built sites?',
        a: 'Under a tenth',
        b: 'About half',
        c: 'Nearly every site',
        e: 'About a quarter',
        mmr: 300,
        tags: ['CSS & Layout', 'Code Smells'],
        explanation: 'A study of several hundred sites from each of 19 frameworks found hard-coded property values on between ' +
            '96.9% and 99.6% of sites. Other smells varied more: embedded style rules ranged from about 40% to 90% ' +
            'between frameworks. A framework does not keep this smell out of the CSS that it ships.'
    },
    {
        setup: 'A teammate says React is the fastest of the major front-end frameworks, so the choice is settled.',
        question: 'What do benchmark studies of Angular, React and Vue show?',
        a: 'React is fastest',
        b: 'Angular is fastest',
        c: 'None is fastest',
        e: 'Vue is fastest',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Performance'],
        explanation: 'The studies disagree with each other. One ranked Angular first and React last on table work, another ' +
            'found React slightly faster than Vue, and two energy studies picked different winners. They used small ' +
            'purpose-built apps and different versions, so no framework is reliably fastest across them.'
    },
    {
        setup: 'Your row of flex items fits in English. The site ships in German and Japanese next.',
        question: 'What share of internationalized pages had translation layout failures?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Over three quarters',
        e: 'About a third',
        mmr: 300,
        tags: ['CSS & Layout', 'Internationalization'],
        explanation: 'A study of 449 real internationalized pages found failures from text that grows or shrinks in ' +
            'translation to be frequent and wide-ranging in severity. A later report puts them on over 75% of such ' +
            'pages. The work comes from one research group.'
    },
    {
        setup: 'Legal asks whether your site meets WCAG AA. Scans of education and government sites are the benchmark.',
        question: 'Which level did most of those scanned sites fail?',
        a: 'Level AAA only',
        b: 'Level AA only',
        c: 'Level A',
        e: 'No level',
        mmr: 300,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'A systematic review and a large scan found that most real sites fail Level A, the lowest WCAG level, so ' +
            'failing AA is the normal case. Both skew toward education and government sites, which are under legal ' +
            'obligation and so probably better than average. An honest answer to legal starts from that baseline.'
    },
    {
        setup: 'Your code review finds a call to eval, which runs a string as code. A teammate says nobody does that anymore.',
        question: 'What share of measured websites called eval?',
        a: 'Almost none',
        b: 'About one in twenty',
        c: 'Over two fifths',
        e: 'Nearly all',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Dynamic Code'],
        explanation: 'A measurement of 6,805 sites found more than 44% calling eval, and another recorded over half a million ' +
            'eval calls on more than 10,000 sites. Sites generated scripts through document.write and innerHTML more ' +
            'often than through DOM methods. Both measurements are older, so the share today is not measured.'
    },
    {
        setup: 'Your product page ships 40 images. A large web measurement compared page properties against load behavior.',
        question: 'Which property predicted load behavior best?',
        a: 'Total bytes',
        b: 'Origin count',
        c: 'Object count',
        e: 'Font count',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Composition'],
        explanation: 'A large measurement of the current web found the number of objects on a page to be the strongest ' +
            'predictor of its load behavior, ahead of total bytes and the number of origins. These correlations have ' +
            'weakened since 2011. The study does not test whether fewer objects speed up a given site, so measure that ' +
            'on your own page.'
    },
    {
        setup: 'A teammate plans a refactor of duplicated CSS that keeps every page looking the same. They expect much smaller files.',
        question: 'What size reduction did such refactoring give in studies?',
        a: 'About half',
        b: 'About a third',
        c: 'About 8 percent',
        e: 'About 90 percent',
        mmr: 300,
        tags: ['CSS & Layout', 'Refactoring'],
        explanation: 'Refactoring of duplicated CSS on 38 web applications cut file size by about 8% on average. A separate ' +
            'tool that removes redundant rules averaged 7.75%, at most 17.83%. The studies measured size only. A refactor ' +
            'can still help maintenance, but a large drop in bytes is not what it delivered.'
    },
    {
        setup: 'Your Node.js service mixes promise chains and async functions, and some promises are never awaited.',
        question: 'What did 20 popular repositories show about async anti-patterns?',
        a: 'Rare and harmless',
        b: 'Common but unfixable',
        c: 'Common and refactorable',
        e: 'Rare and fatal',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Async'],
        explanation: 'A study of 20 popular repositories found 2.6 thousand anti-pattern instances in promise and async code, ' +
            'and refactoring removed the majority of a checked subset. A second study found common promise ' +
            'anti-patterns in 12 applications. Both studied mainly Node.js code rather than browser code.'
    }
];
exports.default = frontendDeveloperQuestions;
