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
    },
    {
        setup: 'Three independent studies scanned thousands of Android apps with automated accessibility checkers.',
        question: 'What share of those Android apps had accessibility issues?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'Nearly all',
        e: 'About half',
        mmr: 300,
        tags: ['Accessibility', 'Mobile Apps'],
        explanation: 'Three large automated studies agreed: 88.99% of 2,270 apps, 94.8% of 479 apps and almost all of over 1,000 apps had accessibility issues. Automated tools miss many issue types, so these counts are lower bounds. The studies covered Android only.'
    },
    {
        setup: 'Your Android app has a 4.8 star rating and few complaints, so a manager says its accessibility is fine.',
        question: 'How well did store ratings reveal accessibility problems?',
        a: 'Very well indeed',
        b: 'Fairly well overall',
        c: 'Barely at all',
        e: 'Almost perfectly',
        mmr: 300,
        tags: ['Accessibility', 'Feedback Signals'],
        explanation: 'A study of over 1,000 Android apps found that ratings and popularity did not reveal accessibility problems. Users with disabilities are too small a share of reviewers, so highly rated popular apps carried many issues. It covered Android app stores only.'
    },
    {
        setup: 'Practitioners in 26 countries described when and how their teams handle accessibility work.',
        question: 'When did most of those teams address accessibility?',
        a: 'From the first sketch',
        b: 'During design reviews',
        c: 'Late in the project',
        e: 'Before each sprint',
        mmr: 300,
        tags: ['Accessibility', 'Process'],
        explanation: 'Interviews and a survey of 365 practitioners in 26 countries found accessibility usually addressed late and in a simple, short-term way. Priorities, timelines and budget strongly decided whether it succeeded. The evidence is practitioner self-report, not observed project outcomes.'
    },
    {
        setup: 'A survey of 110 mobile developers in 43 countries compared guideline familiarity with the features they built.',
        question: 'What went with more familiarity with the guidelines?',
        a: 'Fewer features built',
        b: 'No difference',
        c: 'More features built',
        e: 'Slower releases',
        mmr: 300,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'Developers more familiar with accessibility guidelines reported significantly more accessibility features, and their testing grew more varied with experience. The features were self-reported, not audited, and the link is a correlation, not proof of cause.'
    },
    {
        setup: 'Your page loads ads, analytics and widgets from third-party servers.',
        question: 'How much did third parties inflate load time at the extreme?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'Up to 50 percent',
        e: 'Up to 500 percent',
        mmr: 300,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'Two measurement studies found third-party content to be a large part of load cost. Third parties inflated page load time by as much as 50% in the extreme case, and serving their assets from first-party infrastructure gave speedups up to 25%. The 50% figure is an extreme case, not a typical one.'
    },
    {
        setup: 'You audit page size by reading the HTML that the server sends. The page runs heavy JavaScript.',
        question: 'By how much did the growing pages grow, at the median?',
        a: 'About 3 percent',
        b: 'About double',
        c: 'About a third',
        e: 'About tenfold',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Composition'],
        explanation: 'A large measurement study found that 77.2% of JavaScript-heavy pages grew after their scripts executed, with a median increase of 31.9%. The delivered HTML understates what the browser finally builds. The study did not measure what users perceive.'
    },
    {
        setup: 'You test your page on a fast office network with a steady latency of 20 ms.',
        question: 'How much did network latency vary for real users?',
        a: 'Under 1 ms',
        b: 'Under 5 ms',
        c: 'Often over 100 ms',
        e: 'Exactly 20 ms',
        mmr: 300,
        tags: ['Load & Field Performance', 'Network Latency'],
        explanation: 'In a large measurement dataset, two thirds of samples showed more than 100 ms of latency variation, and the worst clients saw ten times the variation of the best. Latency variation did not fall over six years while throughput rose. The study measured network latency, not page load directly.'
    },
    {
        setup: 'Akamai real-user data with more than 10 million samples compared phone generations and connection types on mobile.',
        question: 'What limits how far that device result reaches?',
        a: 'A tiny user sample',
        b: 'Lab devices only',
        c: 'An unreviewed preprint',
        e: 'Desktop users only',
        mmr: 300,
        tags: ['Load & Field Performance', 'Device Speed'],
        explanation: 'The data is an arXiv preprint from 2016, not peer reviewed, and the device analysis covers one shopping page. In it, one phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular.'
    },
    {
        setup: 'Your news site runs third-party ads, and a teammate blames the ad images for the load cost.',
        question: 'What made up most of the ad cost in the browser?',
        a: 'Ad images',
        b: 'Ad video',
        c: 'Ad JavaScript',
        e: 'Ad fonts',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Ad Scripts'],
        explanation: 'One Chrome measurement study found that ads took more than 15% of the page-load workload, and about 88% of that ad cost was JavaScript. Two well-known ad domains caused 35% of it. The study covered ads only, not analytics or other third-party scripts.'
    },
    {
        setup: 'Your test phone has eight cores, and a teammate expects page loads to use all of them.',
        question: 'How many cores did a mobile browser use during page load?',
        a: 'All eight',
        b: 'Six or more',
        c: 'Two at most',
        e: 'Exactly four',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Multi-Core'],
        explanation: 'A study found that a mobile browser used no more than two cores during page load, whatever the number available, and load time changed only a little from four cores to one. A survey of 174 developers and a study of 12 applications found that web apps make little use of parallel hardware.'
    },
    {
        setup: 'A leak-finding tool reports memory leaks in your web app, and the team fixes each one.',
        question: 'How much did fixing found leaks cut heap growth in one study?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Nearly all',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'One tool study reduced heap growth by an average of 94% after fixing the leaks it found. Another contributed to a Gmail effort that cut memory bloat by 75% at the 99th percentile and about 50% at the median. Both tool studies measured their own fixes.'
    },
    {
        setup: 'Two studies compared JavaScript files that carry code smells with files that carry none. A code smell is a pattern that suggests deeper trouble.',
        question: 'How much higher was the fault hazard of smelly files?',
        a: 'Not any higher',
        b: 'About 5 percent',
        c: '33 to 65 percent',
        e: 'Ten times higher',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Code Smells'],
        explanation: 'Two studies, the second a large replication of the first, found fault hazard rates between 33% and 65% higher in JavaScript files that contain code smells. A fault hazard rate is the chance of a fault at a given time. The tools used defined what counts as a smell.'
    },
    {
        setup: 'An experiment showed programmers small JavaScript patterns and measured how often they misread them.',
        question: 'Which pattern confused programmers in those experiments?',
        a: 'Named function declarations',
        b: 'Const variable declarations',
        c: 'Comma operator use',
        e: 'Strict equality checks',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Confusing Patterns'],
        explanation: 'Two experiments found that some small JavaScript patterns measurably confuse programmers, notably the comma operator and assignments used as values. Mining 72 projects found four such patterns in 90% of them. Automatic semicolon insertion and object destructuring also showed potential to confuse.'
    },
    {
        setup: 'Runtime analysis checked the CSS selectors of fifteen web systems against the DOM states it explored.',
        question: 'What share of those selectors matched nothing?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 60 percent',
        e: 'About 95 percent',
        mmr: 300,
        tags: ['CSS & Layout', 'Unused CSS'],
        explanation: 'Runtime analysis of fifteen open source and industrial web systems found about 60% of CSS selectors unused on average. The crawl explored only some states, so a share of those selectors can still match in states it did not reach.'
    },
    {
        setup: 'A teammate says trivial npm packages are safe because they are small and well tested.',
        question: 'What did mining studies find about trivial package dependencies?',
        a: 'None carry dependencies',
        b: 'All are well tested',
        c: 'Some carry over twenty',
        e: 'Most carry over fifty',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Dependencies'],
        explanation: 'Between 11.5% and 18.4% of trivial npm packages had more than 20 dependencies, against 2.9% in PyPI. Other studies found tests in only about 28% to 45% of trivial npm packages. A package of a few lines can still bring a large tree with it.'
    },
    {
        setup: 'Many sites still run jQuery 1.12.4, released in May 2016, years after newer major versions shipped.',
        question: 'What reason did developer communities name for staying on it?',
        a: 'Better page speed',
        b: 'Smaller bundle size',
        c: 'Fear of breakage',
        e: 'Legal licensing terms',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Upgrades'],
        explanation: 'A four-year study found jQuery 1.12.4 still dominant at 28.5% of websites, and found compatibility concerns named in developer communities as a major reason. jQuery-Migrate 1.4.1 accounted for half of its usage. The study covered one library and was observational.'
    },
    {
        setup: 'A crawl of the top 100,000 domains compared packages loaded from public CDNs with bundled packages.',
        question: 'Which packages were updated faster over time?',
        a: 'CDN-loaded ones',
        b: 'No difference',
        c: 'Bundled ones',
        e: 'Inline ones',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'A crawl of the Tranco top 100,000 found that packages compiled into a bundle were updated significantly faster than packages included from a public CDN. CDN URLs were 7 to 10 times more likely to include a known vulnerable version. A few large vendors drove much of the timely updating.'
    },
    {
        setup: 'A tool removed dead JavaScript from 30 third-party mobile web apps on an Android device.',
        question: 'What happened to their load time and transferred bytes?',
        a: 'Both rose',
        b: 'Both unchanged',
        c: 'Both fell',
        e: 'Only load rose',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Dead Code'],
        explanation: 'Removing JavaScript dead code from 30 mobile web apps shortened load time and significantly reduced the bytes transferred. Most of the dead code came from third-party libraries and frameworks. It is one tool on one device platform.'
    },
    {
        setup: 'A 2026 study compared large language models with traditional accessibility tools on WCAG criteria.',
        question: 'Where were the models less reliable than traditional tools?',
        a: 'Detecting contrast',
        b: 'Reading markup',
        c: 'Deciding applicability',
        e: 'Parsing headings',
        mmr: 300,
        tags: ['Accessibility', 'AI Evaluation'],
        explanation: 'Large language models classified more WCAG criteria than traditional tools, but they were less reliable at deciding whether a criterion applies. That suits review with a human in the loop, not a replacement for the human. It is one 2026 study, and the models tested will date quickly.'
    },
    {
        setup: 'A correlational study of about 2.9 million pages compared accessibility scores by the technology each page used.',
        question: 'Which technologies went with worse accessibility scores?',
        a: 'Development frameworks',
        b: 'Template systems',
        c: 'Plugged-in components',
        e: 'Wiki platforms',
        mmr: 300,
        tags: ['Accessibility', 'Technology Choice'],
        explanation: 'Development frameworks and template systems such as LMS and wikis went with better scores, and plugged-in components went with worse ones. Within every category some technologies helped and some hurt. The study shows association, not cause.'
    },
    {
        setup: 'A 2007 diary study asked 100 blind screen reader users what caused their web frustrations.',
        question: 'Which cause was at the top of their list?',
        a: 'Slow page loads',
        b: 'Pop-up adverts',
        c: 'Confusing page layout',
        e: 'Small font sizes',
        mmr: 300,
        tags: ['Accessibility', 'User Impact'],
        explanation: 'Confusing page layout, screen reader conflicts, unlabeled forms and missing alt text were the top causes. The users lost about 30.4% of their web time to frustrations. The ranking comes from the web of 2007, and the time is self-reported.'
    },
    {
        setup: 'Controlled experiments at several large web properties slowed down different regions of a page.',
        question: 'What changed the size of the slowdown effect?',
        a: 'The hour of day',
        b: 'The font family',
        c: 'The slow region',
        e: 'The browser vendor',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Regions'],
        explanation: 'A rule of thumb from thousands of controlled experiments says that speed does not matter uniformly across a page. Which region of the page is slow changes the size of the effect. The authors state that such rules are not provably correct and that known exceptions exist.'
    },
    {
        setup: 'Chrome field data from August 2026 compared mobile Core Web Vitals pass rates by e-commerce platform.',
        question: 'How did Shopify and WooCommerce sites compare?',
        a: 'Both near half',
        b: 'WooCommerce far higher',
        c: 'Shopify far higher',
        e: 'Exactly equal',
        mmr: 300,
        tags: ['Load & Field Performance', 'Platforms'],
        explanation: 'On mobile, 76.5% of Shopify sites passed all three metrics, against 39.5% of WooCommerce sites and 53.0% of all websites. The dataset is not peer reviewed. It is correlational and does not separate the platform from hosting or the choices of site owners.'
    },
    {
        setup: 'A two-year measurement tracked the size of desktop pages and of their mobile versions.',
        question: 'Which versions of the pages grew faster?',
        a: 'Mobile versions',
        b: 'Neither version',
        c: 'Desktop versions',
        e: 'Both equally',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'Initial page view sizes and object counts grew faster for desktop pages than for their mobile versions. HTTP Archive data also shows desktop pages up 525% since 2010. The two-year study dates from 2014.'
    },
    {
        setup: 'Researchers cut the memory of an Android phone from 2GB to 512MB and loaded web pages.',
        question: 'What happened to page load time with less memory?',
        a: 'Barely changed',
        b: 'Fell slightly',
        c: 'Roughly doubled',
        e: 'Rose tenfold',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Device Hardware'],
        explanation: 'Page load time doubled when memory went from 2GB to 512MB. CPU clock frequency was the device factor that mattered most, and browsing was more sensitive to low-end hardware than video was. Script processing was about three times slower on low-end devices than on desktops.'
    },
    {
        setup: 'A team runs a deep learning model in the browser while the user works with the page.',
        question: 'How much did inference raise interface rendering time?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'About 67 percent',
        e: 'About 500 percent',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Heavy Computation'],
        explanation: 'In a study of 9 models on 50 PCs and 20 phones, in-browser inference raised the rendering time of the user interface by 67.2%. It also ran 16.9 times slower than native on PC CPUs. The study covered deep learning only.'
    },
    {
        setup: 'A study moved the third-party scripts of three sites into a Web Worker, a background thread.',
        question: 'What did the move cost in extra memory?',
        a: 'About double',
        b: 'About half again',
        c: 'Under 5 percent',
        e: 'About tenfold',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Web Workers'],
        explanation: 'Moving third-party scripts into a worker on three sites cut blocking time by up to 51.8%, for 1% to 4% more memory. A separate experiment kept a freezing page responsive the same way. Both were small experiments.'
    },
    {
        setup: 'A dynamic analysis counted implicit and explicit type conversions in hundreds of JavaScript programs.',
        question: 'How did implicit conversions compare in number with explicit ones?',
        a: 'About one to one',
        b: 'About ten to one',
        c: 'About 269 to one',
        e: 'About one to ten',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Type Coercion'],
        explanation: 'There were 269 implicit coercions for each explicit conversion, and 80% of function executions performed a coercion. About 99% of the coercions were judged likely harmless. Implicit coercion is routine in real JavaScript, not rare.'
    },
    {
        setup: 'A study ran Flow and TypeScript over a sample of public JavaScript bugs that had already shipped.',
        question: 'Why does the share they caught understate what types catch?',
        a: 'Types were disabled',
        b: 'Bugs were trivial',
        c: 'Bugs passed testing',
        e: 'Types catch most bugs',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Type Checking'],
        explanation: 'The public bugs had already survived testing and review. Bugs that types catch during private development never reach such a sample, so the 15% understates detection. It is still far from most bugs, and the study did not measure the other benefits of types.'
    },
    {
        setup: 'A large study tracked each JavaScript code smell from the moment it entered a file.',
        question: 'How long did those smells usually stay in the code?',
        a: 'A few days',
        b: 'One release',
        c: 'A long time',
        e: 'One sprint',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Smell History'],
        explanation: 'Smells were usually introduced when the file was created and then persisted for a long time. The same pattern appears in other languages. The study shows how long smells stay, not what they cost.'
    },
    {
        setup: 'An analysis of the top 10,000 pages of the Tranco list looked at how their external stylesheets load.',
        question: 'What share of external CSS loaded as render-blocking?',
        a: 'About 10 percent',
        b: 'About 25 percent',
        c: 'About 90 percent',
        e: 'About 50 percent',
        mmr: 300,
        tags: ['CSS & Layout', 'Render-Blocking CSS'],
        explanation: 'About 90% of externally loaded CSS was render-blocking, and only about 15% of it was used before the page rendered. It is one crawl at one point in time, and it measures use before first render, not over the session.'
    },
    {
        setup: 'A cross-browser detector ran on 21 real JavaScript applications. Recall is the share of real incompatibilities that a tool finds.',
        question: 'What recall did that detector reach?',
        a: 'About 20 percent',
        b: 'About 50 percent',
        c: 'About 93 percent',
        e: 'Exactly 100 percent',
        mmr: 300,
        tags: ['CSS & Layout', 'Cross-Browser Testing'],
        explanation: 'The detector reached 83% precision and 93% recall, so it caught most incompatibilities but not all. Dynamic content such as timers, asynchronous requests and ads was the main source of error. The figures measure tool accuracy, not what reaches production.'
    },
    {
        setup: 'A study checked 26 live production pages for responsive layout failures.',
        question: 'How many of those pages had layout failures?',
        a: 'None of them',
        b: 'Two of them',
        c: 'Sixteen of them',
        e: 'All of them',
        mmr: 300,
        tags: ['CSS & Layout', 'Responsive Design'],
        explanation: 'Layout failures appeared on 16 of the 26 live production pages, 33 distinct failures in total. Manual spot checks at popular widths missed between 19% and 34% of them. It is one research group and a small sample of pages.'
    },
    {
        setup: 'Mining studies compared the share of trivial packages, a few lines of code each, in npm and in PyPI.',
        question: 'How did npm compare with PyPI on trivial packages?',
        a: 'Lower share',
        b: 'Same share',
        c: 'Higher share',
        e: 'Zero share',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'A study of more than 500,000 packages found 16.0% trivial in npm against 10.5% in PyPI. Another found 16.8% in npm, with their use increasing. The studies come from one group and use one definition of trivial.'
    },
    {
        setup: 'Mining of JavaScript projects traced the calls from each file to trivial npm packages.',
        question: 'Where in projects did those calls tend to sit?',
        a: 'Test files only',
        b: 'Unused scripts',
        c: 'Central files',
        e: 'Build configs',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'A high share of external API calls in central project files went to trivial packages, so these packages are not trivial in effect. Removing a single one can affect about 29% of the npm ecosystem, which is a worst case, not the average.'
    },
    {
        setup: 'A survey of 49 developers asked how their teams chose a front-end framework.',
        question: 'What drove the choice of framework most?',
        a: 'Measured benchmark speed',
        b: 'Smallest bundle size',
        c: 'Popularity and learnability',
        e: 'Most permissive license',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Framework Choice'],
        explanation: 'Developers chose frameworks mainly on popularity and learnability, and one in four planned to migrate. In every migrating project studied, migration took at least as long as the time spent on the old framework. The sample was small.'
    },
    {
        setup: 'One study scanned 2,270 Android apps and counted the accessibility issues in each app that had any.',
        question: 'How many issues did an affected app carry on average?',
        a: 'About 2',
        b: 'About 8',
        c: 'About 43',
        e: 'About 400',
        mmr: 300,
        tags: ['Accessibility', 'Mobile Apps'],
        explanation: 'The affected apps carried 43 issues each on average, and 88.99% of the 2,270 apps had issues. Two other large studies also found issues in nearly all apps. Automated detection gives lower bounds, and the studies cover Android only.'
    },
    {
        setup: 'A study ran Lighthouse and WAVE together on Brazilian public-service pages that scored high in Lighthouse.',
        question: 'How many pages did that combined-tool study cover?',
        a: '90 pages',
        b: '900 pages',
        c: '9 pages',
        e: '9,000 pages',
        mmr: 300,
        tags: ['Accessibility', 'Tool Scores'],
        explanation: 'The study covered nine Brazilian public-service pages. WAVE still found high-severity barriers on pages with high Lighthouse scores, so a high score from one tool does not clear a page. The sample is small, so the finding is local.'
    },
    {
        setup: 'Most of the 50 U.S. state government homepages met individual Core Web Vitals thresholds.',
        question: 'How many of those homepages were free of detectable accessibility issues?',
        a: 'Most of them',
        b: 'About half',
        c: 'None of them',
        e: 'All of them',
        mmr: 300,
        tags: ['Accessibility', 'Speed and Access'],
        explanation: 'No homepage was free of detectable accessibility issues, although most met individual Core Web Vitals thresholds. The associations between accessibility and Core Web Vitals were weak. The tools were automated and detect only part of the WCAG criteria.'
    },
    {
        setup: 'A large measurement study loaded JavaScript-heavy pages and compared the delivered HTML with the final page.',
        question: 'What share of those pages grew after their scripts ran?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'About half',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Composition'],
        explanation: '77.2% of the JavaScript-heavy pages grew after their scripts executed, with a median increase of 31.9%. So the delivered HTML understates what the browser finally builds. The study did not measure effects that users perceive.'
    },
    {
        setup: 'Chrome field data from August 2026, gathered through HTTP Archive, measured Core Web Vitals on mobile.',
        question: 'What share of all websites passed all three metrics?',
        a: 'Nearly all',
        b: 'About a tenth',
        c: 'About half',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Load & Field Performance', 'Pass Rates'],
        explanation: '53.0% of all websites passed all three metrics on mobile. Platforms differed widely, with 76.5% for Shopify sites and 39.5% for WooCommerce sites. The dataset is not peer reviewed and is correlational.'
    },
    {
        setup: 'A study measured each Core Web Vital on the homepages of all 50 U.S. state governments.',
        question: 'Which tool supplied the measurements for that study?',
        a: 'DevTools traces',
        b: 'WebPageTest runs',
        c: 'PageSpeed Insights',
        e: 'A RUM script',
        mmr: 300,
        tags: ['Load & Field Performance', 'Core Web Vitals'],
        explanation: 'The study measured the 50 homepages through PageSpeed Insights. Between 74% and 98% met each threshold on its own, and only 40% passed all metrics on both mobile and desktop. It covered the public sector only.'
    },
    {
        setup: 'A teammate cites benchmark studies that compared the memory use of WebAssembly and JavaScript in several browsers.',
        question: 'How broad is the research base behind those studies?',
        a: 'Dozens of labs',
        b: 'Three rival labs',
        c: 'One research group',
        e: 'A browser vendor',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'WebAssembly Memory'],
        explanation: 'Both studies behind the finding came from one research group, over several benchmark sets and browsers. They found that WebAssembly programs used significantly more memory than their JavaScript equivalents. A search returned no contradicting study.'
    },
    {
        setup: 'A study loaded pages on Android phones and split the compute time on the critical path by task.',
        question: 'About how much of that compute did layout and painting take?',
        a: 'About 50 percent',
        b: 'About 25 percent',
        c: 'About 4 percent',
        e: 'About 90 percent',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Compute Breakdown'],
        explanation: 'Layout and painting took only about 4% of compute time on the critical path. Script execution took 51% to 60%. The study measured page load, not interaction after load.'
    },
    {
        setup: 'A study moved the third-party scripts of three sites into a Web Worker, a background thread. Blocking time is when the page cannot respond.',
        question: 'How much did the move cut blocking time at most?',
        a: 'Under 5 percent',
        b: 'About 90 percent',
        c: 'About 50 percent',
        e: 'About 10 percent',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Web Workers'],
        explanation: 'Blocking time fell by up to 51.8%, and memory use rose by only 1% to 4%. Another experiment found that a frozen page became fully responsive once its work moved to a worker. Both experiments were small.'
    },
    {
        setup: 'Two studies, not limited to web code, looked at maintenance problems in files with code smells.',
        question: 'What explained more of those problems than any single smell?',
        a: 'File length',
        b: 'Comment density',
        c: 'Smell interactions',
        e: 'Author count',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Smell Impact'],
        explanation: 'Interactions between co-located or coupled smells explained more than individual smells did. Overall, about 30% of maintenance problems related to smelly files, so the role of smells was relatively minor. One research group ran both studies.'
    },
    {
        setup: 'Two studies read hundreds of client-side JavaScript bug reports and sorted the faults by type.',
        question: 'What limits how far their results apply to a React app today?',
        a: 'Too few bug reports',
        b: 'Server-side code only',
        c: 'Data predates frameworks',
        e: 'Native mobile apps only',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'DOM Faults'],
        explanation: 'The two studies read 317 and 502 bug reports, and DOM interaction caused 65% and 68% of the faults. The data predates modern frameworks such as React, so the share in framework code is not measured. Both studies come from one group.'
    },
    {
        setup: 'A 2016 study analyzed over one million scripts to see which JavaScript features developers used.',
        question: 'How often did the scripts use the object-oriented features?',
        a: 'In most scripts',
        b: 'In every script',
        c: 'In few scripts',
        e: 'In half of them',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Language Features'],
        explanation: 'Developers rarely used the object-oriented features. They also kept using deprecated and problematic features and showed confusion about new ones. The data is from 2016, before most modern syntax was common.'
    },
    {
        setup: 'A thesis reports a study of 41 well-known websites that counted undoing style, where a property is set and later set back.',
        question: 'How many undoing-style detections did an average site carry?',
        a: 'About two',
        b: 'About twenty',
        c: 'About two thousand',
        e: 'About two hundred',
        mmr: 300,
        tags: ['CSS & Layout', 'Undoing Style'],
        explanation: 'The average site carried 2060 undoing-style detections, about one for every four style rules. The figure comes from a second-hand report in a thesis. A search did not return the original paper.'
    },
    {
        setup: 'A 2016 survey of 4,715 front-end developers tracked Less, a CSS preprocessor, against the year before.',
        question: 'What happened to the share of developers choosing Less?',
        a: 'It doubled',
        b: 'It overtook Sass',
        c: 'It fell',
        e: 'It held steady',
        mmr: 300,
        tags: ['CSS & Layout', 'Preprocessors'],
        explanation: 'The share choosing Less fell from 15.19% to 10.14% in a year, while 63.39% chose Sass. Overall 86.36% used a CSS processing tool. The survey was self-selected and measured adoption only.'
    },
    {
        setup: 'Novices in a study struggled to restyle a page, most of all with properties such as padding and border-radius.',
        question: 'What made those properties hard for novices?',
        a: 'Browsers ignore them',
        b: 'They need JavaScript',
        c: 'Names hide their effect',
        e: 'They are deprecated',
        mmr: 300,
        tags: ['CSS & Layout', 'Learning CSS'],
        explanation: 'Property names often did not reveal their visual effect, so novices did not know what a change did. With browser developer tools alone, only 7 of 20 novices finished all changes. The participants were novice end users, not professional developers.'
    },
    {
        setup: 'An analysis of 91 server-side CommonJS packages checked their 50,488 dependencies for bloat, meaning code never used.',
        question: 'What share of all those dependencies were bloated?',
        a: 'About 2 percent',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Bloated Dependencies'],
        explanation: '50.6% of the dependencies were bloated, 13.8% of direct ones against 51.3% of indirect ones. The same shape appeared in Maven and PyPI. The analysis covered server-side npm, and client bundles were not measured.'
    },
    {
        setup: 'A four-year study of the Alexa Top 1M tracked how fast sites adopted patch releases of their libraries.',
        question: 'How long was the average window after a patch release?',
        a: 'About a week',
        b: 'About a month',
        c: 'About 18 months',
        e: 'About ten years',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'The average window after a patch release was 531.2 days, about a year and a half. Another study measured lags in the order of years over 133,000 websites. Only 5% to 20% of top domains updated dependencies within 16 weeks.'
    },
    {
        setup: 'A study of Angular, React and Vue cited earlier benchmark work that compared React with Vue.',
        question: 'What had that earlier work found for React against Vue?',
        a: 'Vue slightly faster',
        b: 'React far faster',
        c: 'React slightly faster',
        e: 'The two exactly tied',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Benchmark Method'],
        explanation: 'The earlier work found React slightly faster than Vue. Other studies ranked Angular first and React last on table work, and energy studies picked different winners. The apps were small and purpose built, with different versions and workloads, so no framework is reliably fastest.'
    },
    {
        setup: 'Studies measured automated accessibility tools on how often each reported issue was a real failure.',
        question: 'What share of the tools\' reported issues were correct?',
        a: 'Nearly all',
        b: 'About a third',
        c: 'About two thirds',
        e: 'Under a tenth',
        mmr: 300,
        tags: ['Accessibility', 'Tooling'],
        explanation: 'Correctness, the share of reported issues that were real, sat between 66% and 71%. Completeness sat between 14% and 38%, so the tools examined a minority of the success criteria. The exact figures are tool-specific and move as tools improve.'
    },
    {
        setup: 'Evaluations tested accessibility overlay widgets with manual keyboard and screen reader checks.',
        question: 'How wide a range of failures did overlays fix reliably?',
        a: 'Every WCAG failure',
        b: 'Most Level A failures',
        c: 'A narrow class',
        e: 'None of them at all',
        mmr: 300,
        tags: ['Accessibility', 'Tooling'],
        explanation: 'Evaluations found that overlays reliably fix a narrow class of failures, mainly missing alt text and unlabeled form fields. Manual testing still found severe violations, even on pages the overlay reported as fully compliant. So an overlay does not make a site conformant.'
    },
    {
        setup: 'A test of 9,999 free Android apps checked the image buttons that the apps reuse.',
        question: 'What share of those image buttons lacked a label?',
        a: 'About a tenth',
        b: 'About a fifth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Accessibility', 'Mobile Barriers'],
        explanation: 'In the test, 53% of image buttons were missing labels and 40% were undersized. Missing labels and undersized touch targets were the most prevalent barriers overall. The test covered seven barrier types chosen in advance, on Android only.'
    },
    {
        setup: 'A study tested desktop quality of experience metrics on mobile page loads.',
        question: 'Which metric designs failed to estimate mobile experience?',
        a: 'None of the designs',
        b: 'Only old designs',
        c: 'Fast start or finish',
        e: 'Only paid tools',
        mmr: 300,
        tags: ['Load & Field Performance', 'Lab and Field'],
        explanation: 'Metrics that focus on a fast start or a fast finish of the page load failed to estimate the actual mobile experience. Measuring only the area above the fold was also not enough. This is a single study.'
    },
    {
        setup: 'Commercial studies linked longer load times to lower conversion, with effect sizes that varied.',
        question: 'Which factor, besides site and metric, changed the effect size?',
        a: 'Logo design',
        b: 'Server language',
        c: 'Acquisition channel',
        e: 'Office location',
        mmr: 300,
        tags: ['Load & Field Performance', 'Business'],
        explanation: 'In four commercial settings and one controlled retail study, longer load time went with lower conversion and higher abandonment. The size of the effect varied between sites, metrics and acquisition channels, the routes by which visitors arrive. So the effect has to be measured per site.'
    },
    {
        setup: 'A 2026 study split the bytes that typical sites load from other origins by resource type.',
        question: 'Which resource type made up most of those bytes?',
        a: 'Images',
        b: 'Fonts',
        c: 'JavaScript',
        e: 'Stylesheets',
        mmr: 300,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'JavaScript made up 77.9% of the bytes from other origins, and tag managers were on 67.1% of sites. The study measured composition, not the load cost of each origin.'
    },
    {
        setup: 'Two studies removed unused or non-essential JavaScript and measured page load time.',
        question: 'Which page loads did both JavaScript removal studies cover?',
        a: 'Desktop only',
        b: 'Tablets only',
        c: 'Mobile only',
        e: 'Desktop and mobile',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Unused JavaScript'],
        explanation: 'Removing dead code from 30 mobile web apps shortened load time and cut bytes transferred. Blocking non-essential JavaScript on 500 pages over real 3G and 4G networks cut load time by half. Both studies were mobile only.'
    },
    {
        setup: 'Studies measured how parallel Web Workers, which run script on background threads, scale their speedup.',
        question: 'What, besides the task, changed how workers scaled?',
        a: 'Screen and font',
        b: 'Network and server',
        c: 'Processor and browser',
        e: 'Language and locale',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Web Workers'],
        explanation: 'Worker speedups were limited and depended on the task, the hardware and the browser. Scaling differed across processor microarchitectures and across browsers. Two of the three sources are student theses.'
    },
    {
        setup: 'A Chrome study measured the browser cost of third-party ads, and it looked closely at top news sites.',
        question: 'What did that ad study find on top news sites?',
        a: 'Only first-party ads',
        b: 'No ads at all',
        c: 'Unknown third-party ads',
        e: 'Ad-free front pages',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Third-Party Ads'],
        explanation: 'Top news sites included unknown third-party ads. Across the study, third-party ads took more than 15% of the page load workload, and about 88% of that ad cost was JavaScript. The study covered ads only, not analytics or other scripts.'
    },
    {
        setup: 'You cite two studies that measured how much code smells explain observed maintenance problems.',
        question: 'Who ran those two smell maintenance studies?',
        a: 'Two rival labs',
        b: 'A vendor team',
        c: 'One research group',
        e: 'Four unrelated labs',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Smell Impact'],
        explanation: 'One research group ran both studies, and neither was specific to web code. They found the overall role of smells in maintenance relatively minor, with about 30% of problems relating to smelly files. Interactions between smells explained more than single smells did.'
    },
    {
        setup: 'A study of 604 GitHub projects counted the share of commits that fix bugs.',
        question: 'How did the TypeScript bug fix commit share compare?',
        a: 'Far lower than JavaScript',
        b: 'Same as JavaScript',
        c: 'Higher than JavaScript',
        e: 'Zero for TypeScript',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'TypeScript'],
        explanation: 'The bug fix commit ratio was 0.206 for TypeScript against 0.126 for JavaScript. TypeScript projects showed better code quality and understandability, but not lower bug proneness. The study is correlational and did not control project complexity or developer experience.'
    },
    {
        setup: 'A study classified 633 TypeScript bug reports and compared them with JavaScript bug studies.',
        question: 'Which errors did typing seem to reduce?',
        a: 'Build and config errors',
        b: 'API misuse errors',
        c: 'Runtime and type errors',
        e: 'Async handling errors',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'TypeScript Bugs'],
        explanation: 'In 633 bug reports from 16 TypeScript repositories, tooling and configuration faults, API misuse and async error handling dominated. The comparison with JavaScript studies suggests that typing reduced runtime and type errors and moved fragility to build systems. This is one study.'
    },
    {
        setup: 'You cite research on CSS smells, such as duplicated rules and hard-coded values, on framework-built sites.',
        question: 'What kind of sources back that research?',
        a: 'A large meta-analysis',
        b: 'Many controlled trials',
        c: 'Thesis and tool paper',
        e: 'Vendor white papers',
        mmr: 300,
        tags: ['CSS & Layout', 'CSS Smells'],
        explanation: 'The prevalence of CSS smells on framework-built sites rests on one thesis and one detector paper. Both measured prevalence only, with no outcome such as defects or effort.'
    },
    {
        setup: 'An automated responsive layout checker was evaluated on 5 websites.',
        question: 'What share of the faults did that checker detect?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 91 percent',
        e: 'Exactly 100 percent',
        mmr: 300,
        tags: ['CSS & Layout', 'Responsive Regressions'],
        explanation: 'The checker found 91% of the faults inserted on 5 sites. Another approach found 12.5% more changes than manual checks on 15 pages. Both used injected faults, not observed developer changes.'
    },
    {
        setup: 'A cross-browser detector found 121 issues in nine real web applications.',
        question: 'How many of those 121 issues were false positives?',
        a: 'None of them',
        b: 'About 60',
        c: 'About 21',
        e: 'About 110',
        mmr: 300,
        tags: ['CSS & Layout', 'Cross-Browser'],
        explanation: 'The detector found 121 issues in nine real applications, with 21 false positives. Cross-browser incompatibilities were prevalent and ranged from cosmetic differences to failures that blocked functionality.'
    },
    {
        setup: 'Research tools removed still more unused functions from already bundled code in 22 JavaScript applications.',
        question: 'What was the largest extra size cut in one app?',
        a: 'Up to 2 percent',
        b: 'Up to 10 percent',
        c: 'Up to 66 percent',
        e: 'Exactly 100 percent',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Build Tools'],
        explanation: 'Removing unused functions from already bundled code gave a further 26% average size cut, up to 66%, in 22 applications. The tools use dynamic analysis, which can remove code that a rare path needs.'
    },
    {
        setup: 'Some npm client packages met breaking changes from minor and patch updates of their dependencies.',
        question: 'In what share of cases did clients recover by themselves?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Every case',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'Clients recovered by themselves in half of the cases, most often by upgrading or downgrading the provider. About 12% of dependent packages met such a breaking change.'
    },
    {
        setup: 'A benchmark of Angular, React, Vue, Svelte and Blazor compared rendering strategies.',
        question: 'Which techniques did the best rendering strategies rely on?',
        a: 'Larger render loops',
        b: 'Full re-renders always',
        c: 'Compile-time, reactive models',
        e: 'Runtime reflection only',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Render Loops'],
        explanation: 'The best strategies minimized the input to render loops through compile-time optimization and reactive models. Rendering cost scaled with render-loop input, so gaps between frameworks reached orders of magnitude under some conditions.'
    },
    {
        setup: 'Researchers tested 126 interface components with several browser and screen reader pairs, then compared the results with automated tools.',
        question: 'By how much did automated tools under-detect the defects at most?',
        a: 'About 5 percent',
        b: 'About 15 percent',
        c: 'About 58 percent',
        e: 'About 95 percent',
        mmr: 300,
        tags: ['Accessibility', 'Runtime Defects'],
        explanation: 'Testing with real browser and screen reader pairs found defects that automated tools missed, by up to 58.21%. Many of the missed defects appear only at runtime, such as focus management and missing status announcements. The study comes from a low-profile venue.'
    },
    {
        setup: 'A meta-analysis over 38 studies compared automated evaluation, expert inspection and testing with disabled users.',
        question: 'Where did expert inspection fall in that comparison?',
        a: 'Below automated tools',
        b: 'Above user testing',
        c: 'Between the other two',
        e: 'Equal to user testing',
        mmr: 300,
        tags: ['Accessibility', 'User Testing'],
        explanation: 'Automated evaluation covered the fewest problem types, and testing with disabled users found problems that nothing else found. Expert inspection fell between the two. A team that skips user testing misses part of the real problems.'
    },
    {
        setup: 'Five state government homepages passed one automated checker as accessible.',
        question: 'What was the mean count of errors that WAVE, a second checker, found on them?',
        a: 'Exactly zero',
        b: 'About 24',
        c: 'About 2.4',
        e: 'About 240',
        mmr: 300,
        tags: ['Accessibility', 'Tool Scores'],
        explanation: 'The homepages that one checker rated as accessible still carried WAVE errors, 2.4 a page on average. A high rating from one tool does not clear a page. The sample was five pages, so the figure is small and local.'
    },
    {
        setup: 'A report rated 7,403 sites as good, needing improvement or poor, once from Lighthouse lab data and once from field data.',
        question: 'How did the agreement of those ratings compare with chance?',
        a: 'Far above chance',
        b: 'Slightly above chance',
        c: 'At chance level',
        e: 'Far below chance',
        mmr: 300,
        tags: ['Load & Field Performance', 'Lab and Field'],
        explanation: 'The lab and field classifications agreed no more often than chance predicts. The report covers default Lighthouse runs, which throttle the device and the network. It is not peer reviewed and covers Turkish sites.'
    },
    {
        setup: 'Research calls simple completion metrics such as onLoad inaccurate proxies for how fast a page feels.',
        question: 'Which two lines of evidence back that finding?',
        a: 'Two lab benchmark runs',
        b: 'Two field audit reports',
        c: 'Analytic and crowdsourced',
        e: 'Two vendor case studies',
        mmr: 300,
        tags: ['Load & Field Performance', 'Metrics and Perception'],
        explanation: 'Two independent lines of evidence agree. One is analytic. The other is a large crowdsourced perception study, where onLoad and time to first byte matched majority human perception less than 60% of the time.'
    },
    {
        setup: 'In a study, 60 participants rated pages that loaded with an animation and pages that loaded with none.',
        question: 'How did they rate the pages with no animation?',
        a: 'Higher than animated',
        b: 'Same as animated',
        c: 'Lower than animated',
        e: 'Higher on phones only',
        mmr: 300,
        tags: ['Load & Field Performance', 'Loading Feedback'],
        explanation: 'Participants rated the pages with no loading animation lower than the pages with an animation. Other studies found that a blank screen feels like the slowest wait. All of these are small experiments.'
    },
    {
        setup: 'You cite a Chrome measurement of the browser cost of third-party advertising.',
        question: 'Which third-party scripts did that ad study leave out?',
        a: 'Ad network scripts',
        b: 'Ads on news sites',
        c: 'Third-party analytics scripts',
        e: 'Ads on smartphones',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Ad Scripts'],
        explanation: 'The study covers ads only. It measured ad cost on desktops, on smartphones and on top news sites, but not analytics or other third-party scripts. Their cost needs its own measurement.'
    },
    {
        setup: 'A study classified 98 fixed JavaScript performance issues from 16 projects by their root cause.',
        question: 'How many root causes did those 98 issues fall into?',
        a: 'Just one',
        b: 'About three',
        c: 'About eight',
        e: 'About ninety',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Root Causes'],
        explanation: 'The 98 fixed issues fell into eight root causes. A small, recurring set of causes covered the real issues that the study found.'
    },
    {
        setup: 'Researchers compared how video apps and web browsing used the hardware of phones.',
        question: 'What did video apps use that browsing did not?',
        a: 'Larger screens and storage',
        b: 'Faster networks and caches',
        c: 'Coprocessors and many cores',
        e: 'More memory and battery',
        mmr: 300,
        tags: ['Rendering & Runtime Performance', 'Low-End Devices'],
        explanation: 'Video applications used coprocessors and many cores, and page loads did not. That is why browsing was more sensitive to low-end hardware than video was.'
    },
    {
        setup: 'A study of TypeScript applications measured how often each one used the any type, which switches off checking.',
        question: 'Besides code quality, which outcome got worse with more any use?',
        a: 'Bug proneness rate',
        b: 'Production build time',
        c: 'Bug resolution time',
        e: 'Final bundle size',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'TypeScript'],
        explanation: 'More use of the any type went with worse code quality, worse understandability and slower bug resolution. The correlations were small, with rho between 0.17 and 0.26. Use of any did not correlate with bug proneness.'
    },
    {
        setup: 'A teammate cites a causal-inference study of code smells in web applications.',
        question: 'What does that causal smell finding rest on?',
        a: 'Many independent replications',
        b: 'A large meta-analysis',
        c: 'A single design',
        e: 'Vendor telemetry data',
        mmr: 300,
        tags: ['JavaScript & the DOM', 'Smell Impact'],
        explanation: 'Its causal claim is stronger than the usual correlational work on smells. But one study supplies it, so the finding rests on a single design.'
    },
    {
        setup: 'Search-based tools repair CSS presentation failures, such as layouts that break after translation.',
        question: 'Which failures do the published repair rates cover?',
        a: 'Every failure on a page',
        b: 'Failures users reported',
        c: 'Detected failures only',
        e: 'Failures in production',
        mmr: 300,
        tags: ['CSS & Layout', 'CSS Repair'],
        explanation: 'The repair rates count only the failures that the tools first detected. A failure that detection missed is outside the figure. The tools also judged their own repairs, so the rates describe the tools on their own terms.'
    },
    {
        setup: 'A thesis checked sites from 19 frameworks for style rules embedded in the HTML. The frameworks included Google Web Toolkit (GWT) and Adobe Experience Manager (AEM).',
        question: 'Which framework\'s sites embedded style rules most often?',
        a: 'Mojolicious sites',
        b: 'GWT sites',
        c: 'WordPress sites',
        e: 'AEM sites',
        mmr: 300,
        tags: ['CSS & Layout', 'Framework Smells'],
        explanation: 'Embedded style rules ranged from 39.5% of Google Web Toolkit sites to 90.07% of WordPress sites. The thesis collected several hundred sites from each framework.'
    },
    {
        setup: 'Load tests compared server rendering with client rendering on photo galleries as the data grew.',
        question: 'How much did server rendering cut time to interactive on average?',
        a: 'About 6 percent',
        b: 'About 20 percent',
        c: 'About 60 percent',
        e: 'About 95 percent',
        mmr: 300,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'Server rendering cut time to interactive by 62.3% and largest contentful paint by 58.7% on average, across five data sizes. Client rendering did better on first contentful paint for small datasets. The tests used lab tools on purpose-built apps.'
    },
    {
        setup: 'An automated scan of nearly three million web pages from 2021 counted the accessibility errors that it detected on each page.',
        question: 'What share of the pages carried at least 10 detected errors?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 60 percent',
        e: 'Over 99 percent',
        mmr: 300,
        tags: ['Accessibility', 'Fundamentals'],
        explanation: 'In the scan, 63% of pages carried at least 10 detected errors, the average page carried 30, and only 0.5% had none. The scan used one automated tool, and automation detects only part of the real problems, so the true figures are worse.'
    },
    {
        setup: 'A test of 9,999 free Android apps checked the image buttons that the apps reuse. A touch target is the area that a tap must hit.',
        question: 'What share of those image buttons had an undersized touch target?',
        a: 'About a tenth',
        b: 'About a fifth',
        c: 'About two fifths',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Accessibility', 'Mobile Barriers'],
        explanation: 'In the test, 40% of image buttons were undersized and 53% were missing a label. Image buttons were the most barrier-prone reused element. The test covered seven barrier types on Android only.'
    },
    {
        setup: 'HTTP Archive data follows the median weight of desktop pages from 2010 onward.',
        question: 'By how much has median desktop page weight grown since 2010?',
        a: 'About 5 percent',
        b: 'About 50 percent',
        c: 'About 525 percent',
        e: 'About 5,000 percent',
        mmr: 300,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'HTTP Archive data shows that desktop pages grew 525% since 2010, to a median of about 2,900 KB. The figure is secondary, quoted in a single-site case study. A separate two-year measurement found that desktop pages grew faster than their mobile versions.'
    },
    {
        setup: 'You cite a study that ranked large language models against rule-based accessibility checkers.',
        question: 'What limits how long that comparison will hold?',
        a: 'The sites change daily',
        b: 'WCAG changes yearly',
        c: 'The models date quickly',
        e: 'The checkers are retired',
        mmr: 300,
        tags: ['Accessibility', 'AI Evaluation'],
        explanation: 'The study tested one set of models in 2026, and newer models replace them quickly, so the comparison will date. In it, the models classified more WCAG criteria than traditional tools but decided applicability less reliably. It is one study.'
    },
];
exports.default = frontendDeveloperQuestions;
