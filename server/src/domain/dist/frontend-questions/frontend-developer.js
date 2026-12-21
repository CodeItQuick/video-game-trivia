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
        question: 'What happened to most such pages after their scripts ran?',
        a: 'Shrank by half',
        b: 'Stayed the same',
        c: 'Grew about a third',
        e: 'Grew about tenfold',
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
        setup: 'Akamai real-user data from 2016 compared phone generations and connection types for one shopping page.',
        question: 'What cut median mobile load time the most?',
        a: 'Fiber connection',
        b: 'Smaller fonts',
        c: 'Newer phone',
        e: 'Faster DNS',
        mmr: 300,
        tags: ['Load & Field Performance', 'Device Speed'],
        explanation: 'One phone generation upgrade cut median page load time by up to 56%, while a fiber connection was only 18% to 28% faster than cellular. The data is an unreviewed preprint from 2016 and covers one page. It agrees with other studies that the device matters a lot on mobile.'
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
        setup: 'Flow and TypeScript each caught 15% of a sample of public JavaScript bugs that had already shipped.',
        question: 'Why does that share understate what types catch?',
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
];
exports.default = frontendDeveloperQuestions;
