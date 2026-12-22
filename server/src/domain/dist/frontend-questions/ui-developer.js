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
        setup: 'Researchers classified hundreds of client-side JavaScript bug reports from open repositories.',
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
        explanation: 'Three studies from 2000 to 2025 found that perceived waiting time can change while actual waiting time stays the same. Loading animations, expectations set about the wait, and fast placeholder pages each changed how long a wait felt. A faster page is still the real fix, and these change only the perception.'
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
        setup: 'Your web app leaks memory, even though the language has garbage collection.',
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
        setup: 'Researchers loaded 500 popular pages on real networks with non-essential JavaScript blocked.',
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
        setup: 'A 2017 crawl looked at the sites that include jQuery, a popular JavaScript library.',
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
    {
        setup: 'A study checked all 50 U.S. state government homepages for both accessibility and Core Web Vitals.',
        question: 'How strongly did good load scores go with accessibility?',
        a: 'Very strongly',
        b: 'Almost perfectly',
        c: 'Only weakly',
        e: 'Strongly inverse',
        mmr: 250,
        tags: ['Accessibility', 'Speed and Access'],
        explanation: 'On all 50 U.S. state government homepages, the associations between accessibility and Core Web Vitals were weak. Most pages met individual Core Web Vitals thresholds, yet no page was free of detectable accessibility issues. The tools were automated, and the sample was U.S. public sector only.'
    },
    {
        setup: 'An automated scan of about three million web pages counted the accessibility errors on each page.',
        question: 'How many detected errors did the average page carry?',
        a: 'About 1',
        b: 'About 5',
        c: 'About 30',
        e: 'About 300',
        mmr: 250,
        tags: ['Accessibility', 'Error Counts'],
        explanation: 'The average page carried 30 detected errors, and 63% of pages carried at least 10. Another tool reported about 51 errors per page, so the count depends on the tool. Automated detection finds only part of the barriers, so the real figure is worse.'
    },
    {
        setup: 'A test of 9,999 free Android apps compared the reused interface elements that carried barriers.',
        question: 'Which reused element was the most barrier-prone?',
        a: 'Text fields',
        b: 'Checkboxes',
        c: 'Image buttons',
        e: 'Toggle switches',
        mmr: 250,
        tags: ['Accessibility', 'Mobile Barriers'],
        explanation: 'Image buttons were the most barrier-prone reused element, with 53% missing a label and 40% too small. Missing labels and undersized touch targets were the most common barriers overall. The test covered seven chosen barrier types, on Android only.'
    },
    {
        setup: 'An online retailer measured how much a slowdown cost at each stage of a shopping session.',
        question: 'At which stage were shoppers most sensitive to slowdown?',
        a: 'Home page',
        b: 'Search results',
        c: 'Checkout step',
        e: 'Product page',
        mmr: 250,
        tags: ['Load & Field Performance', 'Journey Stage'],
        explanation: 'In data from one online retailer, sensitivity to slowdown varied across a single session and was highest at the checkout stage. The same delay cost more late in the journey than early in it. It is one retailer, and the data is observational.'
    },
    {
        setup: 'Small studies compared interactive loading screens with passive ones over waits of different lengths.',
        question: 'For which waits did interactive loading screens help most?',
        a: 'Short waits',
        b: 'Medium waits',
        c: 'Long waits',
        e: 'All waits equally',
        mmr: 250,
        tags: ['Load & Field Performance', 'Loading Feedback'],
        explanation: 'Interactive loading screens shortened perceived time against passive ones, and the gain was largest for long waits. Pages with animation were also rated better than pages with none. All the studies were small experiments.'
    },
    {
        setup: 'A study of page visits over mobile broadband also followed users who moved between cells.',
        question: 'What caused the clearest extra load penalty on mobile?',
        a: 'Peak hours',
        b: 'Low battery',
        c: 'Cell handovers',
        e: 'Screen rotation',
        mmr: 250,
        tags: ['Load & Field Performance', 'Mobile Networks'],
        explanation: 'Across nearly two million page visits on 11 networks in four countries, handovers between cells during movement caused the clearest further penalties. The median mobile load was already about a third longer than wired. Both studies used one European platform.'
    },
    {
        setup: 'A slide on page load bottlenecks cites studies that compared phones with desktops.',
        question: 'In which years were those phone and desktop studies done?',
        a: '1999 to 2001',
        b: '2008 to 2010',
        c: '2016 to 2018',
        e: '2024 to 2026',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Bottlenecks'],
        explanation: 'The studies date from 2016 to 2018. They found that computation on the device is the main bottleneck of page load on mobile, and the network is the main bottleneck on desktop. Phones and networks changed after that, so the split needs a fresh measurement.'
    },
    {
        setup: 'Researchers loaded pages on a phone with four cores, then again with only one core enabled.',
        question: 'How much did page load time change with one core?',
        a: 'It roughly doubled',
        b: 'It nearly tripled',
        c: 'Only a little',
        e: 'It rose fourfold',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Multi-Core'],
        explanation: 'Page load time changed only a little when the cores went from four to one, because a mobile browser used no more than two cores during load. A survey of 174 developers and a study of 12 apps found little use of parallel hardware on the web.'
    },
    {
        setup: 'A Chrome study measured the share of ad cost in the browser that came from each ad domain.',
        question: 'How much of the ad cost did two well-known domains cause?',
        a: 'About 1 percent',
        b: 'Nearly all',
        c: 'About 35 percent',
        e: 'About 90 percent',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Ad Scripts'],
        explanation: 'Two well-known ad domains caused 35% of the ad cost, and ads overall took more than 15% of the page-load workload, mostly in JavaScript. On smartphones the ad cost was 7% lower. The study covered ads only.'
    },
    {
        setup: 'A 2016 study analyzed over one million scripts and interviewed 152 developers about JavaScript features.',
        question: 'What did developers do with deprecated JavaScript features?',
        a: 'Dropped them quickly',
        b: 'Never used them',
        c: 'Kept using them',
        e: 'Rewrote them all',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Language Features'],
        explanation: 'The study found widespread confusion about newly introduced features. Developers kept using deprecated and problematic features, and they rarely used the object-oriented ones. The data is from 2016, before most modern syntax was common.'
    },
    {
        setup: 'Some sites generate scripts at run time, either by writing markup strings or by calling DOM methods.',
        question: 'Which way of generating scripts did sites use most?',
        a: 'DOM creation methods',
        b: 'Dynamic import calls',
        c: 'document.write, innerHTML',
        e: 'Service worker scripts',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Dynamic Code'],
        explanation: 'A measurement of 6,805 sites found document.write and innerHTML used more than DOM methods to generate scripts, and more than 44% of the sites called eval. Both measurements are older. The security side of these practices belongs to another topic.'
    },
    {
        setup: 'A mining study looked for four confusing JavaScript patterns in 72 projects.',
        question: 'In what share of projects did those patterns appear?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 90 percent',
        e: 'About 40 percent',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Confusing Patterns'],
        explanation: 'Four candidate confusing patterns appeared in 90% of the 72 mined projects. Experiments in the same study found that patterns such as the comma operator and assignments used as values measurably confuse programmers, with medium or high effect sizes.'
    },
    {
        setup: 'A 2016 survey asked 4,715 front-end developers whether they used any CSS processing tool, such as a preprocessor.',
        question: 'What share used a CSS processing tool?',
        a: 'About 10 percent',
        b: 'About 33 percent',
        c: 'About 86 percent',
        e: 'About 50 percent',
        mmr: 250,
        tags: ['CSS & Layout', 'Preprocessors'],
        explanation: 'In the 2016 survey, 86.36% of the developers used a CSS processing tool, and Sass was the dominant choice. It is one self-selected survey of mostly experienced developers, and it measured adoption only, not outcomes.'
    },
    {
        setup: 'Translated text grows or shrinks, and that breaks the layout of internationalized pages.',
        question: 'How severe were translation failures in a study of 449 pages?',
        a: 'Always cosmetic',
        b: 'Always blocking',
        c: 'Widely varying',
        e: 'Never visible',
        mmr: 250,
        tags: ['CSS & Layout', 'Internationalization'],
        explanation: 'A study of 449 real internationalized pages found failures from translated text to be frequent and wide-ranging in severity. A later report put them on over 75% of such pages. The work comes from one research group.'
    },
    {
        setup: 'A runtime analysis reports that most CSS selectors on your site match no element.',
        question: 'Why can such an analysis overstate the dead CSS?',
        a: 'Selectors get cached',
        b: 'Browsers skip rules',
        c: 'Some states go unexplored',
        e: 'Minifiers rename selectors',
        mmr: 250,
        tags: ['CSS & Layout', 'Unused CSS'],
        explanation: 'Runtime analysis of fifteen web systems found about 60% of selectors unused on average, by checking CSS rules against the DOM states that it explored. A selector for a state that the crawl never reached still counts as unused, so the share can overstate dead code.'
    },
    {
        setup: 'A crawl of the top 100,000 domains compared library URLs on public CDNs with bundled copies.',
        question: 'How did CDN URLs compare on known vulnerable versions?',
        a: 'About as likely',
        b: 'Half as likely',
        c: 'Several times likelier',
        e: 'Never more likely',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'CDN URLs were 7 to 10 times more likely to include a known vulnerable version, and bundled packages were updated significantly faster over time. The authors caution that a few large vendors drove much of the timely updating.'
    },
    {
        setup: 'A tool removed dead JavaScript from 30 mobile web apps and traced where that dead code came from.',
        question: 'Where did most of the dead code come from?',
        a: 'App business logic',
        b: 'Inline event handlers',
        c: 'Third-party libraries',
        e: 'Shipped test files',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Dead Code'],
        explanation: 'The dead code in the 30 mobile web apps came mainly from third-party libraries and frameworks. Removing it shortened load time and significantly reduced the bytes transferred. It is one tool on one device platform.'
    },
    {
        setup: 'Studies measured the speed and energy use of Angular, React and Vue.',
        question: 'What kind of apps did those studies measure?',
        a: 'Large production sites',
        b: 'Popular open source apps',
        c: 'Small purpose-built apps',
        e: 'Live user sessions',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Benchmark Method'],
        explanation: 'The studies measured small apps built for the test, with different framework versions and workloads. That is the reason the rankings move: one found that Angular used 21.66% less energy than React, and another found Vue lowest in energy. No framework is reliably best across them.'
    },
    {
        setup: 'A large public-sector scan in one country sorted its failures by WCAG level, where Level A is the baseline.',
        question: 'Which level did most of those failures fall under?',
        a: 'Level AAA',
        b: 'Level AA',
        c: 'Level A',
        e: 'Spread evenly',
        mmr: 250,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'The scan found that image alt text, link names and color contrast failed most often. The large majority of the failures were against Level A, the baseline, rather than AA. The scan covered one country and one sector.'
    },
    {
        setup: 'A small controlled study timed nondisabled users on accessible and less accessible versions of one site.',
        question: 'How did task time change on the accessible version?',
        a: 'It got longer',
        b: 'It did not change',
        c: 'It got shorter',
        e: 'It varied at random',
        mmr: 250,
        tags: ['Accessibility', 'Who Benefits'],
        explanation: 'Nondisabled users finished tasks faster on the accessible version. They also completed more tasks and rated the site higher. The samples were small, so the direction is the finding, not the size.'
    },
    {
        setup: 'Surveys in several countries asked developers how their formal education covered accessibility.',
        question: 'How well did that education prepare them for accessibility work?',
        a: 'Thoroughly',
        b: 'Adequately',
        c: 'Inadequately',
        e: 'Excessively',
        mmr: 250,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'Developers in surveys across several countries reported that their formal education did not prepare them for accessibility work. Most of them also lacked working knowledge of the guidelines. All of these surveys are self-report.'
    },
    {
        setup: 'Your report page takes six seconds to load, and the team cannot make it faster this year.',
        question: 'Which page technique shortened felt waits in studies?',
        a: 'A darker color scheme',
        b: 'A larger font size',
        c: 'A fast placeholder page',
        e: 'A longer page title',
        mmr: 250,
        tags: ['Load & Field Performance', 'Perceived Wait'],
        explanation: 'Studies from 2000 to 2025 changed how long a wait felt without a change to the wait itself. Loading animations, an anchored expectation of the wait, and a fast placeholder page each worked. Three independent studies found the three mechanisms.'
    },
    {
        setup: 'A 2026 study measured the makeup of typical websites. A tag manager is a script that loads other third-party scripts.',
        question: 'What share of the sites carried a tag manager?',
        a: 'Under a tenth',
        b: 'About a quarter',
        c: 'About two thirds',
        e: 'Nearly all',
        mmr: 250,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'Tag managers were present on 67.1% of the sites. Resources from other origins now outweigh same-origin content, and JavaScript makes up 77.9% of those bytes. The study measured composition, not the load cost of each origin.'
    },
    {
        setup: 'Network throughput for real users rose over six years of measurement.',
        question: 'What did latency variation do over the same six years?',
        a: 'Fell by half',
        b: 'Fell to zero',
        c: 'Did not fall',
        e: 'Fell steadily',
        mmr: 250,
        tags: ['Load & Field Performance', 'Network Latency'],
        explanation: 'Latency variation did not fall over the six years, while throughput rose. Two thirds of samples showed more than 100 ms of variation, and the worst clients saw ten times the variation of the best. The study measured network latency, not page load directly.'
    },
    {
        setup: 'A student thesis compared Web Workers with OpenMP, a native parallel library, on the same tasks.',
        question: 'How did the Web Workers compare with OpenMP?',
        a: 'Faster in every test',
        b: 'Equal in every test',
        c: 'Slower in every test',
        e: 'Faster on large tasks',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Parallel Workers'],
        explanation: 'The Web Workers were slower than OpenMP in every test. Another study found that eight workers gave at best 67% more computational power. The speedup from workers is limited and depends on the task, the hardware and the browser.'
    },
    {
        setup: 'A causal profiling study of the Chromium desktop browser looked at how JavaScript speed affects page load.',
        question: 'Which network conditions did that profiling study use?',
        a: 'Offline loads only',
        b: 'Very slow 2G links',
        c: 'Typical network conditions',
        e: 'Gigabit fiber only',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Causal Profiling'],
        explanation: 'The study predicted that a 40% JavaScript speedup improves Chromium desktop page load by more than 8.5% under typical network conditions. The figure is a predicted what-if effect, not a measured field result, and it comes from one study.'
    },
    {
        setup: 'Researchers removed dead code from 30 web apps and loaded each app again.',
        question: 'Which measure fell after the dead code was removed?',
        a: 'Crash rates',
        b: 'Server errors',
        c: 'Bytes transferred',
        e: 'Memory leaks',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Unused JavaScript'],
        explanation: 'Removing the dead code from 30 mobile web apps on an Android device gave shorter load times and fewer bytes transferred. Another study blocked non-essential JavaScript on 500 popular pages and cut load time by half. Both studies cover mobile only.'
    },
    {
        setup: 'A study classified 633 bug reports from 16 TypeScript repositories by the kind of fault.',
        question: 'What did the most common TypeScript faults correlate with?',
        a: 'Team size',
        b: 'Test coverage',
        c: 'Build complexity',
        e: 'Code age',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'TypeScript Bugs'],
        explanation: 'Tooling and configuration faults, API misuse and asynchronous error handling dominated the reports. These faults correlated with build complexity. A comparison with JavaScript studies suggested that typing moved fragility from runtime errors to build systems.'
    },
    {
        setup: 'A dynamic analysis watched hundreds of JavaScript programs, including real web applications, while they ran.',
        question: 'What share of function executions performed an implicit type coercion?',
        a: 'About one percent',
        b: 'About a tenth',
        c: 'About four fifths',
        e: 'About a third',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Type Coercion'],
        explanation: '80.42% of function executions performed an implicit coercion, and 98.85% of the coercions were likely harmless. The researchers judged which coercions were harmless. A small set of rare coercions was potentially harmful.'
    },
    {
        setup: 'Researchers sorted the JavaScript errors that production web applications threw.',
        question: 'How many categories did those errors fall into?',
        a: 'Thousands of kinds',
        b: 'One kind per app',
        c: 'A few kinds',
        e: 'No shared kinds',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Production Errors'],
        explanation: 'JavaScript errors were routine in production web applications, and they fell into a small number of categories. Another measurement found errors in their own resources on up to 16% of the top 1,000 sites. Both are older measurements.'
    },
    {
        setup: 'A lead cites the studies of duplicated CSS declarations to argue that duplication causes defects.',
        question: 'What did those duplication studies measure?',
        a: 'Defect counts',
        b: 'Repair effort',
        c: 'Prevalence alone',
        e: 'Load time',
        mmr: 250,
        tags: ['CSS & Layout', 'CSS Smells'],
        explanation: 'Studies of 38 real web systems found that about two thirds of declarations repeat at least once, and a larger dataset found 68%. They measured how common duplication is. They did not measure defects, effort or any other outcome.'
    },
    {
        setup: 'A thesis checked several hundred sites from each of 19 web frameworks for different CSS smells.',
        question: 'What decided how common a smell was across those sites?',
        a: 'The age of the site',
        b: 'The size of the site',
        c: 'The smell in question',
        e: 'The hosting provider',
        mmr: 250,
        tags: ['CSS & Layout', 'Framework Smells'],
        explanation: 'Hard-coded property values appeared on nearly every site in every framework, from 96.91% to 99.58%. Embedded style rules ranged from 39.5% to 90.07% between frameworks. So the answer depended on which smell was counted.'
    },
    {
        setup: 'A DOM-based layout testing tool flags 40 responsive layout failures on your pages before release.',
        question: 'What step must come before the team fixes them?',
        a: 'Raising the threshold',
        b: 'Rewriting the layout',
        c: 'Confirming them visually',
        e: 'Disabling the tool',
        mmr: 250,
        tags: ['CSS & Layout', 'Layout Testing'],
        explanation: 'Classification of 469 failure reports from such a tool found many potential failures that a human cannot see. The reports need visual confirmation before anyone acts on them. Automated visual classification was less subjective than manual review.'
    },
    {
        setup: 'jQuery 1.12.4 shipped in May 2016, and newer major versions followed.',
        question: 'What share of websites still ran it across the next four years?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 28 percent',
        e: 'About 75 percent',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'jQuery 1.12.4 stayed the dominant version at 28.5% of websites over four years. Developer communities named compatibility concerns as a major reason to stay on old versions. The study covered one library and was observational.'
    },
    {
        setup: 'Mining studies counted trivial npm packages, which implement only a few lines of code each.',
        question: 'How was the use of trivial packages changing?',
        a: 'It was falling',
        b: 'It had stopped',
        c: 'It was increasing',
        e: 'It was banned',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'About one npm package in six was trivial, 16.8% of more than 230,000 packages, and their use was increasing. A later study of more than 500,000 packages found 16.0% in npm. One research group used one definition of trivial.'
    },
    {
        setup: 'A small survey of 49 developers asked about their plans for their front-end framework.',
        question: 'What share of them planned to migrate to another framework?',
        a: 'About a tenth',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Almost every one',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Framework Migration'],
        explanation: 'One in four of the surveyed developers planned to migrate. In every migrating project studied, the migration took at least as long as the time spent on the old framework. The sample was small, and the authors state that the findings do not fully generalize.'
    },
    {
        setup: 'Your team relies on automated accessibility checks for a website. A meta-analysis over 38 studies measured what such checks cover.',
        question: 'What share of website problem types did automation cover?',
        a: 'Over 90 percent',
        b: 'About 70 percent',
        c: 'Under 40 percent',
        e: 'About 60 percent',
        mmr: 250,
        tags: ['Accessibility', 'Testing'],
        explanation: 'Across 38 studies, automated evaluation covered under 40% of accessibility problem types on websites and under 20% on mobile apps. A large share of real problems showed up only in testing with disabled users. Expert inspection found more than automation and less than user testing.'
    },
    {
        setup: 'One study sorted the technologies behind about 2.9 million pages into categories and linked each to accessibility scores.',
        question: 'How many technology categories went with better scores?',
        a: 'Only 3',
        b: 'About 13',
        c: 'About 16',
        e: 'All 29',
        mmr: 250,
        tags: ['Accessibility', 'Technology Choice'],
        explanation: '16 technology categories went with better accessibility scores and 13 went with worse ones. Within every category some technologies helped and some hurt, so the category alone does not decide it. The study shows association, not cause.'
    },
    {
        setup: 'Experts found the accessibility errors on 14 mobile app screens. A widely used rule-based checker scanned the same screens.',
        question: 'What share of the expert-found errors did the checker cover?',
        a: 'About a tenth',
        b: 'About two thirds',
        c: 'About a third',
        e: 'Nearly all',
        mmr: 250,
        tags: ['Accessibility', 'Interactive Components'],
        explanation: 'The rule-based checker covered 31.3% of the errors that experts found on 14 mobile screens, and a newer approach reached 69.2%. Static checks miss runtime defects such as focus management and controls that cannot be reached or activated.'
    },
    {
        setup: 'Experiments measured how much a given page delay cost users on different kinds of sites.',
        question: 'Which site property changed the cost of a delay?',
        a: 'Domain age',
        b: 'Logo color',
        c: 'Site breadth',
        e: 'Font family',
        mmr: 250,
        tags: ['Load & Field Performance', 'Delay Sensitivity'],
        explanation: 'The cost of delay was not uniform. Familiarity with the site, the breadth of the site, the task type and the device all changed how much a given delay cost. Mobile users and fast navigators were the most sensitive groups.'
    },
    {
        setup: 'A report rated 7,403 Turkish sites twice, once in the lab with default Lighthouse and once with real-user field data.',
        question: 'Which way did most of the lab ratings lean?',
        a: 'Better than field',
        b: 'Equal to field',
        c: 'Worse than field',
        e: 'No clear direction',
        mmr: 250,
        tags: ['Load & Field Performance', 'Lab and Field'],
        explanation: '85.6% of the sites rated worse in the lab than in the field, and lab LCP correlated only weakly with field LCP. Classification agreement did not exceed chance. The report used throttled default settings and is not peer reviewed.'
    },
    {
        setup: 'Akamai real-user data from 2016 tracked mobile load times for one shopping page across phone generations.',
        question: 'How much did one phone generation upgrade cut median load time?',
        a: 'Up to 5 percent',
        b: 'Up to 15 percent',
        c: 'Up to 56 percent',
        e: 'Over 90 percent',
        mmr: 250,
        tags: ['Load & Field Performance', 'Device Speed'],
        explanation: 'One phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular. The data covers one page in 2016 and comes from a preprint that is not peer reviewed.'
    },
    {
        setup: 'A study classified 98 fixed JavaScript performance issues from 16 projects.',
        question: 'Which kind of code did those 16 projects hold?',
        a: 'Browser code only',
        b: 'Server code only',
        c: 'Client and server code',
        e: 'Mobile app code only',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Performance Fixes'],
        explanation: 'The 98 fixed issues came from 16 client-side and server-side projects, so the finding is not limited to browser code. Inefficient API use was the most common root cause, and most fixes changed only a few lines.'
    },
    {
        setup: 'A teammate says JavaScript speed barely matters on desktop, where the network decides page load.',
        question: 'What did causal profiling of desktop Chromium find?',
        a: 'Only network matters',
        b: 'Only images matter',
        c: 'JavaScript speed matters',
        e: 'Nothing changes load',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'JavaScript Cost'],
        explanation: 'Causal profiling of the Chromium desktop browser found that JavaScript execution has a measurable causal effect on page load. A 40% JavaScript speedup was predicted to improve page load by more than 8.5% under typical network conditions. The figure is a prediction, not a field result.'
    },
    {
        setup: 'Two tool papers reported large memory cuts after their tools helped fix the leaks in web apps.',
        question: 'Whose fixes did those memory figures measure?',
        a: 'Independent audits',
        b: 'Browser vendor fixes',
        c: 'Their own fixes',
        e: 'Random field samples',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'Fixing the leaks that one tool found cut heap growth by 94% on average, and a Gmail effort cut memory bloat by about half at the median. Both are tool papers measured on their own fixes. So the figures show what the tools achieved, not an independent audit.'
    },
    {
        setup: 'Flow and TypeScript each caught a share of a sample of shipped public JavaScript bugs.',
        question: 'What did that type checker bug study not measure?',
        a: 'Bugs that types caught',
        b: 'Bugs that had shipped',
        c: 'Other benefits of types',
        e: 'Bugs in public code',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Type Checking'],
        explanation: 'Flow 0.30 and TypeScript 2.0 each detected 15% of a sample of public bugs. Public bugs had already passed testing and review, so the figure understates detection during development. The study did not measure other benefits of types.'
    },
    {
        setup: 'Two studies classified client-side JavaScript bug reports from open repositories by how each fault arose.',
        question: 'How independent were those two bug report studies?',
        a: 'Rival labs disagreed',
        b: 'Five separate teams',
        c: 'Same research group',
        e: 'Vendor and academia',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'DOM Faults'],
        explanation: 'The second study extended the first, and both came from the same research group. They found 65% of 317 and 68% of 502 bug reports DOM-related. The data predates modern frameworks.'
    },
    {
        setup: 'A study searched 20 popular JavaScript repositories, mostly Node.js code, for anti-patterns in promise and async code.',
        question: 'How many static anti-pattern instances did it find?',
        a: 'About 20',
        b: 'About 260',
        c: 'About 2,600',
        e: 'About 26,000',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Async'],
        explanation: 'The study found 2.6K static anti-pattern instances in 20 popular repositories, and most of a checked subset could be refactored away. Another study found common promise anti-patterns in 12 applications. Both mainly studied Node.js code, not browser code.'
    },
    {
        setup: 'Two cross-browser detectors reported their precision, recall and accuracy on real applications and websites.',
        question: 'What do those cross-browser detector figures not measure?',
        a: 'Real report share',
        b: 'Found bug share',
        c: 'Bugs in production',
        e: 'Results on real sites',
        mmr: 250,
        tags: ['CSS & Layout', 'Cross-Browser Testing'],
        explanation: 'The figures are tool accuracy. One detector reached 83% precision and 93% recall on 21 real JavaScript applications, and another reached 79% accuracy on 1,052 websites. Neither measured how many incompatibilities reach production.'
    },
    {
        setup: 'Search-based repair tools fix CSS presentation failures automatically. Early tests aimed them at failures from translated text.',
        question: 'Which other failure type did such tools also repair?',
        a: 'Server timeout errors',
        b: 'Broken database queries',
        c: 'Mobile-friendly problems',
        e: 'Expired TLS certificates',
        mmr: 250,
        tags: ['CSS & Layout', 'Automated Repair'],
        explanation: 'Four evaluations found that search-based repair resolved most detected failures: 98% and 94% of internationalization failures, and 95% and 94% of mobile-friendly problems. Users rated the repaired pages better. Success was judged by the tools\' own checks.'
    },
    {
        setup: 'A 2016 survey of 4,715 front-end developers asked which CSS processing tools they used.',
        question: 'What did that CSS tooling survey measure?',
        a: 'Defect rates',
        b: 'Build speed',
        c: 'Adoption only',
        e: 'Team output',
        mmr: 250,
        tags: ['CSS & Layout', 'Preprocessors'],
        explanation: '86.36% of respondents used a CSS processing tool, and 63.39% chose Sass. The survey measured adoption only, not outcomes such as defects or speed. It was one self-selected survey of mostly experienced developers in one year.'
    },
    {
        setup: 'A study used cURL to simulate search crawlers against two equivalent builds of one site, one of them client-rendered.',
        question: 'Which two builds did that crawler study compare?',
        a: 'Vue and Nuxt',
        b: 'Angular and Ember',
        c: 'React and Next.js',
        e: 'Svelte and Astro',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'The study simulated Googlebot and Yandexbot against equivalent React and Next.js builds, and the pure client-rendered build fell short. It used audit scores and simulated crawlers, not measured search rankings.'
    },
    {
        setup: 'A study counted the breaking changes that non-major npm updates brought to client packages.',
        question: 'Which kind of breakage did that npm study count?',
        a: 'Silent behavior changes',
        b: 'Every kind of change',
        c: 'Build breakages only',
        e: 'Security flaws only',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'About 12% of dependent packages and 14% of their releases met a breaking change from a non-major update. The study counted build breakages only, so silent behavior changes are missing from those figures.'
    },
    {
        setup: 'A study compared client rendering with server rendering on pages that hold only a few elements.',
        question: 'How much did load performance differ on those light pages?',
        a: 'Server far faster',
        b: 'Client far faster',
        c: 'No significant gap',
        e: 'Client twice as fast',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'On pages with few elements, one study found no significant difference between client and server rendering. As content grew, server rendering cut time to interactive by 62.3% in another study. Both used lab tools on purpose-built apps.'
    },
    {
        setup: 'A 2007 diary study had 100 blind screen reader users log the time that web frustrations cost them.',
        question: 'How was the lost time in that diary study measured?',
        a: 'Software logged it',
        b: 'Observers timed it',
        c: 'Users reported it',
        e: 'Vendors estimated it',
        mmr: 250,
        tags: ['Accessibility', 'Screen Reader Users'],
        explanation: 'The users wrote down each frustration and the time that it cost them. The time figure is self-reported, so it carries the errors of memory and judgment. No software log and no observer measured it.'
    },
    {
        setup: 'A scan of about three million pages checked the rule that markup must expose structure and relationships. ARIA is a set of attributes that describe elements to assistive technology.',
        question: 'What share of pages broke that structure rule, mainly through misused ARIA?',
        a: 'Under one percent',
        b: 'About a tenth',
        c: 'About a quarter',
        e: 'Nearly all',
        mmr: 250,
        tags: ['Accessibility', 'ARIA'],
        explanation: 'About 24% of the pages failed the info and relationships criterion. Improper ARIA roles and properties caused most of those failures. Wrong ARIA gives assistive technology false information, so more ARIA does not mean a more accessible page.'
    },
    {
        setup: 'A survey of 110 mobile developers in 43 countries compared their knowledge of accessibility guidelines with their work.',
        question: 'What kind of link can that developer survey show?',
        a: 'A proven cause',
        b: 'An audited result',
        c: 'A correlation only',
        e: 'A controlled trial',
        mmr: 250,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'The survey compared what developers said about their guideline knowledge with the features that they said they built. The features were self-reported, not audited apps. The design shows a correlation, not a cause.'
    },
    {
        setup: 'A 2026 replication study counted the bytes and resources that typical websites load from each origin.',
        question: 'Which quantity did that origin study leave unmeasured?',
        a: 'Bytes per origin',
        b: 'Share of JavaScript',
        c: 'Load cost per origin',
        e: 'Tag manager use',
        mmr: 250,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'The study measured the composition of websites: which origins supply the bytes, how much of them is JavaScript and how many sites carry a tag manager. It did not measure the load cost of each origin, so it cannot say which third party slows a page.'
    },
    {
        setup: 'Several large web properties published lessons from their online controlled experiments, including lessons on page speed.',
        question: 'About how many experiments were those page speed lessons drawn from?',
        a: 'About ten',
        b: 'About fifty',
        c: 'Several thousand',
        e: 'Exactly one',
        mmr: 250,
        tags: ['Load & Field Performance', 'Experiments'],
        explanation: 'The authors generalized their lessons from thousands of controlled experiments at several large properties. One lesson is that the slow region of a page changes the size of the effect. The authors say that the lessons are not provably correct and that known exceptions exist.'
    },
    {
        setup: 'Crowdsourcing studies compared Core Web Vitals, including First Input Delay, with user ratings of pages.',
        question: 'Which current Core Web Vital did those rating studies leave untested?',
        a: 'Largest Contentful Paint',
        b: 'Cumulative Layout Shift',
        c: 'Interaction to Next Paint',
        e: 'First Input Delay',
        mmr: 250,
        tags: ['Load & Field Performance', 'Core Web Vitals'],
        explanation: 'The study tested First Input Delay, which Interaction to Next Paint has since replaced. Its results on the other metrics still stand, but it says nothing about INP. The study also used Lighthouse measurements on a small set of pages.'
    },
    {
        setup: 'A study measured which real JavaScript optimizations helped across several versions of two engines.',
        question: 'Why will the share of optimizations that help everywhere move over time?',
        a: 'Code keeps shrinking',
        b: 'Syntax keeps growing',
        c: 'Engines keep changing',
        e: 'Tests keep failing',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'Engines'],
        explanation: 'The study tested 98 fixed issues on several versions of V8 and SpiderMonkey. Engines change from release to release, so the exact share will move. The lasting finding is that a fix measured on one engine does not transfer.'
    },
    {
        setup: 'You cite two studies that compare WebAssembly with JavaScript speed in different settings.',
        question: 'How independent are those two WebAssembly speed studies?',
        a: 'Two rival companies',
        b: 'Many unrelated labs',
        c: 'They share an author',
        e: 'A browser vendor team',
        mmr: 250,
        tags: ['Rendering & Runtime Performance', 'WebAssembly'],
        explanation: 'The two studies that report mixed WebAssembly results share an author, so they are not fully independent. A third study found WebAssembly faster, with gaps that differ between micro-benchmarks and real applications.'
    },
    {
        setup: 'A study of 604 GitHub projects compared TypeScript and JavaScript applications on quality and bugs.',
        question: 'Which factor did that 604-project study not control for?',
        a: 'Project language',
        b: 'Commit history',
        c: 'Developer experience',
        e: 'Bug fix commits',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'TypeScript'],
        explanation: 'The study compared projects as it found them. It did not control for project complexity or developer experience, so its results are correlations. Either factor can differ between TypeScript and JavaScript teams.'
    },
    {
        setup: 'Researchers searched 100 widely used websites for event races during page initialization. An event race is a result that depends on which event runs first.',
        question: 'About how many initialization races did they find on those 100 sites?',
        a: 'About 11',
        b: 'About 110',
        c: 'About 1,100',
        e: 'About 110,000',
        mmr: 250,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: 'The search found 1,085 initialization races on 100 sites. Of the races checked by hand, many caused uncaught exceptions or broke features. Most races that detectors report are benign, but the harmful ones are real.'
    },
    {
        setup: 'A research tool looked for internationalization failures, where a translation breaks the layout of a web page.',
        question: 'How many web applications did that detection study cover?',
        a: '5 applications',
        b: '15 applications',
        c: '54 applications',
        e: '540 applications',
        mmr: 250,
        tags: ['CSS & Layout', 'Internationalization'],
        explanation: 'The tool detected translation layout failures across 54 web applications. The studies of these failures come from one research group, so the evidence has no independent replication.'
    },
    {
        format: 'standard',
        setup: 'Many websites load your team\'s map library, and the owner of each website picks its version. When version 5 came out six months ago, about 2,000 websites used version 4. Only version 4 needs an old API. Your team wants to turn off this API next month.',
        question: 'How many of the 2,000 websites do you expect to use version 5 now?',
        a: 'Most of them, because websites usually update within a few months',
        b: 'About half of them, because half of the websites have active developers',
        c: 'Few of them, because websites often stay years behind a new release',
        e: 'Almost all of them, because most websites load the newest version automatically',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'Three large studies found that websites lag behind the newest release of their libraries, and that few update promptly. One study of over 133,000 websites found a lag in the order of years. Another found that only 5 to 20 percent of the domains updated their dependencies within 16 weeks. So six months is too short to expect most of the websites on version 5. That most websites update within a few months is a common hope, and the measurements contradict it. The studies covered many libraries and not yours, so the forecast for your library is our conclusion. Count the requests to the old API before you turn it off, and plan for a long time with both versions.',
        intent: {
            learningObjective: 'Predict how slowly websites move to a new release of a client-side library.',
            assessmentType: 'prediction',
            intendedAudience: 'a UI developer',
            requiredKnowledge: ['what a client-side library is', 'a library can call an API'],
            essentialContext: ['the owner of each website picks the version', 'version 5 came out six months ago', 'the team wants to turn off the API that version 4 needs'],
            misconceptionTested: 'most websites update a library within a few months of a new release',
            evidenceClaimIds: ['frontend-78'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'Most websites update a library within a few months of a new release.',
                    whyPlausible: 'A team with a regular update schedule does update that fast.',
                    whyIncorrect: 'Large measurements found a lag in the order of years, and few websites that update promptly.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Each website with active developers updates its libraries.',
                    whyPlausible: 'A website with no developers does stay on its old version.',
                    whyIncorrect: 'Active developers also leave old libraries in place. The measured share of prompt updates is far below half.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Websites receive a new library version with no action by the owner.',
                    whyPlausible: 'A website can use a link that always points to the newest version.',
                    whyIncorrect: 'The owner of each website picks its version, so a new release changes nothing until the owner acts.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'A survey of 49 developers studied how teams choose and migrate front-end frameworks.',
        question: 'How did its authors rate the generality of their findings?',
        a: 'Fully general',
        b: 'General for npm',
        c: 'Partly general',
        e: 'General for teams',
        mmr: 250,
        tags: ['Frameworks & Tooling', 'Framework Choice'],
        explanation: 'The authors state that their findings are not fully generalizable. The sample was 49 developers, and the migration result rests on the projects that migrated.'
    },
    {
        setup: 'Two studies tested accessible design with nondisabled users. One was a psychophysiological study, which records the body responses of people during use.',
        question: 'How many participants did that psychophysiological study have?',
        a: 'About 2',
        b: 'About 200',
        c: 'About 20',
        e: 'About 2,000',
        mmr: 250,
        tags: ['Accessibility', 'Who Benefits'],
        explanation: 'The psychophysiological study had 20 participants, and the controlled usability study was also small. Both pointed the same way, so the direction of the benefit for nondisabled users is the finding, not its size.'
    },
    {
        setup: 'You cite studies of ARIA, the attributes that describe elements to assistive technology, on real pages, chatbots and components.',
        question: 'Which comparison did none of those ARIA studies make?',
        a: 'ARIA misuse on many pages',
        b: 'ARIA volume against burden',
        c: 'Before and after adding ARIA',
        e: 'ARIA defects in chatbots',
        mmr: 250,
        tags: ['Accessibility', 'ARIA'],
        explanation: 'The studies counted misused ARIA on deployed pages, chatbots and components, and one compared the amount of ARIA with the accessibility burden of 100 sites. None of them measured a page before and after ARIA was added.'
    },
    {
        setup: 'Experiments measured how much a given page delay cost users on different visits.',
        question: 'Which property of the visit changed the cost of a delay?',
        a: 'The time zone',
        b: 'The logo color',
        c: 'The task type',
        e: 'The font family',
        mmr: 250,
        tags: ['Load & Field Performance', 'Delay Sensitivity'],
        explanation: 'The cost of delay was not uniform. Familiarity with the site, the breadth of the site, the task type and the device all changed how much a given delay cost. Mobile users and fast navigators were the most sensitive.'
    },
    {
        setup: 'In a study, 21 people watched a blank page during a fixed five-second load.',
        question: 'What share of them rated that blank wait slow or very slow?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About half',
        e: 'Nearly all',
        mmr: 250,
        tags: ['Load & Field Performance', 'Loading Feedback'],
        explanation: 'About 52% of the participants rated the blank page slow or very slow, the worst of six loading techniques. Other small studies found that animated or interactive feedback made the same wait feel shorter.'
    },
    {
        setup: 'You cite the research on ways to make a page wait feel shorter without a change to the real wait.',
        question: 'Over which years were those perceived wait studies published?',
        a: '1990 to 1995',
        b: '2010 to 2012',
        c: '2000 to 2025',
        e: '2022 to 2025',
        mmr: 250,
        tags: ['Load & Field Performance', 'Perceived Wait'],
        explanation: 'The studies span 2000 to 2025. Loading animations, an expectation of the wait set in advance, and fast placeholder pages each changed how long a wait felt, while the real wait stayed the same.'
    },
];
exports.default = uiDeveloperQuestions;
