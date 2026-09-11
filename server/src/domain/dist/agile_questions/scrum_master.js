"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrumMasterQuestions = [
    {
        setup: 'Your board shows fourteen items in progress across five developers.',
        question: 'What does a WIP limit do?',
        a: 'Higher throughput',
        b: 'Fewer meetings',
        c: 'Visible queues',
        e: 'Shorter sprints',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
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
        e: 'Longer sessions',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker exists to stop exactly this: everyone commits privately and reveals at once, so the ' +
            'first number spoken cannot pull the rest. Compared against unstructured group estimation it produces less ' +
            'optimistic and more accurate estimates. It is not uniformly better, though. It has been found to increase ' +
            'over-optimism among inexperienced estimators, so who is in the room changes what it buys.'
    },
    {
        setup: 'Half your team says the daily stand-up is a waste, and the other half finds it useful.',
        question: 'What drives the negative half?',
        a: 'Early timing',
        b: 'Small attendance',
        c: 'Manager reporting',
        e: 'Standing up',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Across 60 interviews and 79 observed stand-ups, the factors behind a positive attitude were information ' +
            'sharing and the chance to discuss and solve problems. The factors behind a negative one were status ' +
            'reporting to the manager, and meetings held too often and for too long. The fix is in what the meeting is ' +
            'for, not its length alone.'
    },
    {
        setup: 'Your team is joining a SAFe release train and asks what it will cost them.',
        question: 'What do teams give up?',
        a: 'Their retrospectives',
        b: 'Their estimates',
        c: 'Some autonomy',
        e: 'Their backlog',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Coordinating at scale trades autonomy for overview. Across three SAFe organisations the gains were a ' +
            'better overview, better long-term decisions and more giving and receiving of help, and the losses were ' +
            'limited feature choice and enforced refinement. Whether that trade is inherent to coordination at scale ' +
            'or specific to SAFe is untested. The retrospective, the estimates and the backlog all survive.'
    },
    {
        setup: 'A new manager asks which numbers agile teams actually run on, as opposed to the ones in the books.',
        question: 'Which metrics matter most?',
        a: 'Lines of code',
        b: 'Test coverage',
        c: 'Velocity and estimates',
        e: 'Defect counts',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'A review of thirty industrial studies found velocity and effort estimates to be the most influential ' +
            'metrics agile teams use, and that the reasons for measuring resemble traditional development: sprint ' +
            'planning, progress tracking, quality and process problems. Teams also invent many custom metrics of their ' +
            'own.'
    },
    {
        setup: 'A support team asks whether switching to Kanban will make them more agile.',
        question: 'What affects agility more?',
        a: 'The method chosen',
        b: 'The tool chosen',
        c: 'The practices chosen',
        e: 'The cadence chosen',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'No development method guarantees or prevents agility. Which practices a team selects affects the ' +
            'degree of agility it achieves more strongly than which method it says it follows, and the same holds one ' +
            'level up at scale. Kanban may well suit continuously arriving unplanned work better than a fixed sprint ' +
            'commitment, but that is a reasoned fit rather than a measured one, and the method label is not what decides it.'
    },
    {
        setup: 'Your retrospectives generate long lists of actions that nobody ever completes.',
        question: 'What makes them measurably work?',
        a: 'Much longer sessions',
        b: 'More action items',
        c: 'Owners and follow-up',
        e: 'Anonymous written input',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Retrospectives measurably improve process when the action items are given owners and revisited, ' +
            'rather than when more of them are generated. A long unowned list is the common failure mode and it looks like ' +
            'productivity while producing none. Commit to one or two improvements someone is named against, and open the ' +
            'next session by checking what happened to them.'
    },
    {
        setup: 'A developer asks whether the story template and the INVEST checklist are worth the ceremony.',
        question: 'What do users of INVEST report?',
        a: 'They slow teams',
        b: 'No measured effect',
        c: 'Better work and output',
        e: 'Only for juniors',
        mmr: 300,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'In a survey of 182 practitioners with 21 follow-up interviews, respondents agreed that user stories, a ' +
            'story template and quality guidelines such as INVEST improve their productivity and the quality of their ' +
            'deliverables. That is perceived effectiveness. The authors note there was no scientific evidence of ' +
            'actual effectiveness at the time.'
    },
    {
        setup: 'Sprint planning at a bank was studied across nearly five thousand sprints.',
        question: 'What did teams prioritise on?',
        a: 'Story point size',
        b: 'Developer preference',
        c: 'Urgency and value',
        e: 'Age of ticket',
        mmr: 300,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Across 4,841 sprints, urgency, alignment with the sprint goal and business value were the top criteria ' +
            'teams used to pick stories in, shaped by resource availability and client type. A model tuned to each ' +
            'team\'s own history produced plans with more value and less delay risk than the team\'s historical plans.'
    },
    {
        setup: 'A colleague claims every agile practice in the literature has only good effects on project success.',
        question: 'What do the reviews find?',
        a: 'Only good effects',
        b: 'No measured effects',
        c: 'Mixed effects',
        e: 'Only bad effects',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'Two literature reviews of twelve commonly reported agile practices against six conditions for project ' +
            'success found that most practices have both positive and negative reported effects, and only a few have a ' +
            'solely positive one. A practice is adopted for its intended effect and brings the others with it.'
    }
];
exports.default = scrumMasterQuestions;
