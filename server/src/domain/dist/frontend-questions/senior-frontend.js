"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorFrontendQuestions = [
    {
        setup: 'A teammate blames layout and painting for slow page loads on Android phones.',
        question: 'What took most of the compute time in measured loads?',
        a: 'Page layout',
        b: 'Pixel painting',
        c: 'Script execution',
        e: 'Image decoding',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Compute Breakdown'],
        explanation: 'On Android devices, script execution took 51% to 60% of the compute time of a page load, while layout ' +
            'and painting took only about 4% on the critical path. Pages with the most script, such as news and sports, ' +
            'slowed about six times on slow processors. The study measured load, not interaction after it.'
    },
    {
        setup: 'Your bundler tree shakes, which drops code it can prove unused. The bundle is still 2MB.',
        question: 'How much more did removing unused functions cut in studies?',
        a: 'Almost nothing',
        b: 'Nearly all',
        c: 'About a quarter',
        e: 'About 1 percent',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Build Tools'],
        explanation: 'Removing unused functions from code that was already bundled cut 22 JavaScript applications by a further ' +
            '26% on average, up to 66%, and another tool removed a further 37%. A bundler keeps anything that it cannot ' +
            'prove unreachable. Both studies used dynamic analysis, which can remove code that a rare path still needs.'
    },
    {
        setup: 'A report on 7,403 Turkish sites compared lab LCP from default Lighthouse with real-user field LCP.',
        question: 'How closely did the lab and field values agree?',
        a: 'Almost exactly',
        b: 'Very closely',
        c: 'Only weakly',
        e: 'Inversely',
        mmr: 350,
        tags: ['Load & Field Performance', 'Lab and Field'],
        explanation: 'LCP is the time until the largest content element appears. Lab LCP correlated only weakly with field ' +
            'LCP, and 85.6% of sites rated worse in the lab. Agreement on the good, moderate and poor classes did not ' +
            'exceed chance. The report is not peer reviewed and used throttled default settings, so it is one data ' +
            'point, but it agrees with other work that a lab score is not what users experience.'
    },
    {
        setup: 'Your widget loads a large external stylesheet in the head, which blocks rendering until it arrives.',
        question: 'How much render-blocking CSS did top sites use before render?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About 15 percent',
        e: 'About 1 percent',
        mmr: 350,
        tags: ['CSS & Layout', 'Render-Blocking CSS'],
        explanation: 'An analysis of the top 10,000 sites found about 90% of external CSS loading as render-blocking, and on ' +
            'average only about 15% of it was used before the page rendered. The rest delayed the first paint without ' +
            'adding to it. It is one crawl at one point in time, and it measures use before first render, not over the ' +
            'whole session.'
    },
    {
        setup: 'Your team auto-merges every minor and patch update, trusting semantic versioning to prevent breakage.',
        question: 'What share of npm dependents met breaking non-major updates?',
        a: 'None at all',
        b: 'About half',
        c: 'About 12 percent',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Dependencies'],
        explanation: 'Breaking changes in non-major updates reached about 12% of dependent npm packages and 14% of their ' +
            'releases. Clients recovered on their own in half the cases, most often by moving the provider version up ' +
            'or down. The study counted build breakages only, so silent behavior changes come on top.'
    },
    {
        setup: 'A teammate says a client-rendered single-page app always loads faster than a server-rendered site.',
        question: 'What did load measurements of the two approaches find?',
        a: 'Client always wins',
        b: 'Server always wins',
        c: 'Neither always wins',
        e: 'Both always tie',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'On photo galleries at five data sizes, server rendering cut time to interactive by about 62% and largest ' +
            'paint by about 59%, while client rendering had better first paint and speed index on smaller data. The ' +
            'difference was small on light pages. Neither strategy won on every metric, so the answer depends on the page.'
    },
    {
        setup: 'Your custom dropdown carries many ARIA attributes. A reviewer treats that amount as proof that it is accessible.',
        question: 'What do large studies of deployed pages show about ARIA?',
        a: 'More is better',
        b: 'Rarely misused',
        c: 'Often misused',
        e: 'Always ignored',
        mmr: 350,
        tags: ['Accessibility', 'ARIA'],
        explanation: 'Misused ARIA roles and properties are among the most common accessibility defects. In a scan of millions ' +
            'of pages, about 24% violated the rule on info and relationships, mainly through improper ARIA. Studies of ' +
            'chatbots and components found the same. The amount of ARIA on a page says little about whether it is ' +
            'used correctly.'
    },
    {
        setup: 'A teammate says that adopting TypeScript will catch most of the bugs your JavaScript app ships.',
        question: 'What share of public JavaScript bugs did TypeScript 2.0 detect?',
        a: 'About 85 percent',
        b: 'About half',
        c: 'About 15 percent',
        e: 'About 1 percent',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Type Checking'],
        explanation: 'In one study of a sample of public bugs, Flow 0.30 and TypeScript 2.0 each detected 15%. Those bugs had ' +
            'already survived testing and review, so the figure understates what types catch during private ' +
            'development. It is a real share, and it is far from most. The study did not measure the other benefits ' +
            'of types.'
    },
    {
        setup: 'A teammate plans to rewrite loops with known syntax tricks to speed up a slow app.',
        question: 'What was the top cause of 98 fixed JavaScript performance issues?',
        a: 'Slow loop syntax',
        b: 'Engine bugs',
        c: 'Inefficient API use',
        e: 'Large images',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Performance Fixes'],
        explanation: 'A study of 98 fixed issues in 16 client-side and server-side projects found inefficient use of APIs to be ' +
            'the most common root cause, and most fixes changed only a few lines. Separate tests of popular syntax ' +
            'tricks found that large differences came from workload size and data representation, not from syntax.'
    },
    {
        setup: 'A race detector reports hundreds of event races on your site, and the team plans to fix every one.',
        question: 'How many detected races were harmful across 26 sites?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Small minority',
        e: 'Most of them',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: 'On 26 sites, 19 races were harmful against 621 benign ones, where harmful meant a change to persistent ' +
            'browser or server state. Race tools give many benign warnings. Harmful races still occur on many popular ' +
            'sites, mainly during page load and around AJAX responses, so triage the reports rather than fix all of them.'
    },
    {
        setup: 'Two case studies ran automated tools on Greek public-sector sites, then checked each warning by hand.',
        question: 'What did manual inspection of the potential issues do?',
        a: 'Confirmed every result',
        b: 'Changed nothing',
        c: 'Changed the result',
        e: 'Removed all issues',
        mmr: 350,
        tags: ['Accessibility', 'Manual Review'],
        explanation: 'Automated tools reported many potential issues that needed human judgement, and inspecting them by hand significantly changed the evaluation result. Both case studies were of public-sector sites in Greece.'
    },
    {
        setup: 'A 2007 diary study followed 100 blind screen reader users through their daily web use.',
        question: 'How much of their web time did frustrations cost?',
        a: 'Almost none',
        b: 'About 5 percent',
        c: 'About 30 percent',
        e: 'About 90 percent',
        mmr: 350,
        tags: ['Accessibility', 'User Impact'],
        explanation: 'Blind users reported losing about 30.4% of their web time to accessibility frustrations. Confusing layout, screen reader conflicts, unlabeled forms and missing alt text were the top causes. The figure is self-reported time from 2007, and the users kept trying rather than giving up.'
    },
    {
        setup: 'One automated checker rates your page as accessible and gives it a high score.',
        question: 'What did a second tool find on such pages?',
        a: 'No further issues',
        b: 'Only cosmetic issues',
        c: 'High-severity barriers',
        e: 'Duplicate warnings',
        mmr: 350,
        tags: ['Accessibility', 'Tool Scores'],
        explanation: 'In one study, every homepage that one checker rated accessible still had errors in another tool. In another, the combination of Lighthouse and WAVE found high-severity barriers on pages with high Lighthouse scores. Both samples were small, and a single tool score is not a verdict.'
    },
    {
        setup: 'Your component library passes WAVE and Lighthouse, two static accessibility scanners.',
        question: 'How did one study of 26 real sites find barriers that those scanners missed?',
        a: 'A third static scanner',
        b: 'Stricter scanner settings',
        c: 'Simulated screen reader use',
        e: 'Reading the page source',
        mmr: 350,
        tags: ['Accessibility', 'Interactive Components'],
        explanation: 'One study simulated NVDA screen reader navigation on 26 real sites and found barriers that WAVE and Lighthouse missed. Tests of 126 components found that automated tools under-detected defects by up to 58.21%. Runtime defects such as focus management are the hard case for static scanners.'
    },
    {
        setup: 'A teammate wants to report onLoad time as the measure of how fast users feel the page is.',
        question: 'How often did onLoad match majority human perception?',
        a: 'Nearly always',
        b: 'About 90 percent',
        c: 'Under 60 percent',
        e: 'Every time',
        mmr: 350,
        tags: ['Load & Field Performance', 'Metrics and Perception'],
        explanation: 'In a large crowdsourced study, onLoad and time to first byte matched majority human perception less than 60% of the time. Metrics that track perception better are expensive to compute and mostly confined to the lab. An analytic line of work reached the same view.'
    },
    {
        setup: 'Controlled crowdsourcing studies asked users to rate pages while Lighthouse measured the same pages.',
        question: 'How did Core Web Vitals predict ratings against Speed Index?',
        a: 'Much better',
        b: 'Slightly better',
        c: 'Less well',
        e: 'Exactly equal',
        mmr: 350,
        tags: ['Load & Field Performance', 'Core Web Vitals'],
        explanation: 'In controlled crowdsourcing studies, Core Web Vitals predicted users\' quality of experience less well than page load time and Speed Index did, and Google\'s thresholds did not show in the ratings. Google\'s own work used field engagement, a different outcome. The study predates INP.'
    },
    {
        setup: 'Most of 50 U.S. state government homepages met each Core Web Vitals threshold on its own.',
        question: 'What share passed all metrics on mobile and desktop?',
        a: 'All of them',
        b: 'About 90 percent',
        c: 'About 40 percent',
        e: 'About 98 percent',
        mmr: 350,
        tags: ['Load & Field Performance', 'Pass Rates'],
        explanation: 'Between 74% and 98% of the homepages met each individual threshold, but only 40% passed all the metrics on both mobile and desktop. Pass rates per metric overstate how many sites pass them all. The study covered public-sector homepages only.'
    },
    {
        setup: 'A teammate measured a JavaScript optimization on V8 and wants to ship it as a speedup everywhere.',
        question: 'What share of real optimizations helped on every tested engine?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About 43 percent',
        e: 'About 1 percent',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Engine Differences'],
        explanation: 'A study of 98 fixed performance issues found that only 42.68% of the optimizations improved performance consistently across all tested versions of V8 and SpiderMonkey. A fix measured on one engine often does not transfer. Engines change, so the exact share will move.'
    },
    {
        setup: 'A teammate says that Web Workers, which run script on background threads, will speed up most projects.',
        question: 'What speedup did eight parallel workers give at best?',
        a: 'Eight times faster',
        b: 'Sixteen times faster',
        c: 'About 67 percent',
        e: 'No speedup',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Parallel Workers'],
        explanation: 'In one study, eight workers gave at best 67% more computational power, and sixteen gave only 3% to 9% more. Another found Web Workers slower than OpenMP in every test, and scaling differed across processors and browsers. Two of the three studies are student theses.'
    },
    {
        setup: 'Causal profiling of the Chromium desktop browser looked at a 40% JavaScript speedup.',
        question: 'What page load gain did the profiling report?',
        a: 'About 40 percent',
        b: 'About 80 percent',
        c: 'Over 8.5 percent',
        e: 'Under 0.1 percent',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Causal Profiling'],
        explanation: 'Causal profiling predicted that a 40% speedup of JavaScript improves Chromium desktop page load by more than 8.5% under typical network conditions. JavaScript has a real causal effect on load time, and a smaller one than its own speedup. The figure is a predicted effect, not a field result.'
    },
    {
        setup: 'Your team ranks client-side JavaScript faults by their impact, using its bug reports.',
        question: 'What share of the highest-impact faults involved the DOM?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 80 percent',
        e: 'None at all',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'DOM Faults'],
        explanation: 'Two studies of bug reports, from one group with one method, found DOM-related faults to be 80% of the highest-impact client-side JavaScript faults. The researchers classified impact from the reports themselves. The data predates modern frameworks.'
    },
    {
        setup: 'A teammate wants to switch off the reports from your event race detector for good.',
        question: 'Where did harmful races cluster on popular sites?',
        a: 'Idle background tabs',
        b: 'CSS transitions',
        c: 'Page initialization',
        e: 'Print stylesheets',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: 'On 100 sites, a study found 1085 initialization races. Of 218 checked by hand, 111 caused uncaught exceptions and at least 47 affected functionality. Harmful AJAX races appeared in 12 of 20 pages. Harmful races are a minority, and they still occur, mainly during page load and around AJAX responses.'
    },
    {
        setup: 'A study tracked when JavaScript code smells first appear in the history of each file.',
        question: 'When were most JavaScript smells introduced?',
        a: 'During late refactors',
        b: 'Before each release',
        c: 'At file creation',
        e: 'During code review',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Smell History'],
        explanation: 'A large study found that JavaScript code smells are usually introduced when the file is created and then persist for a long time. The same pattern appears in other languages, which corroborates it across areas. The study shows when smells appear, not what they cost.'
    },
    {
        setup: 'A teammate says CSS that frameworks generate needs no quality checks, because only the source gets edited.',
        question: 'How common were CSS smells on framework-built sites?',
        a: 'Almost absent',
        b: 'Rare',
        c: 'Highly prevalent',
        e: 'Only on old sites',
        mmr: 350,
        tags: ['CSS & Layout', 'CSS Smells'],
        explanation: 'Studies found CSS smells such as duplicated rules and hard-coded values highly prevalent even on sites built with established frameworks, and one found at least one smell on 99.8% of 500 sites. The browser and the next maintainer receive the served CSS, not the source. The work measured prevalence only, not outcomes.'
    },
    {
        setup: 'In real CSS, a property is often set, overridden and then set back, which is called undoing style.',
        question: 'How common was undoing style on 41 well-known sites?',
        a: 'One per thousand rules',
        b: 'One per hundred rules',
        c: 'One per four rules',
        e: 'Every single rule',
        mmr: 350,
        tags: ['CSS & Layout', 'Undoing Style'],
        explanation: 'A study of 41 well-known websites found undoing-style detections at a ratio of 25% of style rules, about 2,060 occurrences per site on average. The figure comes second-hand through a thesis, because the original paper was not found.'
    },
    {
        setup: 'A 2016 survey of 4,715 front-end developers asked about CSS processing tools such as preprocessors.',
        question: 'Which CSS processing tool did most respondents choose?',
        a: 'Less',
        b: 'Stylus',
        c: 'Sass',
        e: 'No tool',
        mmr: 350,
        tags: ['CSS & Layout', 'Preprocessors'],
        explanation: 'In a 2016 survey of 4,715 developers, 86.36% used a CSS processing tool and 63.39% chose Sass, while Less fell from 15.19% to 10.14% in a year. It is one self-selected survey of mostly experienced developers, and it measured adoption, not outcomes.'
    },
    {
        setup: 'An automated tool compares your pages across browsers to find incompatibilities.',
        question: 'What was the main source of error for such detectors?',
        a: 'Static text',
        b: 'Font choice',
        c: 'Dynamic content',
        e: 'Page titles',
        mmr: 350,
        tags: ['CSS & Layout', 'Cross-Browser Testing'],
        explanation: 'One detector reached 83% precision and 93% recall on 21 real JavaScript applications, and a vision language model reached 79% accuracy on 1,052 websites. Both named dynamic content such as timers, asynchronous requests and ads as the hard case. The figures measure tool accuracy, not what reaches production.'
    },
    {
        setup: 'Your team trusts its regression suite to catch any breaking change from a dependency update.',
        question: 'What share of npm breaking changes escaped regression tests?',
        a: 'None at all',
        b: 'Nearly all',
        c: 'About 19 percent',
        e: 'About 90 percent',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'A dataset of 1,519 documented breaking changes from 381 popular npm projects found 19% undetectable by regression testing, while 95.4% appeared in developer documentation. Detection tools catch syntactic breaks well and behavioral ones less well.'
    },
    {
        setup: 'A study gave 64 print-disabled users tasks on 16 websites, then compared their 3,012 problems with WCAG audits.',
        question: 'How did user problems relate to WCAG conformance?',
        a: 'A close link',
        b: 'A perfect match',
        c: 'No significant link',
        e: 'A strong inverse',
        mmr: 350,
        tags: ['Accessibility', 'Guideline Gaps'],
        explanation: 'The problems that users met showed no significant relationship to most WCAG conformance measures, and many problems were not covered by the guidelines at all. A study with 11 blind users on web widgets found similar gaps. Both predate WCAG 2.1 and 2.2.'
    },
    {
        setup: 'A meta-analysis over 38 studies measured how much of the problem space automated evaluation covers on mobile apps.',
        question: 'What share of mobile app problem types did automation cover?',
        a: 'About 60 percent',
        b: 'About 90 percent',
        c: 'Under 20 percent',
        e: 'About 45 percent',
        mmr: 350,
        tags: ['Accessibility', 'Testing'],
        explanation: 'Automated evaluation covered under 20% of accessibility problem types on mobile apps and under 40% on websites. A significant share of real problems was found only by testing with disabled users. Expert inspection sat between the two.'
    },
    {
        setup: 'A survey of 110 mobile developers in 43 countries compared their accessibility testing habits with their experience.',
        question: 'How did testing diversity change with experience?',
        a: 'It shrank',
        b: 'It stayed flat',
        c: 'It grew',
        e: 'It vanished',
        mmr: 350,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'The variety of accessibility testing grew with experience, and developers more familiar with the guidelines reported more accessibility features. The data is self-report, not audited apps, and it shows correlation, not cause.'
    },
    {
        setup: 'Experiments measured how much a given page delay cost different groups of users.',
        question: 'Which groups were the most sensitive to delay?',
        a: 'Desktop users, slow readers',
        b: 'Tablet users, casual browsers',
        c: 'Mobile users, fast navigators',
        e: 'Laptop users, first visitors',
        mmr: 350,
        tags: ['Load & Field Performance', 'Delay Sensitivity'],
        explanation: 'Controlled experiments and one e-commerce platform found the cost of delay moderated by familiarity, site breadth, task and device. Mobile users and fast navigators were the more sensitive groups. One budget for all users hides those differences.'
    },
    {
        setup: 'A 2026 study measured how well page properties predicted load behavior, against a 2011 baseline.',
        question: 'How had those correlations changed since 2011?',
        a: 'Grew stronger',
        b: 'Stayed the same',
        c: 'Grew weaker',
        e: 'Fully reversed',
        mmr: 350,
        tags: ['Load & Field Performance', 'Page Composition'],
        explanation: 'The number of objects on a page remained the strongest predictor of load behavior, ahead of total bytes and origin count, but the correlations had weakened since 2011. The study does not test whether fewer objects speed up a given site.'
    },
    {
        setup: 'A measurement study served third-party assets from first-party infrastructure instead of from the third parties.',
        question: 'What speedup did first-party serving give at most?',
        a: 'About 2 percent',
        b: 'About 90 percent',
        c: 'Up to 25 percent',
        e: 'About 300 percent',
        mmr: 350,
        tags: ['Load & Field Performance', 'Third Parties'],
        explanation: 'Serving third-party assets from first-party infrastructure gave speedups of up to 25%. Third parties inflated page load time by as much as 50% in the extreme case, and ads alone took more than 15% of the loading workload. The extreme figures are not typical.'
    },
    {
        setup: 'Your team compiles C code to WebAssembly with LLVM optimizations, the compiler passes that speed up native code.',
        question: 'What did studies find about LLVM optimizations for WebAssembly?',
        a: 'Always helped greatly',
        b: 'Doubled the speed',
        c: 'Often no help',
        e: 'Removed all overhead',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'WebAssembly'],
        explanation: 'Two studies that share an author found mixed results across settings, and LLVM optimizations often did not help WebAssembly. A third found the differences changing between micro-benchmarks and real applications. Performance relative to JavaScript was not uniform.'
    },
    {
        setup: 'Studies searched popular code such as jQuery, the Google Maps SDK and Gmail for memory leaks.',
        question: 'What did those leak searches find in popular code?',
        a: 'No leaks at all',
        b: 'Leaks in tests only',
        c: 'Many real leaks',
        e: 'Leaks in demos only',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'One study found and fixed more than 50 leaks in Airbnb, AngularJS, Google Analytics, the Google Maps SDK and jQuery, and another found 89 leaks across Gmail, Docs and other Google apps. Garbage collection did not prevent them. Single-page apps stay open for hours or days, so leaks add up.'
    },
    {
        setup: 'A Gmail effort, helped by a leak-finding tool, fixed memory bloat across the app.',
        question: 'How much did the effort cut memory bloat at the median?',
        a: 'About 5 percent',
        b: 'About 95 percent',
        c: 'About 50 percent',
        e: 'About 1 percent',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'The Gmail effort cut memory bloat by about 50% at the median and by 75% at the 99th percentile. Another tool study cut heap growth by 94% on average. Both are tool papers measured on their own fixes.'
    },
    {
        setup: 'Two studies ranked JavaScript code smells by how often each one appeared in real files.',
        question: 'Which smell was the most prevalent?',
        a: 'Long parameter lists',
        b: 'Nested callbacks',
        c: 'Variable re-assignment',
        e: 'Chained methods',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Code Smells'],
        explanation: 'Variable re-assignment was the most prevalent smell, and it also carried one of the highest fault hazard rates, with assignment inside conditions. The second study was a large replication of the first. A tool defined the smells, so the ranking applies to that definition.'
    },
    {
        setup: 'Your TypeScript code uses the any type, which switches off checking, and a lead links it to bug counts.',
        question: 'How did any usage correlate with bug proneness?',
        a: 'Strong correlation',
        b: 'Moderate correlation',
        c: 'No correlation',
        e: 'Perfect correlation',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Any Type'],
        explanation: 'One study found that more any usage correlated with worse code quality, understandability and bug resolution time, with small Spearman values from 0.17 to 0.26. It found no correlation with bug proneness.'
    },
    {
        setup: 'A measurement counted JavaScript errors in sites\' own resources on popular and less popular sites.',
        question: 'Where were production JavaScript errors more common?',
        a: 'Top sites',
        b: 'Neither group',
        c: 'Less popular sites',
        e: 'Top ten only',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Production Errors'],
        explanation: 'Errors in a site\'s own resources appeared on as many as 16% of the top 1,000 sites, and on more of the less popular sites. Another study found production errors falling into a small number of categories. Both are older measurements.'
    },
    {
        setup: 'User studies showed people original pages and the same pages after search-based CSS repair.',
        question: 'Which pages did users rate better?',
        a: 'The originals',
        b: 'Neither one',
        c: 'Repaired pages',
        e: 'Both equally',
        mmr: 350,
        tags: ['CSS & Layout', 'Automated Repair'],
        explanation: 'User studies in three of the four evaluations preferred the repaired versions, and the repair resolved 94% to 98% of detected failures. The tools judged repair success with their own checks, and only detected failures were covered.'
    },
    {
        setup: 'A study of 40 novices compared browser developer tools with Stylette, a tool built for styling tasks.',
        question: 'How fast were the Stylette users by comparison?',
        a: 'About 35 percent slower',
        b: 'About twice as slow',
        c: 'About 35 percent faster',
        e: 'About equally fast',
        mmr: 350,
        tags: ['CSS & Layout', 'Learning CSS'],
        explanation: 'Of the Stylette users, 16 of 20 finished all changes against 7 of 20 with developer tools, and they were 35% faster. Properties such as border-radius and padding did not reveal their visual effect. The participants were novice end users, not professional developers.'
    },
    {
        setup: 'Researchers classified 469 layout failure reports, both by hand and with automated visual classification.',
        question: 'Which classification method was less subjective?',
        a: 'Manual review',
        b: 'Neither method',
        c: 'Automated visual',
        e: 'Both equally',
        mmr: 350,
        tags: ['CSS & Layout', 'Layout Testing'],
        explanation: 'Automated visual classification of the 469 reports over 45 pages was less subjective than the manual process. Many reported failures were not visible to a human, so DOM-based reports need visual confirmation. The tool study came from the same group as other layout failure work.'
    },
    {
        setup: 'Some trivial npm packages are always used together, so a study grouped each such set into one package.',
        question: 'How much did grouping cut the ecosystem dependency count?',
        a: 'About 1 percent',
        b: 'About 60 percent',
        c: 'About 13 percent',
        e: 'About 90 percent',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Dependencies'],
        explanation: 'Grouping trivial packages that are always used together was found to cut the ecosystem dependency count by about 13%. Between 11.5% and 18.4% of trivial npm packages had more than 20 dependencies. A small package can bring a large tree.'
    },
    {
        setup: 'A crawl of the Tranco top 100,000 domains tracked how fast sites updated their client-side dependencies.',
        question: 'What share of the domains updated within 16 weeks?',
        a: 'About 60 to 80 percent',
        b: 'About 40 to 50 percent',
        c: 'About 5 to 20 percent',
        e: 'Over 95 percent',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'Only 5% to 20% of the top 100,000 domains updated their dependencies within 16 weeks. Another study measured an average window of 531.2 days after a patch release, and a third measured the lag in years over 133,000 websites. The security effect belongs to another topic.'
    },
    {
        setup: 'Studies compared server-rendered and client-rendered builds of the same site for search indexing.',
        question: 'What did those indexing studies actually measure?',
        a: 'Search ranking positions',
        b: 'Organic traffic numbers',
        c: 'Audits and simulated crawlers',
        e: 'Revenue per visit',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'One study measured a higher search audit score for server rendering, and another simulated Googlebot and Yandexbot with cURL against matching React and Next.js builds. Neither measured real search rankings, so the evidence supports easier indexing, not a higher rank.'
    },
    {
        setup: 'Four independent studies compared automated accessibility tools on coverage and correctness.',
        question: 'In how many of them was one tool best on every axis?',
        a: 'All four',
        b: 'Three of them',
        c: 'None of them',
        e: 'Two of them',
        mmr: 350,
        tags: ['Accessibility', 'Tooling'],
        explanation: 'No single tool was best on every axis in any of the four comparisons. Different tools returned materially different results for the same page. A combination of tools reached higher coverage than any one of them.'
    },
    {
        setup: 'A correlational study of 2.9 million pages grouped the technologies each page used into categories.',
        question: 'Within one category, how did individual technologies relate to scores?',
        a: 'All helped equally',
        b: 'All hurt equally',
        c: 'Some helped, some hurt',
        e: 'None made a difference',
        mmr: 350,
        tags: ['Accessibility', 'Technology Choice'],
        explanation: 'Within every category, some technologies went with better scores and some with worse. Frameworks and template systems went with better scores overall, and plugged-in components with worse. The study shows association, not cause.'
    },
    {
        setup: 'Researchers mapped 3,012 problems that 64 print-disabled users met to WCAG 1.0 and 2.0.',
        question: 'How many of those user problems did the guidelines cover?',
        a: 'Every one of them',
        b: 'Nearly all of them',
        c: 'Only part of them',
        e: 'None of them',
        mmr: 350,
        tags: ['Accessibility', 'Guideline Gaps'],
        explanation: 'Many problems that users met were not covered by the guidelines at all. The user problems also showed no significant relationship to most conformance measures. The study predates WCAG 2.1 and 2.2.'
    },
    {
        setup: 'Your mobile experience metric scores only the area above the fold, the part visible before scrolling.',
        question: 'What did one study find about such metrics on mobile?',
        a: 'They worked well',
        b: 'They beat desktop',
        c: 'They fell short',
        e: 'They were ideal',
        mmr: 350,
        tags: ['Load & Field Performance', 'Mobile'],
        explanation: 'One study found that a measure of only the above-the-fold area was not enough on mobile. Metrics built for desktop, which focus on a fast start or a fast finish of the load, also failed to estimate mobile experience. It is a single study.'
    },
    {
        setup: 'A teammate cites a page speed finding from online experiments at large web properties.',
        question: 'How did the authors describe that finding?',
        a: 'A proven law',
        b: 'A legal standard',
        c: 'A rule of thumb',
        e: 'A browser default',
        mmr: 350,
        tags: ['Load & Field Performance', 'Page Regions'],
        explanation: 'The authors generalized the finding from thousands of controlled experiments as a rule of thumb. They state that such rules are not provably correct and that known exceptions exist. Speed still did not matter uniformly across a page.'
    },
    {
        setup: 'Akamai real-user data from 2016 compared connection types for one shopping page on mobile.',
        question: 'How much faster than cellular was a fiber connection?',
        a: 'About ten times',
        b: 'About double',
        c: 'About a quarter',
        e: 'About five times',
        mmr: 350,
        tags: ['Load & Field Performance', 'Device Speed'],
        explanation: 'Fiber was only 18% to 28% faster than cellular, while one phone generation upgrade cut median load time by up to 56%. Device processing power mattered more than the connection. The data is a 2016 preprint for one URL.'
    },
    {
        setup: 'A study measured how JIT optimization, which recompiles hot code while it runs, changes JavaScript and WebAssembly speed.',
        question: 'Which browser did that JIT measurement cover?',
        a: 'Firefox and Safari',
        b: 'Every major browser',
        c: 'Chrome alone',
        e: 'Safari alone',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'JIT'],
        explanation: 'The JIT measurement ran in Chrome. JIT optimization had a large effect on JavaScript speed and no substantial effect on WebAssembly speed. One research group ran both studies, so other engines can behave differently.'
    },
    {
        setup: 'A survey of 174 web developers and a study of 12 applications looked at parallel hardware use.',
        question: 'What did they find about the DOM?',
        a: 'A fully parallel design',
        b: 'Parallel on mobile only',
        c: 'No concurrent implementation',
        e: 'Parallel in Chrome only',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Multi-Core'],
        explanation: 'The DOM has no concurrent implementation, and current web applications make little use of hardware parallelism. A separate study found that mobile browsers use no more than two cores during page load. Page load time changed only a little when cores fell from four to one.'
    },
    {
        setup: 'Researchers ran web browsing and video apps on low-end phones with fewer cores and slower clocks.',
        question: 'Which workload suffered more on the low-end hardware?',
        a: 'Video playback',
        b: 'Both equally',
        c: 'Web browsing',
        e: 'Neither one',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Device Hardware'],
        explanation: 'Web browsing was more sensitive to low-end hardware than video, because video uses coprocessors and many cores and browsing does not. CPU clock frequency was the device factor that mattered most for page load. Load time also doubled when memory fell to 512MB.'
    },
    {
        setup: 'A causal study of web applications estimated which outcomes code smells contribute to.',
        question: 'Which outcomes did the smells contribute to?',
        a: 'Load time and memory use',
        b: 'Turnover and hiring cost',
        c: 'Bugs and release time',
        e: 'Test count and coverage',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Smell Impact'],
        explanation: 'Code smells contributed causally to issues, bugs and time to release in web applications. The contribution was between 10% and 20%, real and statistically detectable but not dominant. The causal claim rests on a single study design.'
    },
    {
        setup: 'A study of 604 GitHub projects compared how long bug fixes took in TypeScript and JavaScript projects.',
        question: 'How did TypeScript bug fix time compare?',
        a: 'Twice as fast',
        b: 'Ten times faster',
        c: 'About the same',
        e: 'Three times faster',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'TypeScript'],
        explanation: 'TypeScript fixes took 33.04 days against 31.86 for JavaScript, so they were not faster. TypeScript code showed better quality and understandability, but not lower bug proneness. The study is correlational and did not control project complexity or developer experience.'
    },
    {
        setup: 'Researchers checked 218 page initialization races by hand on popular sites.',
        question: 'How many of them caused uncaught exceptions?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'About half',
        e: 'All of them',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: '111 of the 218 races checked by hand caused uncaught exceptions, and at least 47 affected functionality. Harmful races still occur on many widely used sites, mostly during initialization and around AJAX responses. One research group ran these studies.'
    },
    {
        setup: 'Studies measured presentation-preserving CSS refactoring, which keeps every page looking the same.',
        question: 'Which outcome did those refactoring studies leave unmeasured?',
        a: 'File size before',
        b: 'File size after',
        c: 'Maintainability or load',
        e: 'Number of files',
        mmr: 350,
        tags: ['CSS & Layout', 'Refactoring'],
        explanation: 'The studies measured file size only, with an average cut of about 8% and a maximum near 18%. They did not measure maintainability or load time. One of the figures is reported second-hand.'
    },
    {
        setup: 'A crawl of top sites measured how much of their render-blocking CSS was used before the page rendered.',
        question: 'What does that crawl leave unknown about the unused CSS?',
        a: 'Its download size',
        b: 'Its blocking effect',
        c: 'Its use after render',
        e: 'Its file count',
        mmr: 350,
        tags: ['CSS & Layout', 'Render-Blocking CSS'],
        explanation: 'The crawl measured CSS use until the first render, not use over the whole session. So CSS unused at render time can still be needed later. About 90% of external CSS on those pages loaded as render-blocking.'
    },
    {
        setup: 'Four evaluations reported repair rates for search-based CSS repair tools.',
        question: 'What decided in those evaluations that a repair had worked?',
        a: 'A WCAG audit',
        b: 'A browser vendor',
        c: 'The tool\'s own check',
        e: 'A field survey',
        mmr: 350,
        tags: ['CSS & Layout', 'Automated Repair'],
        explanation: 'Repair resolved 94% to 98% of detected failures across four evaluations, and users preferred the repaired pages. The tools themselves judged repair success, and only detected failures were counted. Failures that a tool does not detect stay outside these figures.'
    },
    {
        setup: 'A benchmark ran Angular, React, Vue, Svelte and Blazor on the same rendering tasks.',
        question: 'What did each framework\'s rendering cost scale with?',
        a: 'Component file count',
        b: 'Compiled bundle size',
        c: 'Render-loop input size',
        e: 'Number of app routes',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Render Loops'],
        explanation: 'Rendering cost scaled with the input size of the render loops, so the gaps between frameworks grew with that input. The extreme gaps occurred only under certain conditions, not in typical use. The best strategies kept render-loop input small.'
    },
    {
        setup: 'A 2017 crawl of jQuery sites checked whether each page loaded the library more than once.',
        question: 'What share of jQuery sites loaded the same version more than once?',
        a: 'About 40 percent',
        b: 'About 90 percent',
        c: 'About 4 percent',
        e: 'About 70 percent',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Duplicate Libraries'],
        explanation: '4.2% of the jQuery sites loaded the same version more than once, and 10.9% loaded several different versions in one page. Transitive inclusion through ads and third-party code was a main cause. It is one crawl from 2017.'
    },
    {
        setup: 'Tools that detect breaking changes in npm dependencies were tested on syntactic and behavioral breaks.',
        question: 'Which breaks did those tools cover poorly?',
        a: 'Renamed exports',
        b: 'Removed functions',
        c: 'Behavioral changes',
        e: 'Changed signatures',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'Detection reached high accuracy on syntactic breaks, such as renamed or removed functions, and limited coverage on behavioral ones. In a dataset of popular npm projects, 19% of breaking changes escaped regression testing. Most of them appeared in developer documentation.'
    },
    {
        setup: 'Accessibility scans in the literature skew toward education and government sites. Those sectors are under a legal obligation.',
        question: 'How do those scanned sites likely compare with the average site?',
        a: 'Probably worse',
        b: 'Probably identical',
        c: 'Probably better',
        e: 'Probably unrelated',
        mmr: 350,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'Most sites scanned in the literature fail WCAG Level A, so failing AA is the normal case. The scans skew toward education and government, the sectors under legal obligation. Those sites are probably better than average, so the wider web is likely worse.'
    },
    {
        setup: 'Large studies counted accessibility issues in Android apps with automated checking tools.',
        question: 'Why are those issue counts best read as lower bounds?',
        a: 'Apps were outdated',
        b: 'Counts were rounded',
        c: 'Tools miss issues',
        e: 'Users fixed issues',
        mmr: 350,
        tags: ['Accessibility', 'Mobile Apps'],
        explanation: 'Three independent automated studies found accessibility issues in nearly all Android apps, with 43 issues per affected app in one of them. Automated tools detect only part of the real barriers, so the true counts are higher. The studies cover Android only.'
    },
    {
        setup: 'Interviews and a survey of 365 practitioners asked about the shape of their accessibility work.',
        question: 'What kind of fixes did teams usually make?',
        a: 'Full redesigns',
        b: 'Long-term programs',
        c: 'Short-term fixes',
        e: 'Automated repairs',
        mmr: 350,
        tags: ['Accessibility', 'Process'],
        explanation: 'Practitioners reported that accessibility is usually addressed late and in a simple, short-term way. Priorities, timelines and budget strongly decided whether the work succeeded. The evidence is practitioner self-report, not observed project outcomes.'
    },
    {
        setup: 'An experiment with 196 students tested seven page delay levels on familiar and unfamiliar sites.',
        question: 'How much of the variation in user responses did delay explain?',
        a: 'Most, on every site',
        b: 'Little, except unfamiliar',
        c: 'Little, except familiar',
        e: 'All, on every site',
        mmr: 350,
        tags: ['Load & Field Performance', 'Delay Sensitivity'],
        explanation: 'Delay explained little of the variation in performance, intentions and attitudes, except on the familiar site. The decline also flattened, beyond about four seconds for intentions and eight for attitudes. This is one experiment with 196 students.'
    },
    {
        setup: 'A large study of JavaScript-heavy pages also tested minification, which strips spaces and long names from code.',
        question: 'How much did minification help many of those sites?',
        a: 'A great deal',
        b: 'Not at all',
        c: 'Only a little',
        e: 'It hurt them',
        mmr: 350,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'The study found that minification still gives limited benefit for many sites. It also found that 77.2% of JavaScript-heavy pages grew after their scripts ran, by a median of 31.9%. It did not measure what users perceive.'
    },
    {
        setup: 'A study measured network latency variation across many real clients over six years.',
        question: 'How did the worst clients\' variation compare with the best?',
        a: 'About the same',
        b: 'About twice',
        c: 'About ten times',
        e: 'About a hundred times',
        mmr: 350,
        tags: ['Load & Field Performance', 'Network Variation'],
        explanation: 'The worst clients saw ten times the latency variation of the best, and two thirds of samples varied by more than 100 ms. Load-induced queueing explained a large part. The study measured network latency, not page load directly.'
    },
    {
        format: 'standard',
        setup: 'Third-party ads take a large share of the work that Chrome does to load your page. Your team wants to reduce this work and keep the ads. The ad network offers four changes, and you can pick one.',
        question: 'Which change do you expect to reduce Chrome\'s work the most?',
        a: 'Half as much image data in the ads',
        b: 'Half as many network requests for the ads',
        c: 'Half as much JavaScript in the ads',
        e: 'Half as much response time from the ad servers',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Third-Party Ads'],
        explanation: 'A measurement study in Chrome found that third-party ads took more than 15 percent of the browser\'s work during a page load. About 88 percent of that ad cost was JavaScript. Half of 88 percent is 44 percent, and all other parts of the ads together are about 12 percent. So half as much JavaScript saves more work than any other change on the list. Smaller images are the usual first choice, but they can change only a part of the 12 percent. The study did not test these changes, so the comparison is a conclusion from its numbers. It is one study, it covered ads only, and the ad cost was 7 percent lower on smartphones. Profile your own page, and look at the scripts of the ads first.',
        intent: {
            learningObjective: 'Choose the change to third-party ads that removes the most browser work.',
            assessmentType: 'practical-application',
            intendedAudience: 'a senior frontend developer',
            requiredKnowledge: ['a browser downloads files, shows images and runs scripts'],
            essentialContext: ['the ads are third-party ads', 'the goal is less work for the browser during the page load', 'each change halves one part of the ads'],
            misconceptionTested: 'the images of an ad cause most of its cost in the browser',
            evidenceClaimIds: ['frontend-102'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The images of an ad cause most of its cost in the browser.',
                    whyPlausible: 'Images are often the largest files of an ad.',
                    whyIncorrect: 'JavaScript is about 88 percent of the ad cost, so the images are only a part of the other 12 percent.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The number of requests decides the work of the browser.',
                    whyPlausible: 'Ads do add many requests, and each one has a cost.',
                    whyIncorrect: 'The requests are only a part of the 12 percent of the ad cost that is not JavaScript.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A slow ad server makes the browser work more.',
                    whyPlausible: 'A slow ad server does make an ad appear later.',
                    whyIncorrect: 'The browser waits for the server and does little work in that time. Most of the ad work is JavaScript.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'A study loaded pages on phones at several CPU clock speeds and split load time into compute and network.',
        question: 'Which part grew faster as the CPU slowed?',
        a: 'Network time',
        b: 'Neither part',
        c: 'Compute time',
        e: 'Both equally',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Device Bottlenecks'],
        explanation: 'Compute time grew faster than network time on slow CPUs. On mobile devices, computation on the device is the main bottleneck of page load, and on desktop the network is. Three groups found this between 2016 and 2018.'
    },
    {
        setup: 'A study split the compute time of mobile page loads on Android phones by task, at several CPU clock speeds.',
        question: 'What did that compute breakdown study leave unmeasured?',
        a: 'Script execution',
        b: 'Layout and painting',
        c: 'Interaction after load',
        e: 'Slow clock speeds',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Compute Breakdown'],
        explanation: 'The study measured page loads only. Script execution took 51% to 60% of compute time, and layout and painting took about 4%. It did not measure interaction after the page loaded.'
    },
    {
        setup: 'A dynamic analysis of hundreds of JavaScript programs sorted each implicit type coercion by risk.',
        question: 'Which coercions did it judge potentially harmful?',
        a: 'Most of them',
        b: 'About half',
        c: 'A rare minority',
        e: 'Every == check',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Type Coercion'],
        explanation: '98.85% of coercions were likely harmless, and a small set of rare coercions was potentially harmful. The researchers made the harmless judgment themselves. Coercion was common, in 80.42% of function executions.'
    },
    {
        setup: 'A 2016 study interviewed 152 developers about JavaScript features that were new at the time.',
        question: 'What did the developers show about those new features?',
        a: 'Full mastery',
        b: 'Fast adoption',
        c: 'Widespread confusion',
        e: 'Total indifference',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Language Features'],
        explanation: 'The study found widespread confusion about newly introduced JavaScript features. Developers kept using deprecated features and rarely used the object-oriented ones. The data is from 2016, before most modern syntax was common.'
    },
    {
        setup: 'A measurement study recorded every eval call, which runs a string as code, on more than 10,000 sites.',
        question: 'About how many eval calls did it record?',
        a: 'About 550',
        b: 'About 5,500',
        c: 'About 550,000',
        e: 'About 55 million',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Dynamic Code'],
        explanation: 'One study recorded 550,358 eval calls on more than 10,000 sites, and another found that over 44.4% of 6,805 sites called eval. Both are older measurements.'
    },
    {
        setup: 'A study checked 500 websites for CSS smells such as duplicated rules.',
        question: 'What share of them had at least one CSS smell?',
        a: 'About a tenth',
        b: 'About a third',
        c: 'Nearly all',
        e: 'About half',
        mmr: 350,
        tags: ['CSS & Layout', 'Framework Smells'],
        explanation: '99.8% of 500 websites carried at least one CSS smell. Across 19 frameworks, hard-coded values appeared on nearly every site, while embedded rules varied widely.'
    },
    {
        setup: 'Researchers counted the distinct responsive layout failures on a set of 26 production pages.',
        question: 'How many distinct failures did they count in total?',
        a: 'About 3',
        b: 'About 300',
        c: 'About 33',
        e: 'About 3,000',
        mmr: 350,
        tags: ['CSS & Layout', 'Responsive Design'],
        explanation: 'The 26 pages held 33 distinct failures, on 16 of the pages. Manual spot checks at popular widths missed 19% to 34% of them. The sample of pages was small.'
    },
    {
        setup: 'An automated responsive layout comparison was evaluated against older automated tools.',
        question: 'How did it do against those older tools?',
        a: 'Found far fewer',
        b: 'Found the same',
        c: 'Found a fifth more',
        e: 'Found ten times more',
        mmr: 350,
        tags: ['CSS & Layout', 'Responsive Regressions'],
        explanation: 'The automated comparison found 18.75% more injected changes than automated baselines and 12.5% more than manual checks, on 15 real pages. The faults were injected, not observed developer changes.'
    },
    {
        setup: 'jQuery-Migrate, a helper that eases jQuery upgrades, was tracked on websites for four years.',
        question: 'What share of its usage was version 1.4.1?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'jQuery-Migrate 1.4.1 accounted for 50.0% of its usage, and jQuery 1.12.4 stayed dominant at 28.5% of websites. Developer communities named compatibility concerns as a major reason to stay on old versions. The study covered one library and was observational.'
    },
    {
        setup: 'An npm study measured dependency bloat, meaning dependencies that are never used. Later studies checked Maven and PyPI.',
        question: 'Where did a similar share of bloat replicate?',
        a: 'In Maven only',
        b: 'In PyPI only',
        c: 'In both of them',
        e: 'In neither one',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Bloated Dependencies'],
        explanation: 'About half of 50,488 dependencies of 91 CommonJS packages were bloated, mostly indirect ones. The same shape replicated in Maven, with 57% of transitive dependencies bloated, and in PyPI, with more than 50%. The npm study covered server-side packages, not client bundles.'
    },
    {
        setup: 'One study benchmarked Angular, React and Vue on table manipulation.',
        question: 'Which framework ranked first on that table task?',
        a: 'React',
        b: 'Vue',
        c: 'Angular',
        e: 'All tied',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Benchmark Method'],
        explanation: 'That study ranked Angular first and React last on table manipulation. Prior work found React slightly faster than Vue, and energy studies disagreed too. The rankings move with versions and workloads, so no framework is reliably fastest.'
    },
    {
        setup: 'A WCAG study recruited 64 print-disabled users: blind, partially sighted and dyslexic people.',
        question: 'Which group made up half of those 64 users?',
        a: 'Dyslexic users',
        b: 'Low vision users',
        c: 'Blind users',
        e: 'Older users',
        mmr: 350,
        tags: ['Accessibility', 'Guideline Gaps'],
        explanation: 'The 64 users were 32 blind, 19 partially sighted and 13 dyslexic people, and they met 3,012 problems on 16 websites. This study and a later widget study both predate WCAG 2.1 and 2.2.'
    },
    {
        setup: 'A teammate cites research that most real-world sites in the literature fail WCAG.',
        question: 'What evidence backs that finding on scanned sites?',
        a: 'One large user survey',
        b: 'Two controlled field trials',
        c: 'A review and one scan',
        e: 'A single vendor report',
        mmr: 350,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'A systematic review and one large scan support the finding. Both skew toward education and government sites, which have a legal obligation, so the average site is probably worse.'
    },
    {
        setup: 'A large study compared the accessibility issues of over 1,000 Android apps with their store ratings and reviews.',
        question: 'Which feedback channel did that study leave unexamined?',
        a: 'Star ratings',
        b: 'Written reviews',
        c: 'Complaint channels',
        e: 'App popularity',
        mmr: 350,
        tags: ['Accessibility', 'Feedback Signals'],
        explanation: 'The study mined over 1,000 Android apps and analyzed their ratings, reviews and popularity. It covers Android app stores only. It does not cover web analytics or complaint channels, so those signals need their own check.'
    },
    {
        setup: 'HTTP Archive tracks the weight of desktop pages over time.',
        question: 'What median desktop page weight does that data show?',
        a: 'About 29 KB',
        b: 'About 290 KB',
        c: 'About 2,900 KB',
        e: 'About 29,000 KB',
        mmr: 350,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'HTTP Archive data puts the median desktop page at about 2,900 KB, after 525% growth since 2010. The figure is secondary, quoted in a single-site case study.'
    },
    {
        setup: 'An online retailer found that shoppers were most sensitive to slowdown at one stage of the session.',
        question: 'What kind of evidence backs that session stage finding?',
        a: 'Experimental, many retailers',
        b: 'Experimental, one lab',
        c: 'Observational, one retailer',
        e: 'Survey, many shoppers',
        mmr: 350,
        tags: ['Load & Field Performance', 'Session Stage'],
        explanation: 'The finding comes from observational data at one online retailer. Sensitivity to slowdown varied across the session and peaked at one stage. No controlled experiment and no second retailer confirmed it.'
    },
    {
        setup: 'Chrome field data showed Core Web Vitals pass rates that differ widely by e-commerce platform.',
        question: 'What does that platform dataset fail to separate from the platform?',
        a: 'Desktop and mobile data',
        b: 'Field and lab data',
        c: 'Host and owner choices',
        e: 'Traffic and revenue',
        mmr: 350,
        tags: ['Load & Field Performance', 'Platforms'],
        explanation: 'The dataset links each site to a platform and reads its field Core Web Vitals. It does not separate the platform from hosting or from the choices of site owners, so the gap is a correlation. The data is a Zenodo deposit, not peer reviewed, and it detects the platform from the home page only.'
    },
    {
        setup: 'A study measured in-browser inference on 50 PCs and 20 mobile devices, and found that the interface slowed.',
        question: 'Which kind of heavy computation did that browser study cover?',
        a: 'Every kind of workload',
        b: 'Video decoding only',
        c: 'Deep learning only',
        e: 'Physics games only',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Heavy Computation'],
        explanation: 'The study measured nine deep learning models in the browser. Inference ran far slower than native and slowed interface rendering. It covers deep learning inference only, so other heavy work needs its own measurement.'
    },
    {
        setup: 'Several studies compared what limits page loads on phones and on desktops.',
        question: 'How many independent groups produced that phone and desktop bottleneck evidence?',
        a: 'One group',
        b: 'Two groups',
        c: 'Three groups',
        e: 'Ten groups',
        mmr: 350,
        tags: ['Rendering & Runtime Performance', 'Bottlenecks'],
        explanation: 'Three independent groups found that device computation limits mobile loads, while the network limits desktop loads. The studies date from 2016 to 2018, so newer phones and networks need a fresh measurement.'
    },
    {
        setup: 'Two experiments measured how often programmers misread small, legal JavaScript patterns.',
        question: 'How large were the confusion effects in those experiments?',
        a: 'Too small to detect',
        b: 'Small but steady',
        c: 'Medium to large',
        e: 'Large but random',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Confusing Code'],
        explanation: 'The two experiments found medium or high effect sizes for the patterns that confuse programmers. Mining showed that such patterns appear in most popular projects. Short code is not always clear code.'
    },
    {
        setup: 'You cite two measurements of JavaScript errors on production websites.',
        question: 'How current are those production error measurements?',
        a: 'Both are recent',
        b: 'One is live',
        c: 'Both are older',
        e: 'Updated yearly',
        mmr: 350,
        tags: ['JavaScript & the DOM', 'Production Errors'],
        explanation: 'Both measurements are older. One found errors in their own resources on up to 16% of the top 1,000 sites, and the other sorted production errors into a few categories. Current sites need a fresh measurement.'
    },
    {
        setup: 'You cite the studies that measured duplicated declarations in real CSS code bases.',
        question: 'How independent are those CSS duplication studies?',
        a: 'Rival vendor teams',
        b: 'Many unrelated labs',
        c: 'One research group',
        e: 'A standards body',
        mmr: 350,
        tags: ['CSS & Layout', 'Duplication'],
        explanation: 'The duplication studies come from one research group, so the finding has no independent replication. Their figures agree with each other, which is consistency inside one group.'
    },
    {
        setup: 'Two studies compared client rendering and server rendering on load metrics.',
        question: 'What kind of measurement did those rendering comparisons use?',
        a: 'Field data, live sites',
        b: 'User surveys, live sites',
        c: 'Lab tools, purpose-built apps',
        e: 'Crash logs, production apps',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Rendering Evidence'],
        explanation: 'Both studies used lab tools on apps built for the test, not field data from real users. One found server rendering faster as data grew, and the other found no significant gap on light pages. Field results on your own site can differ.'
    },
    {
        setup: 'A four-year study tracked which major versions of jQuery websites kept running.',
        question: 'What limits how far that version study reaches?',
        a: 'One website, experimental',
        b: 'Many libraries, simulated',
        c: 'One library, observational',
        e: 'Many websites, surveyed',
        mmr: 350,
        tags: ['Frameworks & Tooling', 'Library Versions'],
        explanation: 'The study tracked jQuery alone and observed websites without a change to them. It shows that old major versions stay in wide use. Other libraries need their own measurement.'
    },
    {
        setup: 'Your form passes a static accessibility scanner. After a save, a screen reader user hears nothing about the result.',
        question: 'Which runtime defect did studies find that static scanners miss here?',
        a: 'Missing form label',
        b: 'Low text contrast',
        c: 'Missing status announcement',
        e: 'Missing page language',
        mmr: 350,
        tags: ['Accessibility', 'Interactive Components'],
        explanation: 'Static scanners missed runtime defects such as focus management, missing status announcements and controls that cannot be reached or activated. Testing with real browser and screen reader pairs found defects that automated tools under-detected by up to 58%.'
    },
    {
        setup: 'A study compared LTE mobile networks with fixed lines over six networks. Time to first byte is the wait until the first byte of a response arrives.',
        question: 'How much longer was the median time to first byte over LTE?',
        a: 'About 3 percent',
        b: 'About 160 percent',
        c: 'About 30 percent',
        e: 'About 300 percent',
        mmr: 350,
        tags: ['Load & Field Performance', 'Mobile Networks'],
        explanation: 'In the median case, time to first byte took about 30% longer over LTE than over a fixed line, and opening a TCP connection took about 160% longer. The study used the European MONROE platform. It does not cover protocol choice.'
    },
    {
        setup: 'Chrome field data from August 2026 gave mobile Core Web Vitals pass rates for all websites and for WooCommerce sites.',
        question: 'How did the WooCommerce pass rate compare with the rate for all websites?',
        a: 'Higher than all sites',
        b: 'Equal to all sites',
        c: 'Lower than all sites',
        e: 'Twice all sites',
        mmr: 350,
        tags: ['Load & Field Performance', 'Platforms'],
        explanation: 'On mobile, 39.5% of WooCommerce sites passed all three metrics, against 53.0% of all websites and 76.5% of Shopify sites. The dataset is not peer reviewed and is correlational, so it does not separate the platform from hosting or owner choices.'
    },
];
exports.default = seniorFrontendQuestions;
