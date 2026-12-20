"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'A director says the enterprise integration will succeed once you choose the right middleware.',
        question: 'Where do most enterprise integration challenges come from?',
        a: 'Middleware choice',
        b: 'Network speed',
        c: 'Organization and governance',
        e: 'Data volume',
        mmr: 400,
        tags: ['Organizations & Partners', 'Governance'],
        explanation: 'Qualitative studies, among them a 20-year ERP case and interviews with integration professionals, found most integration challenges to be social and organizational. Management and governance problems affected integrations from design through maintenance.'
    },
    {
        setup: 'A large retailer orders its suppliers to use its new ordering system, or lose the contract.',
        question: 'What raised supplier use of such systems in surveys?',
        a: 'Coercive power',
        b: 'Contract penalties',
        c: 'Trust and investment',
        e: 'Strict deadlines',
        mmr: 400,
        tags: ['Organizations & Partners', 'Power and Trust'],
        explanation: 'Surveys of EDI, electronic data interchange, between buyers and suppliers found that coercive power did not raise use of the system. Trust and reciprocal investment by the stronger partner did. The data comes from EDI research of the 1990s and 2000s.'
    },
    {
        setup: 'You estimate whether a partner company will adopt your data exchange system.',
        question: 'What predicted the intent to adopt EDI most strongly?',
        a: 'Perceived benefits',
        b: 'Price discounts',
        c: 'Pressure and readiness',
        e: 'Vendor reputation',
        mmr: 400,
        tags: ['Organizations & Partners', 'Adoption'],
        explanation: 'Survey studies found that external pressure and organizational readiness predicted the intent to adopt EDI more strongly than perceived benefits. Institutional pressures also influenced that intent.'
    },
    {
        setup: 'Some firms adopt a partner data exchange on their own initiative. Others adopt because a partner pushes them.',
        question: 'Which firms integrate the exchanged data internally better?',
        a: 'Pushed firms',
        b: 'Larger firms',
        c: 'Self-initiated firms',
        e: 'Both equally',
        mmr: 400,
        tags: ['Organizations & Partners', 'Adoption'],
        explanation: 'In 201 firms, those that adopted on their own initiative integrated the exchanged data into their internal applications better than those that adopted under partner pressure. A firm that is pushed onto the link connects it, but leaves the data outside its own systems.'
    },
    {
        setup: 'Federated identity lets staff of one company sign in to a partner system with their home account.',
        question: 'How did adoption between organizations compare with forecasts?',
        a: 'Far above',
        b: 'On target',
        c: 'Far below',
        e: 'Slightly above',
        mmr: 400,
        tags: ['Standards & Data Exchange', 'Adoption'],
        explanation: 'Surveys, a literature review and interview studies found that federated identity between organizations stayed far below the predicted adoption for a decade, although the technology was mature. Several studies come from the Norwegian oil and gas industry.'
    },
    {
        setup: 'Both companies support SAML, a standard sign-on protocol. A manager calls cross-company sign-on a configuration task.',
        question: 'What main barriers to federation do studies report?',
        a: 'Protocol bugs',
        b: 'Slow logins',
        c: 'Trust and contracts',
        e: 'Browser support',
        mmr: 400,
        tags: ['Standards & Data Exchange', 'Barriers'],
        explanation: 'Studies named trust between partners, the cost of contracts, liability and complexity as the main barriers to federated identity between organizations. Some benefits of adoption were offset by these challenges. The protocol was the easy part.'
    },
    {
        setup: 'You integrate with a customer identity provider that claims to implement OAuth, a standard for delegated access.',
        question: 'What share of security specs does a typical provider skip?',
        a: 'None of it',
        b: 'About 1 percent',
        c: 'About a third',
        e: 'All of it',
        mmr: 400,
        tags: ['Standards & Data Exchange', 'Conformance'],
        explanation: 'An average OAuth provider left 34 percent of the security specifications unimplemented, and 7 of 14 providers fully complied with the native-app best practice. Test the provider that you have, not the standard that it names.'
    },
    {
        setup: 'A consultant says the customer sees its legacy system as a burden that waits for replacement.',
        question: 'How highly do practitioners value their legacy systems?',
        a: 'Very low',
        b: 'Somewhat low',
        c: 'Very high',
        e: 'Neutral',
        mmr: 400,
        tags: ['Legacy Modernization', 'Perceived Value'],
        explanation: 'In 26 interviews and 198 survey responses, practitioners valued their legacy systems highly. The modernization challenges that they reported were business and organizational as well as technical.'
    },
    {
        setup: 'Your team wants to use a published academic method to modernize a customer legacy system.',
        question: 'How well do academic modernization methods fit industry?',
        a: 'Very well',
        b: 'Mostly well',
        c: 'Rarely',
        e: 'Perfectly',
        mmr: 400,
        tags: ['Legacy Modernization', 'Modernization Methods'],
        explanation: 'One study judged 97 percent of academic methods for legacy modernization unfit for industrial purposes, and a mapping study found that the literature lacks empirical studies of their benefits.'
    },
    {
        setup: 'A sponsor assumes that more application integration always brings benefits to the business.',
        question: 'What did a study across three organizations report?',
        a: 'Only benefits',
        b: 'Neutral effects',
        c: 'Benefits and downsides',
        e: 'Only downsides',
        mmr: 400,
        tags: ['Organizations & Partners', 'Integration Value'],
        explanation: 'In 51 interviews and 926 survey responses across three organizations, practitioners reported downsides of application integration as well as benefits. The value of integration was usually assumed with no evidence.'
    },
];
exports.default = staffQuestions;
