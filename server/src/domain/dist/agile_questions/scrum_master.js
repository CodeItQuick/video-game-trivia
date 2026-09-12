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
    },
    {
        setup: 'Estimating sixty stories by planning poker will take the whole afternoon.',
        question: 'What halves the time?',
        a: 'Silent voting rounds',
        b: 'Much smaller stories',
        c: 'Bucket or affinity',
        e: 'Skipping the discussion',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker, the bucket system and affinity estimation did not differ significantly in accuracy, and ' +
            'the latter two took about half the time. For a long backlog the faster methods lose nothing that was ' +
            'measured.'
    },
    {
        setup: 'The same complaint about estimation accuracy comes up in every retrospective and nothing changes.',
        question: 'What is that a sign of?',
        a: 'Bad facilitation',
        b: 'Lazy developers',
        c: 'Opinion without evidence',
        e: 'Too few retros',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Over three years of retrospectives in a large organisation, discussions unsupported by evidence reflected ' +
            'participants\' opinions rather than reality, and some topics recurred indefinitely because the team could ' +
            'not resolve them. The estimation complaint did not match the true situation, and improving it was harder ' +
            'than the room assumed.'
    },
    {
        setup: 'Developers stopped attending improvement sessions because nothing they proposed ever landed.',
        question: 'What kept others engaged?',
        a: 'Attendance bonuses',
        b: 'Mandatory attendance rules',
        c: 'Rapid visible change',
        e: 'Much longer sessions',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'An iterative improvement process run inside agile teams produced positive effects across five consecutive ' +
            'projects, and developers were willing to take part because the changes to their working practices were ' +
            'rapid and visible. Participation follows evidence that participating does something.'
    },
    {
        setup: 'Your retrospective wants to improve estimation and has only feelings to go on.',
        question: 'Which statistic helps?',
        a: 'Lines of code',
        b: 'Meeting length',
        c: 'Points against effort',
        e: 'Commit counts',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Retrospectives that inspected estimation statistics, in particular the correlation between story points ' +
            'and actual effort and the consistency of relative estimates, improved teams\' estimation capability in one ' +
            'organisation\'s experience. The data was already being collected; the retrospective just had to open it.'
    },
    {
        setup: 'A manager wants to compare Scrum teams and refuses to rely on a five-point survey.',
        question: 'What can be measured instead?',
        a: 'Nothing objective exists',
        b: 'Only sprint velocity',
        c: 'Retro items solved',
        e: 'Hours logged weekly',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'A design-science study identified 29 objective measures of Scrum team effectiveness that can be derived ' +
            'from work management systems, such as the number of retrospective items solved by the next sprint and how ' +
            'often the sprint goal was met. They are not yet validated against outcomes, but they are not a Likert ' +
            'scale either.'
    },
    {
        setup: 'Your team cut its WIP limit hard, and the number of items finished per week fell.',
        question: 'What does the data say?',
        a: 'That is impossible',
        b: 'Quality rose instead',
        c: 'WIP tracks productivity',
        e: 'Limit still too high',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'In the one quantitative study of WIP across 8,000 work items, work-in-progress correlated with ' +
            'productivity as well as with lead time, which is inconsistent with the claim that lowering WIP above some ' +
            'threshold improves productivity. Lower WIP bought shorter lead times and cost throughput, and no study ' +
            'has established the optimal limit.'
    },
    {
        setup: 'Your maintenance team wants to drop sprints for a continuous flow of tickets.',
        question: 'What do transitions show?',
        a: 'Mostly Kanban to Scrum',
        b: 'Rarely done at all',
        c: 'Mostly Scrum to Kanban',
        e: 'Usually reversed later',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A review of 38 studies found nearly all reported transitions run from Scrum to Kanban or to a hybrid, and ' +
            'the stated reasons are problems experienced with Scrum. Almost all the hybrid teams use flow rather than ' +
            'sprints. A maintenance team asking this is following the common path.'
    },
    {
        setup: 'Your board has columns, and nobody can say where the work piles up.',
        question: 'What makes the pile visible?',
        a: 'A burndown',
        b: 'Velocity',
        c: 'Cumulative flow',
        e: 'Story points',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Flow measures derived from cumulative flow diagrams were found useful by practitioners in an industrial ' +
            'case, led to improvements in line with lean principles, and became part of the company\'s improvement ' +
            'work. A band that widens on the diagram is a queue growing in a column.'
    },
    {
        setup: 'A director asks what lean management actually did for one software team over a year.',
        question: 'What moved?',
        a: 'Nothing that was measured',
        b: 'Only team morale',
        c: 'Lead time and defects',
        e: 'Only the headcount',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Over twelve months at BBC Worldwide, a nine-person team\'s lead time to deliver improved 37 percent, ' +
            'consistency of delivery rose 47 percent and customer-reported defects fell 24 percent, under direct ' +
            'observation and statistical analysis. It is one team, and it is the clearest measured lean result in ' +
            'software.'
    },
    {
        setup: 'Your organisation wants SAFe without paying for training, coaching or time to absorb it.',
        question: 'What does SAFe need to work?',
        a: 'It works fine anyway',
        b: 'Training is fully optional',
        c: 'It fails without investment',
        e: 'Coaching actively hurts it',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially ' +
            'in training, coaching and time for the framework to be absorbed. The framework without the investment is ' +
            'the expense without the return.'
    },
    {
        setup: 'Since scaling, middle managers say their role is unclear and teams say they are pulled two ways.',
        question: 'What is that?',
        a: 'A rare failure',
        b: 'Bad hiring',
        c: 'An expected tension',
        e: 'A tooling gap',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Scaling agile produces managerial tensions and unintended side effects at the organisational, ' +
            'top-management, middle-management and team levels. The unclear middle role is the documented pattern, not ' +
            'a local accident.'
    },
    {
        setup: 'Your programme spends hours on dependency boards for stories that rarely depend on anything.',
        question: 'How many stories have dependencies?',
        a: 'Most of them',
        b: 'About half of them',
        c: 'About one in ten',
        e: 'None of them',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Tool data from more than 70 teams over five years showed dependencies between user stories affect about ' +
            'ten percent of stories, and that those few have considerable effects on releases and on coordination ' +
            'across teams. The board is for the tenth, and the tenth is the expensive part.'
    },
    {
        setup: 'A team given more say over how it works starts raising problems sooner.',
        question: 'What links the two?',
        a: 'Pure coincidence',
        b: 'Better pay',
        c: 'Safety from autonomy',
        e: 'Fewer status meetings',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In software teams, autonomy increases psychological safety, and psychological safety has a positive ' +
            'effect on both team reflexivity and team performance. The say over the work is what makes speaking about ' +
            'it feel safe.'
    },
    {
        setup: 'Your most productive team lost two members in a quarter and its output dropped.',
        question: 'What does research name?',
        a: 'Tooling',
        b: 'Layout',
        c: 'Turnover',
        e: 'Cadence',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Agile team management is the most influential factor in agile team productivity, member turnover is ' +
            'negative for it, and team design remains a major factor. Losing a fifth of a team is a productivity ' +
            'event, whatever the board says about capacity.'
    },
    {
        setup: 'A team that stopped its stand-ups for a month reports feeling less safe raising issues.',
        question: 'What does research link?',
        a: 'Nothing',
        b: 'Stand-ups to stress',
        c: 'Stand-ups to safety',
        e: 'Stand-ups to velocity',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Daily stand-ups relate positively to psychological safety, and through it to work satisfaction and ' +
            'perceived team performance, in a two-wave survey of 318 agile employees and an intervention with student ' +
            'teams. The outcomes are perceptions, and the direction is consistent in both.'
    },
    {
        setup: 'Your team ships regularly, collaborates with customers, and argues about which principle matters least.',
        question: 'Which was not significant?',
        a: 'Regular delivery',
        b: 'Technical excellence',
        c: 'Process simplicity',
        e: 'Customer collaboration',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Among 298 practitioners, adopting agile principles related significantly to project success, with regular ' +
            'delivery, technical excellence, team proactivity and customer collaboration showing the highest impact. ' +
            'Process simplicity was the one principle found not significant.'
    },
    {
        setup: 'A sponsor says going agile will bring the project in cheaper and faster than the old way.',
        question: 'What did 477 projects show?',
        a: 'Cheaper and faster',
        b: 'Slower and dearer',
        c: 'Same cost and time',
        e: 'Nobody measured it',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 477 projects, agile and hybrid approaches significantly raised stakeholder success over ' +
            'traditional ones while achieving the same budget, time, scope and quality outcomes, and hybrid matched ' +
            'agile. The gain is in what stakeholders got, not in what it cost.'
    },
    {
        setup: 'A team spread over three countries is told Scrum will not work for them.',
        question: 'What does distance do to Scrum?',
        a: 'It reliably fails',
        b: 'It reliably excels',
        c: 'No effect either way',
        e: 'Only with travel budget',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Distributed Scrum has no impact, positive or negative, on overall project success. Distribution brings ' +
            'its own coordination costs, and the method neither cures nor causes them.'
    },
    {
        setup: 'Your team switched from hours to story points because points are supposed to be quicker and more accurate.',
        question: 'Which claim survived the test?',
        a: 'Both claims held',
        b: 'Only accuracy held',
        c: 'Neither claim held',
        e: 'Only speed held',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'When 102 professionals estimated the same tasks, those using story points were less accurate and took ' +
            'longer than those using hours, even among developers with extensive story-point experience. The reasons ' +
            'to keep points, if any, are not accuracy or speed.'
    },
    {
        setup: 'Your Product Owner forecasts the release date by dividing remaining points by velocity.',
        question: 'How reliable is the input?',
        a: 'Highly reliable',
        b: 'Reliable enough',
        c: 'Weakly related',
        e: 'Perfectly linear',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Human-estimated story points correlated strongly with development time in only 7 percent of 37 ' +
            'open-source projects and weakly in 35 percent, and estimators misestimated in 78 percent of cases. A ' +
            'forecast built on points inherits that relationship, whatever the arithmetic on top of it.'
    },
    {
        setup: 'Your stories got vaguer over the last month, and the bug count looks fine so far.',
        question: 'When does the bill arrive?',
        a: 'It never does',
        b: 'Immediately',
        c: 'Weeks later',
        e: 'Next year',
        mmr: 300,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'In six open-source projects, a fall in user story quality was followed by more bugs within one to ' +
            'thirteen weeks, more rework, and more delayed issues, with the lag depending on project length. The bug ' +
            'count lags the story quality, so a fine week now does not clear the month.'
    },
    {
        setup: 'Under a hard deadline, your team dropped the retrospective first and the planning meeting last.',
        question: 'Which goes first, generally?',
        a: 'Planning',
        b: 'The review',
        c: 'The retrospective',
        e: 'The stand-up',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when a team is under delivery pressure. It has no output the deadline needs, so it is the easiest to ' +
            'drop, and the pattern of dropping it is reported across studies.'
    },
    {
        setup: 'A facilitator adds prompts asking each person to justify and critique what they propose.',
        question: 'What does the scaffolding change?',
        a: 'Nothing measurable',
        b: 'Length of meeting',
        c: 'Depth of reflection',
        e: 'Rate of attendance',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Structured formats, including scaffolding that prompts justification and critique, raised the measured ' +
            'depth of reflection in a controlled comparison, and games raised participation in six industry teams. The ' +
            'prompt does what attendance alone does not.'
    },
    {
        setup: 'You read a term of student retrospective notes and count how many explain why.',
        question: 'What share justified?',
        a: 'About half of them',
        b: 'Nearly all of them',
        c: 'About one in eight',
        e: 'None of them',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Only 13 percent of statements in student retrospectives provided justification for a strategy to be ' +
            'stopped, continued or started, across 963 statements from 32 teams. It is an undergraduate sample, and it ' +
            'is the only count of its kind.'
    },
    {
        setup: 'You search for a study where Kanban made a team worse and find none.',
        question: 'What does that absence mean?',
        a: 'Kanban never fails',
        b: 'Bad searching',
        c: 'A publication gap',
        e: 'Proof of value',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Negative results about Kanban are essentially absent from the published technical literature. The ' +
            'synthesis authors flag it as a gap, and it inflates the confidence attaching to every reported benefit, ' +
            'because the failures were not written up.'
    },
    {
        setup: 'A developer says waste in software means the same seven things it means on a factory floor.',
        question: 'How many software wastes?',
        a: 'The same seven',
        b: 'Only three',
        c: 'Nine of its own',
        e: 'No waste at all',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Two years of participant observation found nine software wastes with their own causes: the wrong feature, ' +
            'a mismanaged backlog, rework, needless complexity, extraneous cognitive load, psychological distress, ' +
            'waiting and multitasking, knowledge loss, and ineffective communication. They rhyme with the ' +
            'manufacturing list and are not it.'
    },
    {
        setup: 'Your pipeline takes minutes, and finished features still wait days for someone to press deploy.',
        question: 'Where is flow lost?',
        a: 'In the pipeline',
        b: 'In the tests',
        c: 'In the idle wait',
        e: 'In the review',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'A case built from version control and production logs found flow efficiency improved by cutting the idle ' +
            'time a finished feature waits before production. The automation was fast; the waste was the queue in ' +
            'front of the button.'
    },
    {
        setup: 'Two divisions run SAFe and LeSS and argue about whose teams are more effective.',
        question: 'What did 4,013 teams show?',
        a: 'SAFe wins clearly',
        b: 'LeSS wins clearly',
        c: 'Negligible difference',
        e: 'Custom wins clearly',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Across 15,078 team members in 4,013 teams, the choice of scaling approach, whether SAFe, LeSS, Scrum of ' +
            'Scrums, a custom method or none, did not markedly influence agile team effectiveness. Differences were ' +
            'detectable and too small to matter in practice.'
    },
    {
        setup: 'Your programme insists agile and plan-driven work cannot coexist, and the plan keeps creeping back.',
        question: 'What did the long case show?',
        a: 'They are exclusive',
        b: 'Plans always win',
        c: 'They enable each other',
        e: 'Agile always wins',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In a longitudinal large-scale case, agile and plan-driven practices were mutually enabling rather than ' +
            'exclusive, self-managing and hierarchical teams coexisted, and the method did not scale by simply adding ' +
            'teams. The creeping plan was coordination the agile practices needed.'
    },
    {
        setup: 'A firm of many teams asks which mechanisms actually coordinate them, beyond the framework diagram.',
        question: 'What did 1.5 years find?',
        a: 'One mechanism',
        b: 'Only meetings',
        c: 'Twenty-seven mechanisms',
        e: 'Only tooling',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Over 1.5 years in one firm, inter-team coordination ran on 27 mechanisms in three kinds: coordination ' +
            'meetings, coordination roles, and tools and artefacts, each combining technical, organisational, physical ' +
            'and social characteristics. The framework names a few of them; the organisation runs on all of them.'
    },
    {
        setup: 'A model of Scrum team effectiveness was tested on about five thousand developers.',
        question: 'How many factors?',
        a: 'One',
        b: 'Three',
        c: 'Five',
        e: 'Twelve',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Scrum team effectiveness depends on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support, validated on about 5,000 developers in 2,000 teams. ' +
            'Autonomy and management support are independently corroborated elsewhere.'
    },
    {
        setup: 'Your team spends its energy on safety and has never written down what it expects of members.',
        question: 'What is the stronger lever?',
        a: 'More safety',
        b: 'More autonomy',
        c: 'Clear norms',
        e: 'Smaller size',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Team norm clarity predicted developers\' self-assessed team performance and job satisfaction more strongly ' +
            'than psychological safety did, in one well-designed study of 217 developers in 38 teams. It is one study, ' +
            'not replicated, and it points at the cheaper lever.'
    },
    {
        setup: 'Developers on your team fix quality problems they notice without being asked.',
        question: 'What makes them step in?',
        a: 'A bonus scheme',
        b: 'A strict lead',
        c: 'Psychological safety',
        e: 'A slow sprint',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety in agile teams promotes software quality by making developers more willing to admit ' +
            'mistakes and to take initiative on quality issues, in a mixed-methods study of 20 interviews and 423 ' +
            'survey responses. The initiative is what safety looks like from outside.'
    },
    {
        setup: 'A colleague says the big agile study only measured whether people felt good about it.',
        question: 'What did the 1,002 measure?',
        a: 'Feelings and morale',
        b: 'Cost and budget',
        c: 'Efficiency and satisfaction',
        e: 'Speed and dates',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 1,002 projects, agile use had a positive effect on both efficiency and overall stakeholder ' +
            'satisfaction against organisational goals. The meta-analysis that bounds it finds the people effects ' +
            'small and the performance effects medium to large, so feelings are the smaller half.'
    },
    {
        setup: 'Your project has a diverse, autonomous team and a client who joins the reviews.',
        question: 'What do those three predict?',
        a: 'Nothing measured',
        b: 'Higher cost',
        c: 'Project agility',
        e: 'Longer schedules',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Across 292 agile projects, team autonomy, team diversity and client collaboration related positively to ' +
            'project agility, which in turn related to on-time and on-budget completion and to sponsor, client and ' +
            'team success ratings. The team\'s adaptive performance carried part of the effect.'
    },
    {
        setup: 'A sponsor asks on which success dimensions agile beat traditional management in the comparison study.',
        question: 'Which two led?',
        a: 'Cost and time',
        b: 'Scope and quality',
        c: 'Team and future',
        e: 'Risk and safety',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Among 227 project professionals, agile outperformed traditional project management on impact on the team ' +
            'and preparing for the future, and was undifferentiated, not reversed, on the other three dimensions. ' +
            'Across the board is not what the comparison found.'
    },
    {
        setup: 'Your planning poker session breaks down whenever a story is either trivial or enormous.',
        question: 'Where does error rise?',
        a: 'On average stories',
        b: 'On every story',
        c: 'On the extremes',
        e: 'On nothing',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker improved estimation performance in most cases and increased estimation error in the ' +
            'extreme cases, across 101 estimates from one XP team. The middle of the range is where the discussion has ' +
            'good references; the ends are where it does not.'
    },
    {
        setup: 'You run a short session on cognitive biases before the quarter\'s estimation.',
        question: 'What does the session change?',
        a: 'Nothing at all',
        b: 'It removes anchoring',
        c: 'It reduces anchoring',
        e: 'It reverses anchoring',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'A workshop on judgement biases reduced anchoring on 410 professional developers from a large effect to a ' +
            'medium one and cut estimate variance threefold, without removing it. Awareness mitigates the bias; ' +
            'nothing tested removes it.'
    },
    {
        setup: 'A tool vendor says its estimation model beats human judgement in every study.',
        question: 'What did the review find?',
        a: 'Models won most',
        b: 'A tie',
        c: 'Experts won most',
        e: 'No studies',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Expert judgement was more accurate than formal models in ten of sixteen studies, most often when the ' +
            'model was not calibrated to the organisation or the experts held context the model lacked. Combining the ' +
            'two matched the best single method in the four studies that tried it.'
    },
    {
        setup: 'Your reflective practice works in the small, stable team and not in the large, new one.',
        question: 'What does the meta-analysis say?',
        a: 'Size never matters',
        b: 'Tenure never matters',
        c: 'Both moderate it',
        e: 'Reflection never works',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'A meta-analysis found team reflexivity improves team performance and that the benefit depends on team ' +
            'size and team tenure, with leaders who support participation raising reflexivity through psychological ' +
            'safety. It spans work teams generally, and the pattern matches the two teams.'
    },
    {
        setup: 'A year after your improvement programme succeeded, the old habits are back in half the teams.',
        question: 'What was the root cause?',
        a: 'The wrong method',
        b: 'Lazy teams',
        c: 'Leaders stopped engaging',
        e: 'Bad tooling',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'A longitudinal study of 204 improvement projects found about half backslide within a year, and the root ' +
            'cause is that sustaining improvement involves every level and leaders neglect their part. The myth it ' +
            'debunks is that a continuous-improvement culture emerges on its own.'
    },
    {
        setup: 'A manager says the retrospective is the last thing any team would cut, since it is so cheap.',
        question: 'Which meeting goes first?',
        a: 'Cut last',
        b: 'Never cut',
        c: 'Cut first',
        e: 'Cut never',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when a team is under delivery pressure. Cheap in time and free of immediate output is exactly the profile ' +
            'of the meeting that goes first.'
    },
    {
        setup: 'Your team was retrained in lean-agile practice, and a control team was not.',
        question: 'What did cycle time do?',
        a: 'Rose in both',
        b: 'Fell in neither',
        c: 'Fell far more',
        e: 'Fell the same',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'In an experiment with control groups, lean-agile retraining cut cycle time 81 percent against 23 percent ' +
            'for the control team, with similar gains in throughput, flow efficiency and WIP, and about six percent ' +
            'off development costs. It is an unreviewed working paper, and the design is stronger than most in the ' +
            'field.'
    },
    {
        setup: 'A stakeholder wants faster turnaround on tickets and proposes starting more of them at once.',
        question: 'What does the data predict?',
        a: 'Faster turnaround',
        b: 'No change',
        c: 'Slower turnaround',
        e: 'Fewer defects',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Across more than 8,000 work items, lower work-in-progress correlated with shorter lead time, which ' +
            'Little\'s law, an industrial case and simulation all support. Starting more at once raises WIP, and lead ' +
            'time goes the other way.'
    },
    {
        setup: 'Your team wants a quantitative Kanban study to settle an argument.',
        question: 'How many exist?',
        a: 'Dozens',
        b: 'Hundreds',
        c: 'Very few',
        e: 'None at all',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Kanban research is largely descriptive, and later quantitative work exists but remains sparse: the WIP ' +
            'study across 8,000 items and a cross-team correlation are the main ones. The argument can be settled by ' +
            'measuring your own board more easily than by the literature.'
    },
    {
        setup: 'A programme adopted large-scale agile deliberately and asks what improved.',
        question: 'What correlated with it?',
        a: 'Stress and pressure',
        b: 'Turnover and strain',
        c: 'Sharing and visibility',
        e: 'Cost and delay',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Intentional large-scale agile adoption correlated with knowledge sharing, project visibility and ' +
            'coordination effectiveness, and showed no correlation with increased pressure and stress, in two projects ' +
            'at one company. The absence of a stress effect is the half most in need of replication.'
    },
    {
        setup: 'A consultant presents fifty SAFe case studies as the research base for the framework.',
        question: 'What are most of them?',
        a: 'Peer-reviewed studies',
        b: 'Controlled experiments',
        c: 'Grey literature',
        e: 'Meta-analyses',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Almost 90 percent of the large-scale transformation literature is experience reports, and a separate ' +
            'review found 47 of 52 SAFe adoption cases came from grey literature. Fifty cases is a large pile of the ' +
            'same kind of evidence.'
    },
    {
        setup: 'A sponsor is told agile transformations succeed where other change programmes fail.',
        question: 'What does the base rate say?',
        a: 'Agile is exempt',
        b: 'Most succeed',
        c: 'Most fail anyway',
        e: 'All succeed',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'About two thirds of organisational change efforts are judged unsuccessful regardless of the change method ' +
            'used, and agile is unlikely to deliver the expected results for most. The figure comes from the general ' +
            'change literature, and a transformation is a change effort.'
    },
    {
        setup: 'A young agile team falls into the most common organisational pattern of its kind.',
        question: 'What comes with the pattern?',
        a: 'Fewest bugs',
        b: 'Fastest delivery',
        c: 'Most bugs',
        e: 'Best morale',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Among thirty agile teams, one structure pattern recurred in over 37 percent of cases, was characteristic ' +
            'of communities under twelve months old, and carried the highest number of defects. It disappears in ' +
            'established teams, so it is a claim about a team\'s first year.'
    },
    {
        setup: 'A team asks whether the daily stand-up does anything beyond coordination.',
        question: 'What else does it raise?',
        a: 'Sprint velocity',
        b: 'Test coverage',
        c: 'Psychological safety',
        e: 'Weekly overtime',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Daily stand-ups related positively to psychological safety, and through it to work satisfaction and ' +
            'perceived team performance, in a two-wave survey of 318 agile employees and a student intervention. The ' +
            'outcomes are perceptions and the direction held in both studies.'
    },
    {
        setup: 'A developer asks for fewer ceremonies and the team insists on the full set for everyone.',
        question: 'What does the mismatch do?',
        a: 'Nothing',
        b: 'Raises velocity',
        c: 'Lowers well-being',
        e: 'Raises trust',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Across 149 developers and 1,510 daily observations, a mismatch between the practices a team enacts and ' +
            'the ones a developer needs lowered well-being in either direction, and frequent team feedback seeking ' +
            'made the harm worse. The one-size set is the mismatch for that developer.'
    },
    {
        setup: 'A programme spends its effort on tooling and location while the customer stays unavailable.',
        question: 'Which factor group wins?',
        a: 'Tooling',
        b: 'Location',
        c: 'Customer',
        e: 'Headcount',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Customer factors and agile process factors predicted process efficiency, product quality and stakeholder ' +
            'satisfaction more strongly than other groups, among 596 practitioners. Factor rankings do not replicate ' +
            'well across studies, so the order is one survey\'s, and the customer sits near the top of most.'
    },
    {
        setup: 'A colleague says two decades of agile adoption prove it works.',
        question: 'What does adoption prove?',
        a: 'Effectiveness',
        b: 'Efficiency',
        c: 'Popularity',
        e: 'Quality',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'A 2024 systematic review found far less confirmed empirical evidence for agile\'s benefits than its ' +
            'popularity would suggest, consistent with the 2008 review that found 36 empirical studies among nearly ' +
            'two thousand papers. Adoption measures adoption.'
    },
    {
        setup: 'A Scrum team reaches high quality, and a sister team with the same ceremonies does not.',
        question: 'What tends to differ?',
        a: 'Sprint length',
        b: 'Board tooling',
        c: 'Social conditions',
        e: 'Story format',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Scrum helps teams reach quality through collaboration, psychological safety, accountability and ' +
            'transparency, and fails to when the implementation is inconsistent, culture constrains it, the team is in ' +
            'tension, or end-users are inaccessible. Same ceremonies, different conditions, different quality.'
    },
    {
        setup: 'A developer says story points are fair because a point means the same thing whoever does the work.',
        question: 'What did the second experiment find?',
        a: 'Fully-independent',
        b: 'Mostly-independent',
        c: 'Developer-dependent',
        e: 'Never-tested',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'When twenty professionals completed the same five programming tasks, relative effort was far from ' +
            'developer-independent, especially for the least productive developers. A point is a claim about a ratio, ' +
            'and the ratio differs by who does the work.'
    },
    {
        setup: 'A stakeholder reads a made-up number aloud as a joke before the estimation starts.',
        question: 'Does the joke anchor?',
        a: 'No',
        b: 'Rarely',
        c: 'Yes',
        e: 'Sometimes',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Numerical anchors had a large effect on 381 professionals\' estimates, and neither lower precision nor a ' +
            'low-credibility source reduced it. Even implausible anchors from low-credibility sources anchored, so the ' +
            'joke counts.'
    },
    {
        setup: 'Your most senior developer is praised for confident, precise estimates.',
        question: 'What does praise reward?',
        a: 'Accuracy',
        b: 'Calibration',
        c: 'Optimism',
        e: 'Caution',
        mmr: 300,
        tags: ['Estimation & Planning', 'Team Dynamics'],
        explanation: 'Experts in technical roles tend to believe they are rated as more skilled when delivering optimistic ' +
            'estimates, and narrow intervals or fine-grained estimates do not indicate higher accuracy. The praise ' +
            'selects for the confident number rather than the right one.'
    },
    {
        setup: 'A lead wants a more reflective team and asks what leaders can do about it.',
        question: 'What raises reflexivity?',
        a: 'Longer retros',
        b: 'Stricter agendas',
        c: 'Supporting participation',
        e: 'Fewer members',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'A meta-analysis found leaders who support team members\' active participation in discussion and ' +
            'decision-making raise reflexivity by fostering psychological safety, and that the performance benefit ' +
            'depends on team size and tenure. The lever is participation, not the agenda.'
    },
    {
        setup: 'A team wants to know whether its relative estimates are consistent from sprint to sprint.',
        question: 'Where can it check?',
        a: 'The roadmap',
        b: 'The stand-up',
        c: 'The retrospective',
        e: 'The demo',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Retrospectives that inspected the consistency of relative estimation, alongside the correlation between ' +
            'story points and actual effort, improved teams\' estimation capability in one organisation\'s experience. ' +
            'The retrospective is the meeting with the mandate to look at it.'
    },
    {
        setup: 'A Scrum Master collects each team\'s improvements and nobody at the organisation level receives them.',
        question: 'What is needed?',
        a: 'More collecting',
        b: 'Better teams',
        c: 'An organisational receiver',
        e: 'A new tool',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'Improvements validated inside agile project teams are lost unless organisational-level process ' +
            'improvement changes to receive them. The longitudinal case identified the organisational activities ' +
            'needed, and collecting harder at the team level was not one of them.'
    },
    {
        setup: 'Your team is interrupted constantly and nobody counts it as waste.',
        question: 'How do practitioners rate interruption?',
        a: 'Least important',
        b: 'Not a waste',
        c: 'Most important',
        e: 'Middling',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Practitioners in 14 embedded-software organisations ranked task-switching as the most important waste. ' +
            'Very few of their organisations identified or eliminated waste beyond local initiatives, so the ' +
            'interruption is felt most and counted least.'
    },
    {
        setup: 'A team gets three months of monthly lean-agile coaching while a similar team gets none.',
        question: 'What did coaching do to cycle time?',
        a: 'Fell in neither',
        b: 'Fell by the same',
        c: 'Fell far more',
        e: 'Rose in both',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'In an experiment with a control group, monthly coaching for three months cut cycle time 52 percent ' +
            'against 15 percent for the control team, with comparable gains in other productivity measures and about ' +
            'six percent off development costs. It is an unreviewed working paper with an experimental design.'
    },
    {
        setup: 'A stakeholder asks for a view of progress on a product with dozens of tasks in flight.',
        question: 'What did practitioners find useful?',
        a: 'A sprint burndown chart',
        b: 'A velocity trend chart',
        c: 'A cumulative flow diagram',
        e: 'A classic Gantt chart',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Practitioners in an industrial case found cumulative flow measures useful for seeing the progress of ' +
            'complex products where many tasks run in parallel, and the measures became part of the company\'s ' +
            'improvement work. The diagram shows the queues a burndown hides.'
    },
    {
        setup: 'A programme moves to a second-generation scaling method and counts its coordination mechanisms.',
        question: 'What did the count do?',
        a: 'It doubled',
        b: 'It held',
        c: 'It halved',
        e: 'It tripled',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Moving a ten-team programme from a first-generation to a second-generation large-scale agile method cut ' +
            'its coordination mechanisms from 27 to 14, in one longitudinal explanatory case. It is a count of ' +
            'mechanisms, not a measured outcome.'
    },
    {
        setup: 'A transformation plan omits any tailoring of the chosen framework to the company.',
        question: 'Which success factor is missing?',
        a: 'Training and coaching',
        b: 'Mindset and attitude',
        c: 'Customising the model',
        e: 'Management support',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The most salient success factors for large-scale transformation are management support, choosing and ' +
            'customising the agile model, training and coaching, and mindset. A framework adopted without tailoring ' +
            'skips one of the four.'
    },
    {
        setup: 'A colleague treats a transformation success-factor list as proven science.',
        question: 'What is it built from?',
        a: 'Controlled experiments',
        b: 'Published meta-analyses',
        c: 'Experience reports',
        e: 'Computer simulations',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Almost 90 percent of the large-scale agile transformation literature consists of experience reports ' +
            'rather than academic studies. The success factors are what participants said about their own ' +
            'transformations, and a separate review found the same shape for SAFe cases.'
    },
    {
        setup: 'Your two sites communicate well and their modules still fail to integrate.',
        question: 'Where does alignment fail?',
        a: 'Fine integration',
        b: 'No relation',
        c: 'Integration breaks first',
        e: 'Design breaks first',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Communication structure and software architecture are aligned in geographically distributed development, ' +
            'and integration is where that alignment breaks down first. The effect is strongest where distance is ' +
            'greatest and weaker for low-distance teams.'
    },
    {
        setup: 'A colleague argues that because Conway\'s Law holds for hardware it must hold for your software.',
        question: 'What is the boundary?',
        a: 'It holds for both',
        b: 'It holds for neither',
        c: 'Software is not necessarily',
        e: 'Hardware is not',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'The mirroring of organisational structure onto system architecture applies to physical systems but does ' +
            'not necessarily apply to software systems. A task-level reframing has been proposed rather than tested at ' +
            'scale, and the closest agile measurement does find an association.'
    },
    {
        setup: 'A team asks for feedback constantly and its members with mismatched needs feel worse for it.',
        question: 'What does feedback seeking do?',
        a: 'Heals mismatch',
        b: 'Nothing',
        c: 'Amplifies mismatch',
        e: 'Raises velocity',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Across 149 developers and 1,510 daily observations, frequent team feedback seeking amplified the negative ' +
            'effects of a mismatch between team-enacted and developer-needed practices, and did not raise well-being ' +
            'when alignment was achieved. More feedback is not the cure for a mismatch.'
    },
    {
        setup: 'A team runs three practices well and asks whether adding more would help.',
        question: 'What does the data suggest?',
        a: 'Fewer is better',
        b: 'No relation',
        c: 'More helps',
        e: 'Three is optimal',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Adopting more agile practices in combination correlates with better project outcomes than adopting few, ' +
            'within the range studied. The appropriate method still depends on project size, and a large traditional ' +
            'organisation blunts the effect however many practices it adopts.'
    },
    {
        setup: 'Your customers cannot agree with each other and your agile requirements practice cannot fix it.',
        question: 'How known is that?',
        a: 'An unknown risk',
        b: 'Fixed by Scrum',
        c: 'A named risk',
        e: 'An impossible case',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Requirements'],
        explanation: 'Customer inability and lack of concurrence among customers is one of two risks that remain intractable to ' +
            'agile requirements practices, with the neglect of non-functional requirements the other. The customer ' +
            'half is corroborated by later work on client collaboration.'
    },
    {
        setup: 'A remote-first team asks whether being distributed will hurt its Scrum project.',
        question: 'What does the synthesis find?',
        a: 'It reliably hurts',
        b: 'It reliably helps',
        c: 'No effect either way',
        e: 'It helps in winter',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Distributed Scrum has no impact, positive or negative, on overall project success, in a case ' +
            'meta-analysis, and no contradicting synthesis was returned. Distribution costs coordination, and the ' +
            'method neither cures nor causes it.'
    },
    {
        setup: 'Your team plans sprints by ticket age and a bank study suggests a different criterion set.',
        question: 'What did teams there use?',
        a: 'Age of the ticket',
        b: 'Size of the story',
        c: 'Urgency and goal fit',
        e: 'A random draw',
        mmr: 300,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'A survey at a bank found urgency, sprint-goal alignment and business value to be the top criteria teams ' +
            'used to pick stories into a sprint, shaped by resource availability and client type. A model tuned to ' +
            'those criteria across 4,841 sprints produced plans with more value and less delay risk.'
    },
    {
        setup: 'Your team wonders why group estimates run less optimistic than the individual ones.',
        question: 'What did the groups find?',
        a: 'Fewer activities',
        b: 'The same activities',
        c: 'More activities',
        e: 'No activities',
        mmr: 300,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Groups discussing their estimates produced less optimistic and more accurate numbers than the mechanical ' +
            'average of their members, and the explanation offered is that the group identified a greater number of ' +
            'the activities the project required. The optimism was the tasks nobody had counted.'
    },
    {
        setup: 'A stakeholder asks whether your team\'s point estimates are at least consistent across the project.',
        question: 'What did the large study find?',
        a: 'Consistent',
        b: 'Mostly consistent',
        c: 'Often inconsistent',
        e: 'Not measured',
        mmr: 300,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Across 37,440 stories in 37 open-source projects, the estimation made was often not consistent throughout ' +
            'the project, and the human estimator misestimated in 78 percent of cases. Points drift within a project ' +
            'as well as failing to track time across it.'
    },
    {
        setup: 'Your retrospective is dull, dominated by complaints, and two people do all the talking.',
        question: 'What did six teams try?',
        a: 'Shorter retros',
        b: 'No retros',
        c: 'Retrospective games',
        e: 'Anonymous forms',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Six Scrum teams with exactly those problems ran six retrospective games in an action research project, ' +
            'and the games mitigated lack of structure, dullness, too many complaints and unequal participation. ' +
            'Structured formats raise participation and the measured depth of reflection.'
    },
    {
        setup: 'You want your team\'s retrospective actions to carry reasons and ask how rare that is.',
        question: 'How rare was it?',
        a: 'Common',
        b: 'Universal',
        c: 'Rare',
        e: 'Unmeasured',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Only 13 percent of statements in student retrospectives provided justification for a strategy to be ' +
            'stopped, continued or started, across 963 statements. It is an undergraduate sample and the only count of ' +
            'its kind; reasons are the exception, not the rule.'
    },
    {
        setup: 'A teammate proposes bringing the sprint\'s numbers into the retrospective and is told nobody does that.',
        question: 'Is nobody right?',
        a: 'No, most do',
        b: 'No, half do',
        c: 'Broadly, yes',
        e: 'Nobody measured',
        mmr: 300,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Teams routinely collect project data and seldom use it systematically in retrospectives, relying on ' +
            'memory and anecdote, consistently across four studies. Nobody is close to right, and no study has yet ' +
            'measured what happens when a team does.'
    },
    {
        setup: 'A stakeholder wants the Kanban benefit quantified with an effect size.',
        question: 'Can the literature give one?',
        a: 'Easily',
        b: 'Mostly',
        c: 'Barely',
        e: 'Precisely',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Kanban research is largely descriptive, which makes the true value of Kanban difficult to determine. ' +
            'Later quantitative work exists but remains sparse, so the effect size the stakeholder wants mostly does ' +
            'not exist to be quoted.'
    },
    {
        setup: 'Your team reads every Kanban case study and concludes it cannot go wrong.',
        question: 'What does the record omit?',
        a: 'Successes',
        b: 'Methods',
        c: 'Failures',
        e: 'Authors',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Negative results about Kanban are essentially absent from the published technical literature, and the ' +
            'synthesis authors flag it. A record with no failures in it is a record where the failures were not ' +
            'written up, which is not the same as none.'
    },
    {
        setup: 'Your team is told the right WIP limit is always one per person.',
        question: 'Is there a right limit?',
        a: 'Always one',
        b: 'Always two',
        c: 'No rule exists',
        e: 'Always the team size',
        mmr: 300,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Setting effective WIP limits is among the hardest parts of adopting Kanban, no published case indicates ' +
            'what an optimal limit should be, and simulation shows flow depends on the relationship between ' +
            'replenishment, capacity and the limit. One per person is a starting point, not a finding.'
    },
    {
        setup: 'A programme spends months choosing between two scaling frameworks to maximise effectiveness.',
        question: 'What does the choice buy?',
        a: 'Plenty',
        b: 'Some',
        c: 'Little',
        e: 'Harm',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Across 15,078 team members in 4,013 teams, the choice of scaling approach did not markedly influence team ' +
            'effectiveness; differences were detectable and too small for practical significance. Months on the choice ' +
            'buy little that the data can see.'
    },
    {
        setup: 'A programme believes it can scale by copying its best team ten times.',
        question: 'What does the case say?',
        a: 'It scales',
        b: 'It scales slowly',
        c: 'It does not',
        e: 'It scales twice',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'A longitudinal large-scale case problematised the assumption that agile scales through simple linear ' +
            'composition, finding instead that agile and plan-driven practices were mutually enabling and necessary ' +
            'for coordination at scale. Ten copies of a team is not a programme.'
    },
    {
        setup: 'Your programme coordinates through Slack, a shared backlog and a platform team, and calls that ad hoc.',
        question: 'What are those?',
        a: 'Ad hoc habits',
        b: 'Failures',
        c: 'Coordination mechanisms',
        e: 'Overheads',
        mmr: 300,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'A 1.5-year case identified 27 inter-team coordination mechanisms in three kinds: meetings, roles such as ' +
            'program architects and the platform team, and tools and artefacts such as Slack, JIRA and shared ' +
            'backlogs. What the programme calls ad hoc is the taxonomy.'
    },
    {
        setup: 'Two of your teams sit far apart and their interfaces break at every merge.',
        question: 'What predicts the break?',
        a: 'Style',
        b: 'Size',
        c: 'Distance',
        e: 'Cadence',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Communication structure and software architecture are aligned in geographically distributed development, ' +
            'and integration is where the alignment breaks down first, strongest where distance is greatest. Two ' +
            'far-apart teams breaking at the merge is the shape the finding describes.'
    },
    {
        setup: 'A teammate wants to reorganise the team by task rather than by module, citing Conway.',
        question: 'How tested is that?',
        a: 'Tested at scale',
        b: 'Refuted at scale',
        c: 'Proposed, not tested',
        e: 'Settled at scale',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'A task-level rather than organisation-level reframing of mirroring has been proposed rather than tested ' +
            'at scale, and the closest measurement in agile teams finds an organisation-architecture association. The ' +
            'idea is live, and it is not a finding yet.'
    },
    {
        setup: 'A teammate says Conway\'s Law applies equally to open-source and to employed teams.',
        question: 'How do their contributions differ?',
        a: 'Nothing',
        b: 'The languages',
        c: 'Contribution patterns',
        e: 'The tooling',
        mmr: 300,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Open-source projects largely do not obey Conway\'s Law, and their contribution patterns differ ' +
            'structurally from employed teams with assigned module ownership, so the finding may not transfer either ' +
            'way. Equal application is the one thing the evidence does not support.'
    },
    {
        setup: 'Your Scrum team has no access to end-users and its quality has stalled.',
        question: 'Is that a known condition?',
        a: 'No',
        b: 'Rarely',
        c: 'Yes',
        e: 'Sometimes',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Scrum helps teams reach quality through social and process advantages, and those effects fail to ' +
            'materialise under inconsistent implementation, cultural constraints, team tensions and inaccessibility of ' +
            'end-users, with project complexity making each worse. Inaccessible users is one of the four named.'
    },
    {
        setup: 'A manager expected Scrum to deliver a step change and got modest gains.',
        question: 'Is that the typical report?',
        a: 'No, gains are large',
        b: 'No, gains are absent',
        c: 'Yes, modest gains',
        e: 'No, it got worse',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Eighty-eight Scrum professionals reported modest gains in quality control, benefits realisation and ' +
            'stakeholder connection, no demonstrable benefit on cost, schedule or scope, and not the across-the-board ' +
            'step improvement anticipated. Modest is the report.'
    },
    {
        setup: 'Your team invests heavily in process simplicity and expects it to move project success.',
        question: 'What did simplicity show?',
        a: 'Strong effect',
        b: 'Medium effect',
        c: 'Not significant',
        e: 'Negative effect',
        mmr: 300,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Among 298 practitioners, adopting agile principles related to project success, with regular delivery, ' +
            'technical excellence, team proactivity and customer collaboration showing the highest impact, and process ' +
            'simplicity found not significant. Simplicity is the one principle the survey could not connect.'
    }
];
exports.default = scrumMasterQuestions;
