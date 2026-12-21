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
        setup: 'Two trained evaluators audit the same page against WCAG and disagree on many success criteria.',
        question: 'How common is that disagreement?',
        a: 'Very rare',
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
        setup: 'Your team sets one page-speed budget and applies it to every page and every device.',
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
        setup: 'A page scores 98 in the lab. Field data shows mobile users leaving before it responds.',
        question: 'What does the lab score prove?',
        a: 'Real user speed',
        b: 'Server health',
        c: 'Little about mobile',
        e: 'Correct budget setting',
        mmr: 400,
        tags: ['Load & Field Performance', 'Mobile'],
        explanation: 'Quality-of-experience metrics designed for desktop do not estimate the mobile experience: metrics ' +
            'built around fast initiation or fast completion of page load fail there, and measuring only the ' +
            'above-the-fold area is not enough either. A lab number is a measurement of the lab. It is evidence about ' +
            'the desktop case at best, and about mobile it says very little.'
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
        setup: 'Your TypeScript codebase uses the any type, which switches off type checking, in many places.',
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
        setup: 'Search-based tools repair CSS presentation failures automatically, such as text that overflows after translation.',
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
        setup: 'A trivial npm package of a few lines sits in central files of many projects.',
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
        setup: 'An analysis of 91 CommonJS packages checked which of their 50,488 dependencies were bloated, meaning never used.',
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
        setup: 'A benchmark compared Angular, React, Vue, Svelte and Blazor as the input to their render loops grew. The largest gaps appeared only under some conditions.',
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
];
exports.default = principalFrontendQuestions;
