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
    },
    {
        setup: 'A large scan of public-sector sites in one country ranked the most common accessibility failures.',
        question: 'Which failures topped the list in that scan?',
        a: 'Timeouts and captions',
        b: 'Keyboard traps and focus',
        c: 'Alt text and contrast',
        e: 'Headings and landmarks',
        mmr: 250,
        tags: ['Accessibility', 'Common Failures'],
        explanation: 'In a large scan of sites from one country and sector, missing image alt text, unnamed links and low color contrast were the most common failures. Most failures were against Level A, the most basic level, rather than AA. The scan covered one country and one sector.'
    },
    {
        setup: 'Surveys in several countries asked developers about accessibility guidelines and about their training.',
        question: 'What did most developers report about their guideline knowledge?',
        a: 'Expert working knowledge',
        b: 'Strong formal training',
        c: 'Little working knowledge',
        e: 'Full guideline mastery',
        mmr: 250,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'Surveys in several countries found that most developers lack working knowledge of accessibility guidelines, and that their formal education did not prepare them for accessibility work. All the evidence is self-report. A team cannot assume that a new hire knows the guidelines.'
    },
    {
        setup: 'A test of 9,999 free Android apps checked each app for seven barrier types.',
        question: 'Which barriers were the most prevalent in those apps?',
        a: 'Flashing content, autoplay',
        b: 'Missing captions, timeouts',
        c: 'Missing labels, small targets',
        e: 'Keyboard traps, zoom locks',
        mmr: 250,
        tags: ['Accessibility', 'Mobile Barriers'],
        explanation: 'Across 9,999 free Android apps, missing labels and touch targets that are too small were the most prevalent of seven barrier types. Image buttons were the worst reused element, with 53% missing a label and 40% too small. Only seven barrier types were tested, and only on Android.'
    },
    {
        setup: 'Your search page takes four seconds to load, and the team cannot make it faster this quarter.',
        question: 'What can still change how long the wait feels?',
        a: 'Nothing but speed',
        b: 'Fewer page links',
        c: 'Loading animations',
        e: 'Darker color scheme',
        mmr: 250,
        tags: ['Load & Field Performance', 'Perceived Wait'],
        explanation: 'Three studies from 2000 to 2025 found that perceived waiting time can change while actual waiting time stays the same. Loading animations, expectations set about the wait, and fast placeholder pages each made a wait feel shorter. A faster page is still the real fix, and these change only the perception.'
    },
    {
        setup: 'In a study, 21 people watched the same five-second page load with six different loading displays.',
        question: 'Which loading display felt slowest to the most people?',
        a: 'Spinner',
        b: 'Progress bar',
        c: 'Blank page',
        e: 'Skeleton screen',
        mmr: 250,
        tags: ['Load & Field Performance', 'Loading Feedback'],
        explanation: 'At a fixed five seconds, 52.4% of the participants rated the blank page slow or very slow, the worst of the six techniques. Other small studies found that animated or interactive loading feedback made the same wait feel shorter, most of all for long waits. All the studies were small.'
    },
    {
        setup: 'A teammate says page weight peaked years ago, now that sites compress their images.',
        question: 'What has page weight done since 2010?',
        a: 'Shrunk steadily',
        b: 'Stayed flat',
        c: 'Kept growing',
        e: 'Halved twice',
        mmr: 250,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'HTTP Archive data shows that desktop pages grew 525% since 2010 to a median of about 2,900 KB, and one case study found images at 50% to 65% of page size. A two-year measurement found desktop pages growing faster than mobile ones. The figures come from a case study and older work, and they point the same way.'
    },
    {
        setup: 'A study measured nearly two million page visits over mobile broadband and wired access in four countries.',
        question: 'How much longer was the median mobile page load?',
        a: 'About the same',
        b: 'About ten times',
        c: 'About a third',
        e: 'About double',
        mmr: 250,
        tags: ['Load & Field Performance', 'Mobile Networks'],
        explanation: 'Nearly two million page visits on 11 commercial networks in four countries showed a median page load time about a third longer on mobile broadband than on wired access. Handovers between cells during movement added the clearest further penalties. Both studies used one European platform, so they are not fully independent.'
    },
    {
        setup: 'A 2026 study compared the makeup of today\'s websites with a baseline from 2011.',
        question: 'Where do most bytes on a typical site now come from?',
        a: 'Same origin',
        b: 'Browser cache',
        c: 'Other origins',
        e: 'Inline markup',
        mmr: 250,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'A large 2026 replication study found that resources from other origins now outweigh same-origin content on typical websites. JavaScript was 77.9% of the bytes from other origins, and tag managers were present on 67.1% of sites. It measured composition, not the load cost of each origin.'
    },
    {
        setup: 'Your single-page app stays open all day, and its memory use climbs by the hour. The language has garbage collection.',
        question: 'What was a frequent cause of leaks in real web apps?',
        a: 'Large image files',
        b: 'CSS animations',
        c: 'Unremoved event listeners',
        e: 'Long variable names',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'Studies found memory leaks in Gmail, Google Docs, Airbnb, AngularJS, jQuery and others, despite garbage collection. Event listeners that are never removed and cleanup routines that are never called were common causes. Single-page apps stay open for hours or days, so small leaks add up.'
    },
    {
        setup: 'A heavy calculation freezes your page for seconds. A Web Worker runs script on a separate background thread.',
        question: 'What happened when such work moved into a worker?',
        a: 'Page froze longer',
        b: 'Memory use doubled',
        c: 'Page stayed responsive',
        e: 'Nothing changed',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Web Workers'],
        explanation: 'In one experiment, a page that froze became fully responsive when the work moved to a worker. Moving third-party scripts into a worker on three sites cut blocking time by up to 51.8%, for 1% to 4% more memory. Both experiments were small.'
    },
    {
        setup: 'A team plans to run a deep learning model in the browser on the CPUs of users\' PCs.',
        question: 'How did in-browser inference compare with native inference?',
        a: 'About as fast',
        b: 'Slightly faster',
        c: 'Far slower',
        e: 'Twice as fast',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Heavy Computation'],
        explanation: 'A large study of 9 models on 50 PCs and 20 phones found in-browser deep learning inference 16.9 times slower than native on PC CPUs. It also raised the rendering time of the user interface by 67.2%. The study covered deep learning only, and it shows that heavy computation in the browser slows the interface.'
    },
    {
        setup: 'Researchers loaded 500 popular pages on real 3G and 4G networks with non-essential JavaScript blocked.',
        question: 'What happened to the load time of those pages?',
        a: 'It roughly doubled',
        b: 'It barely moved',
        c: 'It fell by half',
        e: 'It rose slightly',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Unused JavaScript'],
        explanation: 'Blocking non-essential JavaScript on 500 popular pages over real 3G and 4G networks cut page load time by 50%. A separate study removed dead code from 30 mobile web apps and found shorter loads and fewer bytes transferred. Both studies were mobile only.'
    },
    {
        setup: 'Your users browse on low-end Android phones, and you can test on one device factor only.',
        question: 'Which device factor mattered most for page load time?',
        a: 'Screen pixel density',
        b: 'Free storage space',
        c: 'CPU clock speed',
        e: 'Battery charge level',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Device Hardware'],
        explanation: 'A study of Android devices found that CPU clock frequency was the device factor that mattered most for page load time. Browsing was more sensitive to low-end hardware than video, which uses coprocessors and many cores. Page load time also doubled when memory went from 2GB to 512MB.'
    },
    {
        setup: 'A bug report says that your page breaks. A teammate blames the server code or the HTML first.',
        question: 'Where did most client-side JavaScript faults come from in studies?',
        a: 'Server-side code',
        b: 'The HTML markup',
        c: 'The JavaScript code',
        e: 'The CSS rules',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Fault Origins'],
        explanation: 'Two studies of bug reports from open repositories found that most client-side JavaScript faults came from mistakes in the JavaScript code itself, not from the server-side code or the HTML. Both studies came from the same group, and their data predates modern frameworks.'
    },
    {
        setup: 'A trivial package implements only a few lines of code, such as padding a string.',
        question: 'What share of npm packages were trivial in mining studies?',
        a: 'One in a hundred',
        b: 'One in two',
        c: 'One in six',
        e: 'Nine in ten',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'Mining more than 230,000 npm packages found 16.8% of them trivial, and their use was increasing. A study of more than 500,000 packages found 16.0% in npm against 10.5% in PyPI. The studies come from one research group and use one definition of trivial.'
    },
    {
        setup: 'Studies followed popular websites for years after their client-side libraries shipped new releases.',
        question: 'When did most sites adopt the new library releases?',
        a: 'Days later',
        b: 'Weeks later',
        c: 'Years later',
        e: 'Hours later',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'A measurement of over 133,000 websites found that sites lag behind the newest release of their libraries by years. A four-year study of the Alexa top million measured an average 531-day window after a patch release, and only 5% to 20% of top domains updated within 16 weeks.'
    },
    {
        setup: 'A 2017 crawl looked at sites that include jQuery, often through ads and other third-party code.',
        question: 'What share loaded several different jQuery versions in one page?',
        a: 'About 1 percent',
        b: 'About 90 percent',
        c: 'About 11 percent',
        e: 'About 50 percent',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Duplicate Libraries'],
        explanation: 'In a 2017 crawl, 10.9% of jQuery sites loaded several different jQuery versions into one document, and 4.2% loaded the same version more than once. Inclusion through ads and other third-party code was a main cause. It is one crawl from 2017.'
    },
    {
        setup: 'Your marketing site is a client-rendered single-page app, and a teammate proposes server rendering.',
        question: 'Which build did simulated search crawlers index more readily?',
        a: 'Client-rendered build',
        b: 'Neither build',
        c: 'Server-rendered build',
        e: 'Both equally',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'One study measured a higher search optimization audit score for server rendering. Another simulated Googlebot and Yandexbot against matching React and Next.js builds and found the pure client-rendered build falling short. These were audit scores and simulated crawlers, not measured search rankings.'
    },
];
exports.default = uiDeveloperQuestions;
