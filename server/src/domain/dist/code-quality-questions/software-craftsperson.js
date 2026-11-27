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
    },
    {
        setup: 'A study maps cognitive load to individual identifiers while developers read code.',
        question: 'What technique allowed that?',
        a: 'A think-aloud protocol',
        b: 'A post-task survey',
        c: 'Imaging and gaze',
        e: 'Keystroke logging alone',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Functional near-infrared spectroscopy measured cognitive load while an eye tracker located where ' +
            'the reader was looking, so the load could be attributed to specific identifiers rather than to the snippet ' +
            'as a whole. That pairing is why the finding about linguistic antipatterns is stronger than the perception ' +
            'studies around it.'
    },
    {
        setup: 'Developers find a semantic defect faster with descriptive names, and you ask what changed in their reading.',
        question: 'What did the gaze show?',
        a: 'More total fixations',
        b: 'Faster initial scanning',
        c: 'Fewer direction changes',
        e: 'Shorter fixation times',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'With descriptive identifier names, developers spent more time in the lines before the defect and ' +
            'changed their reading direction less often, arriving at the defect about 14 percent faster. They read more ' +
            'carefully and backtracked less. The effect disappeared for syntax errors and for less experienced ' +
            'developers.'
    },
    {
        setup: 'An experiment on variable names finds no difference for three of its six methods.',
        question: 'What explained those nulls?',
        a: 'The method length',
        b: 'The subjects experience',
        c: 'Bad original names',
        e: 'The task difficulty',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'The null results came from poor and even misleading variable names already present in the ' +
            'production utility classes the study used. Replacing a bad name with a single letter costs nothing, because ' +
            'the bad name was carrying no information either. The authors call such names disturbingly common.'
    },
    {
        setup: 'Eye tracking shows how programmers move through a regular, repetitive function.',
        question: 'How linear is the reading?',
        a: 'Strictly top down',
        b: 'Strictly bottom up',
        c: 'Far from linear',
        e: 'Identical between people',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Repetition'],
        explanation: 'Reading is far from purely linear and varies significantly between individuals, with several ' +
            'recurring patterns identified. Repeated segments are not read faster so much as skimmed: the first instances ' +
            'receive more focus and are looked at more times. A metric that assumes a reader processes every line equally ' +
            'is assuming something false.'
    },
    {
        setup: 'You document the design patterns in a codebase and measure whether comprehension improves.',
        question: 'Who did it actually help?',
        a: 'Everyone equally',
        b: 'Only the novices',
        c: 'The experienced ones',
        e: 'Nobody measurably',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'A family of four experiments with 88 participants found documenting pattern instances improved ' +
            'correctness of understanding for participants with an adequate level of experience. You need to know what the ' +
            'pattern is before being told it is present helps. Two earlier experiments found the maintenance benefit held ' +
            'even when the code was already well commented.'
    },
    {
        setup: 'A catalogue of testability smells is checked against 1,115 repositories.',
        question: 'Whose view did it contradict?',
        a: 'The tool authors',
        b: 'Earlier reviewers',
        c: 'The surveyed developers',
        e: 'Nobody at all',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Testability'],
        explanation: 'The empirical evidence did not match the perspective of the developers surveyed about the same four ' +
            'smells. Testability smells did not correlate with test smells at class granularity or with test suite size, ' +
            'and no causal relationship to bugs was found. The conclusion drawn is that practitioner opinion needs ' +
            'complementing with data before it becomes practice.'
    },
    {
        setup: 'Feature envy and long methods are refactored far more often than data classes.',
        question: 'What does the gaze data explain?',
        a: 'A tooling preference',
        b: 'A naming convention',
        c: 'The effort difference',
        e: 'A review policy',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Eye tracking found data class lowers cognitive effort while long methods and feature envy impose ' +
            'considerably higher effort. That explains why those two are refactored much more commonly across projects: ' +
            'the preference tracks a measurable reading cost rather than a fashion in the catalogues.'
    },
    {
        setup: 'You want to measure the design cost of polymorphism in a C++ system.',
        question: 'What splits the measurement?',
        a: 'Class against method',
        b: 'Public against private',
        c: 'Compile against run time',
        e: 'Header against source file',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'The measures separate polymorphism resolved at compile time, such as function overloading, from ' +
            'polymorphism resolved at run time, such as virtual functions. Both were significant predictors of class ' +
            'fault-proneness and both captured a different dimension from a size measure, so they complement existing ' +
            'design measures rather than restating them.'
    },
    {
        setup: 'You want the single refactoring technique that removes the widest range of smells.',
        question: 'Which one is that?',
        a: 'Move method',
        b: 'Pull up method',
        c: 'Extract method',
        e: 'Inline class',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Across 212,664 commits from 87 Java projects, extract method was the technique most effective at ' +
            'fixing multiple smell types. The same study found most applied refactorings do not remove smells at all, and ' +
            'about 82 percent of removed smells vanish with no matching refactoring technique behind them.'
    },
    {
        setup: 'A study quantifies the interest on self-admitted technical debt and has to pick proxies.',
        question: 'What did it measure with?',
        a: 'Defect counts',
        b: 'Review latency',
        c: 'Size and fan-in',
        e: 'Story point drift',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'The interest was measured using lines of code and fan-in as proxies, on one Apache project, and ' +
            'roughly 42 to 44 percent of the debt incurred positive interest. Knowing the proxy matters here: a study that ' +
            'measures interest by size will find the debt that is large, which is not necessarily the debt that is ' +
            'expensive.'
    },
    {
        setup: 'A team adopts explicit technical debt tracking and it quietly lapses after a month.',
        question: 'What did the study blame?',
        a: 'The ongoing cost',
        b: 'Tool immaturity',
        c: 'Process integration',
        e: 'Manager resistance',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'The obstacles found were mostly about integrating debt management into the existing process rather ' +
            'than about the effort of doing it, since the ongoing cost declines quickly to a very reasonable level after ' +
            'a significant start-up cost. A practice that sits beside the process rather than inside it is the one that ' +
            'lapses.'
    },
    {
        setup: 'Your metric set includes indirect coupling and export coupling alongside class size.',
        question: 'What did those two add?',
        a: 'The strongest signal',
        b: 'A moderate signal',
        c: 'Little or nothing',
        e: 'A negative signal',
        mmr: 1000,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'Studies that took indirect coupling into account found size and import direct coupling were ' +
            'significant predictors of class maintainability, while inheritance, cohesion, and indirect or export coupling ' +
            'measures were not. Adding more coupling flavours to a dashboard does not add more prediction.'
    },
    {
        setup: 'You catalogue what developers changed when they said they were improving readability.',
        question: 'How many distinct kinds?',
        a: 'About five',
        b: 'About twelve',
        c: 'About twenty-six',
        e: 'Over one hundred',
        mmr: 1000,
        tags: ['Measuring Quality', 'Static Analysis'],
        explanation: 'A study of 370 improvements from 284 merged pull requests produced a catalogue of 26 distinct ' +
            'types, with developers mostly making code more intuitive, more modular and less verbose. A leading static ' +
            'analyser detected 26 of those 370 changes, which is the gap between what tooling flags and what reviewers ' +
            'actually do.'
    },
    {
        setup: 'A component has low review coverage and you are asked what else that predicts.',
        question: 'What besides defects?',
        a: 'Slower builds',
        b: 'Higher churn',
        c: 'Design anti-patterns',
        e: 'Larger diffs',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Components with low review coverage or low review participation are more prone to design ' +
            'anti-patterns, not only to post-release defects. The result is a single case study over the same three ' +
            'open-source projects that produced the defect-density finding, so it shares that evidence base rather than ' +
            'extending it.'
    },
    {
        setup: 'You ask developers why they do code review before you measure what it gives them.',
        question: 'What do they say first?',
        a: 'Knowledge sharing',
        b: 'Team awareness',
        c: 'Finding defects',
        e: 'Better alternatives',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Defect finding is the stated motivation for code review. The outcomes developers actually realise ' +
            'are dominated by knowledge transfer, team awareness and generation of alternative solutions, replicated ' +
            'across Microsoft and open source by both survey and observation. The gap between the stated reason and the ' +
            'realised benefit is the finding.'
    },
    {
        setup: 'Your process flags LGTM reviews, review buddies and sleeping reviews as problems.',
        question: 'What do those predict?',
        a: 'More code smells',
        b: 'Fewer code smells',
        c: 'Little either way',
        e: 'Slower delivery only',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Code review process smells including LGTM reviews, review buddies, sleeping reviews and large ' +
            'changesets showed little to no correlation with the level of code smells in the reviewed code. The work is ' +
            'recent and thinly cited and it measures code smells specifically rather than defects, so the bound on it is ' +
            'narrow.'
    },
    {
        setup: 'You isolate what actually produces the benefit attributed to test-driven development.',
        question: 'What carries it?',
        a: 'Writing tests first',
        b: 'Higher coverage',
        c: 'Small uniform cycles',
        e: 'Refactoring steps',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'A dissection study and an experiment family from the same research group found the benefits come ' +
            'from fine-grained, uniform development cycles rather than from the test-first ordering itself. Since it is ' +
            'one research group, treat the conclusion as the best available account rather than as settled.'
    },
    {
        setup: 'You hold cycle granularity constant and compare test-first against iterative test-last.',
        question: 'What separates them?',
        a: 'Test-first wins',
        b: 'Test-last wins',
        c: 'Nothing measurable',
        e: 'Only on large tasks',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Test-first and iterative test-last produce indistinguishable external quality once cycle ' +
            'granularity is held constant. That is the natural companion to the finding that granularity is what carries ' +
            'the benefit, and it rests on the same evidence base, which is one research group.'
    },
    {
        setup: 'A naming experiment gives each developer all three naming styles rather than one.',
        question: 'What does that design control?',
        a: 'The code language',
        b: 'The defect types',
        c: 'The individual differences',
        e: 'The time of day',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'A within-subjects design has each participant work with every treatment, so differences in ' +
            'individual skill cannot be confounded with the treatment itself. Seventy-two professional C# developers each ' +
            'saw single letters, abbreviations and words, and found defects about a fifth faster with words.'
    },
    {
        setup: 'A model is built specifically to detect readability improvements inside commits.',
        question: 'How well does it do?',
        a: 'Near perfect recall',
        b: 'Below random chance',
        c: 'Around eighty precision',
        e: 'It cannot be measured',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Readability Models'],
        explanation: 'The commit-level model reached an average precision around 79 percent and recall around 67 percent ' +
            'on an unseen test set, outperforming state-of-the-art snippet models by at least 23 percent in precision. ' +
            'The task those older models fail at is not readability itself but incremental improvement.'
    },
    {
        setup: 'You want the catalogue of readability improvements to generalise beyond one team.',
        question: 'How many repositories?',
        a: 'Around ten of them',
        b: 'Around thirty of them',
        c: 'Over one hundred',
        e: 'Just a single one',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Static Analysis'],
        explanation: 'The 370 improvements came from 284 merged pull requests across 109 GitHub repositories, producing 26 ' +
            'distinct improvement types. A leading static analyser detected 26 of the 370. The breadth is what makes the ' +
            'gap between tooling and practice worth taking seriously.'
    },
    {
        setup: 'Interviews about code quality are run with students, teachers and professionals.',
        question: 'How wide was the sample?',
        a: 'One company only',
        b: 'One university only',
        c: 'Two continents',
        e: 'One team only',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Defining Quality'],
        explanation: 'Thirty-four participants from Europe and the United States were asked to bring code examples they ' +
            'considered good and bad. Readability and structure were named most often as defining properties, with ' +
            'comprehensibility as the target, and the properties named most were the ones lacking clear definitions.'
    },
    {
        setup: 'The finding on smell interactions comes from one kind of system.',
        question: 'What kind was it?',
        a: 'Open source only',
        b: 'Student projects',
        c: 'An industrial setting',
        e: 'Synthetic benchmarks',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'The result that interactions between co-located and coupled smells degrade maintainability beyond ' +
            'the individual smells comes from a single study in an industrial setting. One setting is a real limit. It is ' +
            'also the setting the finding most needs to hold in, which is worth weighing both ways.'
    },
    {
        setup: 'You must pick which clone fragments to refactor from a very long list.',
        question: 'Which shape carries most risk?',
        a: 'Short simple blocks',
        b: 'Comment-heavy blocks',
        c: 'Calls and conditionals',
        e: 'Generated blocks',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'Clone fragments containing method calls and if-conditions should be considered for refactoring with ' +
            'high priority, because they have a high possibility of containing replicated bugs. Around 55 percent of the ' +
            'bugs experienced by clones were replicated through cloning, so targeting those shapes targets the mechanism.'
    },
    {
        setup: 'The testability smell result needs to rule out being a small-sample artefact.',
        question: 'How large was the study?',
        a: 'Four repositories only',
        b: 'Forty repositories only',
        c: 'Over a thousand',
        e: 'Two repositories only',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Testability'],
        explanation: 'The study covered 1,115 Java repositories containing approximately 46 million lines of code. At that ' +
            'size, the absence of correlation between testability smells and test smells, suite size or bugs is not a ' +
            'statistical power problem. It contradicts the developers surveyed about the same catalogue.'
    },
    {
        setup: 'A history-based smell detector reports instances your static analysis missed.',
        question: 'Who confirmed they were real?',
        a: 'Only the authors',
        b: 'An automated oracle',
        c: 'Project developers',
        e: 'Nobody confirmed them',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Twelve developers of four open-source projects recognised more than 75 percent of the smell ' +
            'instances identified by the history-based approach as actual design or implementation problems. Getting the ' +
            'people who own the code to agree is a stronger validation than agreement with another detector.'
    },
    {
        setup: 'The finding about refactoring cost and multi-dimensional benefit has one setting.',
        question: 'Where was it measured?',
        a: 'Across open source',
        b: 'Across many firms',
        c: 'At one company',
        e: 'In a laboratory',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring Cost'],
        explanation: 'The study was carried out at Microsoft only. Developers there reported refactoring as carrying ' +
            'substantial cost and risk, and the measured benefit was reduced inter-module dependencies and complexity ' +
            'alongside increased size. A single large company is a real limit on how far the numbers travel.'
    },
    {
        setup: 'A systematic mapping on microservice modernization adds a second method.',
        question: 'What was that method?',
        a: 'A controlled trial',
        b: 'A simulation study',
        c: 'Practitioner evaluation',
        e: 'A tool benchmark',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'The mixed-method investigation combined a systematic mapping of 43 studies with an empirical ' +
            'evaluation by industry practitioners. That is what turns a taxonomy of what researchers proposed into a ' +
            'statement about what practitioners recognise. The initiatives themselves are still evaluated mostly by the ' +
            'groups proposing them.'
    },
    {
        setup: 'The figure for how much self-admitted debt charges interest comes from somewhere specific.',
        question: 'How broad is that base?',
        a: 'A thousand projects',
        b: 'Fifty projects',
        c: 'A single project',
        e: 'Ten companies',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'The 42 to 44 percent figure comes from a case study on one Apache project, with interest measured ' +
            'using lines of code and fan-in as proxies. One project and two proxies. The useful part is the shape of the ' +
            'finding, that a substantial minority of admitted debt charges nothing measurable.'
    },
    {
        setup: 'A mapping study organises technical debt quantification into abstract concepts.',
        question: 'What are those themes?',
        a: 'Tools and languages',
        b: 'Teams and processes',
        c: 'Cost, benefit, priority',
        e: 'Design and code',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'The 39 approaches were classified against abstract concepts grouped under process and time, cost, ' +
            'benefit, probability and priority. Debt item, remediation cost, interest and benefit of remediating were the ' +
            'most discussed, while the benefit of taking debt was poorly examined. The gap is on the benefit side ' +
            'throughout.'
    },
    {
        setup: 'A comprehensive clone study has to define what stability even means.',
        question: 'How many measures did it use?',
        a: 'A single measure',
        b: 'Three measures',
        c: 'Eight measures',
        e: 'Fifty measures',
        mmr: 1000,
        tags: ['Measuring Quality', 'Duplication'],
        explanation: 'The study assessed stability with a list of eight metrics, implementing seven existing ' +
            'methodologies with two detection tools across twelve systems in three languages. Using one framework for all ' +
            'of them is what allowed the earlier contradictions to be attributed to methodology rather than to the ' +
            'systems.'
    },
    {
        setup: 'A cohesion review does more than list the measures it found.',
        question: 'What else did it contribute?',
        a: 'A detection tool',
        b: 'A defect dataset',
        c: 'A shared notation',
        e: 'A ranking of measures',
        mmr: 1000,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'The review provided a standardized terminology and formalism for expressing cohesion measures, so ' +
            'that measures using it are stated consistently and operationally, then classified the existing measures ' +
            'against a unified framework. The reason that was needed is the finding: many measures were not defined in ' +
            'fully operational form.'
    },
    {
        setup: 'A readability model is trained on human judgements and you check how many.',
        question: 'How many people rated?',
        a: 'About ten',
        b: 'About one hundred',
        c: 'Several thousand',
        e: 'Nobody, it was synthetic',
        mmr: 1000,
        tags: ['Measuring Quality', 'Readability Models'],
        explanation: 'The readability models were reassessed on more than 600 code snippets manually evaluated by over ' +
            'five thousand people, and the combined textual and structural model was significantly more accurate than ' +
            'earlier ones. That volume is why readability models rest on firmer ground than understandability models, ' +
            'where 121 metrics captured nothing.'
    },
    {
        setup: 'The review coverage and defect density finding names the projects it used.',
        question: 'What were they?',
        a: 'Three commercial products',
        b: 'Three Microsoft teams',
        c: 'Three open projects',
        e: 'Three student projects',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The association between review coverage, participation and expertise and post-release defect ' +
            'density was measured on Qt, VTK and ITK. It is observational, so it does not establish that raising coverage ' +
            'causes fewer defects, and the design anti-pattern finding rests on the same three projects rather than ' +
            'extending the base.'
    },
    {
        setup: 'Industrial pair programming did not reproduce the experimental benefits.',
        question: 'How strong is that result?',
        a: 'A large controlled trial',
        b: 'A full meta-analysis',
        c: 'A small case study',
        e: 'A national practitioner survey',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The finding comes from a multiple case study with a small sample in a single organisation. It is a ' +
            'caution about transferring meta-analytic effect sizes into a real project rather than a refutation of them. ' +
            'Both results can hold: the effect is real on short tasks and does not reliably survive the journey.'
    },
    {
        setup: 'You check whether the cognitive bias mapping covers recent work.',
        question: 'What period does it span?',
        a: 'The last five years',
        b: 'The last decade',
        c: 'Over twenty-five years',
        e: 'A single year',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Cognitive Bias'],
        explanation: 'The systematic mapping covered articles published between 1990 and 2016, identifying 65 that ' +
            'investigate 37 cognitive biases. Anything published since sits outside it. The mapping already reported a ' +
            'scarcity of mitigation research, so the most useful update would be on the mitigation side.'
    },
    {
        setup: 'A study on nesting reports three outcomes and only two of them moved.',
        question: 'Which one did not?',
        a: 'Reading time',
        b: 'Reader confidence',
        c: 'Bug-finding accuracy',
        e: 'Perceived difficulty',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Nesting'],
        explanation: 'Minimising nesting reduced reading time and raised reader confidence, and the accuracy gain in ' +
            'actually finding bugs was not statistically significant. Reporting all three is what makes the result ' +
            'usable: you can promise a faster and more comfortable read, and you cannot promise more defects found.'
    },
    {
        setup: 'You audit several language style guides for what their comment rules constrain.',
        question: 'What is under-specified?',
        a: 'The comment content',
        b: 'The comment tone',
        c: 'Syntax and structure',
        e: 'The comment placement',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'Analysis of Java and Python guides found the majority address content rather than syntax, ' +
            'formatting or structure. Developers likewise follow the content and writing-style conventions more often ' +
            'than the syntax and structure ones. Both halves of the gap point the same way, which is unusual and ' +
            'convenient.'
    },
    {
        setup: 'A regular function repeats a pattern and its cyclomatic complexity comes out high.',
        question: 'What does the metric overstate?',
        a: 'The file size',
        b: 'The test count',
        c: 'The reading cost',
        e: 'The defect count',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Repetition'],
        explanation: 'Eye tracking showed effort on repeated segments decays exponentially, so a regular function can be ' +
            'just as easy to comprehend as a shorter non-regular one with the same functionality. The conclusion drawn is ' +
            'that syntactic metrics such as lines of code and cyclomatic complexity need to become context-sensitive.'
    },
    {
        setup: 'The casing result splits its participants into two groups.',
        question: 'What splits them?',
        a: 'Their language',
        b: 'Their employer',
        c: 'Their experience',
        e: 'Their age',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Identifier casing style affects accuracy and effort for beginners while having little effect on ' +
            'experienced developers, in a single large controlled experiment. Experience is the moderator throughout the ' +
            'naming literature: the same intervention that helps a learner often does nothing measurable for somebody ' +
            'fluent.'
    },
    {
        setup: 'Two smells sit in one class and a third sits in a class it depends on.',
        question: 'What are those two cases?',
        a: 'Nested and flat',
        b: 'Old and new',
        c: 'Co-located and coupled',
        e: 'Large and small',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'The study distinguishes smells that are co-located, meaning in the same component, from smells that ' +
            'are coupled, meaning in components that depend on each other. Interactions between both kinds degrade ' +
            'maintainability beyond the effect of the individual smells. It is one industrial study, so the direction is ' +
            'firmer than the size.'
    },
    {
        setup: 'The design guideline experiments were run twice with the same design.',
        question: 'What does that buy?',
        a: 'A larger effect',
        b: 'A wider population',
        c: 'Confidence in the result',
        e: 'A faster publication',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Two controlled experiments replicating each other found that applying object-oriented design ' +
            'guidelines improved the maintainability of designs. Replication is what raises this above a single result. ' +
            'The authors still bound it: the finding likely generalises only to programmers with little object-oriented ' +
            'experience.'
    },
    {
        setup: 'Documenting pattern instances improves maintenance, and somebody cites it for using patterns.',
        question: 'Why is that wrong?',
        a: 'The sample was small',
        b: 'It measured speed only',
        c: 'It documented, not used',
        e: 'It used students only',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'The experiments compared code where patterns were documented against code where they were not, ' +
            'holding the design constant. It supports documenting a pattern instance. Whether using patterns improves ' +
            'quality is a separate claim, and a systematic review of 611 candidate papers found firm support for none of ' +
            'the claims made for patterns generally.'
    },
    {
        setup: 'Testability smells show no causal link to bugs across a very large sample.',
        question: 'What else showed nothing?',
        a: 'Only the bug link',
        b: 'Only test coverage',
        c: 'Test smells and size',
        e: 'Only build times',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Testability'],
        explanation: 'The study found testability smells did not correlate with test smells at class granularity, nor ' +
            'with test suite size, alongside finding no causal relationship with bugs. Three separate nulls across 1,115 ' +
            'repositories and 46 million lines. The developers surveyed about the same catalogue expected otherwise.'
    },
    {
        setup: 'The claim that refactoring is not uniformly good needs to hold beyond one project.',
        question: 'What is it built on?',
        a: 'A single experiment',
        b: 'Practitioner surveys',
        c: 'Review and fieldwork',
        e: 'Tool documentation',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'The finding rests on a systematic review plus independent empirical work, which is why it grades ' +
            'strong. Individual refactoring scenarios have opposite effects on different internal and external quality ' +
            'attributes. A review agreeing with primary studies is a firmer footing than either one alone.'
    },
    {
        setup: 'A refactoring programme improves maintainability while its individual changes do not.',
        question: 'What was the unit measured?',
        a: 'One commit',
        b: 'One class',
        c: 'A whole period',
        e: 'One release only',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'The industrial programme measured the aggregate effect over a sustained refactoring period rather ' +
            'than any single change. Single refactorings made little difference and sometimes decreased maintainability. ' +
            'Choosing the aggregate as the unit is the methodological decision that makes the result what it is.'
    },
    {
        setup: 'Refactored classes are compared to unrefactored ones over two separate windows.',
        question: 'Which windows were those?',
        a: 'Before and during',
        b: 'Before and after',
        c: 'During and after',
        e: 'Only afterwards',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Refactored classes were significantly less fault-prone during and after the refactoring period, and ' +
            'less change-prone afterwards, than comparable non-refactored classes. Measuring during as well as after ' +
            'matters, because it addresses the fear that refactoring destabilises code while it is happening.'
    },
    {
        setup: 'A mapping study proposes six macro-activities for legacy modernization.',
        question: 'What are they meant to be?',
        a: 'A certification scheme',
        b: 'A tool specification',
        c: 'A transition process',
        e: 'A cost model',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'The six macro-activities are designed to facilitate the transition from legacy systems to ' +
            'microservice-based ones, drawn from a systematic mapping of 43 studies plus practitioner evaluation. They ' +
            'are a scaffold rather than a validated method, because the initiatives themselves are evaluated mostly by ' +
            'the groups proposing them.'
    },
    {
        setup: 'A study on the business impact of code quality had to assess quality somehow.',
        question: 'How was it assessed?',
        a: 'By expert review',
        b: 'By defect counts',
        c: 'By the authors tool',
        e: 'By developer survey',
        mmr: 1000,
        tags: ['Measuring Quality', 'Cost of Low Quality'],
        explanation: 'Quality across the 39 proprietary codebases was assessed by the authors own tool. That is why the ' +
            'claim grades moderate rather than strong: the direction is consistent with the metric literature and the ' +
            'effect sizes are not independently replicated. Low-quality code still carried more defects and less ' +
            'predictable resolution times.'
    },
    {
        setup: 'A study establishes that perceived quality precedes reported productivity.',
        question: 'What design showed that?',
        a: 'A controlled trial',
        b: 'A cross-sectional survey',
        c: 'A lagged panel',
        e: 'A case study',
        mmr: 1000,
        tags: ['Measuring Quality', 'Perceived Quality'],
        explanation: 'A lagged panel analysis follows the same units across time and tests whether one measure at an ' +
            'earlier point predicts another later, which is what allows a directional claim without an experiment. At ' +
            'Google, perceived quality rose before self-reported productivity and not the reverse. Both sides are ' +
            'self-reported.'
    },
    {
        setup: 'The clone stability study implements each methodology with more than one detector.',
        question: 'What does that separate?',
        a: 'Language from size',
        b: 'Age from churn',
        c: 'Tool from method',
        e: 'Team from project',
        mmr: 1000,
        tags: ['Measuring Quality', 'Duplication'],
        explanation: 'Each of the seven methodologies was implemented with two clone detection tools across twelve ' +
            'systems, so a difference in result could be attributed to the method rather than to the detector. That ' +
            'separation is how the contradictions in the earlier literature were traced to methodology rather than to the ' +
            'systems studied.'
    },
    {
        setup: 'Reviewer expertise predicts post-release defect density alongside coverage.',
        question: 'What kind of claim is that?',
        a: 'A causal claim',
        b: 'An experimental result',
        c: 'An observational association',
        e: 'A simulation output',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The relationship between review coverage, participation and expertise and post-release defect ' +
            'density is observational, drawn from Qt, VTK and ITK. Association is not causation here, so raising reviewer ' +
            'expertise is not shown to lower defects. It does mean the three properties are worth measuring together.'
    },
    {
        setup: 'Review process smells are found not to correlate with something specific.',
        question: 'What was the outcome measured?',
        a: 'Post-release defects',
        b: 'Delivery lead time',
        c: 'Code smell levels',
        e: 'Reviewer satisfaction',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The study measured the level of code smells in the reviewed code, not defects. LGTM reviews, review ' +
            'buddies, sleeping reviews and large changesets showed little to no correlation with it. Whether those ' +
            'process smells track defects is a different question that this work does not answer.'
    },
    {
        setup: 'The benefit of test-driven development is traced to a property of its cycles.',
        question: 'Which two properties?',
        a: 'Short and automated',
        b: 'Automated and repeated',
        c: 'Fine-grained and uniform',
        e: 'Repeated and short',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'A dissection study and an experiment family found the benefits come from fine-grained, uniform ' +
            'development cycles rather than from the test-first ordering itself. Both properties matter: small steps that ' +
            'vary wildly in size are not the same treatment. It is one research group, so treat it as the best available ' +
            'account.'
    },
    {
        setup: 'The nesting result was produced twice by the same research group.',
        question: 'How did the second differ?',
        a: 'A larger sample',
        b: 'A different language',
        c: 'It used eye tracking',
        e: 'It used professionals',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Nesting'],
        explanation: 'The finding that minimising nesting reduces reading time and raises confidence was replicated once, ' +
            'online first and then by eye tracking. Same authors and same materials both times, which is the bound on it. ' +
            'The accuracy gain in actually finding bugs was not statistically significant in either run.'
    },
    {
        setup: 'A comment study reports a range rather than a single effect size.',
        question: 'What does the range say?',
        a: 'The study was noisy',
        b: 'The effect is small',
        c: 'Context decides it',
        e: 'The sample was tiny',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'The effect of comments on comprehension varied from a 30 percent decrease to a 34 percent increase ' +
            'across snippets. A range spanning zero in both directions is a finding about context dependence rather than ' +
            'a failure to measure. It is why a blanket rule about commenting has nothing to stand on.'
    },
    {
        setup: 'Comment conventions are judged inadequate against a specific benchmark.',
        question: 'What was the benchmark?',
        a: 'Other languages guides',
        b: 'Automated tool rules',
        c: 'What developers ask',
        e: 'Academic standards',
        mmr: 1000,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'The guides were assessed against the kinds of information developers actually embed in comments and ' +
            'the concerns they raise on online platforms. Judged that way, existing conventions are not specified clearly ' +
            'enough and do not adequately cover important concerns. The benchmark is practice rather than theory.'
    },
    {
        setup: 'Source code reuse metrics have a long history in one particular application.',
        question: 'What were they used for?',
        a: 'Licensing checks',
        b: 'Build optimisation',
        c: 'Defect prediction',
        e: 'Team allocation',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Reuse metrics such as those for inheritance and delegation have traditionally been employed for ' +
            'prediction purposes, notably defect prediction. What was missing was knowledge of how much developers ' +
            'actually use these mechanisms over time and how they contribute to defect-proneness and maintenance effort.'
    },
    {
        setup: 'A smell is described as highly diffused across a large set of projects.',
        question: 'What does that describe?',
        a: 'Its fault impact',
        b: 'Its detection cost',
        c: 'How widespread it is',
        e: 'Its refactoring cost',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Diffuseness is how widely a smell occurs across a codebase and across projects, measured here over ' +
            '395 releases of 30 projects and 17,350 validated instances. Smells characterised by long or complex code are ' +
            'both the most diffused and the most strongly linked to faults, which is convenient for prioritisation.'
    },
    {
        setup: 'The claim that smells arrive at file creation is measured against something.',
        question: 'What was it measured against?',
        a: 'Developer intent',
        b: 'Design documents',
        c: 'Commit history',
        e: 'Code review notes',
        mmr: 1000,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Introduction at creation is measured against commit history rather than against intent. That ' +
            'distinction matters: the study shows when a smell first appears in the repository, not whether anybody meant ' +
            'to introduce it. It still contradicts the belief that smells accumulate through evolutionary maintenance.'
    },
    {
        setup: 'Hierarchy refactorings are found to induce faults more often than other kinds.',
        question: 'What qualifies the rates?',
        a: 'The team sizes',
        b: 'The languages used',
        c: 'The detector used',
        e: 'The release cadence',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring Safety'],
        explanation: 'The result comes from a single mining study and is detector-dependent, meaning the tool that ' +
            'identified which refactorings occurred shapes the population measured. The ranking, that hierarchy-involving ' +
            'refactorings such as pull up method are the risky end, is firmer than the specific rates attached to it.'
    },
    {
        setup: 'Refactored classes are compared against something to show they are less fault-prone.',
        question: 'Against what?',
        a: 'Their own past',
        b: 'The system average',
        c: 'Comparable classes',
        e: 'A rewritten version',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'The study compared refactored classes against comparable non-refactored classes in the same ' +
            'commercial C# system, during and after the refactoring period. Using a comparison group rather than a ' +
            'before-and-after on the same classes is what makes the result more than a trend. Selection is still not ' +
            'ruled out.'
    },
    {
        setup: 'A mapping study on modernization builds a taxonomy of what it found.',
        question: 'What does the taxonomy classify?',
        a: 'Tools and languages',
        b: 'Costs and benefits',
        c: 'Initiatives and domains',
        e: 'Teams and roles',
        mmr: 1000,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'The taxonomy covers the initiatives identified in the literature and the application domains they ' +
            'were designed for, alongside the evaluation methods used, the quality attributes involved and the main ' +
            'design activities. It describes a research landscape. Whether any initiative works is a separate question it ' +
            'does not answer.'
    },
    {
        setup: 'Dynamic coupling measures are validated against an outcome in a real system.',
        question: 'Which outcome was that?',
        a: 'Defect severity',
        b: 'Build duration',
        c: 'Class change-proneness',
        e: 'Review latency',
        mmr: 1000,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'The proposed dynamic coupling measures were evaluated against the change-proneness of classes, ' +
            'using data from maintenance releases of a large Java system. Some were significant indicators and they ' +
            'complement existing static coupling measures. The authors describe the results as preliminary.'
    },
    {
        setup: 'Quality models are said to need adapting rather than applying as one size.',
        question: 'What drives the adaptation?',
        a: 'The team seniority',
        b: 'The budget available',
        c: 'The application domain',
        e: 'The company size',
        mmr: 1000,
        tags: ['Measuring Quality', 'Quality Models'],
        explanation: 'The emphasis on particular quality characteristics shifts with the domain: mobile against web ' +
            'against standalone applications, regular against machine learning applications, and open against closed ' +
            'source. Practitioners also rely heavily on code snippets from online resources, which is part of why the ' +
            'domain shapes what matters.'
    },
    {
        setup: 'A study of proprietary codebases reports three consequences of low quality.',
        question: 'What was the third?',
        a: 'Higher staff turnover',
        b: 'Larger binaries',
        c: 'Less predictable timing',
        e: 'Slower builds',
        mmr: 1000,
        tags: ['Measuring Quality', 'Cost of Low Quality'],
        explanation: 'Low-quality code carried substantially more defects, took markedly longer to change, and had far ' +
            'less predictable issue-resolution times. The third is the one most often left out of a summary and the one ' +
            'that most damages a forecast. Quality was assessed by the authors own tool across 39 codebases.'
    },
    {
        setup: 'An understandability prediction study needs tasks for its participants to do.',
        question: 'What kind of tasks?',
        a: 'Synthetic puzzles',
        b: 'Multiple choice tests',
        c: 'Real maintenance work',
        e: 'Code reading only',
        mmr: 1000,
        tags: ['Measuring Quality', 'Understandability'],
        explanation: 'The study used students carrying out real maintenance tasks rather than artificial exercises, and ' +
            'structural measures alone still reached an average prediction error around 30 percent. Realistic tasks make ' +
            'the null result harder to dismiss, and the student population remains the limit nobody has checked past.'
    },
    {
        setup: 'Industrial pair programming results are drawn from a specific study design.',
        question: 'Which design was it?',
        a: 'A controlled experiment',
        b: 'A longitudinal survey',
        c: 'A multiple case study',
        e: 'A field experiment',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The finding that pair programming did not consistently deliver the experimental benefits in real ' +
            'projects comes from a multiple case study with a small sample in one organisation. A case study can show ' +
            'that something did not happen somewhere. It cannot show that it does not happen.'
    },
    {
        setup: 'The AI defect density claim rests partly on a small participant study.',
        question: 'What did that study use?',
        a: 'Static analysis tool output',
        b: 'Expert reviewer judgements',
        c: 'Lines added and deleted',
        e: 'Full runtime profiling data',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'AI-Assisted Development'],
        explanation: 'One of the two sources is a 21-participant study using lines added and deleted as a proxy, and the ' +
            'other is a recent paper with no citations. That is the weakest sourcing in this evidence base, and the claim ' +
            'is explicitly bounded not to be graded higher without corroboration.'
    },
    {
        setup: 'A study of understandability improvements in review publishes its dataset.',
        question: 'What is it offered for?',
        a: 'Replication work only',
        b: 'Teaching material only',
        c: 'Training new tools',
        e: 'Benchmarking existing linters',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Because understandability improvements are rarely reverted, under 1 percent of the time, the ' +
            'authors propose them as reliable training data for specialised machine learning tools, and release the ' +
            'dataset for that purpose. The stability of the change is what makes it a usable label.'
    },
    {
        setup: 'A field study sorts developer activity into a small number of categories.',
        question: 'Which four were they?',
        a: 'Coding and meetings',
        b: 'Writing and reading',
        c: 'Navigation and editing',
        e: 'Planning and building',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Comprehension Time'],
        explanation: 'Activity was assigned to navigation, editing, comprehension and other, following an earlier ' +
            'framework. Comprehension took about 58 percent of the time across 78 professionals, and the study counted ' +
            'browser and document editor use rather than IDE activity alone, which is why the figure is higher than ' +
            'earlier estimates.'
    },
    {
        setup: 'Developer beliefs are found to form from experience rather than from findings.',
        question: 'What did the authors urge?',
        a: 'Ignoring practitioners',
        b: 'More belief surveys',
        c: 'Disseminating findings',
        e: 'Stricter code review',
        mmr: 1000,
        tags: ['Working Practices & Their Effect', 'Belief and Evidence'],
        explanation: 'The conclusion drawn is that more effort should go into disseminating empirical findings to ' +
            'developers, as evidence-based medicine does, and that the interplay of belief and evidence needs more study. ' +
            'Programmers hold strong beliefs, form them from personal experience, and those beliefs do not always match ' +
            'their own project data.'
    }
];
exports.default = softwareCraftspersonQuestions;
