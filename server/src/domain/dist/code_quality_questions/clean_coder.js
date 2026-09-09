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
    },
    {
        setup: 'Your team is split between camelCase and snake_case, and half the team are juniors.',
        question: 'Whose reading does it change?',
        a: 'Only the seniors',
        b: 'It affects nobody',
        c: 'Mainly the juniors',
        e: 'Everyone the same',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'A large controlled experiment found identifier casing style affects accuracy and effort for ' +
            'beginners while having little effect on experienced developers. The style matters where people are still ' +
            'learning to read the code, which argues for choosing one and teaching it rather than for choosing the right ' +
            'one.'
    },
    {
        setup: 'You watch where readers actually look while reading a heavily commented file.',
        question: 'What share of looks land there?',
        a: 'Under one percent',
        b: 'About fifty percent',
        c: 'Up to a quarter',
        e: 'Almost none of them',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'Comments accounted for up to 23 percent of fixations and promoted a more linear reading order, with ' +
            'readers predominantly following a code-first strategy. Attention is the effect comments reliably have. ' +
            'Whether that attention improves comprehension varied from a 30 percent decrease to a 34 percent increase ' +
            'depending on the snippet.'
    },
    {
        setup: 'A novice and a professional both read an unfamiliar class for the first time.',
        question: 'What do they lean on?',
        a: 'Both on comments',
        b: 'Both on names',
        c: 'Different things',
        e: 'Both on tests',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'An ethnographic study with students and young professionals found professionals prefer to deal with ' +
            'identifier names while novices lean on comments. Both groups called naming conventions essential and said ' +
            'identifier names should be chosen carefully. The split is about what each group falls back on rather than ' +
            'about what either group values.'
    },
    {
        setup: 'You build a dataset of readability ratings by asking developers to score snippets.',
        question: 'What did auditing it find?',
        a: 'Strong agreement',
        b: 'Agreement by seniority',
        c: 'Self-contradictory ratings',
        e: 'Perfect consistency',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Readability Models'],
        explanation: 'An audit of the available readability datasets found up to a third of evaluations self-contradictory. ' +
            'That bounds every snippet-level readability model trained on them, and it is why a personalised approach ' +
            'performed worse than a plain feature-based one. The authors call for more reliable datasets rather than for ' +
            'better models.'
    },
    {
        setup: 'A tool reports twelve smell types and you must decide which ones to act on.',
        question: 'How do the types compare?',
        a: 'All equally harmful',
        b: 'All equally harmless',
        c: 'Effects differ sharply',
        e: 'Only size matters',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Smells characterised by long or complex code are the most diffused and the most strongly linked to ' +
            'faults, while other smell types show weak or even opposite effects on different quality attributes. A flat ' +
            'list of twelve types presents a strong signal and a null result as though they were the same finding.'
    },
    {
        setup: 'Two smells sit in the same class and a third couples that class to another.',
        question: 'What is being understated?',
        a: 'The total count',
        b: 'The detection cost',
        c: 'Their interaction',
        e: 'The refactoring order',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Interactions between co-located and coupled code smells degrade maintainability beyond the effect of ' +
            'the individual smells. Counting each smell separately and adding them up understates what the combination ' +
            'costs. The finding comes from a single industrial study, so treat the direction as firmer than the size.'
    },
    {
        setup: 'You have budget to manage only a fraction of your clone population.',
        question: 'Which types come first?',
        a: 'The exact ones',
        b: 'The largest ones',
        c: 'The near-miss ones',
        e: 'The newest ones',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'Type 2 and Type 3 clones, meaning near-miss copies rather than exact ones, are more fault-prone and ' +
            'more expensive to maintain, so clone management should prioritise them. Mutation of a clone group towards ' +
            'those types, and increasing distance between the copies, both raise fault risk further.'
    },
    {
        setup: 'You worry that every refactoring carries a real risk of introducing a fault.',
        question: 'Which kinds rarely do?',
        a: 'All of them do',
        b: 'Only the small ones',
        c: 'Most non-hierarchy ones',
        e: 'None of them do',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring Safety'],
        explanation: 'A mining study found hierarchy-involving refactorings such as pull up method induce faults ' +
            'frequently, while other kinds rarely do. Refactoring risk is concentrated rather than spread evenly. The ' +
            'result is detector-dependent and comes from a single study, so treat the ranking more firmly than the rates.'
    },
    {
        setup: 'You survey developers at a large company about what refactoring costs them.',
        question: 'What do the surveys report?',
        a: 'Little real cost',
        b: 'Cost but no risk',
        c: 'Cost and risk',
        e: 'Risk but no cost',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring Cost'],
        explanation: 'Developers reported refactoring as carrying substantial cost and risk, and the measured benefit was ' +
            'multi-dimensional: reduced inter-module dependencies and complexity alongside increased size. The perception ' +
            'is not irrational caution. It matches what the measurement found.'
    },
    {
        setup: 'You want the biggest maintenance saving from the smallest number of files.',
        question: 'Where should you look?',
        a: 'The oldest files',
        b: 'The largest files',
        c: 'Compound debts',
        e: 'The newest files',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Aggregating related architectural debts revealed compound debts containing relatively few source ' +
            'files that accounted for a large portion of all maintenance cost. Across 18 projects the regression models ' +
            'predicted next-release cost for 82 to 100 percent of debts, so the targeting can be done in advance rather ' +
            'than in hindsight.'
    },
    {
        setup: 'A dashboard ranks six services by smell count and calls the ranking maintainability.',
        question: 'What breaks that ranking?',
        a: 'Language differences',
        b: 'Detector versions',
        c: 'System size',
        e: 'Team size',
        mmr: 500,
        tags: ['Measuring Quality', 'Code Smells'],
        explanation: 'Code smell counts are strongly confounded by system size, which makes them unsuitable for comparing ' +
            'maintainability across systems that differ in size. Within one system a trend can still mean something. ' +
            'Across systems, the ranking is largely a ranking by how much code there is.'
    },
    {
        setup: 'Structural measures predict understandability with about a third error, and the authors propose a fix.',
        question: 'What did they propose?',
        a: 'Larger samples',
        b: 'Deeper models',
        c: 'Process measures',
        e: 'Simpler tasks',
        mmr: 500,
        tags: ['Measuring Quality', 'Understandability'],
        explanation: 'The study argues that process measures, meaning how the code was built and changed rather than what ' +
            'it looks like now, are needed to close the gap. That proposal is untested within the study itself. It is a ' +
            'direction for research rather than a result you can act on.'
    },
    {
        setup: 'Seven prior methodologies for clone stability are re-implemented under one framework.',
        question: 'What did the pooled result show?',
        a: 'Clones are stable',
        b: 'No clear pattern',
        c: 'Clones change more',
        e: 'Only Type 1 changes',
        mmr: 500,
        tags: ['Measuring Quality', 'Duplication'],
        explanation: 'Investigating twelve diverse systems across three languages with eight stability metrics found cloned ' +
            'code often more change-prone than non-cloned code, and Type 1 and Type 3 clones less stable than Type 2. ' +
            'Running every earlier method under one framework is what let the contradiction resolve.'
    },
    {
        setup: 'A tool lets you optimise coupling or cohesion independently of one another.',
        question: 'What does the result imply?',
        a: 'Optimise coupling only',
        b: 'Optimise cohesion only',
        c: 'Optimise them together',
        e: 'Optimise neither one',
        mmr: 500,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'Because the significant result was the interaction between coupling and cohesion rather than a main ' +
            'effect for either, the implication the authors draw is that both must be considered jointly when designing, ' +
            'implementing and maintaining software. A tool offering two independent dials is offering the wrong control ' +
            'surface.'
    },
    {
        setup: 'A new cohesion measure is proposed and you are asked to assess whether it is worth adopting.',
        question: 'What is usually missing?',
        a: 'A reference tool',
        b: 'A formal notation',
        c: 'An empirical model',
        e: 'A naming standard',
        mmr: 500,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'A review of cohesion measurement found relatively few measures based on explicit empirical models as ' +
            'measurement theory recommends, fewer defined in fully operational form, and fewer still empirically ' +
            'validated. Asking what the measure hypothesises, and what would falsify it, sorts most of the field quickly.'
    },
    {
        setup: 'You must choose which two developers to pair on a genuinely complex task.',
        question: 'Where is the gain largest?',
        a: 'Two senior developers',
        b: 'Two equal developers',
        c: 'Less experienced ones',
        e: 'Two junior developers',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The quality benefit of pair programming concentrates on complex tasks and on less experienced ' +
            'developers, according to meta-analysis and the large controlled experiment behind that moderator. Pairing two ' +
            'experts on something they both find easy is where the benefit is smallest and the effort cost is unchanged.'
    },
    {
        setup: 'Experimental results for pair programming look better than what your company actually sees.',
        question: 'What happened in practice?',
        a: 'The same benefits',
        b: 'Larger benefits',
        c: 'No consistent benefit',
        e: 'Benefits after training',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'In real industrial development projects, pair programming did not consistently deliver the quality ' +
            'or productivity benefits reported in the experimental literature. That study is a multiple case study with a ' +
            'small sample in one organisation, so read it as a caution about transfer rather than as a refutation of the ' +
            'meta-analysis.'
    },
    {
        setup: 'You find a catalogue of cognitive biases affecting software decisions and look for fixes.',
        question: 'What is missing from it?',
        a: 'A list of biases',
        b: 'Real world examples',
        c: 'Ways to fix them',
        e: 'The citation counts',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Cognitive Bias'],
        explanation: 'The systematic mapping identified 37 biases across 65 articles and found a scarcity of research on ' +
            'mitigation techniques, alongside poor theoretical foundations for understanding and interpreting the biases ' +
            'themselves. Knowing the name of the bias is where the literature currently stops.'
    },
    {
        setup: 'The indentation result came from control flow, and you ask whether it holds elsewhere.',
        question: 'Where else was it tested?',
        a: 'On comments only',
        b: 'On class headers',
        c: 'On data structures',
        e: 'Nowhere else yet',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Indentation'],
        explanation: 'A follow-up study ran the same design on JSON objects with 40 professional developers and found a ' +
            'strong and large effect there too, with a ratio of means over six. Testing it on generated data rather than ' +
            'hand-chosen control flow was deliberate, because the earlier result could have come from the examples ' +
            'chosen.'
    },
    {
        setup: 'Developers rate identifiers above comments and you ask whether comments are useless.',
        question: 'What did they add?',
        a: 'Comments never help',
        b: 'Comments always help',
        c: 'Sometimes they are needed',
        e: 'Only tools need them',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'While participants considered proper identifiers more helpful for small programming tasks, they also ' +
            'emphasised the necessity of comments in certain situations. The finding is about the default rather than ' +
            'about abolition: reach for the name first, and write the comment when the name genuinely cannot carry it.'
    },
    {
        setup: 'You model how effort falls across the repeated segments of a regular function.',
        question: 'What shape does it take?',
        a: 'A linear decline',
        b: 'A step function',
        c: 'An exponential decay',
        e: 'A flat line',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Repetition'],
        explanation: 'The decay in effort across repeated segments was modelled as exponential: time and effort invested ' +
            'in the initial segments are much larger than those spent on later ones. The implication drawn is that ' +
            'syntactic complexity metrics need to become context-sensitive, giving reduced weight to repeated segments by ' +
            'position.'
    },
    {
        setup: 'A study finds richer code visualisations help, and you look for what to do with that.',
        question: 'What did it produce?',
        a: 'A new IDE',
        b: 'A formal standard',
        c: 'Tool design advice',
        e: 'A null result',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'The study concluded with practical recommendations for tool designers, having found that richer ' +
            'presentations reduce the time to answer questions about code features without producing the visual overload ' +
            'developers expect. Syntax highlighting is the main visual lens developers look through and it had not been ' +
            'evaluated systematically against richer options.'
    },
    {
        setup: 'Two large studies agree that classes carrying smells are more fault-prone.',
        question: 'What still qualifies that?',
        a: 'The sample sizes',
        b: 'The languages used',
        c: 'Smell detection tooling',
        e: 'The release cadence',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'The finding is replicated across two large independent studies, and smell detection is ' +
            'tool-dependent throughout. What the studies compared was classes a particular detector labelled against ' +
            'classes it did not. Inter-rater agreement on smells is separately known to be fair or poor, so the label ' +
            'carries real noise.'
    },
    {
        setup: 'The design guidelines shown to improve maintainability came from a specific source.',
        question: 'What kind of guidance was it?',
        a: 'The SOLID principles',
        b: 'The GoF patterns',
        c: 'Object-oriented guidelines',
        e: 'Clean Code rules',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Two controlled experiments, replicating each other, tested Coad and Yourdon object-oriented design ' +
            'guidelines and found they improved the maintainability of designs. That supports design guidance in general ' +
            'and those guidelines in particular. It does not transfer to SOLID, to patterns or to Clean Code, each of ' +
            'which is graded separately.'
    },
    {
        setup: 'You document pattern instances and must choose between a diagram and a comment.',
        question: 'Which one was tested?',
        a: 'Only diagrams',
        b: 'Only comments',
        c: 'Both were tested',
        e: 'Neither was tested',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'The family of experiments documented pattern instances graphically with UML class diagrams and ' +
            'textually as source comments, comparing both against no documentation. Comprehension correctness improved ' +
            'for participants with adequate experience. A separate pair of experiments found pattern comment lines helped ' +
            'even where the code was already well commented.'
    },
    {
        setup: 'You want to know which smells actually turn up together in real code.',
        question: 'How many pairs dominate?',
        a: 'Almost all pairs',
        b: 'About ten pairs',
        c: 'Two main pairs',
        e: 'No pairs at all',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Investigating eleven releases of three closed-source systems found two types of code smell ' +
            'co-occurrence that generally tend to appear together, with God Class alongside Long Method and Disperse ' +
            'Coupling alongside Long Method rated hardest to refactor. Removing co-occurrences reduced complexity while ' +
            'making cohesion and coupling worse.'
    },
    {
        setup: 'You track maintainability across a long refactoring programme, change by change.',
        question: 'What do single changes do?',
        a: 'Always improve it',
        b: 'Always worsen it',
        c: 'Sometimes worsen it',
        e: 'Never move it',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Across an industrial refactoring programme, single refactorings made little difference to ' +
            'maintainability and sometimes decreased it, while the sustained period significantly improved it. What was ' +
            'measured was the aggregate rather than any individual change, so a per-commit quality gate would have ' +
            'blocked work that was collectively worth doing.'
    },
    {
        setup: 'Refactored classes turn out less fault-prone than comparable unrefactored ones.',
        question: 'What cannot be ruled out?',
        a: 'Simple measurement error',
        b: 'A tool bias',
        c: 'A selection effect',
        e: 'A reporting bias',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Developers choose what to refactor, so the classes that got attention may have been different ' +
            'before anybody touched them. The study covers one commercial C# system and states this limit explicitly. The ' +
            'association between refactoring and lower fault-proneness is real, and the direction of cause is not ' +
            'established by it.'
    },
    {
        setup: 'A modernization study concludes that organisational factors decide the outcome.',
        question: 'How wide is its base?',
        a: 'Hundreds of projects',
        b: 'Fifty organisations',
        c: 'Nineteen informants',
        e: 'Two full surveys',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'The study is qualitative, built from individual and focus group interviews with 19 informants in ' +
            'public sector agencies, using phenomenology and grounded theory. It produces a guideline rather than a ' +
            'measured effect. Treat it as a well-grounded caution about what a purely technical programme misses.'
    },
    {
        setup: 'You track how long different kinds of smell survive in a codebase.',
        question: 'Which kind lasts longer?',
        a: 'Implementation smells',
        b: 'They last equally',
        c: 'Design smells',
        e: 'Neither survives long',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Code Smells'],
        explanation: 'Analysis of 212,664 commits across 87 Java projects found design smells typically last longer in ' +
            'codebases than implementation smells. Most applied refactorings do not remove smells at all, and about 82 ' +
            'percent of the smells that do disappear go with no matching refactoring technique behind them.'
    },
    {
        setup: 'A study quantifies the business impact of code quality and you check its base.',
        question: 'What did it measure?',
        a: 'Ten open projects',
        b: 'One large product',
        c: 'Proprietary codebases',
        e: 'Student projects',
        mmr: 500,
        tags: ['Measuring Quality', 'Cost of Low Quality'],
        explanation: 'The study covered 39 proprietary production codebases, with quality assessed by the authors own ' +
            'tool. Low-quality code carried substantially more defects, took markedly longer to change, and had far less ' +
            'predictable issue-resolution times. The direction is consistent with the wider metric literature and the ' +
            'effect sizes are not replicated.'
    },
    {
        setup: 'Perceived quality is found to lead self-reported productivity at a large company.',
        question: 'What weakens that result?',
        a: 'The sample size',
        b: 'The time window',
        c: 'Self-report throughout',
        e: 'The statistical method',
        mmr: 500,
        tags: ['Measuring Quality', 'Perceived Quality'],
        explanation: 'The lagged panel analysis is the strongest directional evidence available on this pairing, and both ' +
            'the quality measure and the productivity measure are self-reported, at a single company. Perception moving ' +
            'before perception is a weaker claim than quality moving before output, and it is what was actually measured.'
    },
    {
        setup: 'Your static coupling analysis includes methods that nobody ever calls.',
        question: 'What does that do?',
        a: 'Nothing at all',
        b: 'Understates coupling',
        c: 'Overstates coupling',
        e: 'Breaks the parser',
        mmr: 500,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'Static coupling measures are imprecise partly because commercial software commonly contains unused ' +
            'code, alongside polymorphism and dynamic binding hiding what actually runs. Coupling measured from a running ' +
            'system indicates change-proneness and complements the static measures. Neither replaces the other, and ' +
            'knowing which distortion you have matters.'
    },
    {
        setup: 'A study finds review process smells barely correlate with code smells.',
        question: 'How well cited is it?',
        a: 'Heavily cited',
        b: 'Moderately cited',
        c: 'Thinly cited',
        e: 'Never cited',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The work is recent and thinly cited, and it measures code smells specifically rather than defects. ' +
            'Both of those bound how far the null result travels. It is the best available evidence that LGTM reviews, ' +
            'review buddies, sleeping reviews and large changesets do not track code smell levels, and it is not much ' +
            'evidence.'
    },
    {
        setup: 'A study takes test-driven development apart to find which part does the work.',
        question: 'What is that design called?',
        a: 'A field study',
        b: 'A survey replication',
        c: 'A dissection study',
        e: 'A cohort study',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'One dissection study and one experiment family, from the same research group, found the benefits ' +
            'attributed to test-driven development come from fine-grained uniform development cycles rather than from the ' +
            'test-first ordering. Taking a practice apart into its components and testing them separately is how you find ' +
            'out which part is load-bearing.'
    },
    {
        setup: 'The meta-analysis says pairing helps most on complex tasks, and you ask where that came from.',
        question: 'What produced the moderator?',
        a: 'A practitioner survey',
        b: 'Author judgement',
        c: 'A large experiment',
        e: 'A literature review',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The moderator rests on the meta-analysis plus the large controlled experiment underlying it, which ' +
            'is what lets the claim distinguish complex from simple tasks rather than reporting a single average. On ' +
            'simple tasks the pair buys speed at the cost of quality, which is the other half of the same moderator.'
    },
    {
        setup: 'The casing experiment measured two separate outcomes for beginners.',
        question: 'Which two were they?',
        a: 'Speed and recall',
        b: 'Recall and comfort',
        c: 'Accuracy and effort',
        e: 'Comfort and speed',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'The large controlled experiment found identifier casing style affects both accuracy and effort for ' +
            'beginners, while having little effect on experienced developers. Separating the two matters: a style that ' +
            'costs effort without costing accuracy is a different problem from one that produces wrong answers.'
    },
    {
        setup: 'You have time to rename half the identifiers in a method and no more.',
        question: 'Where does the time go?',
        a: 'Into the locals',
        b: 'Into the constants',
        c: 'Into the parameters',
        e: 'Split evenly',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'An experiment with professional developers found parameter names more significant for comprehension ' +
            'than local variable names. Parameters are what a reader meets first and what the call sites depend on. The ' +
            'same study is a caution too: several of its methods showed no difference because the original names were ' +
            'misleading anyway.'
    },
    {
        setup: 'Descriptive names are longer, and somebody objects that longer means slower to read.',
        question: 'What did the timing show?',
        a: 'Longer was slower',
        b: 'No measurable change',
        c: 'Longer was faster',
        e: 'Slower for experts',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Developers found a semantic defect about 14 percent faster with longer descriptive names than with ' +
            'shorter less descriptive ones. Length is not the cost people assume, because reading code is not scanning ' +
            'characters. The advantage vanished for syntax errors, where no understanding of intent is required.'
    },
    {
        setup: 'Researchers ask developers to bring code they consider good and code they consider bad.',
        question: 'Why ask for examples?',
        a: 'To measure speed',
        b: 'To count defects',
        c: 'To ground the terms',
        e: 'To rank languages',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Defining Quality'],
        explanation: 'Asking participants to bring real examples is what turns an abstract discussion of quality into one ' +
            'about specific code. Doing so found readability and structure named most often as defining properties, with ' +
            'comprehensibility as the target, and it exposed that those very properties lack clear definitions.'
    },
    {
        setup: 'Your team debates whether inheritance or delegation is the safer default.',
        question: 'What does the evidence support?',
        a: 'Inheritance by default',
        b: 'Delegation by default',
        c: 'Neither is free',
        e: 'Avoid reuse entirely',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Across twelve Java projects and more than 44,900 commits, both inheritance and delegation were ' +
            'statistically significant factors in defect-proneness and in maintenance effort. Reuse mechanisms are widely ' +
            'recognised as reducing risk, and this measurement finds both of them carrying cost. The study is ' +
            'exploratory, so trust the direction.'
    },
    {
        setup: 'Function overloading and virtual functions both count as polymorphism.',
        question: 'What separates them here?',
        a: 'The language used',
        b: 'The class count',
        c: 'When it resolves',
        e: 'The file layout',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'The measures distinguish polymorphism based on compile-time linking decisions, such as overloaded ' +
            'functions, from polymorphism based on run-time binding decisions, such as virtual functions. Both were ' +
            'significant predictors of class fault-proneness, and both captured a dimension a size measure does not.'
    },
    {
        setup: 'Most smells arrive when a file is first written rather than later on.',
        question: 'Where should prevention sit?',
        a: 'In quarterly cleanups',
        b: 'In release testing',
        c: 'At first review',
        e: 'In annual audits',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'A large mining study found most code smells are introduced when the affected file is first ' +
            'committed, contradicting the belief that they accumulate through maintenance. That puts the leverage at the ' +
            'moment the file enters the codebase, which in most teams is its first review. Periodic cleanup arrives after ' +
            'the fact.'
    },
    {
        setup: 'A bug is found in one clone and you are deciding how far to look.',
        question: 'How far should you look?',
        a: 'Only that file',
        b: 'Only that method',
        c: 'Every sibling copy',
        e: 'Only newer copies',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'Around 55 percent of the bugs experienced by code clones were replicated through the cloning ' +
            'process, and where a clone class had bugs the replication within it was usually total. Finding one instance ' +
            'is good reason to check every sibling rather than to close the ticket.'
    },
    {
        setup: 'A study casts doubt on several assumptions about how programmers refactor.',
        question: 'Which assumption survived?',
        a: 'Refactoring is logged',
        b: 'Refactoring is separate',
        c: 'Refactoring is mixed in',
        e: 'Refactoring is rare',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Using four data sets spanning 13,000 developers and 240,000 tool-assisted refactorings, the study ' +
            'confirmed that programmers frequently intersperse refactoring with other program changes, while casting ' +
            'doubt on the assumption that they indicate refactoring in commit logs. Replication is what separated the ' +
            'two.'
    },
    {
        setup: 'A module carries a large static-analysis debt figure and you ask what it costs.',
        question: 'How does the cost appear?',
        a: 'As slower builds',
        b: 'As larger diffs',
        c: 'As corrective work',
        e: 'As review delay',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'In ten open-source PHP projects, higher accumulated debt related positively both to how often a ' +
            'module needed corrective maintenance and to how much effort each fix took. The interest is paid in bug ' +
            'fixing. That is also why debt amount could discriminate the modules needing heavy corrective maintenance.'
    },
    {
        setup: 'Your backlog of admitted debt is long and your capacity is short.',
        question: 'What does the finding license?',
        a: 'Repaying all of it',
        b: 'Ignoring all of it',
        c: 'Repaying a subset',
        e: 'Doubling the backlog',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'About 42 to 44 percent of self-admitted technical debt was found to incur positive interest, ' +
            'meaning it genuinely costs more to pay off later. The rest sat there costing nothing measurable. Triage is ' +
            'defensible on this evidence, and blanket repayment and blanket neglect are both harder to defend.'
    },
    {
        setup: 'Practitioners are asked which dimensions they judge a code snippet on.',
        question: 'How many did they name?',
        a: 'Just one',
        b: 'About twenty',
        c: 'About five',
        e: 'None consistently',
        mmr: 500,
        tags: ['Measuring Quality', 'Defining Quality'],
        explanation: 'Fifty practitioners judged snippet quality mainly on functionality, readability, efficiency, ' +
            'security and reliability, with reusability, maintainability, usability, compatibility and completeness also ' +
            'considered. The set differs from what researchers use, which is why the paper argues quality models must be ' +
            'adapted per domain.'
    },
    {
        setup: 'You read a cohesion measure defined only in prose with no formula behind it.',
        question: 'What is that missing?',
        a: 'A proper citation',
        b: 'A working tool',
        c: 'An operational form',
        e: 'A shorter name',
        mmr: 500,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'A review of cohesion measurement found many measures not defined in a fully operational form, few ' +
            'based on explicit empirical models, and fewer still empirically validated. The review supplied a ' +
            'standardized terminology and formalism precisely so that later measures could be stated consistently and ' +
            'compared.'
    },
    {
        setup: 'A readability model is criticised for not measuring actual understanding.',
        question: 'What does it predict well?',
        a: 'Comprehension test scores',
        b: 'Total maintenance effort',
        c: 'Human readability ratings',
        e: 'Defect severity levels',
        mmr: 500,
        tags: ['Measuring Quality', 'Readability Models'],
        explanation: 'Automated readability measures predict human readability judgements well, better than an average ' +
            'human, and correlate with code changes, automated defect reports and defect log messages. Understandability ' +
            'is a separate construct that 121 metrics failed to capture. The criticism is accurate and it does not make ' +
            'the model useless.'
    },
    {
        setup: 'You catalogue real readability improvements taken from merged pull requests.',
        question: 'What were most of them?',
        a: 'Formatting fixes',
        b: 'Comment additions',
        c: 'Intuitive and modular',
        e: 'Variable renames only',
        mmr: 500,
        tags: ['Measuring Quality', 'Static Analysis'],
        explanation: 'Across 370 improvements from 284 merged pull requests, developers mostly changed code to be more ' +
            'intuitive, more modular and less verbose. A leading static analyser detected 26 of the 370. The catalogue of ' +
            '26 types describes what reviewers mean by readable better than any rule set currently encodes.'
    },
    {
        setup: 'A component is reviewed lightly and you look beyond its defect count.',
        question: 'What else shows up?',
        a: 'Slower reviews',
        b: 'Smaller commits',
        c: 'Design anti-patterns',
        e: 'Fewer contributors',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Components with low review coverage or low review participation are more prone to design ' +
            'anti-patterns, not only to post-release defects. It is a single case study over the same three open-source ' +
            'projects behind the defect-density result, so it shares that evidence base rather than widening it.'
    },
    {
        setup: 'An AI assistant shortens the time it takes to produce a feature.',
        question: 'What rises alongside?',
        a: 'Test coverage',
        b: 'Review speed',
        c: 'Defect density',
        e: 'Documentation',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'AI-Assisted Development'],
        explanation: 'AI-assisted code generation reduces development time while raising defect density and cyclomatic ' +
            'complexity relative to manual implementation. The sourcing here is the weakest in this area: one recent ' +
            'paper with no citations and one 21-participant study using lines added and deleted as a proxy. Treat the ' +
            'direction as tentative.'
    },
    {
        setup: 'You ask three groups where their sense of code quality came from.',
        question: 'Which source ranked lowest?',
        a: 'Colleagues',
        b: 'Personal projects',
        c: 'Formal education',
        e: 'Open source',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Defining Quality'],
        explanation: 'Interview studies across Europe and the United States, plus a 50-practitioner follow-up, found no ' +
            'commonly accepted definition of code quality among students, educators or professionals, with readability ' +
            'the property all three named most often. Formal education ranked lowest as a source of quality knowledge in ' +
            'every group.'
    },
    {
        setup: 'The naming flaw association was checked at more than one level of code.',
        question: 'Which levels were those?',
        a: 'File and package',
        b: 'Line and statement',
        c: 'Class and method',
        e: 'Module and system',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'The association between flawed identifiers and static-analysis quality issues was first shown at ' +
            'class level and then extended to the finer granularity of Java methods. Holding at both levels is what let ' +
            'the authors ask whether particular naming flaws could work as a lightweight diagnostic.'
    },
    {
        setup: 'An ethnographic study watches novices and young professionals modify the same application.',
        question: 'What did the two groups differ on?',
        a: 'Their total speed',
        b: 'Their defect counts',
        c: 'What they read first',
        e: 'Their tool choices',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'Professionals preferred to deal with identifier names while novices leaned on comments. Both groups ' +
            'called naming convention techniques essential and said identifier names matter and should be properly ' +
            'chosen. The disagreement was about the fallback, not about the value of good names.'
    },
    {
        setup: 'Developers unfamiliar with a codebase and its maintainers both rate linguistic antipatterns.',
        question: 'Which group rated them worse?',
        a: 'The maintainers did',
        b: 'Both rated equally',
        c: 'The outsiders did',
        e: 'Neither rated them',
        mmr: 500,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Sixty-nine percent of external developers considered linguistic antipatterns poor practice against ' +
            '51 percent of internal ones who were developing or maintaining the code. Familiarity softens the judgement, ' +
            'which is worth knowing when the person defending a name is the person who wrote it.'
    },
    {
        setup: 'The smell fault-proneness result appears in two separate large studies.',
        question: 'What limit do both carry?',
        a: 'The same authors',
        b: 'The same projects',
        c: 'A tool dependency',
        e: 'The same language',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Both large studies rest on smells identified by detection tools, so the classes compared are those ' +
            'a particular detector labelled. Two independent studies agreeing is what makes the finding strong. The ' +
            'shared tool dependency is the limit that survives the replication rather than being removed by it.'
    },
    {
        setup: 'Developers rank code smell co-occurrences by how hard they are to refactor.',
        question: 'What is in both hard pairs?',
        a: 'A god class',
        b: 'A data class',
        c: 'A long method',
        e: 'Deep inheritance',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'God Class with Long Method, and Disperse Coupling with Long Method, were the two co-occurrences ' +
            'rated most difficult to refactor. Long Method appears in both. The authors argue attention is needed not to ' +
            'insert these combinations in the first place, since removing them is where the difficulty concentrates.'
    },
    {
        setup: 'A smell raises reading effort and you want to know what to change in the tooling.',
        question: 'What did the study suggest?',
        a: 'Better smell detectors',
        b: 'Stricter linting rules',
        c: 'Better IDE support',
        e: 'Shorter source files',
        mmr: 500,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'The findings reinforce the importance of enhancing IDE features to reduce the developer burden when ' +
            'engaging with largely coupled code. Long methods and feature envy imposed considerably higher cognitive ' +
            'effort while data class lowered it, so the tooling target is the coupling rather than every smell in the ' +
            'catalogue.'
    },
    {
        setup: 'A refactoring study uses four data sets rather than a single project.',
        question: 'What was that for?',
        a: 'A faster analysis',
        b: 'A cheaper study',
        c: 'A scientific basis',
        e: 'A larger tool set',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'The study drew conclusions from four data sets spanning more than 13,000 developers, 240,000 ' +
            'tool-assisted refactorings, 2,500 developer hours and 3,400 commits, explicitly to put refactoring research ' +
            'on a sound scientific basis rather than on a few projects. That breadth is what let it overturn an ' +
            'assumption other researchers had built on.'
    },
    {
        setup: 'You check whether the refactorings your team applies remove the smells they touch.',
        question: 'What is the usual outcome?',
        a: 'They remove them',
        b: 'They halve them',
        c: 'They do not',
        e: 'They double them',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Code Smells'],
        explanation: 'Analysis of 212,664 commits across 87 Java projects found most applied refactorings do not remove ' +
            'code smells. Extract method is the technique most effective at fixing multiple smell types, and about 82 ' +
            'percent of removed smells go without any matching refactoring at all.'
    },
    {
        setup: 'A debt tracking study deviated from its own planned process partway through.',
        question: 'What did that expose?',
        a: 'A tooling failure',
        b: 'A measurement error',
        c: 'The real obstacles',
        e: 'A funding problem',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'The deviation of the actual management process from the proposed one gave the researchers an ' +
            'opportunity to investigate the obstacles to explicitly managing technical debt. Those turned out to be about ' +
            'process integration rather than effort. A study going off plan produced the more useful half of its result.'
    },
    {
        setup: 'A company runs a refactoring programme over a long period rather than in bursts.',
        question: 'What did that produce?',
        a: 'No measurable change',
        b: 'Worse maintainability',
        c: 'Better maintainability',
        e: 'Only faster builds',
        mmr: 500,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'A sustained refactoring period significantly improved maintainability even though single ' +
            'refactorings made little difference and sometimes decreased it. The result is about the programme rather ' +
            'than the change. It also means a team judging itself commit by commit will conclude the programme is not ' +
            'working.'
    },
    {
        setup: 'A quality model fails to transfer and you ask what survives the move.',
        question: 'What holds across systems?',
        a: 'The exact weights',
        b: 'The chosen metrics',
        c: 'The broad shape',
        e: 'Nothing at all',
        mmr: 500,
        tags: ['Measuring Quality', 'Quality Models'],
        explanation: 'Replicated case studies found many findings consistent across very disparate systems, with the ' +
            'frequency of method invocations appearing as a main driving factor of fault-proneness everywhere. What does ' +
            'not transfer is the specific model. The shape is reusable and the coefficients are not.'
    },
    {
        setup: 'Students, educators and professionals are each asked to define code quality.',
        question: 'What did all three name?',
        a: 'Test coverage',
        b: 'Low coupling',
        c: 'Code readability',
        e: 'Short methods',
        mmr: 500,
        tags: ['Measuring Quality', 'Defining Quality'],
        explanation: 'No group produced a common definition and readability was the property all three named most often, ' +
            'described as an indicator rather than a definition. Formal education ranked lowest as a source of quality ' +
            'knowledge in every group, which is a separate and uncomfortable finding from the same work.'
    },
    {
        setup: 'A systematic review of comment quality assessment reports its screening numbers.',
        question: 'How selective was it?',
        a: 'Most papers kept',
        b: 'About half kept',
        c: 'Very few kept',
        e: 'Nothing was excluded',
        mmr: 500,
        tags: ['Measuring Quality', 'Comments'],
        explanation: 'The review analysed 2,353 papers and reviewed 47 of them in detail. From those it found most ' +
            'studies focus on Java, and that four of twenty-one identified quality attributes dominate, with a clear ' +
            'predominance of checking consistency between a comment and the code beside it.'
    },
    {
        setup: 'The coupling and cohesion experiment builds its model on a theory of the developer.',
        question: 'What kind of theory?',
        a: 'A social theory',
        b: 'An economic theory',
        c: 'An information-processing view',
        e: 'A learning theory',
        mmr: 500,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'The model treated cohesion as a moderator of the effect of coupling on effort, derived from an ' +
            'information processing view of developer cognition. The experiment then found exactly that interaction with ' +
            'no main effects. Having a theory first is what made the interaction a prediction rather than a post-hoc ' +
            'observation.'
    },
    {
        setup: 'Full remodularization is too disruptive and doing nothing leaves value on the table.',
        question: 'What did they build instead?',
        a: 'Doing nothing at all',
        b: 'Full remodularization',
        c: 'A multi-objective approach',
        e: 'Rewriting the system',
        mmr: 500,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'The authors introduced a multi-objective evolutionary approach that minimises disruption while ' +
            'maximising the cohesion and coupling improvement, reaching a 22.52 percent cohesion gain at a disruption ' +
            'level developers already tolerate. That is the practical answer to a 25 percent gain costing 57 percent of ' +
            'the structure.'
    },
    {
        setup: 'Low review coverage predicts design anti-patterns as well as post-release defects.',
        question: 'What is its evidence base?',
        a: 'A new set of projects',
        b: 'A controlled experiment',
        c: 'The same three projects',
        e: 'An industrial survey',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The anti-pattern finding is a single case study over the same three open-source projects that ' +
            'produced the defect-density result. It extends what low coverage predicts without extending the evidence ' +
            'base. Two findings from one dataset should be weighted as one dataset.'
    },
    {
        setup: 'Two development approaches are compared with their cycle sizes deliberately matched.',
        question: 'Why match them?',
        a: 'To speed the study',
        b: 'To simplify analysis',
        c: 'To isolate ordering',
        e: 'To reduce cost',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Holding cycle granularity constant is what leaves the test-first ordering as the only difference ' +
            'between the two treatments. With it controlled, test-first and iterative test-last produced indistinguishable ' +
            'external quality. Without it, an apparent effect of ordering could be an effect of step size.'
    },
    {
        setup: 'You plan to trial a development approach on one representative project.',
        question: 'What will confound it?',
        a: 'The team size',
        b: 'The tooling',
        c: 'The work itself',
        e: 'The time of year',
        mmr: 500,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'The task being developed determined external quality in these experiments more than the development ' +
            'approach did. A single-project trial has one task, so the result will be substantially about that work ' +
            'rather than about the approach. Running it across varied work is what would separate the two.'
    }
];
exports.default = cleanCoderQuestions;
