import type { Lesson } from './lesson.js';

// The lessons of Systems Integration, in one batch (QUIZ-991, E69). The bank has no
// categories file, so the area has no groups and the lessons read in this order.

// ---- QUIZ-991: lessons 1 to 13. ----

const breakingChangesInMinorVersions: Lesson = {
    id: 'breaking-changes-in-minor-versions',
    area: 'systems_integration',
    title: 'Breaking changes in minor versions',
    claimIds: ['systems_integration-01', 'systems_integration-02', 'systems_integration-20'],
    headings: {
        idea: 'Does the Version Number Tell the Truth?',
        show: 'What the Version Number Hides',
        apply: 'Taking an Update',
        close: 'Boss fight',
    },
    idea: 'Suppose that your integration depends on a provider web API and on a client library, and both use semantic versioning. A minor release of each comes out, and the plan is to take both with no full test, because the version number says that nothing breaks. Does the version number tell you the truth? This lesson looks at what studies of web APIs and Java libraries found when they compared the version number with the change.',
    show: {
        illustrative: false,
        alt: 'Of 3,075 web APIs that use semantic versioning, 517 consistently released a major version for a breaking change, and 1,970 sometimes released a breaking change in a minor or patch version. Almost half of the breaking changes that impact Maven clients arrive in non-major updates. Library developers did not adequately document the exceptions that precondition violations throw in behavioral breaking changes, in Java and Maven.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Web API versions against their breaking changes', '517 of 3,075 APIs consistently released a major version for a breaking change, and 1,970 sometimes broke in a minor or patch version', 'Open-source OpenAPI descriptions from GitHub'],
                ['Maven updates against client breaks', 'Almost half of the breaking changes that impact clients arrive in non-major updates', 'Java and Maven only'],
                ['Behavioral breaks against their documentation', 'The exceptions from precondition violations were not adequately documented', 'Java and Maven only'],
            ],
            claimIds: ['systems_integration-01', 'systems_integration-02', 'systems_integration-20'],
        },
    },
    // QUIZ-991. From the web API that the reader calls, to the library under it, to what its documentation leaves out.
    findings: [
        {
            heading: 'Web API versions against their breaking changes',
            text: 'Do web APIs that use semantic versioning signal their breaking changes? Many do not. The row looked at 3,075 APIs, from open-source OpenAPI descriptions mined from GitHub. Of these, 517 consistently released a major version for a breaking change, and 1,970 sometimes released a breaking change in a minor or patch version.',
            claimId: 'systems_integration-01',
            check: { statement: 'Of 3,075 web APIs with semantic versioning, 517 consistently released a major version for a breaking change.', verdict: 'True' },
            badge: 'Open-source OpenAPI descriptions from GitHub',
        },
        {
            heading: 'Maven updates against client breaks',
            text: 'What about the libraries that your client code calls? Almost half of the breaking changes that impact Maven clients arrive in non-major updates. Most behavioral breaking changes that fail client tests also arrive in non-major updates. The row covers Java and Maven only, so it gives no rate for other ecosystems.',
            claimId: 'systems_integration-02',
            check: { statement: 'Almost all breaking changes that impact Maven clients arrive in major updates.', verdict: 'False' },
            badge: 'Java and Maven only',
        },
        {
            heading: 'Behavioral breaks against their documentation',
            text: 'When a behavior change breaks you, does the library tell you what to expect? In behavioral breaking changes, library developers did not adequately document the exceptions that precondition violations throw. The row is about those exceptions, not about every part of the change. It also covers Java and Maven only.',
            claimId: 'systems_integration-20',
            check: { statement: 'In Java and Maven, library developers adequately documented the exceptions in behavioral breaking changes.', verdict: 'False' },
            badge: 'Java and Maven only',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Web APIs with semantic versioning, in a sample of 3,075: how many sometimes released a breaking change in a minor or patch version?',
                min: 0, max: 3075, low: 1970, high: 1970, unit: 'APIs', claimId: 'systems_integration-01',
                reveal: '1,970 of the 3,075 APIs sometimes released a breaking change in a minor or patch version. Only 517 consistently released a major version for a breaking change.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A provider web API and a Java client library that your integration uses both follow semantic versioning. Each publishes a minor release. Your plan is to take both with no client test, and to read the library documentation for any new exceptions. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take both minor releases with no test, because semantic versioning promises no breaking change.',
                claimId: 'systems_integration-01',
                feedback: 'The finding "Web API versions against their breaking changes" rules this out.',
            },
            {
                text: 'Test the Java library only after a major update, because only those break Maven clients.',
                claimId: 'systems_integration-02',
                feedback: 'The finding "Maven updates against client breaks" rules this out.',
            },
            {
                text: 'Rely on the library documentation to list the exceptions of a behavior change.',
                claimId: 'systems_integration-20',
                feedback: 'The finding "Behavioral breaks against their documentation" rules this out.',
            },
            {
                text: 'Run your client tests against every update, minor and patch included, and expect exceptions that the documentation does not name.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to version your own API, which the API design area covers, or how providers deprecate and remove operations.',
        seeLessonId: 'removal-without-warning',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const removalWithoutWarning: Lesson = {
    id: 'removal-without-warning',
    area: 'systems_integration',
    title: 'Removal without warning',
    claimIds: ['systems_integration-04', 'systems_integration-05', 'systems_integration-09'],
    headings: {
        idea: 'Will the Provider Warn You?',
        show: 'Deprecation, Removal and the Old Version',
        apply: 'Watching a Provider',
        close: 'Boss fight',
    },
    idea: 'Suppose that a provider marks an operation that your integration calls as deprecated. Do you drop everything and migrate, or wait, because deprecated operations seem to stay? And what about the operations that carry no mark at all? This lesson looks at how web API providers deprecate and remove operations, and at why a client often cannot stay where it is.',
    show: {
        illustrative: false,
        alt: 'Of 41,627 OpenAPI APIs, 0.6 percent deprecated operations before they removed them, and 24.6 percent removed operations with no warning. In the same dataset, 5.2 percent of explicitly deprecated operations ended with a removal. A web API client often cannot stay on the old version, because the provider stops serving it.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Deprecation first against removal with no warning', '0.6 percent deprecated operations first, and 24.6 percent removed operations with no warning', '41,627 OpenAPI and Swagger descriptions'],
                ['Deprecated operations against removed ones', '5.2 percent of explicitly deprecated operations ended with a removal', 'Same dataset'],
                ['Web API migration against library migration', 'The provider stops serving the old version, and web API migration has challenges of its own', 'Five web APIs, four providers, one case study'],
            ],
            claimIds: ['systems_integration-04', 'systems_integration-05', 'systems_integration-09'],
        },
    },
    // QUIZ-991. From the warning the reader hopes for, to what the mark means, to why waiting is not an option.
    findings: [
        {
            heading: 'Deprecation first against removal with no warning',
            text: 'How often does a provider warn you before it removes an operation? Few web API providers deprecate an operation before they remove it. Of 41,627 OpenAPI APIs, 0.6 percent deprecated operations first, and 24.6 percent removed operations with no warning. The row draws on OpenAPI and Swagger descriptions in public repositories.',
            claimId: 'systems_integration-04',
            check: { statement: 'Of 41,627 OpenAPI APIs, 0.6 percent deprecated operations before they removed them.', verdict: 'True' },
            badge: 'OpenAPI descriptions in public repositories',
        },
        {
            heading: 'Deprecated operations against removed ones',
            text: 'If an operation carries the deprecated mark, how likely is it to go? A deprecated web API operation is rarely removed. In the same dataset, 5.2 percent of explicitly deprecated operations ended with a removal. The row comes from the same OpenAPI and Swagger descriptions as the previous finding.',
            claimId: 'systems_integration-05',
            check: { statement: 'In one OpenAPI dataset, most explicitly deprecated operations ended with a removal.', verdict: 'False' },
            badge: 'Same OpenAPI dataset',
        },
        {
            heading: 'Web API migration against library migration',
            text: 'Why not stay on the old version until you are ready? A web API client often cannot stay on the old version, because the provider stops serving it. Web API migration also has challenges that library migration does not have. The row draws on five popular web APIs, four major providers and one case study.',
            claimId: 'systems_integration-09',
            check: { statement: 'A web API client can usually stay on the old version, as a library client can.', verdict: 'False' },
            badge: 'Five web APIs, four providers, one case',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Web APIs in public OpenAPI descriptions: what percent removed operations with no warning?',
                min: 0, max: 100, low: 24.6, high: 24.6, unit: '%', claimId: 'systems_integration-04',
                reveal: '24.6 percent of the 41,627 APIs removed operations with no warning. Only 0.6 percent deprecated operations first.',
            },
            {
                question: 'Explicitly deprecated web API operations in the same dataset: what percent ended with a removal?',
                min: 0, max: 100, low: 5.2, high: 5.2, unit: '%', claimId: 'systems_integration-05',
                reveal: '5.2 percent of the explicitly deprecated operations ended with a removal.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your integration calls a provider web API. Your monitor watches only the deprecation marks in the provider\'s OpenAPI description. When an operation gets the mark, your plan is to treat it as removed next week. Until then, you plan to stay on the old version for as long as you like. What do you do?',
        hook: true,
        options: [
            {
                text: 'Watch only the deprecation marks, because a provider deprecates an operation before it removes it.',
                claimId: 'systems_integration-04',
                feedback: 'The finding "Deprecation first against removal with no warning" rules this out.',
            },
            {
                text: 'Treat each deprecation mark as a removal next week.',
                claimId: 'systems_integration-05',
                feedback: 'The finding "Deprecated operations against removed ones" rules this out.',
            },
            {
                text: 'Stay on the old version until your team is ready to migrate.',
                claimId: 'systems_integration-09',
                feedback: 'The finding "Web API migration against library migration" rules this out.',
            },
            {
                text: 'Watch the whole description for removed operations, and plan each migration on the provider\'s schedule.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to deprecate your own API, which the API design area covers.',
        seeLessonId: 'the-provider-sets-the-pace',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const theProviderSetsThePace: Lesson = {
    id: 'the-provider-sets-the-pace',
    area: 'systems_integration',
    title: 'The provider sets the pace',
    claimIds: ['systems_integration-06', 'systems_integration-07', 'systems_integration-10'],
    headings: {
        idea: 'Which Library Breaks You Less?',
        show: 'How Often, Who, and on Whose Schedule',
        apply: 'Choosing a Dependency',
        close: 'Boss fight',
    },
    idea: 'Suppose that you choose between two libraries for an integration. One is small and quiet, and the other is large, popular and busy. Which one do you expect to break your code less often? This lesson looks at how often Java libraries break compatibility, which libraries break it most, and what web API clients say about the pace of change.',
    show: {
        illustrative: false,
        alt: 'About 15 percent of API changes in 317 Java libraries break compatibility, the frequency rises over time, and about 2.5 percent of clients are impacted. Libraries with more frequent breaking changes are larger, more popular and more active. Web API client developers report that the provider sets the pace of change and that they must follow it.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Breaking changes across 317 Java libraries', 'About 15 percent of API changes break compatibility, and about 2.5 percent of clients are impacted', '317 Java libraries, not web APIs'],
                ['Large, popular libraries against small, quiet ones', 'Libraries with more frequent breaking changes are larger, more popular and more active', 'Same 317 Java libraries'],
                ['The provider\'s pace against the client\'s', 'Client developers report that the provider sets the pace and they must follow it', 'Six interviews and a national survey'],
            ],
            claimIds: ['systems_integration-06', 'systems_integration-07', 'systems_integration-10'],
        },
    },
    // QUIZ-991. From how often a change breaks, to which libraries break most, to who sets the schedule.
    findings: [
        {
            heading: 'Breaking changes across 317 Java libraries',
            text: 'How often does a library change break compatibility? About 15 percent of API changes in 317 Java libraries break compatibility. The frequency of breaking changes rises over time, and about 2.5 percent of clients are impacted. The row covers Java libraries and their clients, not web APIs.',
            claimId: 'systems_integration-06',
            check: { statement: 'In 317 Java libraries, about 15 percent of API changes broke compatibility.', verdict: 'True' },
            badge: '317 Java libraries, not web APIs',
        },
        {
            heading: 'Large, popular libraries against small, quiet ones',
            text: 'Which libraries break most often? Libraries with more frequent breaking changes are larger, more popular and more active. The row comes from the same 317 Java libraries. It states an association, so it does not say that popularity causes the breaks.',
            claimId: 'systems_integration-07',
            check: { statement: 'In 317 Java libraries, the popular and active libraries had fewer breaking changes.', verdict: 'False' },
            badge: 'Same 317 Java libraries',
        },
        {
            heading: 'The provider\'s pace against the client\'s',
            text: 'Who decides when a web API client changes its code? Web API client developers report that the provider sets the pace of change and that they must follow it. The row draws on six interviewed developers and a national developer survey. It reports what developers say, not a measured schedule.',
            claimId: 'systems_integration-10',
            check: { statement: 'Web API client developers report that they set the pace of change of the APIs that they use.', verdict: 'False' },
            badge: 'Six interviews and a national survey',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'API changes in 317 Java libraries: about what percent break compatibility?',
                min: 0, max: 100, low: 15, high: 15, unit: '%', claimId: 'systems_integration-06',
                reveal: 'About 15 percent of the API changes broke compatibility, and the frequency rose over time.',
            },
            {
                question: 'The clients of those 317 Java libraries: about what percent are impacted by the breaking changes?',
                min: 0, max: 20, low: 2.5, high: 2.5, unit: '%', claimId: 'systems_integration-06',
                reveal: 'About 2.5 percent of the clients were impacted.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You pick a Java library for an integration, and the integration also calls a provider web API. Your plan is to skip compatibility checks on library upgrades and to pick the most popular library, because a popular library breaks its clients less often. For the web API, you plan to upgrade on your own schedule, once a year. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip compatibility checks on library upgrades, because library changes almost never break compatibility.',
                claimId: 'systems_integration-06',
                feedback: 'The finding "Breaking changes across 317 Java libraries" rules this out.',
            },
            {
                text: 'Pick the most popular library, and expect fewer breaking changes from it.',
                claimId: 'systems_integration-07',
                feedback: 'The finding "Large, popular libraries against small, quiet ones" rules this out.',
            },
            {
                text: 'Upgrade the web API client on your own yearly schedule.',
                claimId: 'systems_integration-10',
                feedback: 'The finding "The provider\'s pace against the client\'s" rules this out.',
            },
            {
                text: 'Check compatibility on each upgrade of any library, popular ones included, and budget for web API changes when the provider makes them.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to version or deprecate your own API, which the API design area covers.',
        seeLessonId: 'what-client-developers-ask-about',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const whatClientDevelopersAskAbout: Lesson = {
    id: 'what-client-developers-ask-about',
    area: 'systems_integration',
    title: 'What client developers ask about',
    claimIds: ['systems_integration-69', 'systems_integration-13', 'systems_integration-11'],
    headings: {
        idea: 'Where Will the Questions Come From?',
        show: 'What Web API Consumers Ask and Rate',
        apply: 'Starting With a New API',
        close: 'Boss fight',
    },
    idea: 'Suppose that you start an integration with a web API that you have never used. Where will the questions and the pain come from? You can guess from your last project, or you can look at what client developers asked and rated. This lesson looks at forum questions and surveys of web API consumers.',
    show: {
        illustrative: false,
        alt: 'About five dominant topics cover at least half of the questions that client developers ask about each web API, over 32 web APIs. Authorization is one of the main topics of questions from developers who build on web services, and authorization error is one of the issue types that web API users meet. The problems that web API consumers rate most critical are changes from API evolution and documentation that is missing or poor.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Questions per web API', 'About five dominant topics cover at least half of the questions about each API', '32 web APIs, 92,471 discussions'],
                ['Authorization against other topics', 'Authorization is one of the main topics, and authorization error is one of the issue types', 'Stack Overflow posts'],
                ['Evolution and documentation against other problems', 'API evolution changes and missing or poor documentation are rated most critical', 'A survey in Argentina, one case study'],
            ],
            claimIds: ['systems_integration-69', 'systems_integration-13', 'systems_integration-11'],
        },
    },
    // QUIZ-991. From where the questions cluster, to one topic in them, to the problems that consumers rate worst.
    findings: [
        {
            heading: 'Questions per web API',
            text: 'How spread out are the questions about one web API? About five dominant topics cover at least half of the questions that client developers ask about each web API. The row draws on 32 web APIs and 92,471 forum and Stack Overflow discussions. So the questions about one API cluster in a few places.',
            claimId: 'systems_integration-69',
            check: { statement: 'About five dominant topics cover at least half of the client questions about each web API.', verdict: 'True' },
            badge: '32 web APIs, 92,471 discussions',
        },
        {
            heading: 'Authorization against other topics',
            text: 'Which topic shows up across web services? Authorization is one of the main topics of questions from developers who build on web services. Authorization error is also one of the issue types that web API users meet. The row draws on Stack Overflow posts.',
            claimId: 'systems_integration-13',
            check: { statement: 'Authorization is a rare topic in the questions of developers who build on web services.', verdict: 'False' },
            badge: 'Stack Overflow posts',
        },
        {
            heading: 'Evolution and documentation against other problems',
            text: 'Which problems do consumers rate most critical? The problems that web API consumers rate most critical are changes from API evolution and documentation that is missing or poor. The row draws on a developer survey in Argentina and one case study of evolving APIs. Other lessons in this area look at each of the two problems.',
            claimId: 'systems_integration-11',
            check: { statement: 'Web API consumers rate changes from API evolution as one of their most critical problems.', verdict: 'True' },
            badge: 'A survey in Argentina, one case study',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team builds its first integration with a new web API. After the launch, the team\'s developers fill a log with questions about the API, and the lead must choose where the next sprint goes. Which cause of the trouble fits the clues?',
        clues: [
            { label: 'The log', text: 'Most of the questions in the log fall under a few topics, and failed authorization is one of them.' },
            { label: 'The provider', text: 'The provider status page showed no outage during the launch, and response times stayed normal.' },
            { label: 'What forums show', text: 'About five dominant topics cover at least half of the questions that client developers ask about each web API.', claimId: 'systems_integration-69' },
            { label: 'What users meet', text: 'Authorization error is one of the issue types that web API users meet.', claimId: 'systems_integration-13' },
        ],
        suspects: ['The questions spread evenly over the whole API', 'The provider had an outage', 'A few topics, authorization among them, hold most of the trouble'],
        culprit: 2,
        solution: 'A few topics, with authorization among them, fit each clue. The log clusters in a few topics, which rules out an even spread, and the status page rules out an outage. The clustering and the authorization errors match what forum and Stack Overflow studies found.',
        illustrative: true,
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You start an integration with a new web API. Your plan is to read every forum thread about the API before you write code, and to leave authorization until the end, because it is a small detail. You also rate the provider\'s API changes and its documentation as minor risks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Read every forum thread first, because the questions spread evenly over the API.',
                claimId: 'systems_integration-69',
                feedback: 'The finding "Questions per web API" rules this out.',
            },
            {
                text: 'Leave authorization until the end, because it rarely causes trouble.',
                claimId: 'systems_integration-13',
                feedback: 'The finding "Authorization against other topics" rules this out.',
            },
            {
                text: 'Rate API changes and poor documentation as minor risks.',
                claimId: 'systems_integration-11',
                feedback: 'The finding "Evolution and documentation against other problems" rules this out.',
            },
            {
                text: 'Start with the few topics where most questions fall, test authorization early, and plan for API changes and documentation gaps.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the documentation problems in detail, which the next lesson covers.',
        seeLessonId: 'when-the-documentation-fails-you',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};

const whenTheDocumentationFailsYou: Lesson = {
    id: 'when-the-documentation-fails-you',
    area: 'systems_integration',
    title: 'When the documentation fails you',
    claimIds: ['systems_integration-15', 'systems_integration-16', 'systems_integration-17'],
    headings: {
        idea: 'Is the Documentation Your Guide?',
        show: 'What Developers Report About API Documentation',
        apply: 'Learning a System You Do Not Own',
        close: 'Boss fight',
    },
    idea: 'Suppose that you must connect to a customer system, and its API documentation is your only guide. The first calls return what the documentation promised, but later calls behave in ways that it never mentions. Is that bad luck, or the usual case? This lesson looks at what developers report when they learn a new API.',
    show: {
        illustrative: false,
        alt: 'The most severe obstacles that developers meet when they learn a new API concern its documentation and other learning resources. Ambiguity, incompleteness and incorrectness are the most severe problems in API documentation, and developers name several documentation problems as blockers that made them change to another API. API behavior that the documentation does not explain is a distinct obstacle to learning an API.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Documentation against other learning obstacles', 'The most severe obstacles concern documentation and other learning resources', 'Over 440 Microsoft developers, and 323 developers'],
                ['Ambiguous, incomplete and incorrect documentation', 'The most severe documentation problems, and some made developers change API', 'Two surveys, 323 developers'],
                ['Behavior the documentation does not explain', 'A distinct obstacle to learning an API', 'Microsoft developers'],
            ],
            claimIds: ['systems_integration-15', 'systems_integration-16', 'systems_integration-17'],
        },
    },
    // QUIZ-991. From the obstacle in general, to the documentation problems that hurt most, to what it leaves unsaid.
    findings: [
        {
            heading: 'Documentation against other learning obstacles',
            text: 'What is the hardest part of learning a new API? The most severe obstacles that developers meet when they learn a new API concern its documentation and other learning resources. The row draws on over 440 Microsoft developers, and on 323 developers. It is the one strong row in this lesson.',
            claimId: 'systems_integration-15',
            check: { statement: 'Developers rate the design of the API, not its documentation, as the most severe learning obstacle.', verdict: 'False' },
            badge: 'Over 440 Microsoft developers, and 323 more',
        },
        {
            heading: 'Ambiguous, incomplete and incorrect documentation',
            text: 'Which documentation problems hurt most? Ambiguity, incompleteness and incorrectness are the most severe problems in API documentation. Developers also name several documentation problems as blockers that made them change to another API. The row draws on two surveys with 323 developers and 179 documentation units.',
            claimId: 'systems_integration-16',
            check: { statement: 'Developers named some documentation problems as blockers that made them change to another API.', verdict: 'True' },
            badge: 'Two surveys, 323 developers',
        },
        {
            heading: 'Behavior the documentation does not explain',
            text: 'What if the documentation is silent on a behavior? API behavior that the documentation does not explain is a distinct obstacle to learning an API. The row draws on Microsoft developers. It names this obstacle apart from the other problems of documentation.',
            claimId: 'systems_integration-17',
            check: { statement: 'Microsoft developers named API behavior that the documentation does not explain as a distinct obstacle.', verdict: 'True' },
            badge: 'Microsoft developers',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A team connects to a vendor API. After two weeks, one workflow still does not run, and the team talks about a change to another vendor. Which cause fits the clues?',
        clues: [
            { label: 'The team', text: 'The team built three integrations with other vendors last year, each on time.' },
            { label: 'The calls', text: 'Each call returns a valid response, and the vendor service reports no outage.' },
            { label: 'The documentation', text: 'The guide for the workflow leaves out two steps, and one example contradicts the reference page.' },
            { label: 'What developers report', text: 'Developers name several documentation problems as blockers that made them change to another API.', claimId: 'systems_integration-16' },
        ],
        suspects: ['The team lacks integration skill', 'The vendor service is down', 'The documentation is incomplete and incorrect'],
        culprit: 2,
        solution: 'The documentation fits each clue. It leaves out steps and contradicts itself, which matches the incompleteness and incorrectness that developers rate as the most severe documentation problems. The team\'s record and the healthy service rule out the other suspects.',
        illustrative: true,
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You must connect to a customer API, and its documentation is your only guide. Your plan is to write the integration from the documentation alone and to treat any behavior that it does not explain as a bug in your code. If the documentation turns out to be poor, you plan to push on, because no one changes API over documentation. What do you do?',
        hook: true,
        options: [
            {
                text: 'Plan the integration from the documentation alone, because documentation is a minor part of learning an API.',
                claimId: 'systems_integration-15',
                feedback: 'The finding "Documentation against other learning obstacles" rules this out.',
            },
            {
                text: 'Push on through poor documentation, because developers do not change API over it.',
                claimId: 'systems_integration-16',
                feedback: 'The finding "Ambiguous, incomplete and incorrect documentation" rules this out.',
            },
            {
                text: 'Treat any behavior that the documentation does not explain as a bug in your own code.',
                claimId: 'systems_integration-17',
                feedback: 'The finding "Behavior the documentation does not explain" rules this out.',
            },
            {
                text: 'Test each call against the real system early, and record the behavior that the documentation leaves out.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a provider writes its documentation, or how to document your own API.',
        seeLessonId: 'bad-data-at-the-boundary',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};

const badDataAtTheBoundary: Lesson = {
    id: 'bad-data-at-the-boundary',
    area: 'systems_integration',
    title: 'Bad data at the boundary',
    claimIds: ['systems_integration-12', 'systems_integration-21', 'systems_integration-22'],
    headings: {
        idea: 'Whose Side of the Boundary Is It On?',
        show: 'Where the Data Faults Sit',
        apply: 'Checking Data at the Boundary',
        close: 'Boss fight',
    },
    idea: 'Suppose that an integration starts to fail after launch, and the error log fills up. Is the provider broken, or is the fault on your side of the boundary? And when data flows on into a pipeline, which kind of fault is most common? This lesson looks at faults in the API traffic of a payment provider and in data pipelines.',
    show: {
        illustrative: false,
        alt: 'In 2.43 million API error responses at a payment provider, most integration faults trace to invalid or missing request data from the consumer. Incorrect data types are the leading root cause of data-related issues in data pipelines, at 33 percent, and data integration and ingestion are the most frequent topic of developer questions, at 47 percent. Compatibility issues form a separate problem area in data pipelines.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Consumer data against provider faults', 'Most integration faults trace to invalid or missing request data from the consumer', 'One payment provider, 40 consumers surveyed'],
                ['Data types against other root causes', 'Incorrect data types lead the root causes at 33 percent, and ingestion leads the questions at 47 percent', 'GitHub projects and Stack Overflow posts'],
                ['Compatibility against the processing stages', 'Compatibility issues form a separate problem area', 'Same study'],
            ],
            claimIds: ['systems_integration-12', 'systems_integration-21', 'systems_integration-22'],
        },
    },
    // QUIZ-991. From the request that the reader sends, to the data inside the pipeline, to the area that the stages miss.
    findings: [
        {
            heading: 'Consumer data against provider faults',
            text: 'Where do the faults in an API integration come from? In 2.43 million API error responses at a payment provider, most integration faults trace to invalid or missing request data from the consumer. Consumers also name missing guidance on error recovery as a main challenge. The row covers one payment provider, with a survey of 40 consumers.',
            claimId: 'systems_integration-12',
            check: { statement: 'At one payment provider, most integration faults traced to invalid or missing request data from consumers.', verdict: 'True' },
            badge: 'One payment provider, 40 consumers surveyed',
        },
        {
            heading: 'Data types against other root causes',
            text: 'Once the data is inside a pipeline, what goes wrong most often? Incorrect data types are the leading root cause of data-related issues in data pipelines, at 33 percent. Data integration and ingestion are the most frequent topic of developer questions, at 47 percent. The row draws on GitHub projects and Stack Overflow posts.',
            claimId: 'systems_integration-21',
            check: { statement: 'Incorrect data types were the leading root cause of data-related issues in data pipelines.', verdict: 'True' },
            badge: 'GitHub projects and Stack Overflow posts',
        },
        {
            heading: 'Compatibility against the processing stages',
            text: 'Do all these problems sit inside the usual stages of a pipeline? Compatibility issues form a separate problem area in data pipelines, in addition to the usual processing stages. The row comes from the same study as the previous finding. It names compatibility as an area of its own.',
            claimId: 'systems_integration-22',
            check: { statement: 'Compatibility issues in data pipelines fall inside the usual processing stages.', verdict: 'False' },
            badge: 'Same study as the data type finding',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Data-related issues in data pipelines: what percent trace to incorrect data types?',
                min: 0, max: 100, low: 33, high: 33, unit: '%', claimId: 'systems_integration-21',
                reveal: '33 percent trace to incorrect data types, the leading root cause.',
            },
            {
                question: 'Developer questions about data pipelines: what percent are about data integration and ingestion?',
                min: 0, max: 100, low: 47, high: 47, unit: '%', claimId: 'systems_integration-21',
                reveal: '47 percent are about data integration and ingestion, the most frequent topic.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your integration with a payment provider returns many errors after launch. Your plan is to blame the provider and wait for its fix. Downstream, your data pipeline checks each processing stage, but it does not check data types or compatibility. What do you do?',
        hook: true,
        options: [
            {
                text: 'Wait for the provider to fix its API, because the errors come from its side.',
                claimId: 'systems_integration-12',
                feedback: 'The finding "Consumer data against provider faults" rules this out.',
            },
            {
                text: 'Leave data types unchecked, because they rarely cause pipeline issues.',
                claimId: 'systems_integration-21',
                feedback: 'The finding "Data types against other root causes" rules this out.',
            },
            {
                text: 'Check only the processing stages, because every pipeline problem sits in one of them.',
                claimId: 'systems_integration-22',
                feedback: 'The finding "Compatibility against the processing stages" rules this out.',
            },
            {
                text: 'Validate your own request data and the data types at the boundary, and add compatibility checks beside the stage checks.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover schema change inside one database that you own, which the databases area covers.',
        seeLessonId: 'a-shared-standard-is-not-enough',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const aSharedStandardIsNotEnough: Lesson = {
    id: 'a-shared-standard-is-not-enough',
    area: 'systems_integration',
    title: 'A shared standard is not enough',
    claimIds: ['systems_integration-23', 'systems_integration-24', 'systems_integration-26'],
    headings: {
        idea: 'Does the Standard Do the Work?',
        show: 'Three Places a Standard Fell Short',
        apply: 'Planning an Exchange',
        close: 'Boss fight',
    },
    idea: 'Suppose that two hospitals agree on a data standard, and the integration plan says that their systems will now interoperate. The contract is signed, and the plan has no time for data mapping. Is the standard enough? This lesson looks at three healthcare studies where organizations used one standard or one model, and at what still broke.',
    show: {
        illustrative: false,
        alt: 'Laboratory results exchanged between two institutions over a standard HL7 platform lost the specimen source, carried inconsistent units and reference ranges, and used discordant LOINC codes. A common data model did not give patient-level interoperability between two organizations, because they had no uniform patient identifiers, used different vocabularies and mapped source data differently. Independent implementations of one exchange standard interpret identical valid input differently: 59 parser differentials across seven FHIR implementations.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Laboratory results across two institutions', 'Lost specimen source, inconsistent units and reference ranges, discordant LOINC codes', 'One case report, nine laboratory tests'],
                ['A common data model across two organizations', 'No patient-level interoperability: no uniform identifiers, different vocabularies, different mapping', 'Five patients, two organizations'],
                ['Seven implementations of one standard', '59 parser differentials on identical valid input', 'One differential fuzzing study'],
            ],
            claimIds: ['systems_integration-23', 'systems_integration-24', 'systems_integration-26'],
        },
    },
    // QUIZ-991. From one message on a standard platform, to a shared model, to the implementations that read the standard.
    findings: [
        {
            heading: 'Laboratory results across two institutions',
            text: 'What happens to a lab result that crosses a standard platform? Laboratory results exchanged between two institutions over a standard HL7 platform lost the specimen source. They carried inconsistent units and reference ranges, and used discordant LOINC codes. The row is one case report on nine laboratory tests, and a national FHIR rollout showed the same mapping problems.',
            claimId: 'systems_integration-23',
            check: { statement: 'In one case report, results sent over a standard HL7 platform kept consistent units and codes.', verdict: 'False' },
            badge: 'One case report, nine laboratory tests',
        },
        {
            heading: 'A common data model across two organizations',
            text: 'What about a common data model? A common data model did not give patient-level interoperability between two organizations. They had no uniform patient identifiers, used different vocabularies and mapped source data differently. The row covers five patients in two organizations, and a separate study reports patient matching as a barrier in 58 percent of hospitals in one state.',
            claimId: 'systems_integration-24',
            check: { statement: 'A common data model gave two organizations patient-level interoperability with no uniform patient identifiers.', verdict: 'False' },
            badge: 'Five patients, two organizations',
        },
        {
            heading: 'Seven implementations of one standard',
            text: 'If the mapping is right, do two systems at least read one message the same way? Independent implementations of one exchange standard interpret identical valid input differently. The row found 59 parser differentials across seven FHIR implementations. It is one differential fuzzing study.',
            claimId: 'systems_integration-26',
            check: { statement: 'One study found 59 parser differentials across seven FHIR implementations.', verdict: 'True' },
            badge: 'One differential fuzzing study',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Seven FHIR implementations fed identical valid input: how many parser differentials did one study find?',
                min: 0, max: 200, low: 59, high: 59, unit: 'differentials', claimId: 'systems_integration-26',
                reveal: 'One differential fuzzing study found 59 parser differentials across the seven implementations.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your customer and its partner both adopt HL7 FHIR. Your plan has no time for unit or code mapping and no plan for patient matching, because the standard makes the systems interoperate. It also tests against one partner implementation only. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the unit and code mapping, because the standard platform carries the data whole.',
                claimId: 'systems_integration-23',
                feedback: 'The finding "Laboratory results across two institutions" rules this out.',
            },
            {
                text: 'Skip patient matching, because a common model links patients across organizations.',
                claimId: 'systems_integration-24',
                feedback: 'The finding "A common data model across two organizations" rules this out.',
            },
            {
                text: 'Test against one implementation, because every implementation reads valid input the same way.',
                claimId: 'systems_integration-26',
                feedback: 'The finding "Seven implementations of one standard" rules this out.',
            },
            {
                text: 'Budget time for data mapping and patient matching, and test against the implementation of each partner.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the attacks that parser differentials enable, which the security area covers, or whether interoperability improves care, which the ledger grades as contested.',
        seeLessonId: 'connecting-to-a-legacy-system',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const connectingToALegacySystem: Lesson = {
    id: 'connecting-to-a-legacy-system',
    area: 'systems_integration',
    title: 'Connecting to a legacy system',
    claimIds: ['systems_integration-32', 'systems_integration-33', 'systems_integration-34'],
    headings: {
        idea: 'What Waits at the Old End?',
        show: 'What Practitioners Report About Legacy Systems',
        apply: 'Planning Around a Legacy System',
        close: 'Boss fight',
    },
    idea: 'Suppose that your integration must take data from a legacy system at a customer site. The team that maintains it is small, the code is old, and your integration needs the data in near real time. Where will the trouble come from, and will a modernization method from the research literature help? This lesson looks at what practitioners and researchers report about legacy systems.',
    show: {
        illustrative: false,
        alt: 'Difficulty in understanding the code and a shortage of people who know the technology are the main reported challenges of maintaining a legacy system, and maintenance cost drives the decision about its future. Practitioners describe large legacy landscapes as fragmented and inflexible, and report difficulty in a move from batch processing to near real-time. 97 percent of academic methods for legacy modernization were judged unfit for industrial purposes.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Code knowledge against other maintenance challenges', 'Understanding the code and a shortage of people who know the technology are the main challenges', 'One survey of 33 professionals'],
                ['Batch processing against near real time', 'Fragmented, inflexible landscapes, and difficulty in a move to near real-time', '16 interviews, government and large enterprises'],
                ['Academic methods against industrial use', '97 percent judged unfit for industrial purposes', 'One dissertation, one mapping study'],
            ],
            claimIds: ['systems_integration-32', 'systems_integration-33', 'systems_integration-34'],
        },
    },
    // QUIZ-991. From the system itself, to the landscape around it, to the methods offered to change it.
    findings: [
        {
            heading: 'Code knowledge against other maintenance challenges',
            text: 'What makes a legacy system hard to maintain? Difficulty in understanding the code and a shortage of people who know the technology are the main reported challenges. Maintenance cost drives the decision about the future of the system. The row is one survey of 33 professionals.',
            claimId: 'systems_integration-32',
            check: { statement: 'In one survey, professionals named difficulty in understanding the code as a main legacy challenge.', verdict: 'True' },
            badge: 'One survey of 33 professionals',
        },
        {
            heading: 'Batch processing against near real time',
            text: 'What does a large legacy landscape look like from the inside? Practitioners describe large legacy landscapes as fragmented and inflexible, made of many dispersed and fragile applications. They also report difficulty in a move from batch processing to near real-time. The row draws on 16 interviews in government and large enterprises.',
            claimId: 'systems_integration-33',
            check: { statement: 'Practitioners report that a move from batch processing to near real-time is easy in large legacy landscapes.', verdict: 'False' },
            badge: '16 interviews, government and large enterprises',
        },
        {
            heading: 'Academic methods against industrial use',
            text: 'Can a method from the research literature carry the modernization? Academic methods for legacy modernization rarely fit industry, with 97 percent judged unfit for industrial purposes. The literature also lacks empirical studies of their benefits. The row draws on one dissertation and one mapping study.',
            claimId: 'systems_integration-34',
            check: { statement: '97 percent of academic legacy modernization methods were judged unfit for industrial purposes.', verdict: 'True' },
            badge: 'One dissertation, one mapping study',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Academic methods for legacy modernization: what percent were judged unfit for industrial purposes?',
                min: 0, max: 100, low: 97, high: 97, unit: '%', claimId: 'systems_integration-34',
                reveal: '97 percent were judged unfit for industrial purposes, and the literature lacks empirical studies of their benefits.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your integration must read near real-time data from a legacy system. Your plan assumes that people who know the old technology are easy to find, and that the batch feed can move to near real time with a small change. It also follows an academic modernization method to guide the work. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count on finding people who know the old technology when you need them.',
                claimId: 'systems_integration-32',
                feedback: 'The finding "Code knowledge against other maintenance challenges" rules this out.',
            },
            {
                text: 'Plan the move from batch processing to near real time as a small change.',
                claimId: 'systems_integration-33',
                feedback: 'The finding "Batch processing against near real time" rules this out.',
            },
            {
                text: 'Follow an academic modernization method, because the research has shown that it works in industry.',
                claimId: 'systems_integration-34',
                feedback: 'The finding "Academic methods against industrial use" rules this out.',
            },
            {
                text: 'Find the people who know the system first, and plan the move to near real time as a large piece of work of its own.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the outcome of a migration to microservices, which the system design area covers, or the choice between an incremental migration and a single cutover.',
        seeLessonId: 'integration-is-an-organizational-problem',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const integrationIsAnOrganizationalProblem: Lesson = {
    id: 'integration-is-an-organizational-problem',
    area: 'systems_integration',
    title: 'Integration is an organizational problem',
    claimIds: ['systems_integration-39', 'systems_integration-42', 'systems_integration-30'],
    headings: {
        idea: 'Is the Tool the Problem?',
        show: 'What Studies of Enterprise Integration Report',
        apply: 'Unblocking an Integration',
        close: 'Boss fight',
    },
    idea: 'Suppose that an integration project stalls, and the first idea in the room is a new middleware product. The tool is not cheap, but it is easy to buy, and it feels like progress. Is the tool the problem? This lesson looks at what practitioners and qualitative studies report about the challenges of enterprise integration.',
    show: {
        illustrative: false,
        alt: 'Most challenges of enterprise systems integration are social and organizational, and management and governance problems affect an integration from design through maintenance. The value of integration is usually assumed with no evidence, and practitioners report downsides of application integration as well as benefits. Practitioners value their legacy systems highly, and the challenges of modernization that they report are business and organizational as well as technical.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Social and organizational challenges against technical ones', 'Most challenges are social and organizational, and governance problems last from design through maintenance', 'Qualitative studies, including a 20-year ERP case'],
                ['The assumed value of integration against the reported one', 'The value is usually assumed with no evidence, and practitioners report downsides as well as benefits', '51 interviews, 926 responses, three organizations'],
                ['The owners of the legacy system', 'Practitioners value their legacy systems highly, and report business and organizational challenges', '26 interviews and 198 survey responses'],
            ],
            claimIds: ['systems_integration-39', 'systems_integration-42', 'systems_integration-30'],
        },
    },
    // QUIZ-991. From where the challenges come from, to whether integration pays, to the people at the old end.
    findings: [
        {
            heading: 'Social and organizational challenges against technical ones',
            text: 'Where do the challenges of enterprise integration come from? Most challenges of enterprise systems integration are social and organizational. Management and governance problems affect an integration from design through maintenance. The row draws on qualitative studies: a 20-year ERP case, nine integration professionals, a banking case and 35 interviews.',
            claimId: 'systems_integration-39',
            check: { statement: 'Most challenges of enterprise systems integration are technical.', verdict: 'False' },
            badge: 'Qualitative studies, including a 20-year ERP case',
        },
        {
            heading: 'The assumed value of integration against the reported one',
            text: 'Is an integration always worth it? The value of integration is usually assumed with no evidence. Practitioners report downsides of application integration as well as benefits. The row draws on 51 interviews and 926 survey responses in three organizations.',
            claimId: 'systems_integration-42',
            check: { statement: 'Practitioners in three organizations reported only benefits of application integration.', verdict: 'False' },
            badge: '51 interviews, 926 responses, three organizations',
        },
        {
            heading: 'The owners of the legacy system',
            text: 'And what about the old system at the far end of the integration? Practitioners value their legacy systems highly. The challenges of modernization that they report are business and organizational as well as technical. The row draws on 26 interviews and 198 survey responses.',
            claimId: 'systems_integration-30',
            check: { statement: 'Practitioners value their legacy systems highly.', verdict: 'True' },
            badge: '26 interviews and 198 survey responses',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A project to connect the ERP system of a customer to a new service has stalled for three months. The steering group asks why. Which cause fits the clues?',
        clues: [
            { label: 'The pilot', text: 'The middleware and the ERP system passed every technical test in the pilot.' },
            { label: 'The meetings', text: 'No one owns the decision on which system holds the customer record, and two departments disagree about it.' },
            { label: 'What studies report', text: 'Most challenges of enterprise systems integration are social and organizational.', claimId: 'systems_integration-39' },
        ],
        suspects: ['The middleware product is wrong', 'The ERP system is technically unfit', 'Ownership and governance are unresolved'],
        culprit: 2,
        solution: 'Unresolved ownership and governance fit each clue. The pilot passed its technical tests, which rules out the middleware and the ERP system. The disagreement over the customer record is the kind of social and organizational challenge that studies report most often.',
        illustrative: true,
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An enterprise integration project stalls. Your plan is to buy a new middleware product and to promise the sponsor clear benefits from the integration. It treats the team that runs the legacy system as a group that wants its system gone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Buy the new middleware, because the integration is a technical problem.',
                claimId: 'systems_integration-39',
                feedback: 'The finding "Social and organizational challenges against technical ones" rules this out.',
            },
            {
                text: 'Promise clear benefits, because an integration always pays.',
                claimId: 'systems_integration-42',
                feedback: 'The finding "The assumed value of integration against the reported one" rules this out.',
            },
            {
                text: 'Treat the legacy team as a group that wants its system replaced.',
                claimId: 'systems_integration-30',
                feedback: 'The finding "The owners of the legacy system" rules this out.',
            },
            {
                text: 'Settle ownership and governance first, state the expected downsides as well as the benefits, and bring in the legacy team as owners of a valued system.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the partnership between two separate firms, which the next lesson covers.',
        seeLessonId: 'partners-pressure-and-trust',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};

const partnersPressureAndTrust: Lesson = {
    id: 'partners-pressure-and-trust',
    area: 'systems_integration',
    title: 'Partners, pressure and trust',
    claimIds: ['systems_integration-47', 'systems_integration-49', 'systems_integration-50'],
    headings: {
        idea: 'Can You Order a Partner to Integrate?',
        show: 'Sort the Comparisons',
        apply: 'Bringing Partners On',
        close: 'Boss fight',
    },
    idea: 'Suppose that your customer is the largest buyer of its suppliers, and it wants every supplier on its new integration. The simplest plan is an order: connect by the end of the quarter, or lose the contract. Will the suppliers use the system, and will they use it well? This lesson looks at research on electronic data interchange (EDI) between firms.',
    show: {
        illustrative: false,
        alt: 'Three comparisons from EDI research. Coercive power that forces a trading partner onto an interorganizational system does not raise its use, while trust and reciprocal investment by the stronger partner do. External pressure and organizational readiness predict the intent to adopt EDI more strongly than perceived benefits. Firms that adopt on their own initiative integrate the exchanged data into their internal applications better than firms that adopt under partner pressure.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each comparison by the side that did better in its study.',
            bins: ['The first one did better', 'The second one did better'],
            cards: [
                { label: 'Coercive power, against trust and reciprocal investment, for the use of EDI', bin: 1, result: 'Trust and reciprocal investment by the stronger partner raised use. Coercive power did not.' },
                { label: 'External pressure and readiness, against perceived benefits, for the intent to adopt EDI', bin: 0, result: 'External pressure and organizational readiness predicted the intent more strongly.' },
                { label: 'Adoption on its own initiative, against adoption under partner pressure, for internal data integration', bin: 0, result: 'Firms that adopted on their own initiative integrated the exchanged data better.' },
            ],
        },
    },
    // QUIZ-991. From the order the reader is tempted to give, to what drives the intent to adopt, to what happens after.
    findings: [
        {
            heading: 'Coercive power against trust and investment',
            text: 'Does an order from a stronger partner raise use of an interorganizational system? Coercive power that forces a trading partner onto the system does not raise its use. Trust and reciprocal investment by the stronger partner do. The row covers EDI between buyers and suppliers, and one of its sources surveyed 233 suppliers.',
            claimId: 'systems_integration-47',
            check: { statement: 'Coercive power that forces a trading partner onto an EDI system raises its use.', verdict: 'False' },
            badge: 'EDI between buyers and suppliers',
        },
        {
            heading: 'Pressure and readiness against perceived benefits',
            text: 'What predicts whether a firm intends to adopt EDI at all? External pressure and organizational readiness predict the intent to adopt EDI more strongly than perceived benefits. Institutional pressures also influence that intent. The row draws on survey studies of purchasing managers and executives.',
            claimId: 'systems_integration-49',
            check: { statement: 'External pressure and organizational readiness predicted the intent to adopt EDI more strongly than perceived benefits.', verdict: 'True' },
            badge: 'Surveys of purchasing managers and executives',
        },
        {
            heading: 'Own initiative against partner pressure',
            text: 'Pressure predicts the intent to adopt, but what happens after the adoption? Firms that adopt an interorganizational system on their own initiative integrate the exchanged data into their internal applications better than firms that adopt under partner pressure. The row draws on 201 firms with matched respondents. It measures how well the data gets into internal applications, not whether a firm adopts.',
            claimId: 'systems_integration-50',
            check: { statement: 'Firms that adopted under partner pressure integrated the exchanged data internally better than self-initiated adopters.', verdict: 'False' },
            badge: '201 firms with matched respondents',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your customer, the largest buyer of its suppliers, wants them all on a new integration. The plan is to order each supplier to connect by the end of the quarter, and to sell the integration by its benefits alone. It expects suppliers that connect under the order to feed the data into their own systems as well as volunteers do. What do you do?',
        hook: true,
        options: [
            {
                text: 'Order the suppliers to connect, because the power of the buyer will make them use the system.',
                claimId: 'systems_integration-47',
                feedback: 'The finding "Coercive power against trust and investment" rules this out.',
            },
            {
                text: 'Lead with the benefits, because perceived benefits drive the intent to adopt most.',
                claimId: 'systems_integration-49',
                feedback: 'The finding "Pressure and readiness against perceived benefits" rules this out.',
            },
            {
                text: 'Expect suppliers that connect under pressure to integrate the data as well as volunteers.',
                claimId: 'systems_integration-50',
                feedback: 'The finding "Own initiative against partner pressure" rules this out.',
            },
            {
                text: 'Build trust, invest in the suppliers\' side of the link, and help each supplier get ready before it connects.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether EDI delivers consistent benefits to the firms that adopt it, which the ledger grades as contested.',
        seeLessonId: 'sign-on-across-an-organization-boundary',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const signOnAcrossAnOrganizationBoundary: Lesson = {
    id: 'sign-on-across-an-organization-boundary',
    area: 'systems_integration',
    title: 'Sign-on across an organization boundary',
    claimIds: ['systems_integration-54', 'systems_integration-55', 'systems_integration-57'],
    headings: {
        idea: 'Is Federation One Afternoon of Work?',
        show: 'Adoption, Barriers and Conformance',
        apply: 'Planning a Federation',
        close: 'Boss fight',
    },
    idea: 'Suppose that your customer wants its staff to sign in to your product with their own company accounts. Both sides support a standard federation protocol, so the plan gives the work one afternoon. Will one afternoon do? This lesson looks at the adoption of federated identity between organizations, and at how closely identity providers follow their standards.',
    show: {
        illustrative: false,
        alt: 'Federated identity between organizations stayed far below the adoption that was predicted for a decade, although the technology was mature. The main barriers are trust between partners, the cost of contracts, liability and complexity. An average OAuth provider leaves 34 percent of the security specifications unimplemented, and 7 of 14 providers fully comply with the native-app best practice.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Predicted adoption against actual adoption', 'Far below the predicted adoption for a decade, with mature technology', 'Several studies, some in Norwegian oil and gas'],
                ['Trust and contracts against technology', 'Trust, the cost of contracts, liability and complexity are the main barriers', 'Same studies'],
                ['Standards against what providers implement', 'An average OAuth provider leaves 34 percent of the security specifications unimplemented, and 7 of 14 fully comply with the native-app best practice', 'Conformance only'],
            ],
            claimIds: ['systems_integration-54', 'systems_integration-55', 'systems_integration-57'],
        },
    },
    // QUIZ-991. From how far federation spread, to what held it back, to how closely providers follow the standard.
    findings: [
        {
            heading: 'Predicted adoption against actual adoption',
            text: 'How widely did federated identity between organizations spread? It stayed far below the adoption that was predicted for a decade, although the technology was mature. The row draws on surveys, a literature review and interview studies, several in the Norwegian oil and gas industry. The ledger grades it strong.',
            claimId: 'systems_integration-54',
            check: { statement: 'Federated identity between organizations stayed far below its predicted adoption, although the technology was mature.', verdict: 'True' },
            badge: 'Several studies, some in Norwegian oil and gas',
        },
        {
            heading: 'Trust and contracts against technology',
            text: 'If the technology was mature, what held adoption back? The main barriers to federated identity between organizations are trust between partners, the cost of contracts, liability and complexity. Some benefits of adoption are offset by its challenges. The row draws on the same studies as the previous finding.',
            claimId: 'systems_integration-55',
            check: { statement: 'The main reported barrier to federated identity between organizations was immature technology.', verdict: 'False' },
            badge: 'Same studies as the adoption finding',
        },
        {
            heading: 'Standards against what providers implement',
            text: 'Once both sides sign the agreements, does each identity provider follow the standard? Identity providers diverge from the standards that they implement. An average OAuth provider leaves 34 percent of the security specifications unimplemented, and 7 of 14 providers fully comply with the native-app best practice. The row measures conformance only, and what the gaps expose belongs to the security area.',
            claimId: 'systems_integration-57',
            check: { statement: 'An average OAuth provider leaves 34 percent of the security specifications unimplemented.', verdict: 'True' },
            badge: 'Conformance only',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'OAuth providers and their security specifications: what percent does an average provider leave unimplemented?',
                min: 0, max: 100, low: 34, high: 34, unit: '%', claimId: 'systems_integration-57',
                reveal: 'An average OAuth provider leaves 34 percent of the security specifications unimplemented.',
            },
            {
                question: 'Identity providers checked against the native-app best practice: how many of 14 fully comply?',
                min: 0, max: 14, low: 7, high: 7, unit: 'providers', claimId: 'systems_integration-57',
                reveal: '7 of the 14 providers fully comply with the native-app best practice.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your customer wants its staff to sign in with their company accounts. Your plan gives the work one afternoon, because both sides support a standard protocol and the technology is mature. It has no time for agreements on trust or liability, and it assumes that the identity provider of the customer follows the standard in full. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect partners to adopt the federation readily, because the technology is mature.',
                claimId: 'systems_integration-54',
                feedback: 'The finding "Predicted adoption against actual adoption" rules this out.',
            },
            {
                text: 'Skip the agreements on trust and liability, because federation is a technical task.',
                claimId: 'systems_integration-55',
                feedback: 'The finding "Trust and contracts against technology" rules this out.',
            },
            {
                text: 'Assume that the identity provider implements the full standard.',
                claimId: 'systems_integration-57',
                feedback: 'The finding "Standards against what providers implement" rules this out.',
            },
            {
                text: 'Plan time for the trust, contract and liability agreements, and test the identity provider of the customer against what you need from the standard.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover attacks on OAuth, OpenID Connect or SAML, which the security area covers.',
        seeLessonId: 'failures-between-systems',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const failuresBetweenSystems: Lesson = {
    id: 'failures-between-systems',
    area: 'systems_integration',
    title: 'Failures between systems',
    claimIds: ['systems_integration-61', 'systems_integration-62', 'systems_integration-63'],
    headings: {
        idea: 'Can Both Teams Be Right?',
        show: 'How Integrated Systems Fail',
        apply: 'Testing and Watching the Pair',
        close: 'Boss fight',
    },
    idea: 'Suppose that your integration passes every unit and integration test on both sides. Then a production incident takes it down, and each team says that its own system worked as specified. Can both teams be right? This lesson looks at studies of cloud incidents, outages and failure reports.',
    show: {
        illustrative: false,
        alt: 'Many production cloud incidents come from interaction failures between systems, where each system behaves correctly by its own specification, and the tests inside each system do not find them. Cloud outages often affect several related services, some cascade during resolution, some impacts cross organizational boundaries, and measured availability of many cloud services was below 99 percent. User-facing services fail less often than the low-level infrastructure services under them.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Interaction failures against tests inside each system', 'Each system is correct by its own specification, and its own tests do not find the failure', '11 incidents, 120 failure cases, seven systems'],
                ['One service against related services', 'Outages often affect several related services, and availability of many services was below 99 percent', 'Public outage database, 2013'],
                ['User-facing services against the infrastructure under them', 'User-facing services fail less often than the infrastructure services under them', 'Failure reports from users and operators'],
            ],
            claimIds: ['systems_integration-61', 'systems_integration-62', 'systems_integration-63'],
        },
    },
    // QUIZ-991. From the pair that the reader tests, to how far an outage reaches, to which layer fails more.
    findings: [
        {
            heading: 'Interaction failures against tests inside each system',
            text: 'Can each system be correct while the pair fails? Many production cloud incidents come from interaction failures between systems, where each system behaves correctly by its own specification. The unit and integration tests inside each system do not find them. The row draws on 11 cloud incidents and 120 failure cases in seven open-source systems.',
            claimId: 'systems_integration-61',
            check: { statement: 'The unit and integration tests inside each system found the cross-system interaction failures.', verdict: 'False' },
            badge: '11 incidents, 120 failure cases, seven systems',
        },
        {
            heading: 'One service against related services',
            text: 'When a cloud service fails, how far does the outage reach? Cloud outages often affect several related services, and some cascade during resolution. Some impacts cross organizational boundaries, and measured availability of many cloud services was below 99 percent. The row draws on a public outage database from 2013.',
            claimId: 'systems_integration-62',
            check: { statement: 'In 2013 outage data, measured availability of many cloud services was below 99 percent.', verdict: 'True' },
            badge: 'Public outage database, 2013',
        },
        {
            heading: 'User-facing services against the infrastructure under them',
            text: 'Which layer fails more often? User-facing services fail less often than the low-level infrastructure services under them. The row draws on failure reports from users and operators. It does not say why the layers differ.',
            claimId: 'systems_integration-63',
            check: { statement: 'User-facing services fail more often than the low-level infrastructure services under them.', verdict: 'False' },
            badge: 'Failure reports from users and operators',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Cloud services in a public outage database from 2013: below what percent availability did many of them measure?',
                min: 90, max: 100, low: 99, high: 99, unit: '%', claimId: 'systems_integration-62',
                reveal: 'Measured availability of many cloud services was below 99 percent.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your integration connects your service to the cloud services of a customer. Your plan relies on the unit and integration tests of each side, and treats an outage of one provider service as contained to that service. It watches only the user-facing services. What do you do?',
        hook: true,
        options: [
            {
                text: 'Rely on the unit and integration tests inside each system.',
                claimId: 'systems_integration-61',
                feedback: 'The finding "Interaction failures against tests inside each system" rules this out.',
            },
            {
                text: 'Treat an outage of one service as contained to that service.',
                claimId: 'systems_integration-62',
                feedback: 'The finding "One service against related services" rules this out.',
            },
            {
                text: 'Watch only the user-facing services, because the infrastructure under them fails less often.',
                claimId: 'systems_integration-63',
                feedback: 'The finding "User-facing services against the infrastructure under them" rules this out.',
            },
            {
                text: 'Test the two systems together, plan for outages that spread across services, and watch the infrastructure services as well as the user-facing ones.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover monitoring and detection in general, which the observability area covers.',
        seeLessonId: 'timeouts-and-retries',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

const timeoutsAndRetries: Lesson = {
    id: 'timeouts-and-retries',
    area: 'systems_integration',
    title: 'Timeouts and retries',
    claimIds: ['systems_integration-64', 'systems_integration-65', 'systems_integration-66', 'systems_integration-68'],
    headings: {
        idea: 'Is a Timeout and a Retry Enough?',
        show: 'What Goes Wrong With Timeouts and Retries',
        apply: 'Setting Timeouts and Retries',
        close: 'Boss fight',
    },
    idea: 'Suppose that a call from your integration to a customer system hangs, and the fix in the code review is a timeout and a few retries. It is two lines of configuration, and it feels safe. Is it? This lesson looks at timeout bugs in cloud server systems and at what retries cost.',
    show: {
        illustrative: false,
        alt: 'Timeout problems are widespread in cloud server systems, and 60 percent of timeout bugs produce no error message while 12 percent produce a misleading one. The root causes are misused timeouts, missing timeouts, incorrect timeout handling, unnecessary timeouts and clock drift. Larger retry parameters reduce response time but increase execution time, and the effect grows as the failure rate grows. Retry logic is difficult to implement and test, and its ad hoc implementations carry real defects.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Scope'],
            // QUIZ-991. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Timeout bugs against their error messages', '60 percent produce no error message, and 12 percent a misleading one', '11 open-source cloud server systems'],
                ['Root causes of timeout problems', 'Misused, missing, incorrectly handled and unnecessary timeouts, and clock drift', 'Same 11 systems'],
                ['Response time against execution time', 'Larger retry parameters cut response time and raise execution time', 'One experiment, 125 configurations, two libraries'],
                ['Retry logic against its defects', 'Hard to implement and test, and ad hoc implementations carry real defects', 'Real retry issues in large systems'],
            ],
            claimIds: ['systems_integration-64', 'systems_integration-65', 'systems_integration-66', 'systems_integration-68'],
        },
    },
    // QUIZ-991. From how a timeout bug shows itself, to its causes, to what retry settings cost, to the retry code itself.
    findings: [
        {
            heading: 'Timeout bugs against their error messages',
            text: 'How do you know that a timeout went wrong? Timeout problems are widespread in cloud server systems. 60 percent of timeout bugs produce no error message, and 12 percent produce a misleading one. The row draws on 11 open-source cloud server systems.',
            claimId: 'systems_integration-64',
            check: { statement: 'In 11 open-source cloud server systems, most timeout bugs produced a clear error message.', verdict: 'False' },
            badge: '11 open-source cloud server systems',
        },
        {
            heading: 'Root causes of timeout problems',
            text: 'What goes wrong with a timeout? The root causes of timeout problems are misused timeouts, missing timeouts, incorrect timeout handling, unnecessary timeouts and clock drift. A missing timeout is only one of the five. The row comes from the same study of 11 cloud server systems.',
            claimId: 'systems_integration-65',
            check: { statement: 'A missing timeout was the only root cause of timeout problems in the study.', verdict: 'False' },
            badge: 'Same 11 cloud server systems',
        },
        {
            heading: 'Response time against execution time',
            text: 'If a call fails, do larger retry settings help? Larger retry parameters, such as the initial backoff, the backoff multiplier and the maximum retries, reduce response time but increase execution time. The effect grows as the failure rate grows. The row is one controlled experiment over 125 configurations in two libraries.',
            claimId: 'systems_integration-66',
            check: { statement: 'In one experiment, larger retry parameters reduced response time but increased execution time.', verdict: 'True' },
            badge: 'One experiment, 125 configurations, two libraries',
        },
        {
            heading: 'Retry logic against its defects',
            text: 'Can you write the retry logic once and trust it? Retry logic is difficult to implement and test. Its ad hoc implementations carry real defects. The row draws on a study of real-world retry issues in large systems.',
            claimId: 'systems_integration-68',
            check: { statement: 'A study of real retry issues found that ad hoc retry implementations were free of defects.', verdict: 'False' },
            badge: 'Real retry issues in large systems',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Timeout bugs in 11 open-source cloud server systems: what percent produce no error message?',
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'systems_integration-64',
                reveal: '60 percent of the timeout bugs produce no error message.',
            },
            {
                question: 'The same timeout bugs: what percent produce a misleading error message?',
                min: 0, max: 100, low: 12, high: 12, unit: '%', claimId: 'systems_integration-64',
                reveal: '12 percent produce a misleading error message.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A call from your integration to a customer system hangs. The proposed fix adds one timeout, raises the retry settings as high as they go, and adds a retry loop written by hand in an afternoon. Your plan is to trust the error log to show any timeout problem. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the error log to show each timeout problem.',
                claimId: 'systems_integration-64',
                feedback: 'The finding "Timeout bugs against their error messages" rules this out.',
            },
            {
                text: 'Add one timeout, because a missing timeout is the only cause of timeout problems.',
                claimId: 'systems_integration-65',
                feedback: 'The finding "Root causes of timeout problems" rules this out.',
            },
            {
                text: 'Raise the retry settings as high as they go, because larger settings cost nothing.',
                claimId: 'systems_integration-66',
                feedback: 'The finding "Response time against execution time" rules this out.',
            },
            {
                text: 'Write a quick retry loop by hand, because retry logic is simple.',
                claimId: 'systems_integration-68',
                feedback: 'The finding "Retry logic against its defects" rules this out.',
            },
            {
                text: 'Choose and test each timeout and retry setting against the failures that you expect, and check for timeout problems beyond the error log.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover retries and rate limits against a hosted model, which the LLM APIs area covers.',
        seeLessonId: 'rate-limits-and-retries',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};

export const quiz991Lessons: readonly Lesson[] = [
    breakingChangesInMinorVersions, removalWithoutWarning, theProviderSetsThePace, whatClientDevelopersAskAbout,
    whenTheDocumentationFailsYou, badDataAtTheBoundary, aSharedStandardIsNotEnough, connectingToALegacySystem,
    integrationIsAnOrganizationalProblem, partnersPressureAndTrust, signOnAcrossAnOrganizationBoundary,
    failuresBetweenSystems, timeoutsAndRetries,
];
