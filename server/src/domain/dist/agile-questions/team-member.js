"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teamMemberQuestions = [
    {
        setup: 'A teammate says Kanban has overtaken Scrum as the method teams actually use.',
        question: 'What do adoption surveys show?',
        a: 'Kanban leads',
        b: 'Lean leads',
        c: 'Scrum leads',
        e: 'SAFe leads',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'Scrum remains the most frequently adopted agile method in industry, ahead of both Extreme Programming ' +
            'and Kanban. Kanban gets a great deal of attention relative to how often it is the method a team actually runs. ' +
            'Worth separating what is discussed from what is practised: the two diverge, and adoption surveys are the only ' +
            'thing that tells you which you are looking at.'
    },
    {
        setup: 'Your daily standup has become each person reporting status to the lead.',
        question: 'What does that cost the team?',
        a: 'Meeting time',
        b: 'Manager visibility',
        c: 'Team autonomy',
        e: 'Backlog clarity',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'The event belongs to the developers, for replanning their own route to the sprint goal. Turning it ' +
            'into upward reporting removes the autonomy it exists to exercise, and that matters beyond principle: team ' +
            'autonomy and agile communication feed psychological empowerment, empowerment produces innovative team ' +
            'behaviour, and that behaviour is what shows up in project performance. The chain starts at the standup.'
    },
    {
        setup: 'Your backlog is well ordered and refined, and the team follows every agile requirements practice.',
        question: 'Which risk does that not address?',
        a: 'Estimation error',
        b: 'Technical debt',
        c: 'Customer disagreement',
        e: 'Tooling gaps',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Requirements'],
        explanation: 'Two requirements risks stay intractable to agile practices however well they are run: customers who ' +
            'cannot articulate what they need or who do not agree among themselves, and the neglect of non-functional ' +
            'requirements such as security and scalability. Refinement improves the backlog you can write down. It does ' +
            'nothing about the stakeholders who disagree with each other, and nothing about the requirements nobody raised.'
    },
    {
        setup: 'A new Scrum Master starts assigning tasks and chasing individuals for updates.',
        question: 'Which factor most affects team productivity?',
        a: 'Tool choice',
        b: 'Team size',
        c: 'Team management',
        e: 'Story format',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Agile team management is the single most influential factor on agile team productivity, ahead of team ' +
            'design, which is itself a major one. That is why this matters more than a role technicality: the Scrum Master ' +
            'serves the team\'s ability to organise itself rather than directing it, and getting the management style wrong ' +
            'moves the variable with the largest effect. Member turnover works against productivity for the same reason.'
    },
    {
        setup: 'Stakeholders only see your work at release, months after the sprint that built it.',
        question: 'Which effectiveness factor is missing?',
        a: 'Team autonomy',
        b: 'Continuous improvement',
        c: 'Stakeholder concern',
        e: 'Responsiveness',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Agile Principles'],
        explanation: 'Scrum team effectiveness rests on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support. Four of the options here are the other four, which is the ' +
            'point: they are all real and only one is what a release-only feedback loop removes. The sprint review exists ' +
            'to close that loop, so that feedback on the increment can still reshape the backlog.'
    },
    {
        setup: 'Your team put up a Kanban board last week and expects it to run itself from here.',
        question: 'What do adopters report?',
        a: 'It runs itself',
        b: 'Tooling gaps',
        c: 'Training gaps',
        e: 'Slower delivery',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Practitioners rate Kanban as easy to learn and useful, and the challenges they report are organisational ' +
            'support and culture, implementation difficulty, lack of training and misunderstanding of key concepts. ' +
            'The board is the easy part. What adopters struggle with is the ideas behind it, such as what a limit is ' +
            'for.'
    },
    {
        setup: 'A manager asks why the team estimates in points rather than hours.',
        question: 'What do agile teams mostly use?',
        a: 'Elapsed hours',
        b: 'Function points',
        c: 'Story points',
        e: 'Ideal days',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Expert-based estimation, meaning planning poker, analogy and expert judgement, remains the most ' +
            'frequently used approach in agile, and story points are the dominant size metric within it. Points size work ' +
            'relatively and carry uncertainty without implying an hour-level precision nobody has. The manager\'s question ' +
            'is reasonable; the answer is that the industry converged here, not that hours were forbidden.'
    },
    {
        setup: 'Your team holds a retrospective every sprint without fail and nothing seems to improve.',
        question: 'What does holding them not guarantee?',
        a: 'Attendance',
        b: 'Action items',
        c: 'Real reflection',
        e: 'Meeting length',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'Holding the meeting does not by itself produce the deeper reflection the practice exists for. The ' +
            'ceremony is the easy part and the reflection is the point, which is why the retrospective is also the agile ' +
            'practice most likely to be run improperly or dropped first under delivery pressure. Teams routinely collect ' +
            'project data and then run the session on memory and anecdote instead of looking at it.'
    },
    {
        setup: 'One person is doing both Product Owner and Scrum Master on your team.',
        question: 'What does Scrum success depend on?',
        a: 'Only two roles',
        b: 'Only one role',
        c: 'All three roles',
        e: 'Five separate roles',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Success at Scrum is reported to depend on team maturity, on team composition, on the Scrum values, on ' +
            'holding all the events, and on all three roles being filled. Combining two of them is not a staffing detail: ' +
            'the person deciding what to build ends up refereeing how the team works, and the two pull against each other ' +
            'by design. One pushes for more value delivered, the other protects the way the team delivers it.'
    },
    {
        setup: 'Your company has grown to twelve teams and is choosing a framework to coordinate them.',
        question: 'Which is most adopted?',
        a: 'LeSS',
        b: 'Nexus',
        c: 'SAFe',
        e: 'DAD',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Fundamentals'],
        explanation: 'SAFe is the most widely adopted agile scaling framework. Adoption says nothing about fit: the comparison ' +
            'evidence finds the choice among SAFe, LeSS, Scrum of Scrums, a custom method or none makes little ' +
            'measurable difference to team effectiveness, and SAFe is demanding in effort and cost.'
    },
    {
        setup: 'You join your first sprint planning and the team holds up cards with numbers on them.',
        question: 'What are they doing?',
        a: 'Voting on priority',
        b: 'Bidding for tasks',
        c: 'Estimating in points',
        e: 'Rating the sprint',
        mmr: 250,
        tags: ['Estimation & Planning', 'Fundamentals'],
        explanation: 'Expert-based estimation, meaning planning poker, analogy and expert judgement, remains the most ' +
            'frequently used approach in agile teams, and story points are the dominant size metric. The cards are ' +
            'planning poker: each person commits to a size before anyone speaks, then the room discusses the spread.'
    },
    {
        setup: 'A stakeholder converts your five-point story into five days on the project plan.',
        question: 'How well do points track time?',
        a: 'Very closely',
        b: 'Exactly',
        c: 'Weakly, mostly',
        e: 'Not at all',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Across 37,440 user stories in 37 open-source projects, human-estimated story points correlated strongly ' +
            'with development time in only 7 percent of projects, moderately in 58 percent and weakly in 35 percent, ' +
            'and estimators misestimated in 78 percent of cases. Points are a relative size, and the day count is a ' +
            'guess dressed as a conversion.'
    },
    {
        setup: 'Your team averages every individual estimate in a spreadsheet instead of discussing them.',
        question: 'What does discussion add?',
        a: 'Nothing measurable',
        b: 'More optimism',
        c: 'Less optimism',
        e: 'Longer meetings',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'When the same professionals discussed their estimates in groups, the group estimates were less optimistic ' +
            'and closer to the actual effort than the mechanical average of their individual estimates. The discussion ' +
            'surfaces activities that individuals left out, which is where the optimism came from.'
    },
    {
        setup: 'Just before estimating, a manager mentions that the last similar project took about two weeks.',
        question: 'What does that number do?',
        a: 'Nothing at all',
        b: 'Helps calibration',
        c: 'Anchors the estimate',
        e: 'Speeds up consensus',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Numerical anchors had a large effect on the estimates of 381 software professionals across three ' +
            'experiments, and neither a less precise number nor a less credible source reduced it. Even an implausible ' +
            'figure from someone with no standing pulls the estimate toward it, so a number said aloud before ' +
            'estimating is not neutral.'
    },
    {
        setup: 'The sprint is running late and the Scrum Master proposes skipping this retrospective to save time.',
        question: 'How often is the retro cut?',
        a: 'Quite rare',
        b: 'Strictly forbidden',
        c: 'The most common',
        e: 'Only in startups',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when a team is under delivery pressure. It is the meeting with no immediate output, so it is the first to ' +
            'go, and the improvement it was meant to buy goes with it.'
    },
    {
        setup: 'Your retrospectives are silent, and a coach proposes running the next one as a structured game.',
        question: 'What do retro games change?',
        a: 'Games trivialise it',
        b: 'No difference',
        c: 'Participation rises',
        e: 'Only for juniors',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Structured retrospective formats, including games and scaffolding that prompts people to justify and ' +
            'critique what they say, raise participation and the measured depth of reflection. Six Scrum teams with ' +
            'common retrospective problems found games cut dullness, complaint lists and unequal participation.'
    },
    {
        setup: 'A retrospective note reads "stop doing code review on Fridays" and nothing else.',
        question: 'What does the note lack?',
        a: 'An owner',
        b: 'A date',
        c: 'A justification',
        e: 'A vote',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Fundamentals'],
        explanation: 'In a corpus of 963 retrospective statements from 32 teams, only 13 percent gave a justification for a ' +
            'strategy to be stopped, continued or started. A note with no reason cannot be argued with, cannot be ' +
            'checked later, and teaches the team nothing about why.'
    },
    {
        setup: 'Your team holds every retrospective without fail and the process never changes.',
        question: 'What does attendance guarantee?',
        a: 'Deep team reflection',
        b: 'Steady process improvement',
        c: 'Nothing by itself',
        e: 'Fewer shipped defects',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Holding a retrospective does not by itself produce the deeper levels of reflection the practice is meant ' +
            'to achieve. Teams report and respond; fewer relate and reason; fewer still reconstruct how they work. The ' +
            'meeting is the occasion, and the reflection has to be done on purpose.'
    },
    {
        setup: 'Your board shows every developer working on three items at once, and delivery feels slow.',
        question: 'What shortens lead time?',
        a: 'More parallel items',
        b: 'Longer sprint length',
        c: 'Less in progress',
        e: 'More team members',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Across more than 8,000 work items over four years, lower work-in-progress correlated with shorter lead ' +
            'time, which is the claim the Kanban literature makes. Three items each means every one of them waits two ' +
            'thirds of the time.'
    },
    {
        setup: 'A manager asks what Kanban is actually known to deliver, beyond the sales pitch.',
        question: 'Which benefit is best supported?',
        a: 'Fewer meetings',
        b: 'Cheaper tooling',
        c: 'Work visibility',
        e: 'Smaller teams',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A synthesis of twenty primary studies found the benefits with the most empirical confidence to be work ' +
            'visibility, control of project activities, flow of work and time-to-market. Organisational culture was ' +
            'the most reported challenge. The rest of the pitch has less behind it.'
    },
    {
        setup: 'Your team keeps rebuilding features nobody asked for and calls it iteration.',
        question: 'What is rebuilding the unwanted?',
        a: 'Refinement',
        b: 'Slack time',
        c: 'Waste',
        e: 'Discovery',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Two years of participant observation at one consultancy produced a taxonomy of nine software wastes, and ' +
            'building the wrong feature or product heads it, alongside a mismanaged backlog, rework, needless ' +
            'complexity, cognitive load, distress, waiting, knowledge loss and poor communication. Iteration is a ' +
            'method; rebuilding the unwanted is waste under any name.'
    },
    {
        setup: 'Your team agreed to try Kanban and cannot agree what the WIP limit should be.',
        question: 'How normal is the argument?',
        a: 'Very unusual',
        b: 'A sign of failure',
        c: 'Among the hardest parts',
        e: 'Only at scale',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and it is a ' +
            'named challenge again when Kanban is scaled across sites. No published case offers a rule for the right ' +
            'limit, so a team arguing about it is doing the normal work.'
    },
    {
        setup: 'A new hire asks which agile method they are most likely to meet at their next job.',
        question: 'Which is most common?',
        a: 'Kanban',
        b: 'XP',
        c: 'Scrum',
        e: 'Crystal',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Fundamentals'],
        explanation: 'Scrum is the most frequently adopted agile method in industry, ahead of Extreme Programming and Kanban, ' +
            'in survey after survey. Adoption says nothing about fit: the practices a team picks affect its agility ' +
            'more than which method it names.'
    },
    {
        setup: 'Leadership announces an agile transformation and promises it will succeed where past changes failed.',
        question: 'How do most change efforts end?',
        a: 'Most succeed',
        b: 'Half succeed',
        c: 'Two thirds fail',
        e: 'Nobody measures it',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'About two thirds of organisational change efforts are judged unsuccessful regardless of the change method ' +
            'used. An agile transformation is a change effort and starts from that base rate, which is why the success ' +
            'factors are about the organisation rather than the framework.'
    },
    {
        setup: 'After the transformation, every developer is expected to work on any team\'s code.',
        question: 'What does the research say?',
        a: 'It works',
        b: 'Only with pairing',
        c: 'Specialists still needed',
        e: 'Only for seniors',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'In a large-scale transformation, team interchangeability can be limited and specialisation may still be ' +
            'required. Without a common framework and enough training and coaching, the expectation that anyone can ' +
            'work anywhere produces a slower organisation, not a more flexible one.'
    },
    {
        setup: 'A developer hides a bug they introduced, because the last person who admitted one was blamed.',
        question: 'What lets bugs be admitted?',
        a: 'A test suite',
        b: 'Code review',
        c: 'Psychological safety',
        e: 'A ticket system',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety in agile teams promotes software quality by making developers more willing to admit ' +
            'mistakes and to take initiative on quality issues. A team that punishes the admission loses the report, ' +
            'and the bug stays in the code.'
    },
    {
        setup: 'A sceptical executive asks whether agile has any measured effect on project success at all.',
        question: 'What did the large study show?',
        a: 'No effect',
        b: 'Worse on efficiency',
        c: 'Positive on both',
        e: 'Only on satisfaction',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 1,002 projects in multiple industries and countries, agile use had a positive effect on both ' +
            'dimensions of project success measured: efficiency and overall stakeholder satisfaction against ' +
            'organisational goals. The quality of the vision was a marginal moderator.'
    },
    {
        setup: 'Your team adopted daily stand-ups and nothing else, and calls itself agile.',
        question: 'What predicts better outcomes?',
        a: 'One practice, done well',
        b: 'The right tool',
        c: 'More practices combined',
        e: 'A certified coach',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Adopting more agile practices in combination correlates with better project outcomes than adopting few. ' +
            'The effect holds within the range studied and depends on project size and culture, and a large ' +
            'traditional organisation can adopt many practices and still not benefit.'
    },
    {
        setup: 'Your team\'s planning poker is usually close, except on the two enormous stories, where it is badly wrong.',
        question: 'Where does poker slip?',
        a: 'On tiny stories',
        b: 'On every story',
        c: 'On extreme stories',
        e: 'On bug fixes',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker improved a team\'s estimation performance in most cases and increased estimation error in ' +
            'the extreme cases, across 101 estimates from one XP team. The method works in the middle of the range and ' +
            'the outliers are where the discussion anchors on the wrong reference.'
    },
    {
        setup: 'Someone says a feature is trivial before the team has read it, then the details turn out to be hard.',
        question: 'What sticks?',
        a: 'The later details',
        b: 'Neither impression',
        c: 'The first impression',
        e: 'The written spec',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'A biased first impression of effort is stronger than later information pointing the other way, across ' +
            'four experiments, and telling the estimator to forget the first information made its effect stronger. The ' +
            'word trivial, said first, is still in the estimate after the details arrive.'
    },
    {
        setup: 'Your most technical developer gives the lowest estimate and the tightest range, every time.',
        question: 'What does the tight range mean?',
        a: 'Higher accuracy',
        b: 'Nothing at all',
        c: 'More optimism',
        e: 'Fewer surprises',
        mmr: 250,
        tags: ['Estimation & Planning', 'Team Dynamics'],
        explanation: 'Estimators with high technical competence are more optimistic than less technical ones, and narrow ' +
            'prediction intervals or fine-grained estimates do not indicate higher accuracy. The bottom-up habit of ' +
            'technical people leaves tasks out, and the narrow range is confidence, not precision.'
    },
    {
        setup: 'Your team has a dashboard of cycle times and defect counts, and the retrospective never mentions it.',
        question: 'How typical is that?',
        a: 'Unusual',
        b: 'A data problem',
        c: 'The norm',
        e: 'A tooling gap',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Teams routinely collect project data and seldom use it systematically in retrospectives, relying instead ' +
            'on memory and anecdote. Four studies agree, and none has yet measured whether the data-informed ' +
            'retrospective does better; the pattern is that the data is gathered and not opened.'
    },
    {
        setup: 'A retrospective action has a name against it and a sponsor checking on it each sprint.',
        question: 'What do owner and sponsor buy?',
        a: 'Nothing extra',
        b: 'More actions',
        c: 'Measurable change',
        e: 'Longer retros',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Retrospectives measurably improve process when action items are given owners, tracked independently and ' +
            'sponsored by management. The one study that showed the effect also used a dedicated facilitator, which is ' +
            'the scaffolding the action needs to survive the week.'
    },
    {
        setup: 'The loudest voice in the retrospective is sure the build is slow, and nobody has timed it.',
        question: 'What does the room reflect?',
        a: 'The build',
        b: 'The evidence',
        c: 'One opinion',
        e: 'The backlog',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Retrospective discussions can reflect participants\' opinions rather than reality when unsupported by ' +
            'evidence. Over three years in one organisation, the estimation-accuracy complaint recurred and did not ' +
            'match the true situation, because nobody brought the numbers to the room that was deciding about them.'
    },
    {
        setup: 'A coach promises that a WIP limit of two per person will raise throughput as well as cut lead time.',
        question: 'Which half is measured?',
        a: 'Both of them',
        b: 'Neither of them',
        c: 'Lead time only',
        e: 'Throughput only',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Across 8,000 work items, lower WIP correlated with shorter lead time, and WIP also correlated with ' +
            'productivity, which is the opposite of the throughput promise. A second study measured a positive ' +
            'WIP-throughput correlation of 0.4 across teams. The lead-time half is supported and the throughput half ' +
            'is not.'
    },
    {
        setup: 'A teammate says Kanban is proven because so many companies report using it.',
        question: 'What kind of proof is that?',
        a: 'Experimental',
        b: 'Statistical',
        c: 'Descriptive',
        e: 'Comparative',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Kanban research is largely descriptive, which makes the true value of Kanban in software engineering ' +
            'difficult to determine. Reports of use are not measurements of effect, and the systematic mapping that ' +
            'found this compared 23 papers with 23 experience reports and found the same shape in both.'
    },
    {
        setup: 'Kanban practitioners in a community survey were asked what got in the way of using it.',
        question: 'What led the list?',
        a: 'The board software',
        b: 'Too many limits',
        c: 'Culture and support',
        e: 'Slow delivery',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Among 146 experienced Kanban practitioners, the challenges reported were organisational support and ' +
            'culture, implementation difficulty, lack of training and misunderstanding of key concepts. The same ' +
            'respondents rated Kanban easy to learn, so the difficulty is the organisation around the board.'
    },
    {
        setup: 'Your company scaled agile on purpose, and a colleague warns it will crush everyone with pressure.',
        question: 'What did two projects show?',
        a: 'Much more stress',
        b: 'Less visibility',
        c: 'No stress increase',
        e: 'Worse coordination',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Intentional large-scale agile adoption correlated with knowledge sharing, project visibility and ' +
            'coordination effectiveness, and showed no correlation with increased pressure and stress, in two projects ' +
            'at one company. The stress half needs replication most, since a meta-analysis finds a small strain effect ' +
            'rather than none.'
    },
    {
        setup: 'You look for research on large-scale transformations and mostly find company write-ups.',
        question: 'How much is like that?',
        a: 'About a tenth',
        b: 'About half',
        c: 'Almost ninety percent',
        e: 'Almost none',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Almost 90 percent of the published large-scale agile transformation literature consists of experience ' +
            'reports rather than academic studies, and a separate review found 47 of 52 SAFe adoption cases came from ' +
            'grey literature. The success factors in the field are mostly what participants said about their own ' +
            'transformations.'
    },
    {
        setup: 'A recruiter says every scaled company runs the same framework, so learning it is a safe bet.',
        question: 'What is the safe bet?',
        a: 'LeSS',
        b: 'Nexus',
        c: 'SAFe',
        e: 'Spotify model',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'SAFe is the most widely adopted agile scaling framework among organisations that adopted a named one at ' +
            'all. Many use custom approaches or no framework, and the comparison evidence finds the choice makes ' +
            'little difference to team effectiveness, so the bet is safe for the interview and not for the outcome.'
    },
    {
        setup: 'A manager wants proof that Scrum makes teams more productive before approving it.',
        question: 'How solid is the evidence?',
        a: 'Overwhelming and settled',
        b: 'Entirely absent',
        c: 'Thin and positive',
        e: 'Clearly negative',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Measurement'],
        explanation: 'The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 ' +
            'studies. The thinness is corroborated by the Kanban and scaling literatures, which are also mostly ' +
            'description. The honest answer is a small, positive, unfinished picture.'
    },
    {
        setup: 'Two sites each own half a system, and the failures cluster where their halves meet.',
        question: 'Where does mirroring break?',
        a: 'In design',
        b: 'In testing',
        c: 'At integration',
        e: 'In planning',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Communication structure and software architecture are aligned in geographically distributed development, ' +
            'and integration is where that alignment breaks down first. The effect is strongest where distance is ' +
            'greatest; low-distance distributed teams are reported to overcome it.'
    },
    {
        setup: 'A one-year-old agile team has an organisational shape a study finds in over a third of teams like it.',
        question: 'What else marks that shape?',
        a: 'Fewest defects',
        b: 'Slowest delivery',
        c: 'Most defects',
        e: 'Highest morale',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Among thirty agile teams, one organisational structure pattern recurred in over 37 percent of cases, was ' +
            'characteristic of communities under twelve months old, and carried the highest number of defects. The ' +
            'pattern disappears in established teams, so it is a claim about young ones.'
    },
    {
        setup: 'Nearly six hundred practitioners were asked which factors predict an agile project going well.',
        question: 'Which predicted most?',
        a: 'Tooling and licences',
        b: 'Team size',
        c: 'Customer and process',
        e: 'Office location',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Customer factors and agile process factors predicted process efficiency, product quality and stakeholder ' +
            'satisfaction more strongly than other factor groups, among 596 agile practitioners. The rankings do not ' +
            'replicate well across studies, so treat the order as one survey\'s, not a law.'
    },
    {
        setup: 'Two teams both run Scrum by the book, and only one of them can turn on a dime.',
        question: 'What explains the gap?',
        a: 'The method chosen',
        b: 'The tooling',
        c: 'The practices chosen',
        e: 'The team size',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'No development method or practice guarantees or prevents agility, and the selection of practices affects ' +
            'the degree of agility more strongly than the choice of method, across 556 data points. Two teams under ' +
            'one method name can differ more than two teams under different names.'
    },
    {
        setup: 'Your organisation adopted Scrum to improve quality and the defect count has not moved.',
        question: 'What tends to be missing?',
        a: 'More testers',
        b: 'Longer sprints',
        c: 'The social conditions',
        e: 'A stricter board',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Scrum helps teams reach quality through collaboration, psychological safety, accountability and ' +
            'transparency, plus iterative development and inspection, and it fails to when the implementation is ' +
            'inconsistent, culture constrains it, the team is in tension, or end-users are inaccessible. The ' +
            'ceremonies were adopted; the conditions were not.'
    },
    {
        setup: 'A team of graduates learns planning poker and their estimates drift lower each sprint.',
        question: 'What does poker do for novices?',
        a: 'Corrects optimism',
        b: 'Changes nothing',
        c: 'Increases optimism',
        e: 'Slows them down',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker increased over-optimism among inexperienced estimators, while expert groups using it ' +
            'produced estimates closer to actual effort. The over-optimism half comes from a student sample and the ' +
            'expert half is corroborated four times over; a novice room talks itself into a smaller number.'
    },
    {
        setup: 'A stakeholder asks which agile metric has the most sway over what a team decides to do.',
        question: 'Which metric leads?',
        a: 'Defects',
        b: 'Coverage',
        c: 'Velocity',
        e: 'Latency',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'A review of thirty industrial studies found velocity and effort estimates to be the most influential ' +
            'metrics agile teams use, and that teams measure for the same reasons traditional projects do: planning, ' +
            'tracking, quality and fixing process problems. The influential number is the one used to plan the next ' +
            'sprint.'
    },
    {
        setup: 'A lead says a good estimator gives the same number for the same task every time.',
        question: 'What did the study measure?',
        a: 'Near-identical numbers',
        b: 'A ten percent drift',
        c: 'A large drift',
        e: 'No repeat estimates',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Seven experienced professionals estimated sixty tasks over three months with six repeated, and the same ' +
            'estimator differed from themselves by a mean of 71 percent, with a correlation of 0.7 between the pairs. ' +
            'Consistency is not a given even for experts, and inconsistent estimates cannot be learned from.'
    },
    {
        setup: 'A coach notices that reflection pays off for one team and backfires for another.',
        question: 'What separates the two teams?',
        a: 'Their tooling',
        b: 'Their tenure',
        c: 'Their interdependence',
        e: 'Their headcount',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Across 332 members of 34 software projects, reflexivity raised effectiveness only where outcome ' +
            'interdependence was high, and at low interdependence more reflexivity reduced it. Reflection helps a team ' +
            'whose members need each other to succeed and hurts one whose members do not.'
    },
    {
        setup: 'A team wants its retrospective to say something true about estimation instead of arguing.',
        question: 'What can it open?',
        a: 'The org chart',
        b: 'The roadmap',
        c: 'Points versus effort',
        e: 'The holiday calendar',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Retrospectives that inspected estimation statistics, in particular the correlation between story points ' +
            'and actual effort and the consistency of relative estimates, improved teams\' estimation capability in one ' +
            'organisation. The data was already there; the meeting had to open it.'
    },
    {
        setup: 'Your team found a better way to handle releases and the wider organisation never adopted it.',
        question: 'Where does the knowledge go?',
        a: 'Into the wiki',
        b: 'Up the chain',
        c: 'It is lost',
        e: 'To the next team',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'Improvements validated inside agile project teams are lost unless organisational-level process ' +
            'improvement changes to receive them. The longitudinal case found the seam between project and ' +
            'organisation was where the knowledge died, however good it was.'
    },
    {
        setup: 'A manager asks whether lean methods from car factories can help a software team at all.',
        question: 'What did the comparison show?',
        a: 'They hurt',
        b: 'No effect',
        c: 'They helped',
        e: 'Only on cost',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Lean practices applied to software development outperformed non-lean approaches on most performance ' +
            'outcomes in two single-organisation comparisons, an Indian services firm and a BBC division. Neither ' +
            'controls for which projects chose lean, which is the boundary on the result.'
    },
    {
        setup: 'A team keeps changing its WIP limit and the board never settles into a steady pace.',
        question: 'What else must be set?',
        a: 'Sprint length and cadence',
        b: 'Team size and roles',
        c: 'Replenishment and capacity',
        e: 'Story format and template',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource ' +
            'capacity and WIP limits, not on the WIP limit alone. That comes from simulation, and it explains why ' +
            'tuning one dial leaves the board unsteady.'
    },
    {
        setup: 'A team lists its wastes and puts feature bloat at the top and interruptions at the bottom.',
        question: 'How do practitioners rank them?',
        a: 'The same way',
        b: 'Both equal',
        c: 'The reverse',
        e: 'Neither counts',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Practitioners in 14 embedded-software organisations ranked task-switching as the most important waste and ' +
            'extra features as the least. Most had no definition of waste and very few eliminated it beyond local ' +
            'initiatives, so the ranking is what people feel rather than what was measured.'
    },
    {
        setup: 'A scaled programme finds friction at every level from the board room to the team.',
        question: 'How far does the tension reach?',
        a: 'Teams only',
        b: 'Managers only',
        c: 'Every level',
        e: 'Executives only',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Scaling agile produces managerial tensions and unintended side effects at the organisational, ' +
            'top-management, middle-management and team levels. It is corroborated from three directions: measured ' +
            'tensions, SAFe cost and rigidity, and measured autonomy losses.'
    },
    {
        setup: 'Your company treats SAFe as a licence purchase rather than a multi-year investment.',
        question: 'What does SAFe require?',
        a: 'A licence',
        b: 'A launch event',
        c: 'Sustained investment',
        e: 'A rename',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially ' +
            'in training, coaching and time for the framework to be absorbed. The evidence comes from organisations ' +
            'that finished an adoption; those that abandoned one appear in none of the sources.'
    },
    {
        setup: 'A year after adopting SAFe, your company runs a third of its practices and keeps the old release board.',
        question: 'How common is that mix?',
        a: 'A rare failure',
        b: 'Against the rules',
        c: 'The usual state',
        e: 'A pilot only',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Most organisations adopting SAFe continue to run a mix of old and new methods and take up only a subset ' +
            'of the framework\'s practices, in Finnish and Irish samples. Whether the mix is a transition or a stable ' +
            'end state is not established.'
    },
    {
        setup: 'A colleague claims hundreds of studies prove Scrum raises productivity.',
        question: 'How many studies?',
        a: 'Hundreds',
        b: 'Thousands',
        c: 'Twenty-eight',
        e: 'None',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Measurement'],
        explanation: 'The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 ' +
            'studies. The claim is about the state of the evidence more than about Scrum, and the thinness is ' +
            'corroborated by the neighbouring literatures.'
    },
    {
        setup: 'Your team is told that open-source projects prove teams always shape the code they write.',
        question: 'What do those projects show?',
        a: 'Strict mirroring',
        b: 'Loose mirroring',
        c: 'Little mirroring',
        e: 'Inverse mirroring',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Open-source projects largely do not obey Conway\'s Law, owing to the scale-free structure of both the ' +
            'module network and the developer network. Open-source contribution patterns differ from employed teams ' +
            'with assigned ownership, so the finding may not transfer either way.'
    },
    {
        setup: 'Your daily stand-up runs twenty-five minutes and everyone reports upward to the lead.',
        question: 'Which two factors sour it?',
        a: 'Time and place',
        b: 'Size and tools',
        c: 'Length and reporting',
        e: 'Day and format',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'From 60 interviews and 79 observed meetings, the factors behind a negative attitude to the stand-up were ' +
            'status reporting to the manager, and meetings held too often and for too long. Information sharing and ' +
            'problem solving are what make people value it.'
    },
    {
        setup: 'A team wants both faster and better responses to change and adopts agile to get both.',
        question: 'What did one firm find?',
        a: 'Both came',
        b: 'Neither came',
        c: 'Only one came',
        e: 'Speed came twice',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Agile practices improved either a team\'s response effectiveness or its response efficiency, but not both, ' +
            'in one organisation\'s field study. It has not been replicated, so it is one measurement, and it is the ' +
            'only one that tests the trade-off.'
    },
    {
        setup: 'Your leadership refuses to run Scrum across two offices because distance will sink the project.',
        question: 'What does the synthesis say?',
        a: 'Distance sinks it',
        b: 'Distance helps it',
        c: 'No effect on success',
        e: 'Only with video',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Distributed Scrum has no impact, positive or negative, on overall project success, in a case ' +
            'meta-analysis with no contradicting synthesis returned. Distribution has coordination costs of its own, ' +
            'and Scrum is neither the cure nor the cause.'
    },
    {
        setup: 'A firm plans to run its routine maintenance work the same agile way as its new product work.',
        question: 'Which work suits agile less?',
        a: 'The novel work',
        b: 'Both equally',
        c: 'The routine work',
        e: 'Neither suits it',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Agile projects outperformed plan-driven ones on innovative software development, and plan-driven projects ' +
            'outperformed agile on routine development, across 332 members of 34 projects. Running the routine work ' +
            'agile is choosing the weaker fit for it.'
    },
    {
        setup: 'Your senior engineers play planning poker and their numbers land close to the actual effort.',
        question: 'Why does it work for them?',
        a: 'Luck',
        b: 'The cards',
        c: 'Expertise',
        e: 'Speed',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Expert groups using planning poker produced estimates closer to actual effort than the statistical ' +
            'combination of their individual estimates, while inexperienced estimators grew more optimistic. The ' +
            'expert half is corroborated by four studies, and the method amplifies what the room already knows.'
    },
    {
        setup: 'A teammate says a room always estimates better than the best person in it.',
        question: 'What did the control tasks show?',
        a: 'Room wins',
        b: 'Room loses',
        c: 'About equal',
        e: 'Nobody knows',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning poker does not outperform individual expert estimation of the same tasks. Individual experts ' +
            'estimating control tasks in the same project reached accuracy similar to the planning-poker group. The ' +
            'room beats the average of its members, and that is a lower bar than its best.'
    },
    {
        setup: 'After a bias workshop, your team\'s estimates spread far less than before.',
        question: 'What happened to the spread?',
        a: 'A doubled spread',
        b: 'An unchanged spread',
        c: 'A threefold cut',
        e: 'A spread of zero',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'A workshop raising awareness of judgement biases reduced anchoring on 410 professional developers from a ' +
            'large effect to a medium one and led to a threefold reduction in estimate variance. The bias was ' +
            'mitigated, not removed, and the spread narrowed most on the high anchor.'
    },
    {
        setup: 'Your teammates each own separate deliverables and are told to reflect together every sprint.',
        question: 'What is the likely effect?',
        a: 'Higher effectiveness',
        b: 'No effect',
        c: 'Lower effectiveness',
        e: 'Higher pay',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Across 332 members of 34 software projects, more reflexivity at low outcome interdependence reduced team ' +
            'effectiveness, while at high interdependence it raised it. A team whose members do not depend on each ' +
            'other has nothing to reflect on together, and the meeting costs them.'
    },
    {
        setup: 'Your team is split into two friend groups and a coach adds a retrospective to bring them together.',
        question: 'Which part of it helps?',
        a: 'The reflecting',
        b: 'The venue',
        c: 'The sharing',
        e: 'The length',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Retrospectives raise both information elaboration and reflexivity. Elaboration reduces the conflict ' +
            'subgroups cause, while the reflexivity makes the subgroup effect on conflict and satisfaction worse. The ' +
            'half of the meeting where people share information is the half that helps a divided team.'
    },
    {
        setup: 'Your team has skipped its last three retrospectives and delivered on time each sprint.',
        question: 'What is the pattern?',
        a: 'A good trade',
        b: 'A rare one',
        c: 'The common one',
        e: 'A banned one',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when a team is under delivery pressure. Three on-time sprints without it is the documented shape, and the ' +
            'improvement the meeting buys is what was traded.'
    },
    {
        setup: 'Your company runs lean projects and non-lean projects side by side.',
        question: 'Which did better?',
        a: 'The non-lean',
        b: 'Neither',
        c: 'The lean',
        e: 'Both equally',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Lean software projects performed better than non-lean projects on most performance outcomes at an Indian ' +
            'software services firm, and a BBC division measured the same direction. Neither comparison controls for ' +
            'which projects chose lean, so the boundary is selection.'
    },
    {
        setup: 'Your board floods when the backlog is refilled fast and starves when it is not.',
        question: 'What is the flooding about?',
        a: 'Limits',
        b: 'People',
        c: 'Replenishment',
        e: 'Tooling',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A sustainable Kanban workflow depends on the relationship between replenishment rate, resource capacity ' +
            'and WIP limits, not on the limit alone. The simulation that showed it found idle people and idle queues ' +
            'both trace to that relationship, and the refill rate is one of its three inputs.'
    },
    {
        setup: 'A stakeholder asks whether lean made one software team more consistent, not just faster.',
        question: 'What did consistency do?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose sharply',
        e: 'It was not measured',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Over twelve months at BBC Worldwide, consistency of delivery rose 47 percent alongside a 37 percent ' +
            'improvement in lead time and a 24 percent fall in customer-reported defects. It is one nine-person team ' +
            'under direct observation, and consistency was one of the three things measured.'
    },
    {
        setup: 'Your company plans an aggressive company-wide roll-out of agile in one quarter.',
        question: 'What does the roll-out risk?',
        a: 'Nothing',
        b: 'Boredom',
        c: 'Failure',
        e: 'Overspend',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Company culture, prior experience, management support and value unification are key scaling success ' +
            'factors, while resistance to change and an aggressive roll-out are the named failure factors. All of it ' +
            'is self-reported by participants, with no counterfactual organisation observed.'
    },
    {
        setup: 'A colleague says scaling agile always buys visibility at the cost of everyone\'s nerves.',
        question: 'What did two projects find?',
        a: 'Both effects',
        b: 'Neither effect',
        c: 'Visibility only',
        e: 'Nerves only',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Intentional large-scale agile adoption correlated with knowledge sharing, project visibility and ' +
            'coordination effectiveness, and showed no correlation with increased pressure and stress, in two projects ' +
            'at one company. The stress half is the one most in need of replication.'
    },
    {
        setup: 'Your middle managers ask what their job is now that teams are self-organising at scale.',
        question: 'How known is that tension?',
        a: 'Unknown',
        b: 'Rare',
        c: 'Documented',
        e: 'Solved',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Scaling agile produces managerial tensions and unintended side effects at the organisational, ' +
            'top-management, middle-management and team levels, corroborated from three directions. The unclear middle ' +
            'role is a documented pattern, not a local accident.'
    },
    {
        setup: 'A teammate says the case for Scrum and productivity is closed.',
        question: 'How would research describe it?',
        a: 'Closed and settled',
        b: 'Closed and disproven',
        c: 'Open and thin',
        e: 'Never once studied',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Measurement'],
        explanation: 'The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 ' +
            'studies. The thinness is corroborated by the neighbouring Kanban and scaling literatures. It is a small ' +
            'positive picture that is not finished.'
    },
    {
        setup: 'Your stand-up is where people solve each other\'s blockers in five minutes.',
        question: 'Which factor is that?',
        a: 'A negative one',
        b: 'A neutral one',
        c: 'A positive one',
        e: 'An unmeasured one',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'From 60 interviews and 79 observed meetings, information sharing and the opportunity to discuss and solve ' +
            'problems were the factors that contributed most to a positive attitude toward the stand-up. Status ' +
            'reporting to a manager and over-long meetings were the negative ones.'
    },
    {
        setup: 'A manager wants to cancel stand-ups and asks what the team would lose beyond coordination.',
        question: 'What else is linked?',
        a: 'Nothing else',
        b: 'Extra overtime',
        c: 'Felt safety',
        e: 'Sprint velocity',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Daily stand-ups related positively to psychological safety, and through it to work satisfaction and ' +
            'perceived team performance, in a two-wave survey of 318 agile employees and an intervention study. The ' +
            'outcomes are perceptions, and the link held in both designs.'
    },
    {
        setup: 'A colleague says the agile-success study only looked at software companies.',
        question: 'What did it cover?',
        a: 'Software only',
        b: 'One country',
        c: 'Many industries',
        e: 'One company',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'The study of 1,002 projects spanned multiple industries and countries and found agile use had a positive ' +
            'effect on both efficiency and stakeholder satisfaction. The meta-analysis that bounds it finds effects ' +
            'stronger outside software than within it.'
    },
    {
        setup: 'A manager says renaming the method to Scrum will make the team agile.',
        question: 'What does the rename buy?',
        a: 'Agility',
        b: 'Speed',
        c: 'Nothing',
        e: 'Quality',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'No development method or practice guarantees or prevents agility, and the selection of practices affects ' +
            'the degree of agility more strongly than the choice of method, across 556 data points. The name is not a ' +
            'practice.'
    },
    {
        setup: 'A survey of practitioners asks which agile method they use most.',
        question: 'What does it show?',
        a: 'Kanban leads',
        b: 'XP leads',
        c: 'Scrum leads',
        e: 'A tie',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'Scrum is the most frequently adopted agile method in industry, ahead of Extreme Programming and Kanban. ' +
            'It is a prevalence claim measured by surveying practitioners who already use agile, and it says nothing ' +
            'about fit or outcome.'
    },
    {
        setup: 'A teammate says a spreadsheet model must beat gut feel because it has no feelings.',
        question: 'Which beat which?',
        a: 'The model won',
        b: 'They tied',
        c: 'The expert won',
        e: 'Nobody measured',
        mmr: 250,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often ' +
            'when the model was not calibrated to the organisation or the expert held context the model lacked. Having ' +
            'no feelings does not make a model right about a place it was not built for.'
    },
    {
        setup: 'A new joiner asks what size unit most agile teams estimate in.',
        question: 'What is dominant?',
        a: 'Hours',
        b: 'Function points',
        c: 'Story points',
        e: 'Lines of code',
        mmr: 250,
        tags: ['Estimation & Planning', 'Fundamentals'],
        explanation: 'Story points are the dominant size metric in agile estimation, used alongside expert-based methods such ' +
            'as planning poker, analogy and expert judgement. That is a prevalence finding; how well points track ' +
            'effort is the separate question the ledger answers less kindly.'
    },
    {
        setup: 'Your team sorts stories into T-shirt sizes instead of playing poker and worries it is cheating.',
        question: 'What does the study say?',
        a: 'Less accurate, slower',
        b: 'More accurate, slower',
        c: 'As accurate, faster',
        e: 'Not comparable, ever',
        mmr: 250,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker, the bucket system and affinity estimation did not differ significantly in accuracy, and ' +
            'the latter two took about half the time. The sample was student teams over three weeks, so the accuracy ' +
            'equivalence is the less certain half.'
    },
    {
        setup: 'Your retrospectives produce a list of what happened and nothing about why.',
        question: 'What level is that?',
        a: 'Reconstructing',
        b: 'Reasoning',
        c: 'Reporting',
        e: 'Reframing',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Reflection in retrospectives runs through three levels: reporting and responding, relating and reasoning, ' +
            'and reconstructing. Holding the meeting does not by itself take a team past the first, which is where a ' +
            'list of what happened sits.'
    },
    {
        setup: 'A topic recurs every retrospective for a year and the team cannot act on it.',
        question: 'What is it?',
        a: 'A team problem',
        b: 'A facilitation problem',
        c: 'An uncontrollable one',
        e: 'A tooling problem',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Over three years of retrospectives, some topics recurred indefinitely because the team could not resolve ' +
            'them for lack of controllability or complexity, and the discussion was waste at the team level. A topic ' +
            'the team cannot act on belongs somewhere else.'
    },
    {
        setup: 'A junior developer asks which agile practice teams most often do badly or drop.',
        question: 'Which one?',
        a: 'The stand-up',
        b: 'Sprint planning',
        c: 'The retrospective',
        e: 'The review',
        mmr: 250,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'The sprint retrospective is the agile practice most likely to be implemented improperly or sacrificed ' +
            'when teams are under delivery pressure. It has no output the deadline needs, and its follow-through is ' +
            'inconsistent even when it runs.'
    },
    {
        setup: 'Your lead time doubled after the team started five new items alongside the old ones.',
        question: 'What does the data say happened?',
        a: 'Coincidence',
        b: 'Bad luck',
        c: 'WIP rose',
        e: 'Quality fell',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Across more than 8,000 work items, lower work-in-progress correlated with shorter lead time, and Little\'s ' +
            'law, an industrial case and simulation agree. Starting five items alongside the old ones raised WIP, and ' +
            'lead time followed it up.'
    },
    {
        setup: 'A teammate says the research settled that low WIP is best for everything.',
        question: 'What is unsettled?',
        a: 'Lead time',
        b: 'Visibility',
        c: 'Productivity',
        e: 'Morale',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Lower WIP correlates with shorter lead time, and WIP also correlates with productivity across 8,000 items ' +
            'and in a second study across teams. No published study has established an optimal limit, so the ' +
            'productivity side is the unsettled one.'
    },
    {
        setup: 'Your team adopted Kanban and expects the biggest change to be cheaper tooling.',
        question: 'What is best supported?',
        a: 'Tooling and cost',
        b: 'Teams and headcount',
        c: 'Visibility and flow',
        e: 'Meetings and cadence',
        mmr: 250,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A synthesis of twenty studies found the Kanban benefits with the most empirical confidence to be work ' +
            'visibility, control of project activities, flow of work and time-to-market. Organisational culture was ' +
            'the leading challenge. Tooling cost was not on the list.'
    },
    {
        setup: 'Your company\'s leadership is lukewarm and the transformation is being led from the teams up.',
        question: 'Which success factor is thin?',
        a: 'Coaching and training',
        b: 'Company culture',
        c: 'Management support',
        e: 'Prior experience',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Management support is a key scaling success factor alongside company culture, prior agile and lean ' +
            'experience and value unification, with resistance to change and aggressive roll-out the named failure ' +
            'factors. A transformation the leadership does not back is missing one of the four.'
    },
    {
        setup: 'A colleague says SAFe works for the companies that stuck with it, so it works.',
        question: 'Who is missing from the data?',
        a: 'The small firms',
        b: 'The large banks',
        c: 'Those who quit',
        e: 'The new startups',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The evidence that SAFe is effective with substantial investment comes from organisations that completed ' +
            'an adoption; those that abandoned one are represented in none of the three sources. The companies that ' +
            'stuck with it are the only ones that were asked.'
    },
    {
        setup: 'Your company adopted SAFe and still runs half its old process, and asks whether that will last.',
        question: 'Is the mix transitional?',
        a: 'It is temporary',
        b: 'It is permanent',
        c: 'Not established',
        e: 'It is forbidden',
        mmr: 250,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Most organisations adopting SAFe continue to run a mix of old and new methods and take up only a subset ' +
            'of the practices, in Finnish and Irish samples. Whether the mix is a transitional state or a stable end ' +
            'state is not established.'
    },
    {
        setup: 'Your team wants to improve and asks which of five factors the big Scrum study started with.',
        question: 'Which is a factor?',
        a: 'Sprint length',
        b: 'Board tooling',
        c: 'Stakeholder concern',
        e: 'Team size',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Scrum team effectiveness depends on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support, validated on about 5,000 developers and 2,000 teams. ' +
            'Sprint length, tooling and size are not among them.'
    },
    {
        setup: 'Half your Scrum team is allocated to another project on alternate weeks.',
        question: 'What does that violate?',
        a: 'Nothing',
        b: 'Sprint length',
        c: 'Full allocation',
        e: 'The board',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Success at Scrum depends on team composition, meaning full allocation, low turnover, the required skills ' +
            'and self-management, alongside maturity, values, roles and the organisation. Alternate-week allocation ' +
            'fails the composition test on its first item.'
    },
    {
        setup: 'A manager wants more output and proposes rotating people between teams every quarter.',
        question: 'What does turnover do?',
        a: 'Raises productivity',
        b: 'Nothing',
        c: 'Lowers productivity',
        e: 'Raises quality',
        mmr: 250,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Member turnover is negative for agile team productivity, team management is the most influential factor, ' +
            'and team design remains a major one. Quarterly rotation is turnover on a schedule.'
    },
    {
        setup: 'A teammate says the success-factor rankings for agile projects are the same in every study.',
        question: 'Do they replicate?',
        a: 'Perfectly',
        b: 'Mostly',
        c: 'Poorly',
        e: 'Never tested',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Customer and agile process factors predicted success most strongly in one survey of 596 practitioners, ' +
            'and the factor rankings do not replicate: a later study failed to confirm an earlier success model, and ' +
            'another argues any factor\'s effect depends on the project. The ranking is one survey\'s.'
    },
    {
        setup: 'A stakeholder expects a new agile practice to make responses both quicker and better.',
        question: 'How many organisations tested that?',
        a: 'Dozens',
        b: 'Hundreds',
        c: 'One',
        e: 'None',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Agile practices improved either response effectiveness or response efficiency but not both, in one ' +
            'organisation\'s field study, and no replication came back across three research passes. It is one ' +
            'measurement, and it is the only one of the trade-off.'
    },
    {
        setup: 'A teammate says the quality of a project\'s vision has nothing to do with whether agile helps.',
        question: 'What role did the vision play?',
        a: 'No relation',
        b: 'A strong moderator',
        c: 'A marginal moderator',
        e: 'A reversal',
        mmr: 250,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 1,002 projects, agile use had a positive effect on efficiency and stakeholder satisfaction, and ' +
            'the perceived quality of the vision and goals was a marginally significant moderator of that effect. The ' +
            'vision matters a little, and the effect holds without it.'
    }
];
exports.default = teamMemberQuestions;
