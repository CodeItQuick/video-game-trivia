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
        setup: 'Your component library passes a static accessibility scanner. Many of its components are complex widgets such as menus and dialogs.',
        question: 'What kind of defect did static scanners tend to miss?',
        a: 'Missing alt text',
        b: 'Low color contrast',
        c: 'Focus management',
        e: 'Missing page titles',
        mmr: 350,
        tags: ['Accessibility', 'Interactive Components'],
        explanation: 'Tests of 126 components found defects in 84.38% of complex interactive components, and automated tools under-detected by up to 58.21%. Simulated screen reader navigation on 26 sites found barriers that WAVE and Lighthouse missed. Runtime defects such as focus management and missing status announcements were the hard case.'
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
        setup: 'Causal profiling of the Chromium desktop browser predicted the effect of a 40% JavaScript speedup.',
        question: 'What page load gain did the profiler predict?',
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
        setup: 'Most event races that detectors report are benign, so a teammate wants to ignore race reports entirely.',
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
];
exports.default = seniorFrontendQuestions;
