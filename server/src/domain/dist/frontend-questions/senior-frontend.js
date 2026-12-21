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
    }
];
exports.default = seniorFrontendQuestions;
