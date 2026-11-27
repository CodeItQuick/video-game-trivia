"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const codeReviewerQuestions = [
    {
        setup: 'A teammate says code review is worth the time because it catches bugs before release.',
        question: 'What outcome do developers actually report?',
        a: 'Defect detection',
        b: 'Style consistency',
        c: 'Knowledge transfer',
        e: 'Fewer rollbacks',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Finding defects is the stated motivation and it is not what surveyed developers say they get. ' +
            'Across open source and industry the realised outcomes are dominated by knowledge transfer, team awareness ' +
            'and the generation of alternative solutions. That matters for how you argue for review: defending it purely ' +
            'as a defect filter puts it in competition with tooling that filters defects more cheaply.'
    },
    {
        setup: 'A reviewer asks you to rename d to daysUntilRenewal, and you think it is bikeshedding.',
        question: 'How much faster are full words read?',
        a: 'No difference',
        b: 'About twice',
        c: 'About a fifth',
        e: 'About a third',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Professional developers located defects about a fifth faster with word identifiers than with single ' +
            'letters or abbreviations, and there was no measurable gap between letters and abbreviations. So the ' +
            'interesting boundary is not short against long, it is meaningless against meaningful. Shortening a real word ' +
            'costs you nothing extra; the cost was already paid when the name stopped carrying its concept.'
    },
    {
        setup: 'Three colleagues each describe good code differently, and none of them is obviously wrong.',
        question: 'What did interviews with practitioners find?',
        a: 'One shared standard',
        b: 'Rough consensus',
        c: 'No shared definition',
        e: 'Two rival schools',
        mmr: 250,
        tags: ['Measuring Quality', 'Defining Quality'],
        explanation: 'Interviews with students, educators and professional developers produced no common definition of ' +
            'code quality, within any group or across them. Quality was described through indicators instead, and ' +
            'readability was the one all three named most often. Formal education ranked lowest as a source of quality ' +
            'knowledge in every group, which is worth sitting with before assuming a shared standard exists to appeal to.'
    },
    {
        setup: 'Your reviewer flags a class for code smells, and the author replies that it works fine.',
        question: 'What is measurably different about it?',
        a: 'Slower execution',
        b: 'Larger binaries',
        c: 'More faults',
        e: 'Longer builds',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Classes carrying smells are both more change-prone and more fault-prone than smell-free ones, ' +
            'replicated across two large studies. The author is right that nothing is broken; the claim is about what ' +
            'happens next, not what happens now. Worth knowing the limit too: the effect is not uniform across smell ' +
            'types, and the ones built from long or complex code carry most of it.'
    },
    {
        setup: 'Your team is deciding whether to adopt test-driven development for a new service.',
        question: 'What effect on external quality?',
        a: 'Large positive',
        b: 'Moderate positive',
        c: 'Small positive',
        e: 'Large negative',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'A meta-analysis and two systematic reviews agree on a small positive effect on external quality, ' +
            'with little to no effect on productivity. Both the quality gain and the productivity cost run larger in ' +
            'industry than in academic studies. Small is the honest word: it is not nothing, and it is not the ' +
            'transformation the practice is usually sold as.'
    },
    {
        setup: 'A manager asks what pairing two developers on one task costs and what it buys.',
        question: 'What happens to total effort?',
        a: 'Falls slightly',
        b: 'Holds steady',
        c: 'Rises moderately',
        e: 'Rises sharply',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The meta-analysis reports a medium negative effect on effort, alongside a medium positive effect on ' +
            'duration and a small positive one on quality. So a pair finishes sooner and spends more person-hours doing ' +
            'it. That is a trade to make deliberately, and the moderator matters: the quality benefit concentrates on ' +
            'complex tasks and less experienced developers, so pairing on simple work buys speed at the cost of quality.'
    },
    {
        setup: 'A colleague says smells creep into a file gradually across years of maintenance.',
        question: 'When are most smells introduced?',
        a: 'Gradually over time',
        b: 'During refactoring',
        c: 'At first commit',
        e: 'During review',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Mining the commit history of many projects found most smells present in the file the day it was ' +
            'created, and persisting for a long time afterwards. The gradual-decay story is the intuitive one and it is ' +
            'not what the history shows. It changes where the leverage is: the moment a file is written is worth more ' +
            'scrutiny than the hundredth change to it.'
    },
    {
        setup: 'A reviewer asks you to flatten three levels of nesting in a method that already works.',
        question: 'What does flattening measurably improve?',
        a: 'Bug detection',
        b: 'Execution speed',
        c: 'Reading time',
        e: 'Memory use',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Nesting'],
        explanation: 'Minimising nesting decreased the time developers spent reading code and raised their confidence in ' +
            'their own understanding, in an online study and again under an eye tracker. It did not significantly improve ' +
            'their ability to find bugs, which is the benefit people usually claim for it. Faster to read and no better ' +
            'at catching errors is a real result, not a disappointing one.'
    },
    {
        setup: 'Two components ship in one release and one arrives with far more post-release defects.',
        question: 'Which review property most predicts that?',
        a: 'Review speed',
        b: 'Comment count',
        c: 'Reviewer participation',
        e: 'Tool choice',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Review coverage, reviewer participation and reviewer expertise are each significantly associated ' +
            'with post-release defect density. Participation is the one teams most often let slide, because a review that ' +
            'happened is easy to count and a review someone engaged with is not. This is observational work across large ' +
            'open-source projects, so read it as association rather than as a lever you can pull directly.'
    },
    {
        setup: 'You are choosing a structural measure to watch for classes likely to carry faults.',
        question: 'Which measures predict fault-proneness best?',
        a: 'Cohesion measures',
        b: 'Inheritance depth',
        c: 'Coupling and size',
        e: 'Comment density',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Size'],
        explanation: 'Coupling and size are the strongest structural predictors, confirmed by vote counting across 99 ' +
            'primary studies. Most cohesion and inheritance measures add little once class size is controlled for. ' +
            'Cognitive complexity is the modern candidate and was introduced specifically to beat the traditional ' +
            'measures; tested twice, models using it perform about the same as models without it.'
    },
    {
        setup: 'A teammate strips the indentation out of a file to win a bet about whether it matters.',
        question: 'What happens to reading time?',
        a: 'No change',
        b: 'Slightly slower',
        c: 'Roughly doubles',
        e: 'Slightly faster',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Indentation'],
        explanation: 'Randomized trials on generated code found reading times about double without indentation, and worse ' +
            'again on data structures. The larger the block that indentation lets you skip, the larger the gap. This is one ' +
            'of very few formatting rules with a large replicated effect behind it, which is worth knowing before you argue ' +
            'about the rest of the style guide.'
    },
    {
        setup: 'You are asked whether adding comments to a tricky function will help the next reader.',
        question: 'What did measured comprehension do?',
        a: 'Improved in all',
        b: 'Stayed flat throughout',
        c: 'Varied by snippet',
        e: 'Fell in all',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'An eye-tracking study found the effect of comments ranged from a 30 percent decrease to a 34 percent ' +
            'increase in performance, depending on the snippet. Comments reliably pull the eye, taking up to 23 percent of ' +
            'fixations and making reading more linear. What they do to your actual understanding is the part that is not ' +
            'reliable, and readers rated them positively either way.'
    },
    {
        setup: 'On a small task, a reviewer asks whether to spend the time on better names or on more comments.',
        question: 'Which do developers rate higher?',
        a: 'Comments',
        b: 'Neither',
        c: 'Identifiers',
        e: 'Both equally',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Across 277 mostly professional participants working on small tasks, proper identifiers were rated ' +
            'more helpful than comments, with comments considered necessary in particular situations rather than generally. ' +
            'An ethnographic study found the same split by experience: professionals work from names, and novices lean on ' +
            'comments.'
    },
    {
        setup: 'A method named isValid returns the list of validation errors it found.',
        question: 'What does that mismatch cost?',
        a: 'Nothing measurable',
        b: 'Compile time',
        c: 'Cognitive load',
        e: 'Runtime speed',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'An inconsistency between a name, its documentation and what the code actually does is called a ' +
            'linguistic antipattern. Measured with brain imaging and eye tracking, their presence significantly raises a ' +
            'developer cognitive load. That is physiological measurement rather than opinion, which is what makes it a ' +
            'firmer basis than most naming advice.'
    },
    {
        setup: 'A survey rates code smells from their descriptions, then shows the same developers real code containing them.',
        question: 'How do the two ratings compare?',
        a: 'Both rate high',
        b: 'Both rate low',
        c: 'Theory rates higher',
        e: 'Practice rates higher',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Reading the descriptions, experienced developers called 17 of 23 smells harmful or very harmful. ' +
            'Shown actual infected classes, they judged only a few of them harmful, and fewer still harmful because of the ' +
            'smell. The concern is real in the abstract and mostly evaporates on contact with code, which is worth knowing ' +
            'before you cite a survey about how much developers care.'
    },
    {
        setup: 'You must clean up duplicated code and can start with exact copies or with copies somebody edited slightly.',
        question: 'Which carries more fault risk?',
        a: 'Exact copies',
        b: 'Neither differs',
        c: 'Edited copies',
        e: 'Only large copies',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'Near-miss duplicates, where somebody copied and then changed something, are more fault-prone and more ' +
            'expensive to maintain than exact duplicates. The mechanism is that a change meant to reach every copy quietly ' +
            'does not. An exact copy at least announces itself to a search.'
    },
    {
        setup: 'A colleague argues copy-and-paste is harmless because both copies were correct when written.',
        question: 'What share of clone bugs were copied?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About a half',
        e: 'Almost none',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'About 55 percent of the bugs found in cloned code were replicated through the cloning itself, and up ' +
            'to 10 percent of clones carry a replicated bug. Both copies being correct at birth is exactly the situation ' +
            'described: the bug arrives later, in one copy, and rides along to the others.'
    },
    {
        setup: 'Two reviewers disagree about whether a class is a God Class, and a tool disagrees with both.',
        question: 'How much do evaluators agree?',
        a: 'Almost always agree',
        b: 'Usually they agree',
        c: 'Fairly or poorly',
        e: 'Only the tools',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Measured with a standard inter-rater statistic, agreement on God Class and Feature Envy is fair or ' +
            'poor, between people and between tools alike. Keep that in mind whenever a study reports that smelly classes ' +
            'behave differently: somebody, or some tool, applied the label, and a peer would have labelled it differently.'
    },
    {
        setup: 'A teammate says any refactoring leaves the code cleaner than it found it.',
        question: 'How often did one add a smell?',
        a: 'Almost never',
        b: 'About one in ten',
        c: 'About one in three',
        e: 'About one in two',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Across 16,566 refactorings in 23 projects, 9.7 percent removed a code smell and 33.3 percent ' +
            'introduced one. More than 95 percent of the smells introduced that way were never removed afterwards. ' +
            'Refactoring is a tool rather than a direction, and around 30 percent of Move Method and Pull Up Method ' +
            'refactorings induced a God Class.'
    },
    {
        setup: 'A smell disappears from a file between two releases and nobody recorded a refactoring.',
        question: 'How common is that?',
        a: 'It is rare',
        b: 'About one third',
        c: 'About four fifths',
        e: 'About one half',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Code Smells'],
        explanation: 'Roughly 82 percent of removed code smells are dangling: they vanish with no matching refactoring ' +
            'technique, usually because the surrounding code was rewritten or deleted for unrelated reasons. Extract method ' +
            'is the technique that actually fixes the most smell types, and design smells outlive implementation smells.'
    },
    {
        setup: 'A manager asks whether the modules with the worst static-analysis scores actually cost more to own.',
        question: 'What did measurement find?',
        a: 'No relationship',
        b: 'Cheaper to fix',
        c: 'More bug fixing',
        e: 'Only slower builds',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Modules carrying more technical debt showed both a higher frequency of corrective maintenance and a ' +
            'higher effort per fix. The cornerstone assumption of the debt metaphor holds here: the interest is real and it ' +
            'is paid in bug fixing rather than in some abstract quality score.'
    },
    {
        setup: 'A study plans to count how much refactoring a team does by searching commit messages for the word.',
        question: 'What will that count do?',
        a: 'Overcount badly',
        b: 'Be about right',
        c: 'Undercount badly',
        e: 'Count only tools',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Programmers frequently do not mention refactoring in commit logs, so identifying it from commit ' +
            'messages undercounts it. Data covering 13,000 developers and 240,000 tool-assisted refactorings established ' +
            'this, and it invalidates the method of several earlier studies. What did survive that check is that developers ' +
            'do mix refactoring in with other changes.'
    },
    {
        setup: 'A design review argues about whether to fix coupling first or cohesion first.',
        question: 'What did the experiment find?',
        a: 'Coupling dominates',
        b: 'Cohesion dominates',
        c: 'Only together',
        e: 'Neither matters',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'In a controlled experiment with professional engineers, neither coupling nor cohesion had a main ' +
            'effect on maintenance effort by itself. What was statistically significant was the interaction between them. ' +
            'Treating them as two independent dials to turn is the specific mistake this result rules out.'
    },
    {
        setup: 'Your team wants a linter rule for comment quality and asks what it should measure.',
        question: 'What does the research measure?',
        a: 'Comment length',
        b: 'Reading grade',
        c: 'Code agreement',
        e: 'Comment count',
        mmr: 250,
        tags: ['Measuring Quality', 'Comments'],
        explanation: 'A decade of comment-quality research settles on very few of the twenty-one quality attributes people ' +
            'have proposed, and the one it keeps returning to is whether a comment still agrees with the code beside it. ' +
            'Most assessment is manual or heuristic and nearly all of it is on Java, so there is no agreed definition to ' +
            'encode in a rule.'
    },
    {
        setup: 'You ask fifty practitioners how they decide whether a snippet of code is any good.',
        question: 'What do they name most?',
        a: 'Test coverage',
        b: 'Design patterns',
        c: 'Its readability',
        e: 'Line count',
        mmr: 250,
        tags: ['Measuring Quality', 'Defining Quality'],
        explanation: 'Practitioners judged snippet quality mainly on functionality, readability, efficiency, security and ' +
            'reliability, and that list differs from the dimensions researchers use. The paper concludes that a quality ' +
            'model has to be adapted to its domain rather than applied as one size everywhere.'
    },
    {
        setup: 'A developer estimates they spend about half their day writing and running tests.',
        question: 'What did measurement show?',
        a: 'About half',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Almost none',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Testing'],
        explanation: 'Monitoring 2,443 engineers over two and a half years found they spend about a quarter of their time ' +
            'on testing while believing it is half. Half the developers did not test in the IDE at all, most sessions ended ' +
            'with no test run, and test-driven development was not widely practised. The study only sees the IDE, so ' +
            'testing elsewhere is invisible to it.'
    },
    {
        setup: 'Two developers hold opposite strong opinions about what causes defects on your project.',
        question: 'Where do such beliefs come from?',
        a: 'Research findings',
        b: 'Team standards',
        c: 'Personal experience',
        e: 'Tool defaults',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Belief and Evidence'],
        explanation: 'Developers hold strong prior beliefs about what affects quality, and those beliefs form primarily ' +
            'from personal experience rather than from empirical findings. They vary by project and do not necessarily ' +
            'match the evidence in the very project the developer is working on. That gap is the reason this quiz exists.'
    },
    {
        setup: 'You are told that code review is mostly about catching defects before release.',
        question: 'What are most comments about?',
        a: 'Defects',
        b: 'Style rules',
        c: 'Understandability',
        e: 'Performance',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Over 42 percent of review comments in a large study of Java projects concerned code ' +
            'understandability, and 83.9 percent of those suggestions were accepted with fewer than 1 percent later ' +
            'reverted. Four well-known linters flagged under 30 percent of the issues raised, so this is work that review ' +
            'does and tooling does not.'
    },
    {
        setup: 'A style guide bans single letters but allows abbreviations such as idx and cnt.',
        question: 'What gap does that close?',
        a: 'Most of the gap',
        b: 'About half of it',
        c: 'None of the gap',
        e: 'All of the gap',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Professional developers located defects about a fifth faster with full words than with single ' +
            'letters or abbreviations, and there was no measurable difference between letters and abbreviations. The ' +
            'boundary is meaningless against meaningful, not short against long. A rule that stops at banning single ' +
            'letters buys nothing.'
    },
    {
        setup: 'Flattening a deeply nested function makes it quicker to read.',
        question: 'Did bug finding improve?',
        a: 'Yes, significantly',
        b: 'Yes, but slightly',
        c: 'Not significantly',
        e: 'No, it worsened',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Nesting'],
        explanation: 'Minimising nesting reduced the time spent reading code and raised readers confidence in their own ' +
            'understanding. The accuracy gain in actually finding bugs was not statistically significant. Faster and more ' +
            'confident is worth having, and it is not the same as more correct.'
    },
    {
        setup: 'Two studies compare camel case against snake case and reach different answers.',
        question: 'What should you conclude?',
        a: 'Camel case always wins',
        b: 'Snake case always wins',
        c: 'Pick one and keep it',
        e: 'Neither one is readable',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'A systematic review of formatting research found one study favouring camel case and another ' +
            'favouring snake case, among many null and contradictory results across 13 formatting elements. There is no ' +
            'winner to cite. Consistency is a benefit the evidence does support, and the specific casing is not.'
    },
    {
        setup: 'A class carrying several smells has shipped without a defect for a year.',
        question: 'What else is measurably different?',
        a: 'It runs slower',
        b: 'It compiles slower',
        c: 'It changes more',
        e: 'It tests slower',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Classes carrying smells are both more change-prone and more fault-prone than smell-free ones, ' +
            'replicated across two large studies. A year without a defect leaves the change-proneness untouched, and that ' +
            'is the half of the cost paid every time somebody has to work in there.'
    },
    {
        setup: 'You are estimating how much of a large clone population is actually dangerous.',
        question: 'How many carry a copied bug?',
        a: 'Up to a third',
        b: 'Up to a half',
        c: 'Up to a tenth',
        e: 'Nearly all of them',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'Across six systems in C and Java over thousands of revisions, up to 10 percent of code clones ' +
            'contained a replicated bug. Where a clone class did have bugs, the replication within it was usually total. ' +
            'Clone fragments containing method calls and conditionals were the ones worth refactoring first.'
    },
    {
        setup: 'Your team adopts a set of object-oriented design guidelines for a new service.',
        question: 'Who benefits most from them?',
        a: 'Everyone equally',
        b: 'Experienced developers',
        c: 'Inexperienced developers',
        e: 'Nobody measurably',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Two replicating controlled experiments found that applying object-oriented design guidelines ' +
            'improved the maintainability of designs. The authors state the result likely generalises only to programmers ' +
            'with little object-oriented experience. Guidelines are scaffolding, and the evidence for them is strongest ' +
            'where the scaffolding is needed.'
    },
    {
        setup: 'A refactoring improves one quality attribute and you are asked about the others.',
        question: 'What happens to them?',
        a: 'They also improve',
        b: 'They stay unchanged',
        c: 'Some get worse',
        e: 'They cannot be measured',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'A systematic review plus independent empirical work found refactoring does not uniformly improve ' +
            'quality: individual refactoring scenarios have opposite effects on different internal and external quality ' +
            'attributes. There is no single quality dial. Naming which attribute you are buying, and which you are ' +
            'spending, is the whole skill.'
    },
    {
        setup: 'One small refactoring lands and the maintainability index does not move.',
        question: 'What does that suggest?',
        a: 'The tool is broken',
        b: 'It was pointless',
        c: 'Aggregate is measured',
        e: 'It must be reverted',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'A sustained refactoring programme significantly improved maintainability even though single ' +
            'refactorings made little difference and sometimes decreased it. What was measured was the aggregate over a ' +
            'period rather than any individual change. Judging one refactoring by the index is measuring at the wrong ' +
            'scale.'
    },
    {
        setup: 'A class was refactored last quarter and you are forecasting what it will cost from here.',
        question: 'What happens afterwards?',
        a: 'It changes more',
        b: 'Nothing changes',
        c: 'It changes less',
        e: 'It fails more',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Refactored classes were significantly less fault-prone during and after the refactoring period, and ' +
            'less change-prone afterwards, than comparable classes that were not refactored. The study covers one ' +
            'commercial system and cannot rule out selection: developers choose what to refactor, and may be choosing code ' +
            'that was going to settle down anyway.'
    },
    {
        setup: 'You want a standard process for migrating a legacy system to a new architecture.',
        question: 'What does the literature offer?',
        a: 'A certified method',
        b: 'A single framework',
        c: 'Six broad activities',
        e: 'Nothing at all',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'A systematic mapping of 43 studies distilled the field into six macro-activities rather than a ' +
            'validated method, and found the initiatives evaluated mostly by the groups proposing them. You get a shape to ' +
            'organise around and not a process to follow.'
    },
    {
        setup: 'Two modules carry the same amount of technical debt by static analysis.',
        question: 'What does debt amount predict?',
        a: 'Only fix effort',
        b: 'Only fix frequency',
        c: 'Both of those',
        e: 'Neither of those',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'In ten open-source PHP projects the amount of accumulated debt was positively related both to how ' +
            'often a module needed corrective maintenance and to how much effort each fix took. The paper calls these ' +
            'interest probability and interest amount. Debt amount also discriminated the modules in need of heavy ' +
            'corrective maintenance.'
    },
    {
        setup: 'A manager asks what low code quality does to delivery forecasts.',
        question: 'What becomes less predictable?',
        a: 'Build duration',
        b: 'Review latency',
        c: 'Resolution time',
        e: 'Deployment size',
        mmr: 250,
        tags: ['Measuring Quality', 'Cost of Low Quality'],
        explanation: 'Across 39 proprietary codebases, low-quality code carried substantially more defects, took markedly ' +
            'longer to change, and had far less predictable issue-resolution times. The unpredictability is what hurts a ' +
            'forecast, and it is separate from the average being worse. Quality was assessed by the authors own tool, so ' +
            'treat the effect sizes as unreplicated.'
    },
    {
        setup: 'You are trimming a metrics dashboard down to what actually predicts faults.',
        question: 'What can you drop first?',
        a: 'Class size',
        b: 'Import coupling',
        c: 'Cohesion measures',
        e: 'Method count',
        mmr: 250,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'Vote-counting across 99 primary studies found coupling and size metrics the strongest structural ' +
            'predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size ' +
            'is controlled for. Inheritance may be context-dependent rather than useless, so drop cohesion before you drop ' +
            'that.'
    },
    {
        setup: 'You want to apply comment-quality research to a Python codebase.',
        question: 'What limits that transfer?',
        a: 'Comment syntax',
        b: 'Tooling licences',
        c: 'Language coverage',
        e: 'Team size',
        mmr: 250,
        tags: ['Measuring Quality', 'Comments'],
        explanation: 'A systematic literature review of a decade of comment quality assessment found most studies and ' +
            'techniques focus on comments in Java code, so they may not generalise elsewhere. The same review found the ' +
            'field concentrated on four of twenty-one identified quality attributes, predominantly whether the comment ' +
            'still agrees with the code.'
    },
    {
        setup: 'You adopt an industry-standard quality model for a machine learning service.',
        question: 'What does the study advise?',
        a: 'Adopt it unchanged',
        b: 'Adopt two models',
        c: 'Adapt to the domain',
        e: 'Abandon quality models entirely',
        mmr: 250,
        tags: ['Measuring Quality', 'Quality Models'],
        explanation: 'Interviews with 50 practitioners plus two systematic reviews found the quality characteristics that ' +
            'matter shift by context: mobile against web against standalone, and regular against machine learning ' +
            'applications. The conclusion is that quality models must be adapted for the domain under consideration ' +
            'rather than treated as one size fits all.'
    },
    {
        setup: 'A meta-analysis of test-driven development pools academic and industrial studies.',
        question: 'Where is the effect larger?',
        a: 'In academia',
        b: 'They match closely',
        c: 'In industry',
        e: 'Neither shows it',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Test-driven development has a small positive effect on external quality and little to no effect on ' +
            'productivity, and both the quality gain and the productivity cost are larger in industrial settings than in ' +
            'academic ones. The effect is small rather than absent, and it is not the same size everywhere it has been ' +
            'measured.'
    },
    {
        setup: 'A sponsor wants one number for what pair programming does to defect rates.',
        question: 'How large is the quality gain?',
        a: 'Large and reliable',
        b: 'Medium and reliable',
        c: 'Small overall',
        e: 'Zero on average',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'Meta-analysis found pair programming has a small positive overall effect on quality, a medium ' +
            'positive effect on duration and a medium negative effect on effort. The evidence base is mostly short ' +
            'experimental tasks. A small effect is a real effect, and it is not the number a sponsor is usually hoping ' +
            'to hear.'
    },
    {
        setup: 'A developer moves teams and keeps a firm belief about what causes defects.',
        question: 'How well does it travel?',
        a: 'It transfers well',
        b: 'It never transfers',
        c: 'Beliefs vary by project',
        e: 'Only senior developers transfer',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Belief and Evidence'],
        explanation: 'Beliefs about what affects quality can vary with each project and do not necessarily correspond ' +
            'with the actual evidence in that project. Developers form them primarily from personal experience rather ' +
            'than from research findings. Carrying a belief between teams is carrying a sample of one, taken somewhere ' +
            'else.'
    },
    {
        setup: 'Before 2023, somebody asks for the experimental evidence that indentation helps.',
        question: 'What was there to cite?',
        a: 'Dozens of trials',
        b: 'A large meta-analysis',
        c: 'Almost nothing at all',
        e: 'A single null result',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Indentation'],
        explanation: 'Up to 2022 the authors of the later trials were aware of only one experiment showing an effect of ' +
            'indentation and reporting an effect size, and even there the effect was weak. The strong result arrived in ' +
            '2023 and was then replicated on generated code and on JSON. A practice can be universal and unevidenced for ' +
            'decades.'
    },
    {
        setup: 'You want to know how much of code formatting has actually been studied.',
        question: 'How many elements?',
        a: 'Around three',
        b: 'Around fifty',
        c: 'Around thirteen',
        e: 'Over one hundred',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'A systematic review identified 13 formatting elements and 33 levels of those elements across 15 ' +
            'human-centric studies, covering formatting styles, spacing, block delimiters, long or complex lines, and ' +
            'word boundary styles. That is the whole evidence base for a subject every team argues about.'
    },
    {
        setup: 'You want a number for what full-word names buy in defect finding.',
        question: 'How much faster is it?',
        a: 'About half again',
        b: 'About twice',
        c: 'About a fifth',
        e: 'About tenfold',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Professional C# developers located defects about 19 percent faster with word identifiers than with ' +
            'meaningless single letters or abbreviations, and there was no measurable difference between letters and ' +
            'abbreviations. It is a real effect and a modest one, which is worth saying out loud in a naming argument.'
    },
    {
        setup: 'You watch how readers approach a function that carries a leading comment.',
        question: 'What do they read first?',
        a: 'The comment',
        b: 'The signature',
        c: 'The code',
        e: 'The call sites',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'Participants predominantly adhered to a code-first strategy, reading the code and consulting the ' +
            'comments rather than the reverse, even though comments took up to 23 percent of their fixations and made ' +
            'reading more linear. Writing a comment as though it will be read first is writing for a reader who does not ' +
            'exist.'
    },
    {
        setup: 'You want to know which smell types you will meet most often in a codebase.',
        question: 'Which are most widespread?',
        a: 'Inheritance related smells',
        b: 'Naming related smells',
        c: 'Long complex code',
        e: 'Data related smells',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Across 395 releases of 30 projects and 17,350 manually validated instances, smells characterised by ' +
            'long or complex code were both the most diffused and the most strongly linked to faults. Other smell types ' +
            'showed weak or opposite effects on different quality attributes, so the common ones are also the ones worth ' +
            'acting on.'
    },
    {
        setup: 'The common view is that smells creep into a file as it is maintained over the years.',
        question: 'What did mining find?',
        a: 'It creeps in slowly',
        b: 'It arrives at review',
        c: 'It arrives at birth',
        e: 'It arrives at release',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'A large mining study found most code smells are introduced when the affected file is first ' +
            'committed, which directly contradicts the common belief that they accumulate through evolutionary ' +
            'maintenance. Smell prevention belongs at the moment a file is written rather than in a periodic cleanup.'
    },
    {
        setup: 'Somebody edits one of four near-identical blocks and forgets about the others.',
        question: 'What kind of clone is that?',
        a: 'A Type 1 clone',
        b: 'Not a clone at all',
        c: 'A near-miss clone',
        e: 'A generated clone',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'A copy that has been edited is a Type 2 or Type 3 clone, and those are more fault-prone and more ' +
            'expensive to maintain than exact Type 1 copies. The edit is what created the divergence, and it is also what ' +
            'makes the group harder to find with a search for identical text.'
    },
    {
        setup: 'Experienced developers rate 23 code smells from their descriptions alone.',
        question: 'How many alarmed them?',
        a: 'About five',
        b: 'About ten',
        c: 'About seventeen',
        e: 'All twenty-three',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Developers considered 17 of the 23 smells harmful or very harmful when reading their descriptions. ' +
            'Shown real code containing the same smells, only a few of the infected classes were judged harmful, and ' +
            'fewer still harmful because of the smell. Concern in the abstract is not concern in the code.'
    },
    {
        setup: 'A refactoring scenario improves an internal metric and you check the external effect.',
        question: 'What can happen there?',
        a: 'It always improves',
        b: 'It stays neutral',
        c: 'It can worsen',
        e: 'It cannot be seen',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Individual refactoring scenarios have opposite effects on different internal and external quality ' +
            'attributes, according to a systematic review plus independent empirical work. An internal metric moving the ' +
            'right way is not evidence that anything a user or a maintainer experiences moved with it.'
    },
    {
        setup: 'You are writing the business case for modernising a legacy system.',
        question: 'What drives most programmes?',
        a: 'Security and compliance',
        b: 'Vendor support deadlines',
        c: 'Cost and scalability',
        e: 'Developer preference alone',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'A rapid review of 126 studies found the most common driving forces are reducing operational costs, ' +
            'improving performance and scalability, and reducing complexity, out of fourteen identified in total. Those ' +
            'are the reasons that appear in the literature, and they are a reasonable place to start a business case.'
    },
    {
        setup: 'A refactoring introduces a new smell and nobody notices at the time.',
        question: 'What usually happens next?',
        a: 'It is fixed quickly',
        b: 'It is fixed eventually',
        c: 'It stays forever',
        e: 'It is reverted',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring Safety'],
        explanation: 'More than 95 percent of the smells introduced by refactoring were never removed in successive ' +
            'commits, so refactoring tends to introduce long-living smells rather than eliminate existing ones. A smell ' +
            'created by a cleanup is as permanent as any other, and it arrives with a commit message saying the code got ' +
            'better.'
    },
    {
        setup: 'You need to find which modules will need the most bug fixing next quarter.',
        question: 'What discriminates them?',
        a: 'Their age',
        b: 'Their author count',
        c: 'Their debt amount',
        e: 'Their test count',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'In ten open-source PHP projects the amount of accumulated technical debt discriminated the modules ' +
            'in need of heavy corrective maintenance, and it related positively both to how often fixes were needed and ' +
            'to how much effort each took. Debt measured by static analysis has real forecasting value here.'
    },
    {
        setup: 'You track smell count over time within a single service.',
        question: 'Is that use valid?',
        a: 'Never valid',
        b: 'Valid across systems',
        c: 'Valid within one',
        e: 'Valid only for Java',
        mmr: 250,
        tags: ['Measuring Quality', 'Code Smells'],
        explanation: 'Smell counts are confounded by system size, which makes them unsuitable for comparing ' +
            'maintainability across systems of differing size. Within one system, where size changes slowly and the ' +
            'detector is fixed, a trend still carries information. The failure is in the comparison rather than in the ' +
            'count.'
    },
    {
        setup: 'Somebody dismisses a metric finding on the grounds that it rests on one study.',
        question: 'What is behind this one?',
        a: 'A single case study',
        b: 'Two experiments',
        c: 'Ninety-nine studies',
        e: 'Expert consensus',
        mmr: 250,
        tags: ['Measuring Quality', 'Metrics'],
        explanation: 'The finding that complexity, cohesion, size and coupling measures link better to reliability and ' +
            'maintainability than inheritance measures do was confirmed by vote-counting across 99 primary studies. ' +
            'Inheritance measures may be context-dependent rather than useless, which is a different claim from being ' +
            'disproven.'
    },
    {
        setup: 'A study predicts understandability from structure and reports about thirty percent error.',
        question: 'Who performed the tasks?',
        a: 'Automated analysis agents',
        b: 'Senior professional developers',
        c: 'Students on real code',
        e: 'Nobody, it was modelled',
        mmr: 250,
        tags: ['Measuring Quality', 'Understandability'],
        explanation: 'The study used students carrying out real maintenance tasks, and structural measures alone reached ' +
            'an average prediction error around 30 percent. The population is a limit worth naming: a measure that ' +
            'struggles to predict for students may do better or worse for professionals, and nobody has checked.'
    },
    {
        setup: 'You instrument what professional developers actually do across all their applications.',
        question: 'What takes most of the time?',
        a: 'Writing new code',
        b: 'Running the tests',
        c: 'Understanding code',
        e: 'Attending meetings',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Comprehension Time'],
        explanation: 'A field study of 78 professionals across seven projects and 3,148 working hours found about 58 ' +
            'percent of time spent on program comprehension activities, including reading documentation in a browser ' +
            'rather than only working in the IDE. Senior developers spent a significantly smaller share of their time on ' +
            'it than juniors did.'
    },
    {
        setup: 'Somebody says the code review outcome finding is just a Microsoft result.',
        question: 'Where else was it found?',
        a: 'Only in academia',
        b: 'Only in one company',
        c: 'In open source',
        e: 'Nowhere else yet',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'The finding that review outcomes are dominated by knowledge transfer, team awareness and the ' +
            'generation of alternative solutions is replicated across Microsoft and open source, by survey and by ' +
            'observation. Two settings and two methods is a stronger base than most results in this area have.'
    },
    {
        setup: 'You want to apply the pair programming meta-analysis to a six-month project.',
        question: 'What bounds that transfer?',
        a: 'The team sizes',
        b: 'The languages used',
        c: 'The task lengths',
        e: 'The tooling used',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Pair Programming'],
        explanation: 'The meta-analysis rests mostly on short experimental tasks, so applying its effect sizes to a long ' +
            'project extrapolates well past what was measured. The separate industrial case study found pair programming ' +
            'did not consistently deliver those benefits in real projects, which is the shape you would expect if the ' +
            'transfer is imperfect.'
    },
    {
        setup: 'A file collects a lot of static-analysis warnings and its names are also poor.',
        question: 'Are those two related?',
        a: 'No relationship',
        b: 'Only in tests',
        c: 'They go together',
        e: 'They are opposites',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Identifier naming flaws are statistically associated with static-analysis-detected quality issues, ' +
            'at both class and method level. It is an association and both sides are tool-measured, so neither causes the ' +
            'other on this evidence. It does mean a file with bad names is worth a closer look.'
    },
    {
        setup: 'Your editor offers a plainer code display than the one your colleague uses.',
        question: 'What did richer displays do?',
        a: 'Slowed people down',
        b: 'Changed nothing',
        c: 'Sped people up',
        e: 'Caused eye strain',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Formatting'],
        explanation: 'A controlled comparison found richer code presentations reduced the time needed to answer questions ' +
            'about code features. Developers expect richer displays to overload them visually, and that expectation was ' +
            'measured and not borne out. Syntax highlighting is the main visual lens most people use and it had not been ' +
            'compared systematically against alternatives.'
    },
    {
        setup: 'A function called saveUser sends an email and does not save anything.',
        question: 'What is that called?',
        a: 'A code smell',
        b: 'A design pattern',
        c: 'A linguistic antipattern',
        e: 'A refactoring',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'A linguistic antipattern is an inconsistency between a name, its documentation and what the code ' +
            'actually does. Measured with brain imaging and eye tracking, their presence significantly raises a developer ' +
            'cognitive load, so the cost is real rather than aesthetic.'
    },
    {
        setup: 'You show a maintainer that one of their method names contradicts its behaviour.',
        question: 'How do they usually respond?',
        a: 'They deny it',
        b: 'They always fix it',
        c: 'They agree, rarely fix',
        e: 'They rename everything',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Most developers shown linguistic antipatterns call them poor practice, at 69 percent of those ' +
            'unfamiliar with the code and 51 percent of those maintaining it, and code actually changed in about 10 ' +
            'percent of the cases they were told about. Agreement is easy and acting on it is not.'
    },
    {
        setup: 'Two copies of a function have sat unchanged in your codebase for two years.',
        question: 'What have they cost so far?',
        a: 'Extra defects',
        b: 'Slower builds',
        c: 'Very little',
        e: 'More review time',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Duplication'],
        explanation: 'The cost of duplication is carried by inconsistent change rather than by duplication itself. Copies ' +
            'nobody edits are copies nobody has diverged. The moment somebody changes one and not the others, the group ' +
            'starts producing the faults the large case study attributed to inconsistent change.'
    },
    {
        setup: 'A God Class also contains a Long Method, and you plan to fix both.',
        question: 'How hard is that pair?',
        a: 'The easiest pair',
        b: 'An average pair',
        c: 'The hardest pair',
        e: 'It cannot be done',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Developers rated God Class together with Long Method as one of the two hardest co-occurrences to ' +
            'refactor. Removing co-occurring smells reduced complexity significantly across the systems studied and made ' +
            'cohesion and coupling worse, so the difficulty is matched by a genuine trade-off in what you get for it.'
    },
    {
        setup: 'You read a class that is mostly fields and getters with almost no behaviour.',
        question: 'What does that cost readers?',
        a: 'More than average',
        b: 'About average',
        c: 'Less than average',
        e: 'It cannot be read',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Eye tracking found the data class smell actually lowers cognitive effort, while long methods and ' +
            'feature envy raise it considerably. Not every smell in a catalogue costs a reader something. That is part of ' +
            'why developers refactor long methods far more often than they refactor data classes.'
    },
    {
        setup: 'Two classes are the same size and one of them uses virtual functions heavily.',
        question: 'Which is more fault-prone?',
        a: 'The simpler one',
        b: 'They are equal',
        c: 'The polymorphic one',
        e: 'It depends on tests',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Design Principles'],
        explanation: 'Polymorphism creates hidden class dependencies, and measures of it predicted class fault-proneness ' +
            'while capturing a different dimension from size. The measures were defined for C++, so treat the size of the ' +
            'effect as language-bound. The direction is that dispatch you cannot see statically carries a cost.'
    },
    {
        setup: 'A modernization programme has excellent engineers and no executive sponsor.',
        question: 'What does that predict?',
        a: 'A faster delivery',
        b: 'No real difference',
        c: 'A likely stall',
        e: 'Lower defect counts',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Legacy Code'],
        explanation: 'A qualitative study of public sector modernization found outcomes turn on human, process and ' +
            'organisational factors alongside technical ones, and that a purely technical programme is the common failure ' +
            'shape. It is nineteen informants in one sector, so read it as a caution rather than a law.'
    },
    {
        setup: 'You search your commit log for the word refactor to see how much the team does.',
        question: 'What will you find?',
        a: 'Roughly all of it',
        b: 'More than happened',
        c: 'A small fraction',
        e: 'Only tool-assisted ones',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Programmers frequently do not indicate refactoring activity in commit logs, so counting it that way ' +
            'undercounts it badly. Data covering 13,000 developers and 240,000 tool-assisted refactorings established ' +
            'this. What did survive the check is that developers do intersperse refactoring with other changes.'
    },
    {
        setup: 'Your lead worries that tracking technical debt will become a permanent overhead.',
        question: 'What does the cost do?',
        a: 'Grows each month',
        b: 'Stays high throughout',
        c: 'Drops after setup',
        e: 'Doubles each quarter',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Tracking debt in a live project showed a significant start-up cost and then an ongoing cost that ' +
            'declined quickly to a very reasonable level. The obstacle found later was integrating the practice into the ' +
            'existing process rather than the effort of doing it. The overhead worry is real for the first month.'
    },
    {
        setup: 'You borrow a fault-prediction model from a paper and run it on your own code.',
        question: 'What should you expect?',
        a: 'It transfers cleanly',
        b: 'It fails completely',
        c: 'It needs recalibrating',
        e: 'It needs more metrics',
        mmr: 250,
        tags: ['Measuring Quality', 'Quality Models'],
        explanation: 'Replicated case studies found the relationship between design measures and fault-proneness holds in ' +
            'broad shape across systems while the specific model does not transfer. There is no universal quality model, ' +
            'and models must be developed locally wherever they are needed. Borrowing the idea works better than ' +
            'borrowing the coefficients.'
    },
    {
        setup: 'You ask what makes a comment high quality according to the research.',
        question: 'How settled is that?',
        a: 'Fully settled already',
        b: 'Settled for Java',
        c: 'Not settled yet',
        e: 'Settled since 2010',
        mmr: 250,
        tags: ['Measuring Quality', 'Comments'],
        explanation: 'There is no unique definition of quality when it comes to code comments. A decade of research ' +
            'concentrates on four of twenty-one identified quality attributes, mostly whether the comment still agrees ' +
            'with its code, and most assessment is manual or heuristic. There is no standard to encode in a rule yet.'
    },
    {
        setup: 'You reduce coupling in a module and leave its cohesion exactly as it was.',
        question: 'What did the experiment predict?',
        a: 'A clear improvement',
        b: 'A clear worsening',
        c: 'Little on its own',
        e: 'A doubled effort',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'A controlled experiment with professionals found no main effect on maintenance effort for coupling ' +
            'alone or cohesion alone, and a significant interaction between them. The implication drawn is that both must ' +
            'be considered jointly. Turning one dial and leaving the other is the case the experiment says does least.'
    },
    {
        setup: 'Your coupling report is generated by reading the source without running it.',
        question: 'What can it not see?',
        a: 'The import statements',
        b: 'The class inheritance',
        c: 'Which method runs',
        e: 'The file sizes',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'When a method is overridden in subclasses it can be difficult or impossible to determine statically ' +
            'which one a call will actually reach. Polymorphism, dynamic binding and unused code all make static coupling ' +
            'measures imprecise. Coupling measured from a running system complements what static analysis gives you.'
    },
    {
        setup: 'A reviewer suggests a change purely to make the code easier to follow.',
        question: 'How often is that accepted?',
        a: 'About half the time',
        b: 'About a third',
        c: 'Over four fifths',
        e: 'Almost never',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Understandability suggestions in code review were accepted and integrated 83.9 percent of the time ' +
            'across 2,401 comments in Java open-source projects, and fewer than 1 percent were later reverted. Reviewers ' +
            'asking for clarity are not being ignored, and their suggestions tend to stick once made.'
    },
    {
        setup: 'A junior and a senior developer are both instrumented for a full week.',
        question: 'Who spends more time reading?',
        a: 'They match closely',
        b: 'The senior does',
        c: 'The junior does',
        e: 'Neither reads much',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Comprehension Time'],
        explanation: 'In a field study of 78 professionals, senior developers spent a significantly smaller share of ' +
            'their time on program comprehension than juniors did, against an average of about 58 percent across ' +
            'everyone. Comprehension is the largest single activity for both, and experience buys a real reduction in it.'
    },
    {
        setup: 'You let a model refactor a class and the smell count goes down.',
        question: 'What else should you check?',
        a: 'The commit message',
        b: 'The file size',
        c: 'New smells added',
        e: 'The build time',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'AI-Assisted Development'],
        explanation: 'Across 535 refactorings by 48 developers using three models, the work improved some internal ' +
            'quality attributes while degrading others and inserted 65 new smell instances. A net reduction in one count ' +
            'can hide additions elsewhere, and developers still outperform models on context-sensitive refactorings.'
    },
    {
        setup: 'You want a cheap signal for which files deserve a careful review.',
        question: 'What is one such signal?',
        a: 'File creation date',
        b: 'Number of authors',
        c: 'Poor identifier names',
        e: 'Total line count',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Identifier naming flaws are statistically associated with static-analysis quality issues at both ' +
            'class and method level, and the authors evaluated which particular flaws work as a lightweight diagnostic ' +
            'for problematic source. Both sides are tool-measured and the link is association, so treat it as a place to ' +
            'look rather than a verdict.'
    },
    {
        setup: 'A calculation depends on a regulation that the code itself cannot express.',
        question: 'What should carry that?',
        a: 'A longer name',
        b: 'A unit test',
        c: 'A comment',
        e: 'A type alias',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Comments'],
        explanation: 'Developers rate identifiers as more helpful than comments for small tasks and still emphasise that ' +
            'comments are necessary in certain situations. Context that lives outside the code, such as why a rule ' +
            'exists, is exactly that situation. The default is the name, and the exception is real.'
    },
    {
        setup: 'You send the team a list of every misleading method name you found.',
        question: 'How much actually changes?',
        a: 'Most get fixed',
        b: 'All get fixed',
        c: 'Few get fixed',
        e: 'They get worse',
        mmr: 250,
        tags: ['Readability & Comprehension', 'Naming'],
        explanation: 'Open-source developers made code changes in about 10 percent of the cases they were told about, ' +
            'even though most called the practice poor when shown it. Awareness is cheap and change is not. A list ' +
            'without owners and time attached is mostly a list.'
    },
    {
        setup: 'You are estimating the cost of a feature that touches several smelly classes.',
        question: 'What should you assume?',
        a: 'The usual cost',
        b: 'A lower cost',
        c: 'More change ahead',
        e: 'No change at all',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Classes containing code smells are both more change-prone and more fault-prone than smell-free ' +
            'classes, replicated across two large studies. Touching them is more likely to be the first of several ' +
            'visits. Smell detection is tool-dependent, so treat the label as a prompt rather than a measurement.'
    },
    {
        setup: 'You clear a cluster of co-occurring smells and check the internal metrics.',
        question: 'What is the trade?',
        a: 'Size for speed',
        b: 'Speed for clarity',
        c: 'Complexity for coupling',
        e: 'Coupling for size',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Removing code smell co-occurrences significantly reduced the complexity of the systems studied, ' +
            'while cohesion and coupling tended to get worse. That is a real trade rather than a free win, and knowing ' +
            'which side you are buying lets you decide whether it is the side you needed.'
    },
    {
        setup: 'You want to spend a refactoring hour where it saves the most reading.',
        question: 'Which smell should you pick?',
        a: 'A data class',
        b: 'A long parameter list',
        c: 'A long method',
        e: 'A large constant',
        mmr: 250,
        tags: ['Structural Flaws & Design Rules', 'Code Smells'],
        explanation: 'Eye tracking found long methods and feature envy impose considerably higher cognitive effort while ' +
            'data class actually lowers it. That matches what developers refactor most often across projects. Picking by ' +
            'measured reading cost rather than by catalogue order is what the study makes possible.'
    },
    {
        setup: 'You want an honest count of how much refactoring your team really does.',
        question: 'What should you count?',
        a: 'Commit messages',
        b: 'Pull request titles',
        c: 'Actual code changes',
        e: 'Ticket labels',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Programmers frequently do not indicate refactoring in commit logs, so message-based counts ' +
            'undercount badly. The studies that got this right analysed the changes themselves, across four data sets ' +
            'covering 13,000 developers and 240,000 tool-assisted refactorings. What people write about their work is not ' +
            'what they did.'
    },
    {
        setup: 'Your code smell count drops sharply between two releases.',
        question: 'What most likely happened?',
        a: 'A refactoring sprint',
        b: 'A detector upgrade',
        c: 'Ordinary code changes',
        e: 'A test rewrite',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Code Smells'],
        explanation: 'About 82 percent of removed code smells are dangling, meaning they disappear with no matching ' +
            'refactoring technique behind them, usually because the surrounding code was rewritten or deleted for other ' +
            'reasons. A falling count is weak evidence that anybody set out to clean anything.'
    },
    {
        setup: 'Your team keeps postponing debt tracking because of the setup effort.',
        question: 'What does that postpone?',
        a: 'A permanent cost',
        b: 'A growing cost',
        c: 'A one-off cost',
        e: 'A yearly cost',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Technical Debt'],
        explanation: 'Tracking debt in a live project showed a significant start-up cost and an ongoing cost that ' +
            'declined quickly to a very reasonable level. The expensive part is beginning. Postponing it postpones a cost ' +
            'that does not get cheaper for waiting, and delays the benefit that follows it.'
    },
    {
        setup: 'A tool claims that its automated refactoring improves code quality.',
        question: 'What should you ask?',
        a: 'How fast is it?',
        b: 'Which language?',
        c: 'Which attribute?',
        e: 'How many files?',
        mmr: 250,
        tags: ['Refactoring & Legacy Change', 'Refactoring'],
        explanation: 'Refactoring does not uniformly improve quality: individual scenarios have opposite effects on ' +
            'different internal and external quality attributes. Quality is not one number, so a claim that does not name ' +
            'the attribute it improves has not said anything checkable. The finding rests on a systematic review plus ' +
            'independent work.'
    },
    {
        setup: 'A published quality model predicts faults well on the systems it was built on.',
        question: 'What do you owe it?',
        a: 'Nothing further',
        b: 'A citation',
        c: 'Local recalibration',
        e: 'A larger dataset',
        mmr: 250,
        tags: ['Measuring Quality', 'Quality Models'],
        explanation: 'Replicated case studies found the design-measure-to-fault-proneness relationship holds in broad ' +
            'shape across systems while the specific model does not transfer. Quality models must be developed locally ' +
            'wherever they are needed. Recalibrating is the work, and skipping it is why borrowed models disappoint.'
    },
    {
        setup: 'You propose adopting a single team definition of code quality.',
        question: 'What is the starting point?',
        a: 'An existing standard',
        b: 'A tool default',
        c: 'No shared definition',
        e: 'The team charter',
        mmr: 250,
        tags: ['Measuring Quality', 'Defining Quality'],
        explanation: 'Interviews with students, educators and professional developers produced no common definition of ' +
            'code quality, within any group or across them. Quality was described through indicators instead, with ' +
            'readability named most often by all three. Any team standard starts from disagreement rather than from a ' +
            'default everyone holds.'
    },
    {
        setup: 'You want an automated check for whether a comment is any good.',
        question: 'What blocks that?',
        a: 'The parsing difficulty',
        b: 'The language support',
        c: 'No agreed definition',
        e: 'The runtime cost',
        mmr: 250,
        tags: ['Measuring Quality', 'Comments'],
        explanation: 'There is no unique definition of quality when it comes to code comments. A decade of research ' +
            'concentrates on four of twenty-one identified attributes, mostly consistency between comment and code, and ' +
            'relies on manual assessment and specific heuristics rather than automation. The obstacle is the definition ' +
            'rather than the engineering.'
    },
    {
        setup: 'A design review wants one structural change with the biggest effect on effort.',
        question: 'What does that request miss?',
        a: 'The team size',
        b: 'The language',
        c: 'The interaction',
        e: 'The file count',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'A controlled experiment with professionals found a significant interaction between coupling and ' +
            'cohesion on maintenance effort, and no main effect for either alone. Asking for the single most effective ' +
            'change assumes the dials are independent, and this result is the direct evidence that they are not.'
    },
    {
        setup: 'A tool shows your modules could be 25 percent better on cohesion and coupling.',
        question: 'Why has nobody done it?',
        a: 'Nobody measured it',
        b: 'The tools are new',
        c: 'The disruption is huge',
        e: 'It is not real',
        mmr: 250,
        tags: ['Measuring Quality', 'Coupling & Cohesion'],
        explanation: 'Across 233 releases of ten systems, developers left about 25 percent improvement available, and ' +
            'capturing it required changing more than 57 percent of the structure. Developers avoid disruption on that ' +
            'scale. The improvement is real and so is the reason it stays on the table.'
    },
    {
        setup: 'A component is merged with a single quick approval every time.',
        question: 'What builds up there?',
        a: 'Only slow reviews',
        b: 'Only large commits',
        c: 'Design anti-patterns',
        e: 'Only new features',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Code Review'],
        explanation: 'Components with low review coverage or low review participation are more prone to design ' +
            'anti-patterns, alongside post-release defects. It is one case study over three open-source projects, so it ' +
            'shares its evidence base with the defect finding rather than widening it.'
    },
    {
        setup: 'Your team writes tests immediately after each small piece rather than before it.',
        question: 'What does that cost?',
        a: 'Most of the benefit',
        b: 'Half the benefit',
        c: 'Nothing that was measured',
        e: 'All of the benefit',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Test-first and iterative test-last produce indistinguishable external quality once cycle ' +
            'granularity is held constant. The ordering is not what carries the benefit; the fine-grained uniform cycles ' +
            'are. This rests on one research group, so it is the best available account rather than a settled one.'
    },
    {
        setup: 'A study compares two development approaches on a single programming task.',
        question: 'What does it mostly measure?',
        a: 'The approaches',
        b: 'The subjects',
        c: 'The task',
        e: 'The tooling',
        mmr: 250,
        tags: ['Working Practices & Their Effect', 'Test-Driven Development'],
        explanation: 'Across an experiment family with student and professional subjects, the task being developed ' +
            'determined external quality more than the development approach did. If the task dominates, a comparison run ' +
            'on one task is largely measuring that task. It is one of the better reasons the effects in this area are ' +
            'small.'
    }
];
exports.default = codeReviewerQuestions;
