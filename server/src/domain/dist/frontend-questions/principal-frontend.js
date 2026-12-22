"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalFrontendQuestions = [
    {
        setup: 'A vendor demonstrates a scanner and says it checks your site against every WCAG success criterion.',
        question: 'What share can automation actually check?',
        a: 'Nearly all',
        b: 'About four fifths',
        c: 'About one third',
        e: 'Almost none',
        mmr: 400,
        tags: ['Accessibility', 'Testing'],
        explanation: 'Measurement across several tools puts completeness between 14% and 38% of the success criteria, and ' +
            'correctness between 66% and 71%. The exact numbers move as tools improve. The shape does not: automation ' +
            'reaches a minority of the criteria, so a passing scan says nothing about the rest. A vendor claiming ' +
            'full coverage is describing what the tool reports, not what it examined.'
    },
    {
        setup: 'Two accessibility tools scan the same page and return materially different lists of issues.',
        question: 'What is the right next step?',
        a: 'Pick one tool',
        b: 'Average the counts',
        c: 'Combine both tools',
        e: 'Escalate to vendors',
        mmr: 400,
        tags: ['Accessibility', 'Tooling'],
        explanation: 'Four independent comparisons found tools disagreeing on the same page, and in none of them was a ' +
            'single tool best on every axis. A combination reaches higher coverage than any one tool alone. The ' +
            'disagreement is not a defect in one of the tools to be resolved by picking a winner. It is what the ' +
            'coverage limit looks like from the outside.'
    },
    {
        setup: 'A stakeholder installs an accessibility overlay widget, and the page now reports as fully compliant.',
        question: 'What does the overlay reliably fix?',
        a: 'Full WCAG conformance',
        b: 'Keyboard focus order',
        c: 'Alt text gaps',
        e: 'Legal exposure risk',
        mmr: 400,
        tags: ['Accessibility', 'Tooling'],
        explanation: 'Four evaluations agree on both halves of this. Overlays do fix a narrow class of failures, mainly ' +
            'missing alt text and unlabeled form fields. They do not deliver conformance: manual keyboard and screen ' +
            'reader testing found severe violations remaining, including on pages the overlay itself reported as 100% ' +
            'compliant, and blind users reported the overlay conflicting with their own assistive technology.'
    },
    {
        setup: 'Your team ships once the automated accessibility checks pass. Disabled users still report blocking problems.',
        question: 'What finds the rest?',
        a: 'Stricter thresholds',
        b: 'More scan tools',
        c: 'User testing sessions',
        e: 'Longer scan runs',
        mmr: 400,
        tags: ['Accessibility', 'Process'],
        explanation: 'A meta-analysis over 38 studies puts automated coverage under 40% of accessibility problem types on ' +
            'websites and under 20% on mobile applications. A significant share of real problems is found only by ' +
            'testing with disabled users. Expert inspection sits between the two. More scanning, with ' +
            'any tool or threshold, does not reach the problems that only users find.'
    },
    {
        setup: 'Trained evaluators audited the same content against WCAG, and their judgments often split.',
        question: 'On what share of criteria did agreement stay under 80 percent?',
        a: 'Almost none',
        b: 'About one fifth',
        c: 'Most criteria',
        e: 'About one third',
        mmr: 400,
        tags: ['Accessibility', 'Process'],
        explanation: 'In one study, 65% of the success criteria failed to reach 80% agreement between evaluators, and 86% ' +
            'were judged not correctly addressed by automatic tools. Conformance reads as a checklist and behaves as a ' +
            'judgement call. The evaluators were students working on MOOC content, so treat the exact figure as one ' +
            'measurement, and the direction as the point.'
    },
    {
        setup: 'A deck quotes a retailer losing one percent of revenue for every hundred milliseconds of delay.',
        question: 'What transfers to your site?',
        a: 'The exact figure',
        b: 'The revenue model',
        c: 'The direction only',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Load & Field Performance', 'Business'],
        explanation: 'Longer load time costs conversion in every setting where it has been measured, so the direction is not ' +
            'in doubt. The size is: controlled work reports the effect varying by site, device, familiarity, ' +
            'acquisition channel and journey stage, and the best known figures come from single companies in single ' +
            'years. Borrow the method and measure your own coefficient.'
    },
    {
        setup: 'Your team sets one page-speed budget and applies it to every user and every visit.',
        question: 'What does that assumption miss?',
        a: 'Server and network',
        b: 'Cache and CDN',
        c: 'Familiarity and device',
        e: 'Bundle and images',
        mmr: 400,
        tags: ['Load & Field Performance', 'UX'],
        explanation: 'The cost of a given delay is moderated rather than uniform. Familiarity with the site, the breadth of ' +
            'the site, the task and the device all change what a second is worth, and mobile users and fast navigators ' +
            'are the more sensitive groups. Journey stage matters too, separately: sensitivity peaks at checkout. One ' +
            'budget for everything prices none of them.'
    },
    {
        setup: 'An experiment raised delay from zero to twelve seconds and tracked behavioural intentions throughout.',
        question: 'Where does the decline flatten?',
        a: 'One second',
        b: 'Two seconds',
        c: 'Four seconds',
        e: 'Six seconds',
        mmr: 400,
        tags: ['Load & Field Performance', 'Metrics'],
        explanation: 'Performance and behavioural intentions stopped declining much beyond about four seconds, and attitudes ' +
            'beyond about eight. The cost of delay is non-linear, so the first second is worth far more than the ' +
            'seventh. It is one experiment with 196 students, and the explained variance was low ' +
            'except on the familiar site.'
    },
    {
        setup: 'A page scores 98 on a load metric built for desktop. Field data shows mobile users leaving before it responds.',
        question: 'What does that desktop score prove?',
        a: 'Fast mobile loads',
        b: 'Server health',
        c: 'Little about mobile',
        e: 'Correct budget setting',
        mmr: 400,
        tags: ['Load & Field Performance', 'Mobile'],
        explanation: 'Quality-of-experience metrics designed for desktop do not estimate the mobile experience: metrics ' +
            'built around fast initiation or fast completion of page load fail there, and measuring only the ' +
            'above-the-fold area is not enough either. It is a single study, and a desktop score ' +
            'says very little about the mobile experience.'
    },
    {
        setup: 'A proposal claims that removing front-end code smells will end most of your bug reports.',
        question: 'What did causal work measure?',
        a: 'Most issues',
        b: 'About half',
        c: 'Under a fifth',
        e: 'No measurable effect',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Maintainability'],
        explanation: 'A causal-inference study on web applications put the contribution of code smells to issues, bugs and ' +
            'time-to-release at between 10% and 20%: real and statistically detectable, and not dominant. Related work ' +
            'finds roughly 30% of maintenance problems relating to smelly files, with interactions between coupled ' +
            'smells explaining more than individual smells do. The effect is real, but it is not a bug strategy.'
    },
    {
        setup: 'Your performance budget tracks one number, which is the initial page load time.',
        question: 'How did one study describe a user\'s experience of waiting?',
        a: 'One page load',
        b: 'One first paint',
        c: 'Series of waits',
        e: 'One server response',
        mmr: 400,
        tags: ['Load & Field Performance', 'Session Waits'],
        explanation: 'One study found that a user\'s experience is a series of waiting times across a session rather than one page load, and the interactive-load-time curve deviated from the page-load-time curve. It is a single study, and it agrees with work that found sensitivity highest at checkout.'
    },
    {
        setup: 'A teammate wants to port your image filters to WebAssembly, saying WebAssembly is always faster than JavaScript.',
        question: 'How did WebAssembly compare with JavaScript in measurements?',
        a: 'Always much faster',
        b: 'Always much slower',
        c: 'Varies by setting',
        e: 'Always exactly equal',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'WebAssembly'],
        explanation: 'Studies found WebAssembly performance relative to JavaScript to be mixed. It varied with the execution environment and differed between micro-benchmarks and real applications, and LLVM optimizations often did not help. Two of the studies share an author.'
    },
    {
        setup: 'Your team plans to move the logic of a large data grid from JavaScript to WebAssembly.',
        question: 'How did WebAssembly memory use compare with JavaScript?',
        a: 'Far lower',
        b: 'About equal',
        c: 'Significantly higher',
        e: 'Slightly lower',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'WebAssembly Memory'],
        explanation: 'Two studies from one research group, across several benchmark sets and browsers, found that WebAssembly programs use significantly more memory than their JavaScript equivalents. No study that contradicts this was found.'
    },
    {
        setup: 'A benchmark ran the same code as JavaScript and as WebAssembly, with JIT optimization on and off. A JIT compiles hot code while it runs.',
        question: 'Where did JIT optimization have a large effect on speed?',
        a: 'WebAssembly only',
        b: 'Neither one',
        c: 'JavaScript only',
        e: 'Both equally',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'JIT'],
        explanation: 'Two studies from one research group found that JIT optimization has a large effect on JavaScript speed but no substantial effect on WebAssembly speed. One of them measured this in Chrome. It is one reason why a WebAssembly port does not always win.'
    },
    {
        setup: 'A study loaded mobile pages on Android phones at several CPU clock speeds. News and sports pages carry the most script.',
        question: 'How much did those script-heavy pages slow as the clock speed fell?',
        a: 'About 10 percent',
        b: 'About double',
        c: 'About six times',
        e: 'About fifty times',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Compute Breakdown'],
        explanation: 'On Android devices at several clock speeds, news and sports pages, which have the most script, slowed about six times. Script execution took 51% to 60% of compute time, while layout and painting took only about 4% on the critical path. The study did not measure interaction after load.'
    },
    {
        setup: 'A slow JavaScript feature has a known root cause, and your team budgets a rewrite of the module.',
        question: 'How large were most fixes for real JavaScript performance issues?',
        a: 'Full module rewrites',
        b: 'Several whole modules',
        c: 'Few changed lines',
        e: 'Whole framework migrations',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Performance Fixes'],
        explanation: 'A study of 98 fixed performance issues in 16 projects found that most were fixed by changes to only a few lines of code, and inefficient API use was the most common root cause. A second study found recurring fix patterns in 37 real fixes. Both come from one group and include server-side code.'
    },
    {
        setup: 'A teammate says that a move to TypeScript will cut your bug rate, and cites its better code quality.',
        question: 'What did a study of 604 GitHub projects find for TypeScript?',
        a: 'Fewer bugs and faster fixes',
        b: 'Fewer bugs and slower fixes',
        c: 'Better quality, no fewer bugs',
        e: 'Worse quality and fewer bugs',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'TypeScript'],
        explanation: 'A repository study of 604 GitHub projects found TypeScript applications with better code quality and understandability, but not lower bug proneness or faster bug resolution. The bug fix commit ratio was 0.206 for TypeScript against 0.126 for JavaScript. It is correlational, and project complexity and developer experience were not controlled.'
    },
    {
        setup: 'A study counted uses of the any type, which switches off type checking, across TypeScript applications.',
        question: 'How strongly did any usage correlate with worse code quality?',
        a: 'Very strongly',
        b: 'Almost perfectly',
        c: 'Only weakly',
        e: 'Not at all',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Any Type'],
        explanation: 'One study of TypeScript applications found that more use of the any type correlated with worse code quality, understandability and bug resolution time, with Spearman\'s rho between 0.17 and 0.26. Those correlations are small, and there was none with bug proneness.'
    },
    {
        setup: 'A study read 633 bug reports from 16 TypeScript repositories to classify the faults.',
        question: 'Which faults dominated the TypeScript bug reports?',
        a: 'Type checking errors',
        b: 'Core logic errors',
        c: 'Configuration and tooling',
        e: 'Syntax parsing errors',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'TypeScript Bugs'],
        explanation: 'Tooling and configuration faults, API misuse and asynchronous error handling dominated, rather than logic or type errors, and the faults correlated with build complexity. A comparison with JavaScript studies suggests that typing reduced runtime and type errors and moved the fragility to build systems.'
    },
    {
        setup: 'A team plans a large refactor to remove every code smell, and expects most maintenance problems to vanish.',
        question: 'What share of maintenance problems related to smelly files?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About 30 percent',
        e: 'None at all',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Smell Impact'],
        explanation: 'Two studies from one research group found the overall role of code smells in maintainability relatively minor, with about 30% of observed maintenance problems related to smelly files. Interactions between co-located or coupled smells explained more than single smells did. The studies were not web-specific.'
    },
    {
        setup: 'A DOM-based layout testing tool reports 469 responsive layout failures over 45 pages.',
        question: 'What did classifying those failure reports show?',
        a: 'All were visible',
        b: 'None were real',
        c: 'Many were invisible',
        e: 'All were duplicates',
        mmr: 400,
        tags: ['CSS & Layout', 'Layout Testing'],
        explanation: 'A study classified 469 responsive layout failure reports over 45 pages into true positives, false positives and issues a human cannot see. Many reported failures were not visible, so the reports need visual confirmation before anyone acts on them. Automated visual classification was less subjective than the manual process.'
    },
    {
        setup: 'Your site ships in many languages, and a search-based tool offers to repair the CSS where translated text breaks the layout.',
        question: 'What share of detected failures did such repair resolve?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'Over 90 percent',
        e: 'About 50 percent',
        mmr: 400,
        tags: ['CSS & Layout', 'Automated Repair'],
        explanation: 'Four evaluations found that search-based CSS repair resolved 94% to 98% of detected presentation failures, and users rated the repaired pages better than the originals. The results cover detected failures only, and the tools\' own checks judged the success.'
    },
    {
        setup: 'Your team checks responsive layouts by hand at a few widths after each CSS change.',
        question: 'How did automated layout comparison do against manual checks?',
        a: 'Found far fewer',
        b: 'Found the same',
        c: 'Found more',
        e: 'Found none',
        mmr: 400,
        tags: ['CSS & Layout', 'Responsive Regressions'],
        explanation: 'On 15 real responsive pages with injected changes, automated comparison detected 12.5% more injected changes than manual checks and 18.75% more than automated baselines. Another tool found 91% of inserted faults on 5 sites. The faults were injected, not observed developer changes.'
    },
    {
        setup: 'Several hundred sites from each of 19 frameworks were checked for style rules embedded in the markup.',
        question: 'How much did embedded rule prevalence vary across frameworks?',
        a: 'Under 1 point',
        b: 'About 5 points',
        c: 'About 50 points',
        e: 'About 2 points',
        mmr: 400,
        tags: ['CSS & Layout', 'Framework Smells'],
        explanation: 'Across 19 frameworks, embedded style rules ranged from 39.5% of sites for Google Web Toolkit to 90.07% for Wordpress, a spread of about 50 points. Hard-coded values, by contrast, appeared on nearly every site for every framework. Smell prevalence depends on the smell.'
    },
    {
        setup: 'A trivial npm package has only a few lines of code.',
        question: 'At worst, how much of npm can one removal affect?',
        a: 'About 1 percent',
        b: 'Under 0.1 percent',
        c: 'About 29 percent',
        e: 'About 90 percent',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'Mining JavaScript projects found many external API calls in central project files going to trivial packages, and removing a single one can affect about 29% of the npm ecosystem. That figure is a worst case for some packages, not the average.'
    },
    {
        setup: 'A study of 91 CommonJS packages sorted their bloated dependencies, those never used, by where they sat in the tree.',
        question: 'Where did most of the dependency bloat sit?',
        a: 'Direct dependencies',
        b: 'Dev dependencies',
        c: 'Indirect dependencies',
        e: 'Peer dependencies',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Bloated Dependencies'],
        explanation: 'About 50.6% of the dependencies were bloated, 13.8% of direct ones against 51.3% of indirect ones. The same shape replicated in Maven and PyPI. The study was of server-side npm, and client bundles were not measured.'
    },
    {
        setup: 'You compare five front-end frameworks, including Svelte and Blazor, with one published rendering benchmark. Its largest gaps appeared only under some conditions.',
        question: 'How large did framework performance gaps get on one task?',
        a: 'A few percent',
        b: 'About double',
        c: 'Orders of magnitude',
        e: 'None at all',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Render Loops'],
        explanation: 'One benchmark found that rendering cost scales with the input size of a framework\'s render loops, and the gaps between frameworks reached several orders of magnitude on the same task. The best strategies kept render-loop input small through compile-time optimization and reactive models. The extreme gaps occurred only in certain conditions.'
    },
    {
        setup: 'A small survey of 49 developers studied projects that migrated between front-end frameworks.',
        question: 'How long did migration take against time on the old framework?',
        a: 'A few weeks',
        b: 'Under a tenth',
        c: 'At least as long',
        e: 'About half as long',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Framework Migration'],
        explanation: 'A survey of 49 developers found that developers choose frameworks mainly on popularity and learnability, and one in four planned to migrate. In every migrating project studied, migration took at least as long as the time spent on the old framework. The sample is small, and the authors say the findings are not fully generalizable.'
    },
    {
        setup: 'Researchers tested 126 components across several browser and screen reader pairs.',
        question: 'What share of complex interactive components had defects?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 84 percent',
        e: 'About 50 percent',
        mmr: 400,
        tags: ['Accessibility', 'Interactive Components'],
        explanation: 'Of the complex interactive components, 84.38% had screen reader defects, and automated tools under-detected by up to 58.21%. Static scanners missed runtime defects such as focus management and missing status announcements. The main study is from a low-profile venue.'
    },
    {
        setup: 'Practitioners described what decides whether accessibility work in their organization succeeds.',
        question: 'Which factors strongly decided that success?',
        a: 'Framework and tooling',
        b: 'Browser and device',
        c: 'Priorities, timelines, budget',
        e: 'Language and stack',
        mmr: 400,
        tags: ['Accessibility', 'Organization'],
        explanation: 'Interviews and a survey of 365 practitioners in 26 countries found that organizational factors such as priorities, timelines and budget strongly decide whether accessibility succeeds. The work was usually done late and in a short-term way. The evidence is self-report, not observed outcomes.'
    },
    {
        setup: 'Your team treats Lighthouse lab numbers as stand-ins for field data. A report on 7,403 sites tested each metric.',
        question: 'Which metric reached moderate lab and field agreement?',
        a: 'Largest Contentful Paint',
        b: 'Total Blocking Time',
        c: 'Cumulative Layout Shift',
        e: 'First Contentful Paint',
        mmr: 400,
        tags: ['Load & Field Performance', 'Lab and Field'],
        explanation: 'Only CLS, which measures how much the layout moves while the page loads, reached moderate agreement. Lab LCP correlated only weakly with field LCP, and 85.6% of sites rated worse in the lab. The report is not peer reviewed and used throttled default settings.'
    },
    {
        setup: 'Crowdsourced users rated pages, and researchers compared the ratings with Google\'s poor, moderate and good thresholds.',
        question: 'Did Google\'s thresholds show up in the user ratings?',
        a: 'Clearly visible',
        b: 'Exactly matched',
        c: 'Not visible',
        e: 'Mostly visible',
        mmr: 400,
        tags: ['Load & Field Performance', 'Core Web Vitals'],
        explanation: 'Google\'s thresholds did not show in the user ratings, and Core Web Vitals predicted experience less well than page load time and Speed Index. Google\'s own work used field engagement, a different outcome, which can explain the gap. The study did not test INP.'
    },
    {
        setup: 'Your team wants a load metric that tracks what users perceive, and onLoad tracks it poorly.',
        question: 'What is the catch with metrics that track perception better?',
        a: 'Ignored by browsers',
        b: 'Blocked by privacy law',
        c: 'Costly, mostly lab-only',
        e: 'Easy to game',
        mmr: 400,
        tags: ['Load & Field Performance', 'Metrics and Perception'],
        explanation: 'Simple completion metrics such as onLoad are knowingly inaccurate proxies for perceived experience. Metrics that correlate better with it are expensive to compute and largely confined to the lab. A crowdsourced study found that onLoad matched majority perception less than 60% of the time.'
    },
    {
        setup: 'A study tested 98 real JavaScript performance fixes across several versions of V8 and SpiderMonkey.',
        question: 'What does a speedup measured on one engine show?',
        a: 'Speedup everywhere',
        b: 'Faster syntax wins',
        c: 'Little about others',
        e: 'An engine bug',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Engine Differences'],
        explanation: 'Only 42.68% of the real optimizations improved performance consistently across all tested engine versions. A fix measured on one engine often did not transfer to the others. Engines change, so the exact share will move, and the lack of transfer is the finding.'
    },
    {
        setup: 'A paper reports a page load figure for desktop Chromium that comes from causal profiling of its JavaScript.',
        question: 'What kind of evidence is that page load figure?',
        a: 'Field measurement',
        b: 'User survey',
        c: 'Predicted effect',
        e: 'Live A/B test',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Causal Profiling'],
        explanation: 'The figure, a gain of over 8.5% for a 40% faster JavaScript, comes from causal profiling, which predicts the effect of a what-if speedup, here under typical network conditions on desktop Chromium. It shows that JavaScript execution has a real causal effect on load time. It is not a measured field result.'
    },
    {
        setup: 'One study scaled a computation from eight Web Workers, which are background threads, up to sixteen.',
        question: 'What did the extra eight workers add?',
        a: 'About 100 percent',
        b: 'About 700 percent',
        c: 'Under 10 percent',
        e: 'About 900 percent',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Parallel Workers'],
        explanation: 'Eight workers gave at best 67% more computational power, and sixteen gave only 3% to 9% more. Other work found Web Workers slower than OpenMP, and scaling differed across processors and browsers. Two of the three studies are student theses.'
    },
    {
        setup: 'Researchers checked 20 pages for harmful races around AJAX responses, the replies to background requests.',
        question: 'How many of the 20 pages had harmful AJAX races?',
        a: 'None of them',
        b: 'One of them',
        c: 'Twelve of them',
        e: 'All twenty',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: 'Harmful AJAX races appeared in 12 of the 20 pages, and a separate study found 1085 initialization races on 100 sites. One research group did both studies. Most detected races are benign, and harmful ones still occur on many widely used sites.'
    },
    {
        setup: 'Two studies, the second a large-scale replication of the first, found more faults in JavaScript files with code smells.',
        question: 'What limits how far that result reaches?',
        a: 'Only toy projects',
        b: 'No replication done',
        c: 'Tool-defined smells',
        e: 'Self-reported faults',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Smell Detection'],
        explanation: 'A detection tool decided what counted as a smell, so the higher fault hazard, 33% to 65% above smell-free files, applies to that definition. The second study was a large-scale replication that confirmed the first, so the result does not rest on one sample.'
    },
    {
        setup: 'Your browser app uses promises heavily, and you cite studies of async anti-patterns in popular projects.',
        question: 'What code did those anti-pattern studies mainly cover?',
        a: 'Browser code',
        b: 'React components',
        c: 'Node.js code',
        e: 'Web Worker code',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Async'],
        explanation: 'The studies found anti-patterns in promise and async code common in popular projects, and refactoring removed most of a checked subset. Both studies mainly covered Node.js code, not browser code. The finding transfers to a browser app only as far as the code patterns match.'
    },
    {
        setup: 'A design review leans on studies that counted CSS smells, such as duplicated rules, on framework-built sites.',
        question: 'What outcome did those CSS smell studies measure?',
        a: 'Defect rates',
        b: 'Load time',
        c: 'Prevalence only',
        e: 'Developer effort',
        mmr: 400,
        tags: ['CSS & Layout', 'CSS Smells'],
        explanation: 'A thesis and a detector paper measured how common the smells were, not what they cost. No defect, effort or load outcome was measured. The prevalence was high even on sites built with established frameworks, so generated CSS carries the smells too.'
    },
    {
        setup: 'A tool that removes redundant CSS rules was run on single CSS files.',
        question: 'What was the largest size reduction that it reached?',
        a: 'About 2 percent',
        b: 'About 50 percent',
        c: 'About 18 percent',
        e: 'About 90 percent',
        mmr: 400,
        tags: ['CSS & Layout', 'Refactoring'],
        explanation: 'The redundant-rule removal tool averaged a 7.75% size reduction, with a maximum of 17.83%. Refactoring of duplicated CSS on 38 web applications gave about 8%. The figure is reported second-hand, and it measures size only, not maintainability or load time.'
    },
    {
        setup: 'A slide cites a figure for undoing style, where a property is set and set back, on 41 sites.',
        question: 'What kind of source backs that figure?',
        a: 'A replicated study',
        b: 'A field survey',
        c: 'A second-hand report',
        e: 'A meta-analysis',
        mmr: 400,
        tags: ['CSS & Layout', 'Undoing Style'],
        explanation: 'The 25% ratio, with about 2,060 occurrences per site, comes second-hand through a thesis that reports an earlier study of 41 websites. A search did not return the original paper. The figure is plausible, and it rests on one report of one study.'
    },
    {
        setup: 'A 2017 crawl found many sites loading several versions of jQuery into one page.',
        question: 'What was a main cause of the duplicate versions?',
        a: 'Browser caching bugs',
        b: 'CDN failover rules',
        c: 'Third-party inclusion',
        e: 'Framework hydration',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Duplicate Libraries'],
        explanation: 'Transitive inclusion through ads and other third-party code was a main cause. In the crawl, 10.9% of jQuery sites loaded several different versions and 4.2% loaded the same version more than once. It is one crawl from 2017.'
    },
    {
        setup: 'Your bundler tree shakes, and a research tool removes still more unused code by watching it run.',
        question: 'What is the risk of that dynamic removal?',
        a: 'Slower builds',
        b: 'Larger bundles',
        c: 'Rare paths break',
        e: 'Lost source maps',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Build Tools'],
        explanation: 'Tools that remove unused library code from bundles cut a further 26% to 37% on average, because a bundler keeps anything it cannot prove unreachable. Both tools used dynamic analysis, which can remove code that a rare path needs. One of them fetches such code on demand.'
    },
    {
        setup: 'A dataset held 1,519 breaking changes from 381 popular npm projects.',
        question: 'What share of the breaking changes appeared in documentation?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 95 percent',
        e: 'About 60 percent',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'In the dataset, 95.4% of the breaking changes appeared in developer documentation, while 19% were undetectable by regression testing. Developer documentation reveals breaks that a test suite misses. Detection tools handle syntactic breaks better than behavioral ones.'
    },
    {
        setup: 'A study built photo gallery apps at five data sizes and loaded each one rendered on the client and on the server.',
        question: 'Where did client rendering come out ahead?',
        a: 'Interactivity, large data',
        b: 'Largest paint, large data',
        c: 'First paint, small data',
        e: 'Every metric, all data',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Rendering Strategy'],
        explanation: 'Client rendering had better first contentful paint and speed index on the smaller datasets. Server rendering cut time to interactive by 62.3% and largest paint by 58.7% on average as data grew. Light pages showed no significant difference, and the tests used lab tools on purpose-built apps.'
    },
    {
        setup: 'Case studies on Greek public-sector sites ran scanners that returned many warnings marked as potential issues.',
        question: 'What did those warnings need before they counted?',
        a: 'A second scan',
        b: 'A vendor patch',
        c: 'Human judgment',
        e: 'No action',
        mmr: 400,
        tags: ['Accessibility', 'Manual Review'],
        explanation: 'Automated tools reported large numbers of potential issues that required human judgment. Inspection of those issues by hand significantly changed the evaluation result. Both case studies covered Greek public-sector sites.'
    },
    {
        setup: 'In one study, student evaluators judged how well automatic tools address WCAG success criteria on MOOC content.',
        question: 'What share of criteria did they judge tools to address correctly?',
        a: 'About 90 percent',
        b: 'About 50 percent',
        c: 'About 14 percent',
        e: 'About 75 percent',
        mmr: 400,
        tags: ['Accessibility', 'WCAG'],
        explanation: 'The evaluators judged 86% of success criteria as not correctly addressed by automatic tools, which leaves about 14%. They also failed to reach 80% agreement on 65% of the criteria. The evaluators were computer science students, and the content was MOOC material.'
    },
    {
        setup: 'Your team trials a large language model as an accessibility checker, and cites a 2026 comparison with traditional tools.',
        question: 'What role did the results support for the models?',
        a: 'Replacing human review',
        b: 'Replacing all tools',
        c: 'Assisting human review',
        e: 'No role at all',
        mmr: 400,
        tags: ['Accessibility', 'AI Evaluation'],
        explanation: 'The models covered more criteria but were less reliable at deciding whether a criterion applied. That suits review with a human in the loop rather than a replacement for it. It is one 2026 study, and the models tested will date quickly.'
    },
    {
        setup: 'One study plotted interactive load time and page load time across many page loads.',
        question: 'How did the interactive load time curve relate to the page load curve?',
        a: 'It matched it exactly',
        b: 'It tracked it closely',
        c: 'It deviated from it',
        e: 'It equaled it',
        mmr: 400,
        tags: ['Load & Field Performance', 'Session Waits'],
        explanation: 'The interactive-load-time curve deviated from the page-load-time curve. The study described a user experience as a series of waits across a session rather than one page load. It is a single study.'
    },
    {
        setup: 'A review links longer page load time to lower conversion and higher abandonment in online businesses.',
        question: 'Which study designs back the link between load time and conversion?',
        a: 'A single vendor survey only',
        b: 'Lab benchmarks on test pages',
        c: 'Field data plus one experiment',
        e: 'Simulation models of traffic',
        mmr: 400,
        tags: ['Load & Field Performance', 'Business'],
        explanation: 'The link rests on four independent commercial settings plus one controlled online-retail study. The direction held in all of them. The size of the effect varied between sites, metrics and acquisition channels, so it has to be measured per site.'
    },
    {
        setup: 'An experiment with 196 students raised page delay from zero to twelve seconds and tracked attitudes toward the site.',
        question: 'Beyond about how many seconds did the attitude decline flatten?',
        a: 'About one second',
        b: 'About two seconds',
        c: 'About eight seconds',
        e: 'About four seconds',
        mmr: 400,
        tags: ['Load & Field Performance', 'Delay Sensitivity'],
        explanation: 'Attitudes stopped declining much beyond about eight seconds, while performance and behavioral intentions flattened near four. The cost of delay was non-linear. It was one experiment, and explained variance was low except on the familiar site.'
    },
    {
        setup: 'A study examined 37 real JavaScript performance fixes from eleven projects.',
        question: 'What did the study find about the shape of those fixes?',
        a: 'No shared pattern',
        b: 'All full rewrites',
        c: 'Recurring fix patterns',
        e: 'All engine patches',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Performance Fixes'],
        explanation: 'The fixes followed recurring patterns. Inefficient API use was the most common root cause of fixed issues, and most fixes changed only a few lines. The same research group ran both studies, which were not limited to browser code.'
    },
    {
        setup: 'A study measured WebAssembly against JavaScript on micro-benchmarks, tiny isolated programs, and on real applications.',
        question: 'How well did the micro-benchmark gaps predict real applications?',
        a: 'Almost exactly',
        b: 'Very closely',
        c: 'Only loosely',
        e: 'Perfectly in Chrome',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'WebAssembly'],
        explanation: 'WebAssembly was faster in that study, but the size of the difference changed between micro-benchmarks and real applications. Other studies found results that varied with the execution environment. Two of those studies share an author.'
    },
    {
        setup: 'Your team finds a slow memory leak in a single page application.',
        question: 'Why do such leaks hurt single page applications most?',
        a: 'They reload often',
        b: 'They lack garbage collection',
        c: 'They run for days',
        e: 'They run on servers',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Memory Leaks'],
        explanation: 'Single page applications stay open for hours or days, so leaked memory accumulates. Studies found more than 50 leaks in popular libraries and 89 in Google applications, despite garbage collection. Listeners never removed and cleanup routines never called were common causes.'
    },
    {
        setup: 'Two studies ranked client-side JavaScript faults from bug reports by their impact.',
        question: 'Who decided which faults had the highest impact?',
        a: 'The end users',
        b: 'The browser vendors',
        c: 'The researchers',
        e: 'The site owners',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'DOM Faults'],
        explanation: 'The researchers classified the impact of each fault from its bug report. Under that classification, DOM-related faults made up 80% of the highest-impact faults. Both studies come from one group and use one method.'
    },
    {
        setup: 'A study of 26 sites split the event races that a detector found into harmful and benign.',
        question: 'What made a race count as harmful in that study?',
        a: 'Any timing difference',
        b: 'Any console warning',
        c: 'Any persistent state change',
        e: 'Any slower render',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Event Races'],
        explanation: 'Harmful meant a change to persistent browser or server state, a narrow definition. Under it, 19 races were harmful against 621 benign. Race tools in general give many bogus or benign warnings.'
    },
    {
        setup: 'A study of confusing JavaScript patterns named some that showed only a potential to confuse programmers.',
        question: 'Which feature did it place in that potential group?',
        a: 'Early return statements',
        b: 'Single-line code comments',
        c: 'Automatic semicolon insertion',
        e: 'Named function declarations',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Confusing Patterns'],
        explanation: 'Automatic semicolon insertion and object destructuring also showed potential to confuse. The comma operator and assignments used as values confused programmers with medium or high effect sizes. Candidate patterns appeared in 90% of 72 mined projects.'
    },
    {
        setup: 'A teammate asks what share of cross-browser issues block users rather than look wrong.',
        question: 'What do the cross-browser studies offer on that split?',
        a: 'An exact percentage',
        b: 'A yearly trend',
        c: 'A described range only',
        e: 'A per-browser ranking',
        mmr: 400,
        tags: ['CSS & Layout', 'Cross-Browser'],
        explanation: 'Studies of real applications, including 1,052 websites at Mozilla, found cross-browser incompatibilities to be prevalent. They described a range from cosmetic differences to failures that block functionality. They did not quantify the severity as a distribution.'
    },
    {
        setup: 'A fine-tuned vision language model checked 1,052 websites for cross-browser incompatibilities.',
        question: 'What accuracy did the model reach?',
        a: 'About 20 percent',
        b: 'About 50 percent',
        c: 'About 79 percent',
        e: 'Exactly 100 percent',
        mmr: 400,
        tags: ['CSS & Layout', 'Cross-Browser Testing'],
        explanation: 'The model reached 79% accuracy, and another detector reached 93% recall on 21 applications. Both named dynamic content such as timers and ads as the hard case. These figures measure tool accuracy, not what reaches production.'
    },
    {
        setup: 'Evaluations measured how many responsive layout regressions automated comparison found, against manual checks.',
        question: 'What kind of changes did those evaluations test against?',
        a: 'Real developer commits',
        b: 'User bug reports',
        c: 'Injected mutation faults',
        e: 'Live traffic logs',
        mmr: 400,
        tags: ['CSS & Layout', 'Responsive Regressions'],
        explanation: 'The evaluations injected mutations into real responsive pages as a stand-in for developer changes. The automated approach detected 12.5% more injected changes than manual checks, and another tool found 91% of inserted faults. Neither measured observed developer changes.'
    },
    {
        setup: 'Non-major dependency updates broke the builds of some npm client packages on GitHub.',
        question: 'How did clients most often recover by themselves?',
        a: 'Forking the package',
        b: 'Rewriting the feature',
        c: 'Changing the provider version',
        e: 'Deleting their tests',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Breaking Changes'],
        explanation: 'Clients recovered by themselves in half of the cases, most often by an upgrade or a downgrade of the provider. Such breaks reached about 12% of dependent packages and 14% of their releases. Only build breakages were counted, not silent behavior changes.'
    },
    {
        setup: 'You cite a crawl of the top 100,000 domains on how fast sites update their JavaScript packages.',
        question: 'What did the authors caution about that result?',
        a: 'Bundles hide old versions',
        b: 'CDNs update every day',
        c: 'Few large vendors drive it',
        e: 'Crawls miss most bundles',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Library Updates'],
        explanation: 'The authors cautioned that a few large vendors drive much of the timely updating. Bundled packages were updated significantly faster over time. CDN URLs were 7 to 10 times more likely to include a known vulnerable version.'
    },
    {
        setup: 'Mining studies counted trivial packages with more than 20 dependencies in npm and in PyPI.',
        question: 'How did the PyPI share compare with npm?',
        a: 'About the same',
        b: 'Several times higher',
        c: 'Several times lower',
        e: 'Exactly zero',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Dependencies'],
        explanation: 'Between 11.5% and 18.4% of trivial npm packages had more than 20 dependencies, against 2.9% in PyPI. So a trivial npm package often brings a large dependency tree with it. Grouping packages that are always used together would cut the ecosystem dependency count by about 13%.'
    },
    {
        setup: 'A study compared the amount of ARIA on 100 library websites with their accessibility burden.',
        question: 'How strongly did ARIA volume track accessibility burden?',
        a: 'Very strongly',
        b: 'Strongly inverse',
        c: 'Only weakly',
        e: 'Almost perfectly',
        mmr: 400,
        tags: ['Accessibility', 'ARIA'],
        explanation: 'On 100 library sites, the volume of ARIA had only a weak relationship with accessibility burden, a correlation of 0.18. Other studies found misused ARIA among the most common defects. No study measured a page before and after ARIA was added.'
    },
    {
        setup: 'In a 2007 study, 100 blind screen reader users kept diaries of the frustrations they met on the web.',
        question: 'How did those users respond to the frustrations?',
        a: 'Gave up at once',
        b: 'Stopped using sites',
        c: 'Kept on trying',
        e: 'Switched devices',
        mmr: 400,
        tags: ['Accessibility', 'User Impact'],
        explanation: 'In the 2007 diary study, blind users lost about 30% of their web time to frustrations, and they kept trying rather than giving up. The figures are self-reported and come from the web of that era.'
    },
    {
        setup: 'One checker rated five state homepages as accessible. WAVE, a second checker, scanned the same five.',
        question: 'How many of the five still had WAVE errors?',
        a: 'None of them',
        b: 'Only one',
        c: 'All five',
        e: 'Only two',
        mmr: 400,
        tags: ['Accessibility', 'Tool Scores'],
        explanation: 'All five homepages that AccessScan rated as accessible still had WAVE errors, 2.4 on average. A second study found high-severity barriers on pages with high Lighthouse scores. Both samples are small.'
    },
    {
        setup: 'A 2026 study correlated page properties, such as bytes, origins and object count, with load behavior.',
        question: 'Which of these did that study not test?',
        a: 'Links with byte totals',
        b: 'Links with origin counts',
        c: 'Effect of cutting objects',
        e: 'Change since 2011',
        mmr: 400,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'The number of objects on a page was the strongest predictor of load behavior, ahead of bytes and origins, though the correlations weakened since 2011. The study did not test whether reducing objects changes load time on a given site.'
    },
    {
        setup: 'A single-site case study measured what made up its page size.',
        question: 'What share of page size did images take?',
        a: 'Under a tenth',
        b: 'About a fifth',
        c: 'Half to two thirds',
        e: 'Over 95 percent',
        mmr: 400,
        tags: ['Load & Field Performance', 'Page Weight'],
        explanation: 'In the case study, images took 50% to 65% of page size. HTTP Archive data shows that desktop pages grew 525% since 2010. The image share comes from one site.'
    },
    {
        setup: 'A deck lists three ways to make a wait feel shorter without changing the real wait.',
        question: 'How much evidence backs each of those perceived wait mechanisms?',
        a: 'Many replications',
        b: 'A meta-analysis',
        c: 'One study each',
        e: 'No study at all',
        mmr: 400,
        tags: ['Load & Field Performance', 'Perceived Speed'],
        explanation: 'Loading animations, expectation anchoring and fast placeholder pages each changed perceived waiting time without changing the real wait. Each mechanism rests on one independent study, and the three studies span 2000 to 2025.'
    },
    {
        setup: 'A study compared script processing time on low-end phones with the same work on desktops.',
        question: 'How much longer did script processing take on low-end phones?',
        a: 'About the same',
        b: 'About 20 percent',
        c: 'About three times',
        e: 'About thirty times',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Device Speed'],
        explanation: 'Script processing time was about tripled on low-end devices compared to desktops. CPU clock frequency mattered most for page load time, and page load time doubled when memory fell from 2GB to 512MB.'
    },
    {
        setup: 'Two studies moved heavy work and third-party scripts off the main thread into Web Workers.',
        question: 'What kind of evidence did those main-thread offloading studies give?',
        a: 'Large field trials',
        b: 'A meta-analysis',
        c: 'Small experiments',
        e: 'Vendor telemetry',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Web Workers'],
        explanation: 'One study made a frozen page fully responsive, and another cut blocking time on three sites by up to 51.8% for 1% to 4% more memory. Both are small experiments, not field trials.'
    },
    {
        setup: 'Phones and laptops now ship with many processor cores.',
        question: 'How much of that parallel hardware did current web apps use?',
        a: 'All of it',
        b: 'Most of it',
        c: 'Little of it',
        e: 'Half of it',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'Parallelism'],
        explanation: 'A study of 12 web applications found that they make little use of hardware parallelism, and the DOM has no concurrent implementation. A mobile browser used no more than two cores during page load.'
    },
    {
        setup: 'A study ran Flow 0.30 and TypeScript 2.0 over the same sample of shipped public JavaScript bugs.',
        question: 'How did the two checkers compare on that bug sample?',
        a: 'Flow caught far more',
        b: 'TypeScript caught far more',
        c: 'About the same share',
        e: 'Neither caught any',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Type Checking'],
        explanation: 'Flow 0.30 and TypeScript 2.0 each detected 15% of the sample, so the choice of checker made little difference to the share found. The bugs had passed testing and review, so the figure understates detection during private development. It is one study.'
    },
    {
        setup: 'A large study tracked when JavaScript code smells appear and how long they stay.',
        question: 'How did that smell pattern compare with other languages?',
        a: 'It was reversed',
        b: 'It was unique',
        c: 'It matched them',
        e: 'It was random',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Smell History'],
        explanation: 'JavaScript code smells were usually introduced when the file was created and then persisted for a long time. Studies of other languages found the same pattern. That match is corroboration across areas, not a replication.'
    },
    {
        setup: 'Two measurement studies counted calls to eval, which runs a string as code, on thousands of real websites.',
        question: 'What limits how far those eval figures speak for today?',
        a: 'Tiny site samples',
        b: 'Lab pages only',
        c: 'Measurements are old',
        e: 'One site each',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Dynamic Code'],
        explanation: 'Over 44.4% of 6,805 measured sites called eval, and another study recorded 550,358 eval calls on more than 10,000 sites. Both are older measurements, so current figures can differ.'
    },
    {
        setup: 'You cite a study of render-blocking external CSS on popular sites in a design review.',
        question: 'What limits how far those render-blocking CSS figures reach?',
        a: 'Tiny site sample',
        b: 'Lab test pages only',
        c: 'One crawl, one time',
        e: 'Self-reported data',
        mmr: 400,
        tags: ['CSS & Layout', 'Render-Blocking CSS'],
        explanation: 'The study crawled the top 10,000 Tranco pages once. About 90% of external CSS was render-blocking, and about 15% of it was used before render. One crawl at one point in time cannot show how those shares change.'
    },
    {
        setup: 'A first study measured duplicated CSS declarations in 38 web systems. A later study used a larger dataset.',
        question: 'How did the larger dataset\'s duplication rate compare?',
        a: 'Far lower',
        b: 'Near zero',
        c: 'About the same',
        e: 'Twice as high',
        mmr: 400,
        tags: ['CSS & Layout', 'CSS Smells'],
        explanation: 'The first study found that about two thirds of declarations repeat at least once, and the larger dataset found 68%. Both come from one research group and measure prevalence only.'
    },
    {
        setup: 'Several papers studied translation layout failures, where translated text breaks the page layout.',
        question: 'How independent are those translation layout studies?',
        a: 'Dozens of labs',
        b: 'Three industry teams',
        c: 'One research group',
        e: 'A global consortium',
        mmr: 400,
        tags: ['CSS & Layout', 'Internationalization'],
        explanation: 'Translation presentation failures occurred on over 75% of internationalized pages in one analysis of 449 pages, with severity varying widely. All the papers come from one research group, so the finding is not independently replicated.'
    },
    {
        setup: 'You cite a study of JavaScript dead code removal in mobile web apps to support a cleanup of your own app.',
        question: 'What bounds the reach of that dead code result?',
        a: 'Desktop devices only',
        b: 'Too large a sample',
        c: 'One tool, one platform',
        e: 'Synthetic test apps',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Dead Code'],
        explanation: 'Removing dead code from 30 third-party mobile web apps shortened load time and cut bytes transferred. The study used one tool, Lacuna, on one Android device platform. Other platforms and tools were not tested.'
    },
    {
        setup: 'You cite mining studies on trivial npm packages, those of only a few lines.',
        question: 'What limits the reach of the trivial package figures?',
        a: 'Very tiny samples',
        b: 'Only PyPI data',
        c: 'One group, one definition',
        e: 'Survey self-report only',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Trivial Packages'],
        explanation: 'Mining of more than 230,000 npm packages found 16.8% trivial, and a study of more than 500,000 packages found 16.0%. One research group ran the studies with one definition of trivial.'
    },
    {
        setup: 'A research tool that fetches removed code on demand cut bundled distributions further.',
        question: 'What average extra size cut did that tool reach?',
        a: 'About 3 percent',
        b: 'About 80 percent',
        c: 'About 37 percent',
        e: 'Over 95 percent',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Build Tools'],
        explanation: 'That tool cut bundled distributions by a further 37% on average, and it fetches removed code on demand when a rare path needs it. Tree shaking keeps anything it cannot prove unreachable.'
    },
    {
        setup: 'You cite surveys from several countries, including Kuwait, on what developers know about accessibility.',
        question: 'What kind of evidence do those developer surveys give?',
        a: 'Audited code samples',
        b: 'Timed coding tests',
        c: 'Self-reported answers',
        e: 'Observed work sessions',
        mmr: 400,
        tags: ['Accessibility', 'Developer Knowledge'],
        explanation: 'The surveys agree that most developers lack working knowledge of accessibility guidelines and that their education did not prepare them. All of them are self-report, so they record what developers say, not what they build.'
    },
    {
        setup: 'Two large scans of web pages used different automated tools and counted the accessibility errors on each page.',
        question: 'What did the gap between their error counts show?',
        a: 'One scan was wrong',
        b: 'Pages improved between scans',
        c: 'Counts depend on the tool',
        e: 'Errors are rare overall',
        mmr: 400,
        tags: ['Accessibility', 'Tool Counts'],
        explanation: 'WebAIM reported a much higher count per page than the ACT rules scan, with a different tool. The shape of the results matched. The exact count depends on the tool, and the real figure is higher than either, because automation detects only some failures.'
    },
    {
        setup: 'A study audited 106 chatbot widgets deployed on real websites.',
        question: 'What share had missing semantic structure or misused ARIA roles?',
        a: 'About 5 percent',
        b: 'About 15 percent',
        c: 'About 45 percent',
        e: 'About 95 percent',
        mmr: 400,
        tags: ['Accessibility', 'Chatbots'],
        explanation: 'About 45% of the deployed chatbots had missing semantic structure or misused ARIA roles. Chatbots are complex interactive widgets, which is where such defects cluster. The figure comes from one study of 106 chatbots.'
    },
    {
        setup: 'A 2026 measurement compared the HTML that servers send with the page that the browser finally builds.',
        question: 'Which effect did that page growth measurement leave out?',
        a: 'Final page size',
        b: 'Page growth share',
        c: 'What users perceive',
        e: 'Delivered HTML size',
        mmr: 400,
        tags: ['Load & Field Performance', 'Page Composition'],
        explanation: 'The study found that most JavaScript-heavy pages grow after their scripts run. It measured page size, not what users perceive, so it does not show how the growth changes the felt speed of a page.'
    },
    {
        setup: 'A study measured why network latency varies so much for real users.',
        question: 'What explained a large part of that latency variation?',
        a: 'DNS lookup caching',
        b: 'Browser tab count',
        c: 'Load-induced queueing',
        e: 'Screen refresh rate',
        mmr: 400,
        tags: ['Load & Field Performance', 'Network Latency'],
        explanation: 'Queueing caused by load on the network explained a large part of the variation. When it occurred, it added more than 200 ms in the median. The study measured network latency, not page load directly.'
    },
    {
        setup: 'Your users open pages over LTE, and a study timed connection setup there against fixed lines. TCP connect time is how long a connection takes to open.',
        question: 'How much longer was the TCP connect time over LTE?',
        a: 'About 5 percent',
        b: 'About 30 percent',
        c: 'About 160 percent',
        e: 'About 1,600 percent',
        mmr: 400,
        tags: ['Load & Field Performance', 'Mobile Networks'],
        explanation: 'Over six networks, LTE took about 160% longer to open a TCP connection than a fixed line, and time to first byte took about 30% longer. The study used the same European platform as other mobile studies, so they are not fully independent.'
    },
    {
        setup: 'Two studies compared how JIT optimization changes the speed of JavaScript and of WebAssembly.',
        question: 'How many research groups produced that JIT evidence?',
        a: 'Three groups',
        b: 'Two groups',
        c: 'One group',
        e: 'Five groups',
        mmr: 400,
        tags: ['Rendering & Runtime Performance', 'JIT'],
        explanation: 'Both studies come from one research group, and one of them measured Chrome only. The finding that JIT optimization matters for JavaScript but not for WebAssembly has no independent replication.'
    },
    {
        setup: 'A paper sorted the implicit type coercions seen in running JavaScript into likely harmless and potentially harmful.',
        question: 'Who decided which of those coercions were harmless?',
        a: 'A user survey',
        b: 'A crash log',
        c: 'The study authors',
        e: 'A type checker',
        mmr: 400,
        tags: ['JavaScript & the DOM', 'Type Coercion'],
        explanation: 'The researchers judged which coercions were likely harmless, and found that 98.85% were. A small set of rare coercions was potentially harmful. The harm label is a judgment by the study team, not a measured failure.'
    },
    {
        setup: 'A 2016 front-end tooling survey drew 4,715 responses from developers who chose to take part.',
        question: 'Who mostly answered that front-end tooling survey?',
        a: 'First-year students',
        b: 'Design managers',
        c: 'Experienced developers',
        e: 'Hiring recruiters',
        mmr: 400,
        tags: ['CSS & Layout', 'Preprocessors'],
        explanation: 'The respondents chose to take part, and most of them were experienced developers. A self-selected sample of experienced people can differ from front-end developers as a whole. The survey measured one year only.'
    },
    {
        setup: 'A study counted responsive layout failures on live production pages and tested manual spot checks against them.',
        question: 'What limits how far that responsive layout study reaches?',
        a: 'Many groups, many pages',
        b: 'One group, many pages',
        c: 'One group, few pages',
        e: 'Many groups, few pages',
        mmr: 400,
        tags: ['CSS & Layout', 'Responsive Design'],
        explanation: 'One research group studied 26 production pages. The sample is small, so the share of pages with failures and the share that spot checks missed are rough figures.'
    },
    {
        setup: 'One study measured the energy use of Angular and React.',
        question: 'How much less energy did Angular use than React in that study?',
        a: 'About a hundredth',
        b: 'About half',
        c: 'About a fifth',
        e: 'About nine tenths',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Framework Energy'],
        explanation: 'In that study, Angular used 21.66% less energy than React. Another study found Vue lowest in energy, so the rankings disagree between studies. Different versions and workloads move the rankings.'
    },
    {
        setup: 'You cite an npm study of dependency bloat, meaning dependencies whose code is never used, for your web app.',
        question: 'What did that npm bloat study leave unmeasured?',
        a: 'Indirect dependencies',
        b: 'Direct dependencies',
        c: 'Client-side bundles',
        e: 'CommonJS packages',
        mmr: 400,
        tags: ['Frameworks & Tooling', 'Bloat Scope'],
        explanation: 'The study measured server-side npm packages in the CommonJS format. It did not measure the bundles that ship to browsers, so the bloat share in a client bundle is unknown.'
    },
    {
        setup: 'Practitioners described the project timelines that their accessibility work had to fit into.',
        question: 'What problem did practitioners report with those project timelines?',
        a: 'They held too much slack',
        b: 'They followed legal deadlines',
        c: 'They ignored retroactive fixes',
        e: 'They tracked vendor releases',
        mmr: 400,
        tags: ['Accessibility', 'Process'],
        explanation: 'Practitioners reported timelines that did not account for retroactive change, so fixes after the build had no room. Priorities, timelines and budget strongly decided whether accessibility work succeeded. The evidence is practitioner self-report, not observed project outcomes.'
    },
    {
        format: 'standard',
        setup: 'Your web app uploads videos in the background. A study of real users found that packets waiting in the buffers of a busy internet link added over 200 ms in the median. Your clicks show such a delay, but only when an upload uses the full capacity of the user\'s link. Your users accept slower uploads.',
        question: 'Which change removes the extra delay of the clicks?',
        a: 'Move the server from 30 ms to 10 ms away from the users',
        b: 'Split each upload across several parallel TCP connections',
        c: 'Keep the upload speed below the capacity of the internet link',
        e: 'Send the clicks over a separate TCP connection on the same link',
        mmr: 400,
        tags: ['Load & Field Performance', 'Network Latency'],
        explanation: 'The delay appears only when an upload uses the full capacity of the link, because the packets of a click then wait in a queue behind the packets of the upload. An upload below that capacity leaves the queue short. A separate TCP connection for the clicks is tempting, but its packets usually wait in the same buffer of the same link. In the study, queueing under load added more than 200 ms in the median when it occurred, and it explained a large part of the latency variation. The study measured network latency, and not page load. It did not test this fix, so the fix is a conclusion from your own tests. Measure the click delay before and after the change.',
        intent: {
            learningObjective: 'Choose a change that removes the queueing delay that an upload adds to other requests.',
            assessmentType: 'practical-application',
            intendedAudience: 'a principal frontend engineer',
            requiredKnowledge: ['what network latency is', 'what a median is', 'the connections of one user share the internet link'],
            essentialContext: ['queueing on a busy link added over 200 ms in the median', 'the delay appears only when an upload uses the full capacity of the link', 'the users accept slower uploads'],
            misconceptionTested: 'a separate connection keeps the clicks away from the queue of the upload',
            evidenceClaimIds: ['frontend-54'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The distance to the server causes most of the delay.',
                    whyPlausible: 'A closer server does make each round trip shorter.',
                    whyIncorrect: 'It saves 20 ms, and the queue adds much more. The delay appears only at full capacity, and the distance does not change.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Parallel connections make room for the clicks.',
                    whyPlausible: 'Parallel connections do make some transfers faster.',
                    whyIncorrect: 'The connections still fill the same link, so the queue stays or grows.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A separate connection has its own queue.',
                    whyPlausible: 'A separate connection does prevent a wait behind the upload data inside one connection.',
                    whyIncorrect: 'The packets of the two connections usually wait in the same buffer of the internet link.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'Two studies compared the problems that blind and print-disabled users met on the web with WCAG guidance.',
        question: 'Which WCAG versions came out after both of those user studies?',
        a: 'WCAG 1.0 and 2.0',
        b: 'WCAG 1.0 only',
        c: 'WCAG 2.1 and 2.2',
        e: 'No later versions',
        mmr: 400,
        tags: ['Accessibility', 'Guideline Gaps'],
        explanation: 'Both studies predate WCAG 2.1 and 2.2. One compared 3,012 problems from 64 print-disabled users with WCAG 1.0 and 2.0 audits, and one found gaps for 11 blind users on web widgets. The later versions add criteria, so the gap needs a fresh measurement.'
    },
    {
        setup: 'A study set crowdsourced user ratings beside Google Core Web Vitals thresholds, and its authors compared the outcomes behind each.',
        question: 'Which outcome did Google\'s own threshold work use?',
        a: 'Lab crashes',
        b: 'Server uptime',
        c: 'Field engagement',
        e: 'Survey ratings',
        mmr: 400,
        tags: ['Load & Field Performance', 'Core Web Vitals'],
        explanation: 'Google\'s thresholds rest on field engagement, while this study measured rated quality of experience. That difference in outcome can explain why the thresholds did not show in the ratings. The study also did not test INP, which replaced FID.'
    },
];
exports.default = principalFrontendQuestions;
