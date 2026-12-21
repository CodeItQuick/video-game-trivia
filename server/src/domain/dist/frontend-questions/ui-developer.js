"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const uiDeveloperQuestions = [
    {
        setup: 'In a study, 40 novices restyled a web page. Half of them used only the browser developer tools.',
        question: 'How many in the developer tools group finished every change?',
        a: 'Nearly all',
        b: 'About two thirds',
        c: 'About one third',
        e: 'Almost none',
        mmr: 250,
        tags: ['CSS & Layout', 'Learning CSS'],
        explanation: 'Only 7 of the 20 novices with developer tools finished all the changes, against 16 of the 20 who used a ' +
            'helper tool built for the task. Property names such as padding and border-radius did not tell them what ' +
            'each property does on screen. The study measured novices, so it shows that CSS is hard to learn, not that ' +
            'experts struggle with it.'
    },
    {
        setup: 'Your page looks right in Chrome. A teammate says that modern browsers render the same code the same way.',
        question: 'What did studies find about cross-browser differences?',
        a: 'Rare, always cosmetic',
        b: 'Rare, often blocking',
        c: 'Common, sometimes blocking',
        e: 'Common, always cosmetic',
        mmr: 250,
        tags: ['CSS & Layout', 'Cross-Browser'],
        explanation: 'Studies of real web applications, including one of 1,052 websites at Mozilla, found cross-browser ' +
            'incompatibilities to be common. They ranged from small visual differences to failures that stopped users ' +
            'from reaching a feature. A check in one browser leaves that whole range untested.'
    },
    {
        setup: 'A teammate says accessibility work helps only users with disabilities and slows everyone else down.',
        question: 'What did small usability studies find for nondisabled users?',
        a: 'No change',
        b: 'Slower completion',
        c: 'Better completion',
        e: 'Lower satisfaction',
        mmr: 250,
        tags: ['Accessibility', 'Who Benefits'],
        explanation: 'A controlled usability study across two age groups and two devices found that accessible design raised ' +
            'task completion rate, completion speed and satisfaction for users without disabilities. A second, smaller ' +
            'study pointed the same way. The samples were small, so the direction is the finding, not the size.'
    },
    {
        setup: 'An automated scan of nearly three million web pages from 2021 counted the accessibility errors it detected.',
        question: 'What share of the pages had no detected errors?',
        a: 'About half',
        b: 'About a quarter',
        c: 'Under one percent',
        e: 'About a tenth',
        mmr: 250,
        tags: ['Accessibility', 'Fundamentals'],
        explanation: 'Only 0.5% of the pages were free of detected errors. The average page carried 30, and 63% of pages ' +
            'carried at least 10. The scan used one automated tool, and automation detects only part of the real ' +
            'barriers, so a page with no detected errors is still not proof of an accessible page.'
    },
    {
        setup: 'You find the same color and padding declarations repeated across your stylesheets.',
        question: 'In real CSS code bases, what share of declarations repeat?',
        a: 'Under a tenth',
        b: 'About a quarter',
        c: 'About two thirds',
        e: 'Nearly all',
        mmr: 250,
        tags: ['CSS & Layout', 'Fundamentals'],
        explanation: 'Studies of real web systems found duplication to be the normal state of CSS. About two thirds of ' +
            'declarations repeat at least once, and a larger dataset found 68%. Both results come from one research ' +
            'group. Repetition in your own files is therefore typical, not a sign of unusual neglect.'
    },
    {
        setup: 'A reviewer flags userId == null. They say implicit type coercion is error-prone and rare in real code.',
        question: 'What did a dynamic analysis of real JavaScript find?',
        a: 'Rare and harmful',
        b: 'Rare but harmless',
        c: 'Common and harmless',
        e: 'Common and harmful',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Fundamentals'],
        explanation: 'In hundreds of programs, including real web applications, 80% of function executions performed a ' +
            'coercion, and about 99% of coercions were judged likely harmless. Implicit conversions outnumbered explicit ' +
            'ones 269 to 1. A small set of rare coercions was potentially harmful, so the reviewer is right about some ' +
            'cases, not about coercion as a whole.'
    },
    {
        setup: 'Researchers classified hundreds of client-side JavaScript bug reports from open repositories, from before modern frameworks.',
        question: 'What share of the faults involved the DOM?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'About two thirds',
        e: 'Nearly all',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'DOM'],
        explanation: 'Two studies from one group found that 65% and 68% of client-side JavaScript faults came from faulty ' +
            'interaction between the code and the DOM, the tree of page nodes that a script reads and changes. The bug ' +
            'reports predate modern frameworks, so the share in framework code is not measured.'
    },
    {
        setup: 'You check a responsive page by hand at a few popular viewport widths before release.',
        question: 'What share of layout failures did manual spot checks miss?',
        a: 'Under a tenth',
        b: 'About half',
        c: 'About a quarter',
        e: 'Over three quarters',
        mmr: 250,
        tags: ['CSS & Layout', 'Responsive Design'],
        explanation: 'A study of 26 live production pages found layout failures in 16 of them, 33 in total. Manual spot ' +
            'checks at popular widths missed between 19% and 34% of those failures, because a layout can break at a ' +
            'width that nobody tried. The study comes from one research group and a small sample of pages.'
    },
    {
        setup: 'You change a CSS rule to fix a layout bug at one viewport width.',
        question: 'What does such a fix often do at other widths?',
        a: 'Fixes them too',
        b: 'Leaves them untouched',
        c: 'Breaks their layout',
        e: 'Slows their rendering',
        mmr: 250,
        tags: ['CSS & Layout', 'Responsive Design'],
        explanation: 'Work on real responsive pages found that a change which fixes one width often regresses the layout at ' +
            'other widths. Automated comparison of the layouts across widths found more of these regressions than manual ' +
            'checks did. The studies used injected changes as a stand-in for real edits.'
    },
    {
        setup: 'Your error monitor shows JavaScript errors on the live site. A teammate says top sites never ship errors.',
        question: 'How common were errors on the 1,000 most popular sites?',
        a: 'Under one percent',
        b: 'About 50 percent',
        c: 'Up to 16 percent',
        e: 'About 90 percent',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Production Errors'],
        explanation: 'One measurement found errors in a site\'s own resources on as many as 16% of the top 1,000 sites, and ' +
            'on more of the less popular sites. Another found production errors falling into a small number of ' +
            'categories. Both are older measurements, but they show that errors in production are routine, not a sign ' +
            'of an unusually careless team.'
    }
];
exports.default = uiDeveloperQuestions;
