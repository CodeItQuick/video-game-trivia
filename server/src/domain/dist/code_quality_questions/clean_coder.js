"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cleanCoderQuestions = [
    {
        setup: 'A teammate insists the value of test-driven development lies in writing the test first.',
        question: 'What actually carries the benefit?',
        a: 'Writing tests first',
        b: 'Higher coverage',
        c: 'Small uniform cycles',
        e: 'Test isolation',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Dissecting the process found the benefits attributed to test-driven development come from working ' +
            'in fine-grained, uniform cycles rather than from the test-first ordering itself. Hold cycle granularity ' +
            'constant and test-first against iterative test-last produce external quality you cannot tell apart. That is ' +
            'a more useful thing to teach than the ordering, because a developer can adopt small cycles without adopting ' +
            'a doctrine.'
    },
    {
        setup: 'A colleague argues any refactoring is safe, because refactoring improves quality by definition.',
        question: 'What do the measurements show?',
        a: 'Uniform improvement',
        b: 'Uniform decline',
        c: 'Opposing effects',
        e: 'Improvement then decline',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'A systematic review and independent empirical work agree that individual refactoring scenarios push ' +
            'different quality attributes in opposite directions: the same change improves one internal measure and ' +
            'degrades another. Sustained refactoring over a long period does improve maintainability, which is a separate ' +
            'finding and the one worth acting on. A single refactoring is a bet; a refactoring habit is an investment.'
    },
    {
        setup: 'You are planning a batch of refactorings and want to know which of them carry real risk.',
        question: 'Which kind induces faults most often?',
        a: 'Rename symbol',
        b: 'Extract method',
        c: 'Pull up method',
        e: 'Move field',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring Safety'],
        explanation: 'Refactorings are not uniformly safe. Mining real projects found the ones touching a class hierarchy, ' +
            'pull up method among them, induce faults frequently, while most other kinds rarely do. The mechanism is ' +
            'plausible: moving behaviour up a hierarchy changes what every subclass inherits, and the compiler cannot see ' +
            'the intent. Treat the mechanical refactorings as cheap and the hierarchy ones as changes needing a test.'
    },
    {
        setup: 'Your team pairs on everything, including routine work any single member could finish alone.',
        question: 'Where does the quality benefit concentrate?',
        a: 'Simple tasks',
        b: 'Greenfield tasks',
        c: 'Complex tasks',
        e: 'Urgent tasks',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The meta-analysis and the large controlled experiment under it agree that the quality benefit of ' +
            'pairing concentrates on complex tasks and on less experienced developers. On simple tasks pairing buys speed ' +
            'and costs quality, which is the opposite of the reason most teams adopt it. Pairing on everything is not the ' +
            'safe default it looks like; it is the version that spends the most effort where the evidence is weakest.'
    },
    {
        setup: 'Your linter reports fourteen distinct smell types and you can only act on a few of them.',
        question: 'Which type links most strongly to faults?',
        a: 'Naming violations',
        b: 'Deep inheritance',
        c: 'Long complex code',
        e: 'Dead code',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'The impact of smells is not uniform. The ones characterised by long or complex code are both the ' +
            'most diffused and the most strongly linked to faults, while other types show weak or even opposite effects ' +
            'on different quality attributes. So a smell report is not a to-do list ranked by count. It is worth sorting ' +
            'by type before spending anything on it.'
    },
    {
        setup: 'A style debate over camelCase against under_scores has run for two days on your team.',
        question: 'Who does the choice measurably affect?',
        a: 'Everyone equally',
        b: 'Nobody at all',
        c: 'Beginners only',
        e: 'Reviewers only',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Identifier casing style affects accuracy and effort for beginners, and has little effect on ' +
            'experienced developers. That makes it a real consideration for teaching code and a poor use of two days on ' +
            'an experienced team. Contrast it with whether a name is meaningful at all, which measurably changes how fast ' +
            'professionals find defects.'
    },
    {
        setup: 'Your team audits its reviews and finds many rubber-stamp approvals and very large changesets.',
        question: 'What do those predict about code smells?',
        a: 'Strong correlation',
        b: 'Moderate correlation',
        c: 'Little correlation',
        e: 'Perfect correlation',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Review process smells, meaning approvals with no substance, habitual review pairings, reviews left ' +
            'sleeping and oversized changesets, show little to no correlation with the level of code smells in what was ' +
            'reviewed. That is a narrow result and worth reading precisely: it is about code smells, not about defects, ' +
            'where review coverage and participation are significantly associated with post-release density.'
    },
    {
        setup: 'A lead proposes adopting a named set of design principles to raise maintainability.',
        question: 'What has controlled experiment actually shown?',
        a: 'SOLID improves maintainability',
        b: 'Guidelines help experts',
        c: 'Guidelines help novices',
        e: 'Only tooling helps',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Two replicating controlled experiments found object-oriented quality design guidelines improve the ' +
            'maintainability of designs, and the authors state the result likely generalises only to programmers with ' +
            'little object-oriented experience. Those experiments used Coad and Yourdon guidelines, not SOLID. The ' +
            'literature advancing SOLID specifically is expository or prototype-scale, and a systematic review of design ' +
            'patterns found firm support for none of the claims made for patterns in general.'
    },
    {
        setup: 'Your dashboard scores each file for understandability from structural metrics alone.',
        question: 'What was the average prediction error?',
        a: 'About one percent',
        b: 'About five percent',
        c: 'About thirty percent',
        e: 'About sixty percent',
        mmr: 500,
        tags: ['Measuring Quality', 'Understandability'],
        explanation: 'Models built from structural measures predicted how long developers took on real maintenance tasks ' +
            'with an average error around thirty percent, which is not accurate enough to act on per file. The authors ' +
            'conclude that structural measures alone cannot carry it and that process measures are needed. A ' +
            'maintainability score is a conversation starter, not a verdict on a file.'
    },
    {
        setup: 'A module skipped review for two quarters, and now nobody on the team wants to change it.',
        question: 'What else does low review coverage predict?',
        a: 'Slower builds',
        b: 'Larger files',
        c: 'Design anti-patterns',
        e: 'Longer reviews',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Components with low review coverage or low review participation are more prone to design ' +
            'anti-patterns, not only to post-release defects. Review is usually defended as a defect filter, and this is ' +
            'the part of its value that filter framing misses: what goes unreviewed drifts structurally, and structure is ' +
            'what makes the module expensive to change later.'
    },
    {
        setup: 'Your team debates whether longer descriptive names are worth the extra characters.',
        question: 'When does the gain disappear?',
        a: 'On long methods',
        b: 'On unfamiliar code',
        c: 'On syntax errors',
        e: 'On short methods',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Developers found a semantic defect about 14 percent faster with descriptive compound names than with ' +
            'short ones, reading more of the code before the defect and changing direction less often. The advantage ' +
            'vanished when the task was finding a syntax error, because that needs no understanding of intent. The effect ' +
            'appeared for experienced developers and not for beginners.'
    },
    {
        setup: 'You are renaming variables in a method and have limited review time to spend.',
        question: 'Which names matter most?',
        a: 'Loop counters',
        b: 'Local variables',
        c: 'Parameter names',
        e: 'Field names',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'In an experiment with professional developers, parameter names mattered more to comprehension than ' +
            'local variables did. The same study found no significant difference for three of its six methods, and the ' +
            'reason was that the production names it used were poor or misleading to begin with. A meaningful name only ' +
            'helps when it is actually meaningful.'
    },
    {
        setup: 'A reviewer objects to a function that repeats the same six-line pattern eight times.',
        question: 'How is the repetition read?',
        a: 'Evenly throughout',
        b: 'Slower each time',
        c: 'Faster each time',
        e: 'It is skipped',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Repetition'],
        explanation: 'Eye tracking shows effort on repeated patterns decays roughly exponentially: the first instances draw ' +
            'far more fixations and later ones are skimmed. Size and control-flow metrics therefore overstate what regular ' +
            'repetition costs a reader. That is an argument for context-sensitive metrics, not an argument for writing more ' +
            'repetition.'
    },
    {
        setup: 'Someone proposes settling a formatting argument by citing the research.',
        question: 'What will they find?',
        a: 'Clear consensus',
        b: 'One large trial',
        c: 'Contradictory results',
        e: 'No studies at all',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'A systematic review found 15 human-centric studies covering 13 formatting elements, with many null ' +
            'results and direct disagreements, including one study favouring camel case and another favouring snake case. ' +
            'There is enough research to cite and not enough to settle most arguments, and that is itself the useful ' +
            'finding.'
    },
    {
        setup: 'Duplicated code sits in four places and has never caused a problem.',
        question: 'What turns it into faults?',
        a: 'Its total size',
        b: 'The copy count',
        c: 'Inconsistent change',
        e: 'Compiler limits',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'A large case study of commercial and open-source systems found inconsistent changes to clones are ' +
            'very frequent, and that a significant number of faults trace to them. Duplication that never changes costs ' +
            'little. The cost arrives the first time somebody edits one copy and not the others.'
    },
    {
        setup: 'A God Class in your system changes more often and carries more defects than its neighbours.',
        question: 'What happens per line?',
        a: 'Still worse',
        b: 'About the same',
        c: 'Rather better',
        e: 'Cannot be measured',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'God and Brain Classes changed more often and carried more defects in absolute terms, and once the ' +
            'effect was normalised for size they changed less and carried fewer defects than ordinary classes. Under the ' +
            'assumption that they hold as much functionality per line as anything else, they may be an efficient way to ' +
            'organise code rather than a hazard.'
    },
    {
        setup: 'You can refactor either a Data Class or a Long Method before the deadline, not both.',
        question: 'Which costs readers more?',
        a: 'The data class',
        b: 'Both the same',
        c: 'The long method',
        e: 'Neither measurably',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Eye tracking found Data Class actually lowers cognitive effort while Long Method and Feature Envy ' +
            'raise it considerably. That matches which smells developers choose to refactor in practice, so the preference ' +
            'is tracking a real cost rather than a fashion.'
    },
    {
        setup: 'Your code implements the Observer pattern and the comments already explain the mechanics well.',
        question: 'What does naming the pattern add?',
        a: 'Nothing further',
        b: 'Only onboarding',
        c: 'Faster maintenance',
        e: 'Fewer defects only',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Two controlled experiments found that documenting which pattern a piece of code implements helped ' +
            'maintainers work faster or more accurately even when the code already carried sufficient comments. Note what ' +
            'that supports and what it does not: it is evidence for documenting a pattern, not evidence that using patterns ' +
            'improves quality.'
    },
    {
        setup: 'Your backlog lists every TODO comment in the codebase as debt to repay.',
        question: 'How much charges interest?',
        a: 'Almost all',
        b: 'About a fifth',
        c: 'About two fifths',
        e: 'Almost none',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Measuring self-admitted technical debt on an Apache project found roughly 42 to 44 percent of it ' +
            'incurred positive interest, meaning it genuinely cost more to pay off later. The rest sat there costing ' +
            'nothing measurable. Debt being real does not make every item on the list worth scheduling.'
    },
    {
        setup: 'A tool reports a technical debt figure in hours and your lead asks what it leaves out.',
        question: 'What is rarely quantified?',
        a: 'Remediation cost',
        b: 'The debt itself',
        c: 'Benefit of taking',
        e: 'Interest accrued',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'A systematic mapping of 39 quantification approaches found cost concepts measured far more often ' +
            'than benefit, and the benefit of taking on debt was the least examined concept of all. Most approaches also ' +
            'quantify debt in retrospect rather than to decide whether taking it on is worthwhile, which is the decision ' +
            'the metaphor was invented to inform.'
    },
    {
        setup: 'You must pick which architectural debts to repay first across eighteen projects.',
        question: 'Which ones deserve priority?',
        a: 'The largest ones',
        b: 'The oldest ones',
        c: 'The exponential ones',
        e: 'The newest ones',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Maintenance cost for most architectural debts fits a linear model, meaning a stable interest rate. ' +
            'In five of eighteen projects, 12 to 27 percent of debts fitted an exponential model instead, and those are the ' +
            'ones that get worse on their own. A small number of compound debts also accounted for a large share of all ' +
            'maintenance cost.'
    },
    {
        setup: 'You are reading the literature on migrating a monolith to microservices.',
        question: 'Who evaluated those approaches?',
        a: 'Independent research teams',
        b: 'Industry consortia bodies',
        c: 'Their own authors',
        e: 'External standards bodies',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'A systematic mapping of 43 studies found modernization initiatives are evaluated mostly by the groups ' +
            'proposing them, and that the field consolidates into six broad activities rather than a validated method. Read ' +
            'a migration approach the way you would read a vendor case study, because the evidence structure is similar.'
    },
    {
        setup: 'A metric you like correlates well with defects, and a colleague asks why it works.',
        question: 'What best explains that?',
        a: 'It measures design',
        b: 'It measures coupling',
        c: 'It tracks size',
        e: 'It measures cohesion',
        mmr: 500,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'Across a suite of 26 metrics including the Chidamber and Kemerer set, the more a metric correlated ' +
            'with size the better it predicted external features, with an R-squared as high as 0.97. Controlling for size ' +
            'tended to eliminate the predictive power altogether. Before crediting a metric with insight, check whether ' +
            'lines of code would have done the same job.'
    },
    {
        setup: 'A tool scores your code as highly readable and a new joiner still cannot follow it.',
        question: 'Are those the same thing?',
        a: 'Yes, one measure',
        b: 'Yes for experts',
        c: 'No, different things',
        e: 'Only for short code',
        mmr: 500,
        tags: ['Measuring Quality', 'Understandability'],
        explanation: 'Readability models predict human readability judgements well and correlate with defect reports and ' +
            'code churn. Understandability is a different construct: an evaluation of 121 code, documentation and developer ' +
            'metrics found none of them captured it, and combining them into models did not fix that either. A readable ' +
            'file can still be a file you do not understand.'
    },
    {
        setup: 'A tool offers to remodularize your system for better cohesion and coupling.',
        question: 'What does taking it cost?',
        a: 'A small rename',
        b: 'One release cycle',
        c: 'Most of the structure',
        e: 'Nothing beyond some time',
        mmr: 500,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'Across 233 releases of ten systems, developers respected cohesion and coupling well enough to beat ' +
            'arbitrary choices, and still left about 25 percent improvement available. Capturing it required changing more ' +
            'than 57 percent of the structure, which is why developers do not. The improvement is real and so is the reason ' +
            'it goes untaken.'
    },
    {
        setup: 'A team picks its defect-detection technique by asking which one people think works best.',
        question: 'How good is that judgement?',
        a: 'Reliably accurate',
        b: 'Accurate with experience',
        c: 'Often wrong',
        e: 'Accurate for reviews',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Belief and Evidence'],
        explanation: 'In a controlled experiment and its replication, participants perceptions of which technique found the ' +
            'most defects did not match measured effectiveness, and the mismatch cost quality. The perception appeared to ' +
            'track how well people thought they had applied a technique rather than what it actually found.'
    },
    {
        setup: 'A belief about what causes defects held on your last project and does not seem to hold here.',
        question: 'What does the data show?',
        a: 'It always holds',
        b: 'It never held',
        c: 'Support comes and goes',
        e: 'Only on large projects',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Belief and Evidence'],
        explanation: 'Checking ten widely-held beliefs against 300,000 changes across dozens of projects found most of them ' +
            'only sporadically supported: a large effect appears in one release and vanishes in the next. That is a good ' +
            'explanation for why a developer believes something that was true of their previous work and is not true of ' +
            'their current work.'
    },
    {
        setup: 'A model refactors a Long Parameter List for you and the quality metrics move in both directions.',
        question: 'What did it also do?',
        a: 'Break the tests',
        b: 'Reduce all smells',
        c: 'Insert new smells',
        e: 'Change behaviour',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'AI-Assisted Development'],
        explanation: 'Across 535 refactorings by 48 developers using three models, Long Parameter List work produced both ' +
            'the largest single improvement and the largest degradation, and inserted 65 new smell instances. A separate ' +
            'study across 30 projects found developers still outperform models on context-sensitive refactorings such as ' +
            'attribute encapsulation.'
    }
];
exports.default = cleanCoderQuestions;
