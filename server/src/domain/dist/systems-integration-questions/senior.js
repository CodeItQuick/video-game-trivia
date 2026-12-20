"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'You review the history of 317 Java libraries that your integrations depend on.',
        question: 'What share of their API changes break compatibility?',
        a: 'Under 1 percent',
        b: 'About half',
        c: 'About 15 percent',
        e: 'Over 80 percent',
        mmr: 300,
        tags: ['Provider APIs & Documentation', 'Breaking Changes'],
        explanation: 'About 15 percent of API changes in 317 Java libraries broke compatibility, the frequency rose over time, and about 2.5 percent of clients were impacted. The study covers Java libraries, not web APIs.'
    },
    {
        setup: 'A colleague picks a dependency because it is popular and active, so it will rarely break clients.',
        question: 'How did popularity relate to breaking changes?',
        a: 'Random pattern',
        b: 'Fewer breaks',
        c: 'More breaks',
        e: 'Breaks stopped',
        mmr: 300,
        tags: ['Provider APIs & Documentation', 'Breaking Changes'],
        explanation: 'Across 317 Java libraries, the libraries with more frequent breaking changes were larger, more popular and more active. Popularity is not protection. The finding is an association, not a cause.'
    },
    {
        setup: 'Two institutions exchange laboratory results over a standard HL7 platform, so a teammate expects clean data.',
        question: 'What did a case report find in the exchanged results?',
        a: 'Clean data',
        b: 'Only delays',
        c: 'Mapping errors',
        e: 'Lost messages',
        mmr: 300,
        tags: ['Standards & Data Exchange', 'Standards'],
        explanation: 'The results lost the specimen source, carried inconsistent units and reference ranges, and used discordant LOINC codes, the standard codes for lab tests. A national FHIR rollout reports the same mapping problems. A shared standard did not make the data agree.'
    },
    {
        setup: 'Two organizations adopt one common data model so that they can query patient records across both.',
        question: 'What blocked patient-level interoperability in that test?',
        a: 'Query speed',
        b: 'Server capacity',
        c: 'Patient identifiers',
        e: 'License terms',
        mmr: 300,
        tags: ['Standards & Data Exchange', 'Record Matching'],
        explanation: 'The two organizations had no uniform patient identifiers, used different vocabularies and mapped source data differently. Another study reports patient matching as a barrier in 58 percent of hospitals. The first test covered five patients.'
    },
    {
        setup: 'Seven independent implementations of the FHIR exchange standard receive the same valid input.',
        question: 'How did they interpret that identical input?',
        a: 'Identically',
        b: 'With crashes',
        c: 'Inconsistently',
        e: 'Rejected all',
        mmr: 300,
        tags: ['Standards & Data Exchange', 'Standards'],
        explanation: 'A differential fuzzing study found 59 parser differentials, cases where valid input was read differently across seven FHIR implementations. Test against the actual implementation of your partner, not against the standard.'
    },
    {
        setup: 'An incident spans your system and a customer system. Each passes its own unit and integration tests.',
        question: 'What kind of failure do incident studies find here?',
        a: 'Hardware fault',
        b: 'Unit bug',
        c: 'Interaction failure',
        e: 'Config typo',
        mmr: 300,
        tags: ['Integration Failures', 'Cross-System Faults'],
        explanation: 'Many production cloud incidents came from interaction failures, where each system behaved correctly by its own specification. The tests inside each system did not find them. Test the seam between the systems.'
    },
    {
        setup: 'You depend on several public cloud services for one customer integration.',
        question: 'What did measured availability show for many services?',
        a: 'Above 99.99 percent',
        b: 'Exactly 100 percent',
        c: 'Below 99 percent',
        e: 'Above 99.999 percent',
        mmr: 300,
        tags: ['Integration Failures', 'Availability'],
        explanation: 'A public outage database from 2013 showed availability below 99 percent for many cloud services. Outages often affected related services, some cascaded during resolution, and some impacts crossed organization boundaries. The data is old.'
    },
    {
        setup: 'Your integration runs on a user-facing service, which runs on low-level infrastructure services.',
        question: 'Which layer fails more often in failure reports?',
        a: 'User-facing layer',
        b: 'Both equally',
        c: 'Infrastructure layer',
        e: 'Network edge',
        mmr: 300,
        tags: ['Integration Failures', 'Availability'],
        explanation: 'Failure reports from users and operators showed that user-facing services fail less often than the low-level infrastructure services under them. Plan for faults below the layer that you can see.'
    },
    {
        setup: 'You must connect to a customer legacy system and maintain the adapter for years.',
        question: 'What do professionals report as a main maintenance challenge?',
        a: 'Slow hardware',
        b: 'Licence fees',
        c: 'Scarce expertise',
        e: 'Weak security',
        mmr: 300,
        tags: ['Legacy Modernization', 'Maintenance'],
        explanation: 'A survey of 33 professionals named difficulty in understanding the code and a shortage of people who know the technology as the main challenges. Maintenance cost drove the decision about the future of the system. This is one survey.'
    },
    {
        setup: 'A customer asks you to move its legacy batch integration to near real-time updates.',
        question: 'How do practitioners describe large legacy landscapes?',
        a: 'Unified and stable',
        b: 'Small and modern',
        c: 'Fragmented and fragile',
        e: 'Fully documented',
        mmr: 300,
        tags: ['Legacy Modernization', 'Batch to Real-Time'],
        explanation: 'Interviews in government and large enterprises described many dispersed, fragile applications, and reported difficulty in a move from batch processing to near real-time. Expect the move to touch more than one system.'
    },
];
exports.default = seniorQuestions;
