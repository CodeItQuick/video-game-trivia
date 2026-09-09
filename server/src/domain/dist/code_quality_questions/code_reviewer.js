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
    }
];
exports.default = codeReviewerQuestions;
