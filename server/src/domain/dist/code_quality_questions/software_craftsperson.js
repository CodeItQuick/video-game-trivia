"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareCraftspersonQuestions = [
    {
        setup: 'Two production codebases do the same job, and one of them grades far lower on quality.',
        question: 'What varies most between the two?',
        a: 'Defect count',
        b: 'Build time',
        c: 'Resolution predictability',
        e: 'Line count',
        mmr: 1000,
        tags: ['Measuring Quality', 'Cost of Low Quality'],
        explanation: 'Low-quality code carries substantially more defects and takes markedly longer to change, and the ' +
            'sharpest difference is in how unpredictable issue resolution becomes. Defect count is the answer people ' +
            'expect and it is the smaller half. Unpredictability is what breaks planning, because an estimate on ' +
            'low-quality code is not merely pessimistic, it is uninformative.'
    },
    {
        setup: 'You want to rank two systems of very different size by how maintainable they are.',
        question: 'What should you compare instead?',
        a: 'Smell density',
        b: 'Total smell count',
        c: 'Expert judgement',
        e: 'Detector agreement',
        mmr: 1000,
        tags: ['Measuring Quality', 'Code Smells'],
        explanation: 'Smell counts are strongly confounded by system size, so comparing them across systems of different ' +
            'size measures the size. In the study that tested this, expert judgement was the more accurate system-level ' +
            'assessment of maintainability. That is an uncomfortable result for anyone building a dashboard, and it is ' +
            'narrower than it sounds: it is about ranking whole systems, not about finding the worst file inside one.'
    },
    {
        setup: 'A single refactoring made no measurable difference, so the team wants to stop bothering.',
        question: 'What does sustained refactoring do?',
        a: 'Changes nothing',
        b: 'Degrades maintainability',
        c: 'Improves maintainability',
        e: 'Raises coverage',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'An industrial study found single refactorings make little difference and sometimes make things ' +
            'worse, while a sustained refactoring period significantly improves maintainability. Both halves are the ' +
            'finding. Judging the practice by any one change is the mistake, and it is the judgement a team naturally ' +
            'makes, because a single change is the only unit anyone reviews.'
    },
    {
        setup: 'You need evidence that a quarter spent refactoring bought the team something real.',
        question: 'What happens to refactored classes?',
        a: 'More faults',
        b: 'Unchanged faults',
        c: 'Fewer faults',
        e: 'Slower builds',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'In a commercial C# system, refactored classes were significantly less fault-prone during and after ' +
            'the refactoring period, and less change-prone afterwards, than comparable classes left alone. Read the ' +
            'limit with the result: developers choose what to refactor, so a selection effect is not ruled out. They may ' +
            'be picking the classes they already understand best.'
    },
    {
        setup: 'A manager asks why developers hesitate to refactor when everyone agrees it is good practice.',
        question: 'What do developers report it carries?',
        a: 'Minor annoyance',
        b: 'Small delay',
        c: 'Substantial risk',
        e: 'Automatic gains',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring Cost'],
        explanation: 'Interviewed at Microsoft, developers described refactoring as carrying substantial cost and risk, ' +
            'and the measured benefit came out multi-dimensional: fewer inter-module dependencies and lower complexity, ' +
            'alongside increased size. So the hesitation is not irrational conservatism. It is a reasonable response to ' +
            'a change whose payoff is real, diffuse, and hard to point at afterwards.'
    },
    {
        setup: 'Experiments promised a quality gain from pairing, and your organisation ran it for two years.',
        question: 'What did industrial case studies find?',
        a: 'Consistent gains',
        b: 'Larger gains',
        c: 'Inconsistent gains',
        e: 'Neutral outcomes',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'A multiple case study of real industrial projects did not find the quality or productivity benefits ' +
            'the experimental literature reports. That is not a refutation of the meta-analysis: the experiments measure ' +
            'short controlled tasks and the case study measures projects, and the gap between those two settings is ' +
            'exactly where most software practice evidence lives. Small n and one organisation, so hold it loosely.'
    },
    {
        setup: 'A static analyser reports many warnings in a class whose identifiers are all abbreviations.',
        question: 'How do naming flaws relate to warnings?',
        a: 'No association',
        b: 'Inverse association',
        c: 'Positive association',
        e: 'Spurious association',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Identifier naming flaws are statistically associated with static-analysis-detected quality issues at ' +
            'both class and method granularity. Association is the whole claim: nothing here establishes that poor names ' +
            'cause the warnings, and both sides of the correlation are measured by tools, which may simply be picking up ' +
            'the same underlying carelessness twice.'
    },
    {
        setup: 'Your team debates writing tests first against writing them right after each small step.',
        question: 'What separates their external quality?',
        a: 'Test-first wins',
        b: 'Test-last wins',
        c: 'Nothing measurable',
        e: 'Speed differs',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Once cycle granularity is held constant, test-first and iterative test-last produce external quality ' +
            'you cannot tell apart. The ordering is the visible part of the practice and the part that gets argued about; ' +
            'the size of the step is what the measurement points at. A team already working in small steps has most of ' +
            'the benefit whichever order it writes in.'
    },
    {
        setup: 'Two smells sit in the same class and the code they affect is tightly coupled.',
        question: 'What does a per-smell count miss?',
        a: 'Detector errors',
        b: 'Smell severity',
        c: 'Interaction effects',
        e: 'Change history',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Interactions between co-located and coupled smells degrade maintainability beyond the effect of the ' +
            'individual smells added together. So a per-smell count, which is what every detector gives you, understates ' +
            'the cost of a cluster and overstates the cost of the same smells scattered. Where the smells sit matters as ' +
            'much as how many there are.'
    },
    {
        setup: 'Leadership asks whether investing in code quality actually raises what the team ships.',
        question: 'Which direction did the evidence show?',
        a: 'Speed then quality',
        b: 'Unclear direction',
        c: 'Quality then productivity',
        e: 'Metrics settle it',
        mmr: 1000,
        tags: ['Measuring Quality', 'Perceived Quality'],
        explanation: 'A lagged panel analysis at Google found increases in perceived code quality tend to be followed by ' +
            'increased perceived productivity, and not the reverse. That direction is the strongest evidence available ' +
            'and it is still one company with both sides self-reported. Reaching for a metric to settle it does not work: ' +
            'static quality metrics mostly fail to register the improvements developers say they have made.'
    },
    {
        setup: 'A readability model scores your file and misses the cleanup a reviewer just praised.',
        question: 'Why does it miss it?',
        a: 'It ignores comments',
        b: 'It needs whole files',
        c: 'It scores snippets',
        e: 'It ignores naming',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Readability Models'],
        explanation: 'Models are trained on isolated snippets rated in bulk, so they detect a file being unreadable rather ' +
            'than a commit making it better. A model built for commit-level changes reached about 79 percent precision ' +
            'where snippet models could not. The datasets are shakier than they look as well: up to a third of ' +
            'inter-developer readability ratings are self-contradictory.'
    },
    {
        setup: 'You catalogue 370 readability improvements developers actually made in merged pull requests.',
        question: 'How many did the analyser flag?',
        a: 'Nearly all of them',
        b: 'About two thirds',
        c: 'Around one in fourteen',
        e: 'About one half',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Static Analysis'],
        explanation: 'A leading static analyser detected 26 of 370 real readability improvements taken from 284 merged ' +
            'pull requests across 109 repositories. What developers actually did runs to 26 distinct types, mostly making ' +
            'code more intuitive, more modular and less verbose. Tooling covers a narrow slice of what reviewers mean by ' +
            'readable.'
    },
    {
        setup: 'You ask thirty-four professionals to bring examples of good and bad code to an interview.',
        question: 'Which property do they chase?',
        a: 'Test coverage',
        b: 'Performance',
        c: 'Comprehensibility',
        e: 'Documentation',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Defining Quality'],
        explanation: 'Interviews found readability and structure named most often as the defining properties of quality ' +
            'code, with comprehensibility as the property those two are ultimately for. The finding that matters is the ' +
            'next one: the properties developers rely on most are precisely the ones that lack clear definitions and ' +
            'measures.'
    },
    {
        setup: 'A tool proposes replacing plain syntax highlighting with a much richer code display.',
        question: 'What did users report?',
        a: 'Slower but liked',
        b: 'Faster but overloaded',
        c: 'Faster, no overload',
        e: 'Slower and overloaded',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'A controlled comparison found richer presentations reduced the time needed to answer questions about ' +
            'code features, and contrary to what developers expect, they did not produce visual overload. The subjective ' +
            'worry was measured and contradicted, which is the part worth carrying away from it.'
    },
    {
        setup: 'A detector finds Shotgun Surgery and Divergent Change that your static analysis never reported.',
        question: 'What does it read instead?',
        a: 'Runtime traces',
        b: 'Test coverage',
        c: 'Change history',
        e: 'Type hierarchies',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Some smells are defined by how code changes over time rather than by how it is structured, so a ' +
            'single snapshot cannot see them. History-based detection found Divergent Change, Shotgun Surgery, Parallel ' +
            'Inheritance, Blob and Feature Envy with precision between 72 and 86 percent, and developers recognised more ' +
            'than 75 percent of those instances as genuine problems.'
    },
    {
        setup: 'You remove a pair of co-occurring smells and the internal metrics move in different directions.',
        question: 'Which attribute got worse?',
        a: 'The complexity',
        b: 'The class size',
        c: 'The coupling',
        e: 'The inheritance depth',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Removing co-occurring smells significantly reduced complexity across the systems studied, while ' +
            'cohesion and coupling tended to get worse. God Class together with Long Method was the co-occurrence ' +
            'developers rated hardest to refactor. Removing a smell buys one attribute and spends another, so it is worth ' +
            'knowing which you are trading.'
    },
    {
        setup: 'Developers rate four testability smells as clearly harmful, and you check the repositories.',
        question: 'What did the data show?',
        a: 'A strong link',
        b: 'A weak link',
        c: 'No causal link',
        e: 'Only in large classes',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Testability'],
        explanation: 'Across 1,115 Java repositories and about 46 million lines, testability smells did not correlate with ' +
            'test smells at class granularity or with test suite size, and no causal relationship to bugs was found. The ' +
            'developers surveyed about the same catalogue believed otherwise, which is the authors point about ' +
            'complementing experience with data.'
    },
    {
        setup: 'You are deciding whether to reuse behaviour through inheritance or through delegation.',
        question: 'What does the evidence say?',
        a: 'Inheritance is safer',
        b: 'Delegation is safer',
        c: 'Both affect defects',
        e: 'Neither affects defects',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Across twelve Java projects and more than 44,900 commits, inheritance and delegation were both ' +
            'statistically significant factors in defect-proneness and in maintenance effort, and developers apply them in ' +
            'identifiable patterns over time rather than uniformly. The study is exploratory by its authors own ' +
            'description, so trust the direction more than the size.'
    },
    {
        setup: 'A legacy modernization programme is staffed entirely with strong engineers and still stalls.',
        question: 'What did the study emphasise?',
        a: 'Tooling maturity',
        b: 'Language choice',
        c: 'Organisational factors',
        e: 'Database migration',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'A qualitative study of public sector modernization found outcomes turn on human, process and ' +
            'organisational factors alongside technical ones, and that a purely technical programme is the common failure ' +
            'shape. It is one setting and nineteen informants, so treat it as a caution rather than a law.'
    },
    {
        setup: 'Your team is asked to start tracking technical debt explicitly and worries about the overhead.',
        question: 'What does the cost curve do?',
        a: 'Rises over time',
        b: 'Stays constant',
        c: 'Falls after setup',
        e: 'Rises then falls',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Tracking debt in a live project showed a significant start-up cost to begin tracking and monitoring, ' +
            'after which the ongoing cost declined quickly to a very reasonable level. The obstacles a follow-up study ' +
            'found were mostly about integrating the practice into an existing process rather than about the effort ' +
            'itself.'
    },
    {
        setup: 'Somebody extracts a superclass to remove duplication between two sibling classes.',
        question: 'Which smell does that create?',
        a: 'Feature envy',
        b: 'Long parameter list',
        c: 'Speculative generality',
        e: 'Divergent change',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring Safety'],
        explanation: 'In a longitudinal study of 23 projects, Extract Superclass created Speculative Generality in 68 ' +
            'percent of cases, and around 30 percent of Move Method and Pull Up Method refactorings induced a God Class. ' +
            'Over 95 percent of the smells introduced this way were never removed. Knowing which refactoring creates which ' +
            'smell is what makes the trade deliberate.'
    },
    {
        setup: 'Two studies of clone stability report opposite results on similar systems.',
        question: 'What explains the difference?',
        a: 'Language choice',
        b: 'Project maturity',
        c: 'Different methods',
        e: 'Team experience',
        mmr: 1000,
        tags: ['Measuring Quality', 'Duplication'],
        explanation: 'The contradictory findings are explained by methodology rather than by the systems: different ' +
            'detection tools, different stability metrics and different subject systems produce different answers. ' +
            'Implementing seven prior methodologies under one framework across twelve systems found cloned code generally ' +
            'more change-prone. When a literature disagrees with itself, check whether it measured the same thing.'
    },
    {
        setup: 'Your static coupling report looks clean and a class still changes every release.',
        question: 'What does static analysis miss?',
        a: 'Comment density',
        b: 'Test coupling',
        c: 'Runtime binding',
        e: 'Build dependencies',
        mmr: 1000,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'Polymorphism, dynamic binding and dead code hide what actually happens at runtime, so static ' +
            'coupling measures are imprecise: it is often impossible to tell statically which method a call will reach. ' +
            'Coupling measured from a running system indicates change-proneness and complements the static measures rather ' +
            'than replacing them.'
    },
    {
        setup: 'You are choosing a cohesion metric from the many that have been published.',
        question: 'What is true of most?',
        a: 'Well validated',
        b: 'Mutually equivalent',
        c: 'Never validated',
        e: 'Language specific',
        mmr: 1000,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'A framework paper reviewing the field found many proposed cohesion measures, few defined in a fully ' +
            'operational form, fewer built on an explicit empirical model, and fewer still empirically validated. It dates ' +
            'from 1997 and so bounds the older measures rather than every later one, but the pattern it names has ' +
            'repeated since.'
    },
    {
        setup: 'You want two metrics that actually predict which classes will be expensive to maintain.',
        question: 'Which pair earns its place?',
        a: 'Cohesion and depth',
        b: 'Depth and fan-out',
        c: 'Size and import coupling',
        e: 'Comments and cohesion',
        mmr: 1000,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'Studies across several open-source systems and one medium-sized system found class size and import ' +
            'direct coupling predicted maintainability, while inheritance, cohesion and indirect or export coupling did ' +
            'not. That is consistent with the finding that coupling and size dominate fault-proneness once size is ' +
            'controlled for.'
    },
    {
        setup: 'A post-mortem concludes the team simply made a bad call under pressure.',
        question: 'What does the mapping catalogue?',
        a: 'Ten process failures',
        b: 'Five estimation errors',
        c: 'Thirty-seven biases',
        e: 'Twelve team smells',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Cognitive Bias'],
        explanation: 'A systematic mapping from 1990 to 2016 identified 65 articles investigating 37 cognitive biases in ' +
            'software engineering, and found research on mitigating them scarce with poor theoretical foundations. The ' +
            'catalogue documents which biases have been studied rather than measuring what they cost, so it names the ' +
            'problem more firmly than the cure.'
    },
    {
        setup: 'Leadership wants to measure what an AI coding assistant did for the team.',
        question: 'What should not be the measure?',
        a: 'Defect density',
        b: 'Cycle time',
        c: 'Lines of code',
        e: 'Change failure rate',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'AI-Assisted Development'],
        explanation: 'AI-assisted generation reduces development time while raising defect density and cyclomatic ' +
            'complexity, so there is something real to measure. Lines of code is not it: the measure is neither ' +
            'statistically valid nor meaningfully connected to quality or delivery speed, and developers spend only a ' +
            'small share of their time writing code in the first place.'
    },
    {
        setup: 'You are costing a pair programming trial and need to set expectations with a sponsor.',
        question: 'What happens to elapsed time?',
        a: 'It rises sharply',
        b: 'It stays flat',
        c: 'It falls',
        e: 'It rises slightly',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'Meta-analysis found pair programming has a small positive effect on quality, a medium positive ' +
            'effect on duration, meaning the work finishes sooner, and a medium negative effect on effort, meaning it ' +
            'consumes more person-hours. Those are three separate results, and quoting only one of them is how the ' +
            'practice gets oversold or dismissed.'
    }
];
exports.default = softwareCraftspersonQuestions;
