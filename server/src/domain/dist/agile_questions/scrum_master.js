"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrumMasterQuestions = [
    {
        setup: 'Your board shows fourteen items in progress across five developers.',
        question: 'What does a WIP limit do?',
        a: 'Higher throughput',
        b: 'Fewer meetings',
        c: 'Visible queues',
        d: 'Earlier finishing',
        e: 'Shorter sprints',
        f: 'Better estimates',
        mmr: 300,
        tags: ['Kanban', 'Flow'],
        explanation: 'A limit caps what each stage may hold, so work piles up where it is stuck and the queue becomes ' +
            'something you can see. Work visibility and flow are two of the Kanban benefits carrying the most empirical ' +
            'confidence. Note what is not claimed: lower work in progress does correlate with shorter lead time, but the ' +
            'stronger claim that lowering it raises productivity is not what the measurements support.'
    },
    {
        setup: 'In estimation the most senior engineer speaks first and everyone lands on their number.',
        question: 'What fixes the anchoring?',
        a: 'More discussion',
        b: 'Manager arbitration',
        c: 'Simultaneous reveal',
        d: 'Historical averages',
        e: 'Longer sessions',
        f: 'Written justifications',
        mmr: 300,
        tags: ['Estimation', 'Facilitation'],
        explanation: 'Planning poker exists to stop exactly this: everyone commits privately and reveals at once, so the ' +
            'first number spoken cannot pull the rest. Compared against unstructured group estimation it produces less ' +
            'optimistic and more accurate estimates. It is not uniformly better, though. It has been found to increase ' +
            'over-optimism among inexperienced estimators, so who is in the room changes what it buys.'
    },
    {
        setup: 'Your cycle time looks healthy but customers still wait weeks.',
        question: 'Which metric exposes the wait?',
        a: 'Cycle time',
        b: 'Throughput',
        c: 'Lead time',
        d: 'Velocity',
        e: 'Takt time',
        f: 'Touch time',
        mmr: 300,
        tags: ['Flow', 'Measurement'],
        explanation: 'Cycle time starts when work begins. Lead time starts when the customer asks, so it includes the ' +
            'queue the request sat in before anyone picked it up, which is where the missing weeks are. A team optimising ' +
            'cycle time can look faster while the customer experience gets worse, because the wait moved rather than ' +
            'disappeared. Both are worth tracking; only one answers what the customer felt.'
    },
    {
        setup: 'A manager lists the four delivery metrics from the research and adds one of their own.',
        question: 'Which one is not among them?',
        a: 'Deployment frequency',
        b: 'Lead time',
        c: 'Team velocity',
        d: 'Change failure rate',
        e: 'Time to restore',
        f: 'Pipeline duration',
        mmr: 300,
        tags: ['Measurement', 'Delivery'],
        explanation: 'The four are deployment frequency, lead time for changes, change failure rate and time to restore ' +
            'service. Velocity is a team-local forecasting aid on a point scale that means nothing outside that team, so ' +
            'it cannot sit alongside four measures designed to compare organisations. Pipeline duration is not one ' +
            'either, and is the more forgivable guess, since it at least measures delivery rather than the team.'
    },
    {
        setup: 'Your burndown is flat for eight days then drops vertically on the last.',
        question: 'What does that shape say?',
        a: 'Work went quickly',
        b: 'Estimates ran low',
        c: 'Nothing finished early',
        d: 'Everyone was blocked',
        e: 'Scope was cut',
        f: 'Sprint ran short',
        mmr: 300,
        tags: ['Scrum', 'Measurement'],
        explanation: 'A burndown falls when work reaches done, so a flat line means everything was in progress and nothing ' +
            'was finished. That is a different diagnosis from being blocked: the team may have been busy the whole time. ' +
            'It is the shape a sprint makes when items are large or worked in parallel. What a burndown predicts about ' +
            'delivery is a named gap in this area\'s evidence base, so read it as a description rather than a forecast.'
    },
    {
        setup: 'A support team asks whether switching to Kanban will make them more agile.',
        question: 'What affects agility more?',
        a: 'The method chosen',
        b: 'The tool chosen',
        c: 'The practices chosen',
        d: 'The team size',
        e: 'The cadence chosen',
        f: 'The board layout',
        mmr: 300,
        tags: ['Kanban', 'Agile Principles'],
        explanation: 'No development method guarantees or prevents agility. Which practices a team selects affects the ' +
            'degree of agility it achieves more strongly than which method it says it follows, and the same holds one ' +
            'level up at scale. Kanban may well suit continuously arriving unplanned work better than a fixed sprint ' +
            'commitment, but that is a reasoned fit rather than a measured one, and the method label is not what decides it.'
    },
    {
        setup: 'Your retrospectives generate long lists of actions that nobody ever completes.',
        question: 'What makes them measurably work?',
        a: 'Longer sessions',
        b: 'More actions',
        c: 'Owners and follow-up',
        d: 'External facilitator',
        e: 'Anonymous input',
        f: 'Manager attendance',
        mmr: 300,
        tags: ['Retrospectives', 'Facilitation'],
        explanation: 'Retrospectives measurably improve process when the action items are given owners and revisited, ' +
            'rather than when more of them are generated. A long unowned list is the common failure mode and it looks like ' +
            'productivity while producing none. Commit to one or two improvements someone is named against, and open the ' +
            'next session by checking what happened to them.'
    },
    {
        setup: 'A story reads: as a user, I want the system to be faster.',
        question: 'What is missing from it?',
        a: 'A story point',
        b: 'A sprint label',
        c: 'A testable criterion',
        d: 'An assigned owner',
        e: 'A due date',
        f: 'A component tag',
        mmr: 300,
        tags: ['Requirements', 'Scrum'],
        explanation: 'There is no concrete user, no real goal and nothing that would let anyone agree it was finished. ' +
            '"Faster" is not a criterion: faster than what, measured how, by how much. Points, labels and dates can all be ' +
            'added to this story without making it any more buildable, which is why they are the tempting answers. What ' +
            'story quality does to delivery outcomes is a named gap in this ledger, so treat this as craft rather than finding.'
    },
    {
        setup: 'Sprint planning overruns every time because the items are unclear.',
        question: 'What is under-invested?',
        a: 'Planning length',
        b: 'Team size',
        c: 'Backlog refinement',
        d: 'Tooling',
        e: 'Estimation training',
        f: 'Sprint length',
        mmr: 300,
        tags: ['Scrum', 'Requirements'],
        explanation: 'Planning is where unclear items surface, not where they should be resolved. Refinement is the ' +
            'ongoing work of clarifying, sizing and ordering items before planning needs them, and a team without it ' +
            'discovers every question at the worst moment. Making planning longer treats the symptom and guarantees the ' +
            'meeting stays painful. What refinement effort is worth in outcomes is another named gap here.'
    },
    {
        setup: 'A colleague says the Agile Manifesto is four rules about tools and documentation.',
        question: 'What does it actually value?',
        a: 'Tools over people',
        b: 'Documents over software',
        c: 'People over process',
        d: 'Contracts over collaboration',
        e: 'Plans over change',
        f: 'Process over outcomes',
        mmr: 300,
        tags: ['Agile Principles', 'Fundamentals'],
        explanation: 'The four values are individuals and interactions over processes and tools, working software over ' +
            'comprehensive documentation, customer collaboration over contract negotiation, and responding to change over ' +
            'following a plan. Every wrong answer here is one of them reversed. The document values the right-hand items ' +
            'too and says so explicitly; it claims the left-hand ones are worth more when the two conflict.'
    }
];
exports.default = scrumMasterQuestions;
