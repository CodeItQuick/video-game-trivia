"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const agileCoachQuestions = [
    {
        question: 'A team deploys once a quarter and asks why that number matters to delivery performance.',
        a: 'It tells you how many developers are cleared to ship to production',
        b: 'It tracks how often work is merged into the main branch',
        c: 'Infrequent deploys mean large batches, which carry more risk each time',
        d: 'The rate of release stands proxy for the size of each change',
        e: 'It counts the features shipped each quarter across all the teams',
        f: 'It gauges pipeline efficiency rather than delivery performance itself',
        mmr: 350,
        tags: ['DORA', 'Measurement']
    },
    {
        question: 'Your DORA lead time looks fine but the Kanban board shows work stuck for days. Why both?',
        a: 'They are the same measurement given different names by two frameworks',
        b: 'Lead time covers only the deploy step while cycle time covers every phase',
        c: 'DORA measures commit to production; the board measures start to done',
        d: 'One watches the delivery pipeline, the other watches the workflow',
        e: 'Cycle time comes out shorter than lead time for changes in every team',
        f: 'DORA lead time includes the customer\'s wait, so it should have caught it',
        mmr: 350,
        tags: ['DORA', 'Kanban']
    },
    {
        question: 'Retrospectives are polite and nothing real surfaces, though everyone knows the problem. Diagnosis?',
        a: 'An HR issue, since staff are protected from raising workplace concerns',
        b: 'The facilitator needs a livelier format to draw the team out',
        c: 'Low psychological safety — the interpersonal risk is not worth taking',
        d: 'Nobody is confident that speaking up will go unpunished',
        e: 'The team lacks an agreement to keep retrospective discussion confidential',
        f: 'The team is high-performing, and open conflict has naturally disappeared',
        mmr: 350,
        tags: ['Team Health', 'Facilitation']
    },
    {
        question: 'A sponsor wants a fixed date and scope for a twelve-month programme. What do you cite?',
        a: 'A risk model mapping probability of failure against elapsed time',
        b: 'A diagram showing velocity becoming less predictable as teams grow',
        c: 'The Cone of Uncertainty — estimates narrow only as delivery reveals more',
        d: 'Estimates made now can be out by a factor of four',
        e: 'A method for calculating the contingency reserve to hold per phase',
        f: 'A way of visualising capacity uncertainty during sprint planning',
        mmr: 350,
        tags: ['Estimation', 'Measurement']
    },
    {
        question: 'A team says its blocker is "we do not trust each other." Is that an impediment to remove?',
        a: 'Yes — the Scrum Master should remove it as they would any other blocker',
        b: 'No, because impediments are technical and this is a people problem',
        c: 'No: an impediment is an external blocker, this is a behavioural pattern',
        d: 'One gets cleared away, the other has to be coached over time',
        e: 'No, because impediments belong to the Scrum Master and this to HR',
        f: 'Yes, but it should be escalated upward rather than handled in the team',
        mmr: 350,
        tags: ['Scrum', 'Team Health']
    },
    {
        question: 'One band on your cumulative flow diagram keeps widening while the others stay thin. Meaning?',
        a: 'The count of bugs introduced is outpacing the count being fixed',
        b: 'The sprint is forecast to complete later than originally planned',
        c: 'Work arrives at that stage faster than it leaves — a bottleneck',
        d: 'Items are piling up in the stage whose band keeps growing',
        e: 'Cumulative points completed across the release are still rising',
        f: 'Planned and actual delivery dates are diverging across recent sprints',
        mmr: 350,
        tags: ['Kanban', 'Flow']
    },
    {
        question: 'A team boasts of a 2% change failure rate but takes a day to recover. What is the picture?',
        a: 'One counts deployment errors, the other measures developer response time',
        b: 'Both are stability metrics capturing the same underlying phenomenon',
        c: 'They rarely break production, but when they do the impact runs long',
        d: 'Failure is rare and recovery is slow — two separate stability problems',
        e: 'MTTR covers infrastructure only, so it does not reflect their deployments',
        f: 'Change failure rate belongs to security and MTTR to the SRE team',
        mmr: 350,
        tags: ['DORA', 'Measurement']
    },
    {
        question: 'What are the five dysfunctions of a team (Lencioni) and how do they affect agile delivery?',
        a: 'Technical debt, poor tooling, unclear requirements, slow feedback, weak leadership',
        b: 'Communication failure, missed deadlines, scope creep, overspend and low morale',
        c: 'Absence of trust, fear of conflict, weak commitment, no accountability, ignored results',
        d: 'A pyramid where each dysfunction undermines the one above it',
        e: 'Five anti-patterns specific to distributed teams collaborating remotely',
        f: 'A model for diagnosing the performance of individuals within a team',
        mmr: 350,
        tags: ['Team Health', 'Fundamentals']
    },
    {
        question: 'A team keeps pulling in stories nobody understands, then stalls mid-sprint. What is absent?',
        a: 'Nothing — the two definitions cover the same ground at different times',
        b: 'A Product Owner willing to set the standard for the development team',
        c: 'A Definition of Ready, gating what may be pulled into a sprint at all',
        d: 'An entry condition to match the exit condition they already have',
        e: 'A rule applying to epics, as distinct from individual user stories',
        f: 'A mandatory artefact, since only the Definition of Done is optional',
        mmr: 350,
        tags: ['Scrum', 'Facilitation']
    },
    {
        question: 'You need to order sixty roadmap items nobody has analysed. Points would take days. Alternative?',
        a: 'Derive the sprint capacity from the size of the team instead',
        b: 'Rank the developers by output and weight their estimates accordingly',
        c: 'T-shirt sizing — rough relative buckets, enough to order without precision',
        d: 'Group them quickly when ordering matters more than accuracy',
        e: 'A Kanban-only method for items that resist being split into stories',
        f: 'Accept that estimate accuracy is determined by how large the team is',
        mmr: 350,
        tags: ['Estimation', 'Flow']
    }
];
exports.default = agileCoachQuestions;
