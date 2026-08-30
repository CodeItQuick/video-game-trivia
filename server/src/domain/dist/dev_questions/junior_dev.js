"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDevQuestions = [
    {
        setup: "Your ticket says 'add a filter to the list.' It does not say which fields to filter by.",
        question: "What's your first move?",
        a: 'Add filters for every field in the data model to be safe',
        b: 'Skip the ticket and pick a different one until it is clarified',
        c: 'Ask the requester to name the fields before writing the logic',
        d: 'Filter by the field that seems most useful, then confirm afterward',
        e: 'Copy the filter setup from whichever page most resembles this one',
        f: 'Build a generic filter framework so any field can be added later',
        mmr: 50,
        tags: ["Clarify Before Building", "Requirement Drift Check"],
        explanation: 'The ticket is missing the one detail the work depends on, and no amount of care in the code ' +
            'supplies it. Asking costs a minute; guessing costs the build plus the rebuild. Filtering by your best ' +
            'guess and confirming after is the near miss: it is the same question asked later, when changing the ' +
            'answer is more expensive. Building for every field is how a small ticket becomes a framework nobody asked for.'
    },
    {
        setup: "A teammate says that if the ticket is unclear you should just build your best guess, because asking questions makes you look junior.",
        question: 'How do you respond?',
        a: 'Agree completely, since asking questions always signals inexperience',
        b: 'Say it depends entirely on how senior the person asking is',
        c: 'Disagree, because a two-minute question is cheaper than rebuilding it',
        d: 'Agree partly, but ask when the guess could go two ways',
        e: 'Say the documentation should answer it, so asking is unnecessary',
        f: 'Ask a peer rather than the requester, to avoid looking junior',
        mmr: 45,
        tags: ["Clarify Before Building", "Recognizing Done"],
        explanation: 'The advice inverts the cost. A question is cheap and public; a wrong guess is expensive and ' +
            'usually discovered late, by someone else. Asking a peer instead is the worst of both: it looks like ' +
            'diligence and the peer does not know the answer either. What actually reads as junior is the rebuild, ' +
            'not the question that would have prevented it.'
    },
    {
        setup: 'Your team writes acceptance criteria on every ticket and you are asked what they are for.',
        question: "What is an 'acceptance criterion'?",
        a: 'The estimated time the ticket is expected to take to complete',
        b: 'The list of files that the ticket is expected to touch',
        c: 'A checkable condition marking the ticket as done',
        d: 'A rough description of what the feature should generally do',
        e: 'The sign-off QA gives once the ticket has shipped',
        f: 'The priority label that triage assigned to the ticket',
        mmr: 40,
        tags: ["Clarify Before Building", "Recognizing Done"],
        explanation: 'The load-bearing word is checkable: you can hold the finished work against it and get a yes or a ' +
            'no. A rough description of the feature is the tempting answer and it is exactly what a criterion is not, ' +
            'because two people can read it as satisfied and unsatisfied at once. That is why criteria settle the ' +
            'question of done and descriptions do not.'
    },
    {
        setup: "You're assigned a bug that says only 'Search is broken.' There are no repro steps and no error message.",
        question: 'What do you do first?',
        a: 'Rewrite the search feature from scratch so the bug cannot survive',
        b: 'Close the ticket as not reproducible without investigating further',
        c: 'Reproduce it yourself, or get exact steps, before changing code',
        d: 'Read the search code looking for anything obviously wrong',
        e: 'Apply the fix that resolved the last search bug you saw',
        f: 'Add logging across the codebase and wait for it to recur',
        mmr: 55,
        tags: ["Clarify Before Building", "Yak-Shaving Within Scope"],
        explanation: 'Without a reproduction you cannot tell a fix from a coincidence, because you have no way to ' +
            'confirm the bug is gone. Reading the code for something obviously wrong is the near miss and often finds ' +
            'a real defect, which may not be this one. Applying last time\'s fix assumes the same cause behind the ' +
            'same symptom, which is the assumption the reproduction exists to test.'
    },
    {
        setup: "A junior dev gets a ticket for 'a confirmation modal before delete' and ships a modal with no text saying what is being deleted.",
        question: 'What did they skip?',
        a: 'Writing unit tests to cover the new modal component',
        b: 'Checking the accessibility attributes on the modal markup',
        c: 'Confirming what the modal needed to say before building it',
        d: 'Asking what the user is meant to be confirming',
        e: 'Testing how the modal renders across different browsers',
        f: 'Naming the component to match the team\'s conventions',
        mmr: 45,
        tags: ["Clarify Before Building", "Requirement Drift Check"],
        explanation: 'A confirmation with nothing to confirm is a dialog, not a safeguard: the user clicks through it ' +
            'without learning anything. The ticket named the component and not its purpose, and the purpose is the part ' +
            'that needed asking about. Tests, accessibility and naming are all worth doing and none of them would have ' +
            'caught this, because the thing shipped was complete and pointless rather than incomplete.'
    },
    {
        setup: 'You could spend five minutes asking a clarifying question, or two hours building your best guess.',
        question: 'When does the guess make sense?',
        a: 'Never, because you should ask first regardless of the cost involved',
        b: 'Whenever the requester is not immediately available to answer',
        c: 'When the likely reading is clear and being wrong is cheap',
        d: 'When you are confident and the work is easy to redo',
        e: 'Whenever the ticket description runs longer than a few sentences',
        f: 'Whenever you find the ambiguous interpretation more interesting to build',
        mmr: 60,
        tags: ["Clarify Before Building", "Right-Sized Technique"],
        explanation: 'Two conditions have to hold together, and the second is the one people drop: it is not enough to ' +
            'feel confident, the cost of being wrong has to be small. Confidence plus easy-to-redo is the near miss and ' +
            'gets it nearly right. The requester being unavailable is not a reason to guess, it is a reason to ask ' +
            'asynchronously and carry on with something else.'
    },
    {
        setup: "You're told to 'improve the checkout page' with no further detail.",
        question: "What's the first question you'd ask?",
        a: 'What colour scheme should the new checkout page use?',
        b: 'How many tests should the checkout page end up with?',
        c: 'What specific problem with checkout are we trying to fix?',
        d: 'Which part of the page should I start with?',
        e: 'Which framework should the checkout page be rebuilt in?',
        f: 'How long have I got before this needs to ship?',
        mmr: 50,
        tags: ["Clarify Before Building", "Recognizing Done"],
        explanation: 'Improve is a direction, not a target, and every other question here assumes the target is already ' +
            'settled. Asking where to start is the near miss: it is a sensible question that only makes sense once you ' +
            'know what is wrong. Ask what problem you are solving and the scope, the tests and often the deadline fall ' +
            'out of the answer.'
    },
    {
        setup: 'You finish a feature exactly as the ticket described, and the requester meant something different.',
        question: 'Whose gap was that?',
        a: 'Entirely yours, for failing to work out what they meant',
        b: 'Entirely the requester\'s, since you built exactly what was written',
        c: 'Both, but one clarifying question would have caught it',
        d: 'Mostly the requester\'s, for writing an ambiguous ticket',
        e: 'Nobody\'s, since this is simply how tickets tend to go',
        f: 'QA\'s, for not catching the mismatch before it reached you',
        mmr: 45,
        tags: ["Clarify Before Building", "Requirement Drift Check"],
        explanation: 'Both halves are real: the ticket was ambiguous and you resolved the ambiguity silently. Assigning ' +
            'it wholly to either side is comfortable and changes nothing next time. The useful framing is that whoever ' +
            'notices the ambiguity is the one who can cheaply close it, and here that was you, holding the ticket and ' +
            'about to act on a reading of it.'
    },
    {
        setup: 'The ticket description and the linked design mockup disagree with each other.',
        question: 'What do you do?',
        a: 'Build to the mockup, since designs are usually more current',
        b: 'Build to the ticket text, since that is the official spec',
        c: 'Flag the mismatch to the requester before building either one',
        d: 'Ask which of the two is meant to be authoritative here',
        e: 'Build both versions and let QA decide which one to keep',
        f: 'Pick whichever of the two is faster for you to implement',
        mmr: 50,
        tags: ["Clarify Before Building", "Yak-Shaving Within Scope"],
        explanation: 'The disagreement is information: somebody changed their mind and it did not propagate, and that ' +
            'is worth surfacing whichever version you eventually build. Asking which is authoritative is the near miss ' +
            'and settles this ticket without telling anyone the two artefacts have drifted. Picking one silently means ' +
            'the same mismatch reaches the next person who reads them.'
    },
    {
        setup: 'You are building from an assumption you have not said out loud to anyone.',
        question: "What's the risk?",
        a: 'The build fails immediately, which surfaces the assumption quickly',
        b: 'The linter flags the assumption as an error before you commit',
        c: 'Nobody can correct it until the work is already done',
        d: 'It stays invisible to everyone who could have caught it',
        e: 'Code review catches it reliably, so the risk stays small',
        f: 'There is no real risk provided the code compiles and runs',
        mmr: 45,
        tags: ["Clarify Before Building", "Requirement Drift Check"],
        explanation: 'An unvoiced assumption is not wrong more often than a voiced one. It is simply uncorrectable, ' +
            'because correction needs someone else to see it, and the first time they see it is the finished work. ' +
            'Review is the tempting answer and reviewers mostly check whether the code does what it appears to intend, ' +
            'not whether the intent matched what was wanted.'
    },
    {
        setup: 'While fixing a typo in a button label, you notice the whole component could use a pattern you just learned.',
        question: 'How do you proceed?',
        a: 'Refactor the whole component first, then fix the typo',
        b: 'Hold the typo fix back until the refactor is finished',
        c: 'Fix the typo, ship it, and file the refactor separately',
        d: 'Do a small contained cleanup, leaving the big refactor alone',
        e: 'Refactor it and rename the ticket to match the larger change',
        f: 'Ask to be reassigned onto a dedicated refactor ticket instead',
        mmr: 50,
        tags: ["Yak-Shaving Within Scope", "Right-Sized Technique"],
        explanation: 'A one-word fix and a component rewrite carry completely different risk, and bundling them means ' +
            'the reviewer has to weigh both at once and the typo waits on the refactor. Filing it separately keeps the ' +
            'observation without spending it now. The small contained cleanup is the near miss and is often fine; the ' +
            'trouble is that contained is a judgement made by the person who wants to do the cleanup.'
    },
    {
        setup: 'A teammate uses the term yak-shaving in a retro and you are asked what it means.',
        question: 'What does it describe?',
        a: 'Refusing to start a task until the requirements are perfect',
        b: 'Copying a working solution from elsewhere in the codebase',
        c: 'Following a chain of tangents before the original task',
        d: 'Drifting into side work that the original task did not need',
        e: 'Automating a task that only ever needs doing once',
        f: 'Handing part of a task over to a teammate to finish',
        mmr: 40,
        tags: ["Yak-Shaving Within Scope", "Recognizing Done"],
        explanation: 'The defining feature is the chain: each step genuinely blocks the one before it, so every ' +
            'individual decision looks reasonable and the sequence takes your day. Drifting into unnecessary side work ' +
            'is the near miss and is a different failure, because there the steps are optional rather than blocking. ' +
            'Naming the chain is what lets someone stop halfway down it.'
    },
    {
        setup: "You're asked to add a config value. To do it properly you upgrade the config library, migrate the whole file to a new format, then add your value.",
        question: 'What went wrong?',
        a: 'Nothing, because a proper implementation modernises whatever it touches',
        b: 'The value should have been hardcoded rather than configured',
        c: 'Adding one value became rewriting the whole config system',
        d: 'The upgrade was reasonable but belonged in its own ticket',
        e: 'The config library was the wrong choice from the start',
        f: 'The ticket should have pinned which library version to use',
        mmr: 55,
        tags: ["Yak-Shaving Within Scope", "Right-Sized Technique"],
        explanation: 'The word properly is doing the damage: it converted a one-line change into a migration, and now ' +
            'a config value carries the risk of a library upgrade. The upgrade may well be worth doing, which is why ' +
            'the near miss is close: it belongs in its own ticket where it can be reviewed as what it is. Bundled, ' +
            'nobody can approve the small change without also approving the large one.'
    },
    {
        setup: "You're two hours into fixing one failing test and you are now rewriting the test framework's helper functions.",
        question: "What's the healthiest next move?",
        a: 'Keep going until the whole test suite feels cleaner overall',
        b: 'Abandon the test fix, since it turned out more complex',
        c: 'Revert to the smallest fix that passes, and note the helpers',
        d: 'Stop the rewrite and get the original test green first',
        e: 'Hand the helper rewrite to someone else to finish off',
        f: 'Merge the partial rewrite now and tidy it up later',
        mmr: 55,
        tags: ["Yak-Shaving Within Scope", "Recognizing Done"],
        explanation: 'Two hours in, the thing to protect is the original goal, and the cheapest way to protect it is to ' +
            'get back to the smallest change that makes the test pass. Writing the helpers down keeps what you learned ' +
            'without spending more on it. Stopping the rewrite and getting the test green is the near miss and nearly ' +
            'the same move; it just leaves the helper observation undocumented, so the next person rediscovers it.'
    },
    {
        setup: 'Setting up your dev environment for a small task, you find the setup scripts annoying and spend the afternoon rewriting them.',
        question: "What's the lesson?",
        a: 'Environment friction is never worth fixing under any circumstance',
        b: 'The task should be dropped, since the tooling is unusable',
        c: 'Time-box the detour and file the friction as its own ticket',
        d: 'Note the pain, work around it, and raise it afterwards',
        e: 'Only senior engineers should be permitted to touch setup scripts',
        f: 'Environment work always counts toward the original ticket estimate',
        mmr: 50,
        tags: ["Yak-Shaving Within Scope", "Right-Sized Technique"],
        explanation: 'The friction is real and worth fixing, and an afternoon of it was never the plan for today. A ' +
            'time box turns an open-ended detour into a bounded one, and the ticket makes sure the fix survives your ' +
            'annoyance about it. Noting the pain and working around it is the near miss and loses the fix: friction ' +
            'that everyone routes around never gets prioritised, because it stops looking like a cost.'
    },
    {
        setup: 'A tangent you found mid-task is genuinely blocking your progress rather than merely interesting.',
        question: 'How is that different from yak-shaving?',
        a: 'There is no difference, since any deviation from the ticket is a mistake',
        b: 'Blockers should be escalated rather than ever touched directly',
        c: 'A blocker stops the work; a detour is only something you noticed',
        d: 'One you cannot proceed without, the other you merely spotted',
        e: 'A blocker is anything you had not planned for at the start',
        f: 'The two are the same thing described in different language',
        mmr: 60,
        tags: ["Yak-Shaving Within Scope", "Requirement Drift Check"],
        explanation: 'The test is whether the original task can proceed without it, and it is a test you can actually ' +
            'apply in the moment. That matters because yak-shaving does not feel like drifting, it feels like clearing ' +
            'obstacles. The honest version of the question is whether this is in your way or simply nearby, and nearby ' +
            'things are very good at presenting themselves as obstacles.'
    },
    {
        setup: "You're mid-task and have just noticed an unrelated bug in a file you are editing.",
        question: "What's the first question to ask yourself?",
        a: 'How fast can I fix it before anyone notices the detour?',
        b: 'Should I rewrite this whole file properly while I am here?',
        c: 'Does fixing it now unblock my task, or can it wait?',
        d: 'Is this actually in my way, or just nearby?',
        e: 'Will fixing it make my pull request look more impressive?',
        f: 'Is there a newer library that removes this class of bug?',
        mmr: 50,
        tags: ["Yak-Shaving Within Scope", "Right-Sized Technique"],
        explanation: 'Being in the file is proximity, not relevance, and proximity is the weakest reason to change ' +
            'something. Asking whether it unblocks you sorts the two cases immediately, and if it can wait then a ' +
            'ticket costs a minute. In my way or just nearby is the near miss and asks the same thing slightly less ' +
            'precisely, because it does not prompt you to consider when.'
    },
    {
        setup: "You're told to add a button and spend an hour picking the ideal icon library first.",
        question: 'What happened?',
        a: 'Icon libraries genuinely warrant an hour of evaluation before use',
        b: 'The ticket was at fault for not specifying an icon library',
        c: 'A small, low-stakes decision became a blocking research project',
        d: 'A reversible choice got treated as though it were permanent',
        e: 'This is a normal and expected part of adding any button',
        f: 'The task was too small to have been written as a ticket',
        mmr: 45,
        tags: ["Yak-Shaving Within Scope", "Recognizing Done"],
        explanation: 'The decision was cheap to change later and got the care a permanent decision deserves, which is ' +
            'what turned an hour into research. Reversibility is the useful lens and it is why the near miss is so ' +
            'close: treating a reversible choice as permanent is precisely the mechanism. Ask how hard it would be to ' +
            'swap this out in a month, and most tooling decisions shrink to a few minutes.'
    },
    {
        setup: 'A teammate says they always fix everything they notice while in a file, because it is more efficient.',
        question: "What's the risk in that habit?",
        a: 'None, because touching more code while already there saves time later',
        b: 'The habit works fine provided the file already has good tests',
        c: 'It quietly grows the scope and review size of every task',
        d: 'Reviewers end up judging changes they never expected to see',
        e: 'The extra edits slow the build more than they slow the review',
        f: 'Unrelated fixes tend to introduce more bugs than they remove',
        mmr: 50,
        tags: ["Yak-Shaving Within Scope", "Requirement Drift Check"],
        explanation: 'It is genuinely efficient for the person typing and pushes the cost onto review, where a diff ' +
            'that should have been small now needs a reviewer to work out which parts are the task. The word quietly ' +
            'matters: nobody agreed to the extra scope and it does not appear anywhere as a decision. Surprising the ' +
            'reviewer is the near miss and is the same effect described from the other side.'
    },
    {
        setup: "A one-line CSS fix ships two days late because the dev also updated the design system's colour tokens, spacing scale and component docs.",
        question: 'What should have happened?',
        a: 'Design system work should never travel alongside any bug fix',
        b: 'The fix should have waited for the design system to modernise',
        c: 'The CSS fix ships alone; the design-system work becomes a proposal',
        d: 'The two pieces of work belonged in two separate pull requests',
        e: 'The extra work was fine so long as it stayed in one PR',
        f: 'A two-day delay is the normal cost of doing thorough work',
        mmr: 55,
        tags: ["Yak-Shaving Within Scope", "Right-Sized Technique"],
        explanation: 'A one-line fix should reach users in minutes, and the design-system work is a change of direction ' +
            'that deserves discussion before implementation, not after. Splitting into two pull requests is the near ' +
            'miss and fixes the review problem while still assuming the design-system change is agreed. As a proposal ' +
            'it can be rejected cheaply, which is the point: it was never asked for.'
    },
    {
        setup: "The ticket says 'display the user's name on the profile page.' It works, and you keep tweaking fonts and margins for another hour.",
        question: "What's happening?",
        a: 'Polishing until it feels right is the correct call before shipping',
        b: 'The ticket was underspecified and should be sent back for detail',
        c: 'The requirement was already met; the extra hour is drift',
        d: 'Work is continuing past the point anything asked for it',
        e: 'Font and margin tweaks never count as finishing a piece of work',
        f: 'Only a designer is qualified to decide when visual work is done',
        mmr: 50,
        tags: ["Recognizing Done", "Yak-Shaving Within Scope"],
        explanation: 'The requirement was satisfied an hour ago and everything since has been driven by taste with ' +
            'nothing to check it against. That is not laziness of standards, it is the absence of a stopping rule. If ' +
            'the visual detail genuinely matters, it belongs in the criteria where someone can agree to it; otherwise ' +
            'the hour is invisible and unbudgeted.'
    },
    {
        setup: 'You are trying to decide whether a task is finished.',
        question: "What's a practical signal that it's done?",
        a: 'You have spent about as long on it as you first estimated',
        b: 'You have touched every file that relates to the feature',
        c: 'It meets the acceptance criteria and further changes fix nothing real',
        d: 'The criteria are satisfied and nothing is visibly broken',
        e: 'Nobody has reviewed it yet, so it cannot be judged either way',
        f: 'You have stopped feeling motivated to keep working on it',
        mmr: 40,
        tags: ["Recognizing Done", "Clarify Before Building"],
        explanation: 'Two halves, and the second is what stops the drift: the criteria are met, and further work would ' +
            'not fix anything that is actually wrong. Criteria met and nothing visibly broken is the near miss and is ' +
            'weaker, because visibly broken is a much lower bar than fixes nothing real. Time spent and motivation are ' +
            'facts about you rather than about the work.'
    },
    {
        setup: 'A dev ships a form that validates every field, then keeps adding validation rules the ticket never asked for, delaying the release.',
        question: "What's the issue?",
        a: 'More validation is strictly better whatever it costs in time',
        b: 'The ticket was at fault for not listing every validation rule',
        c: 'Scope kept growing after the actual requirement was already met',
        d: 'The additions were sensible but nothing had asked for them',
        e: 'Validation should never be added unless somebody requests it',
        f: 'The delay is acceptable, because validation improves overall quality',
        mmr: 50,
        tags: ["Recognizing Done", "Yak-Shaving Within Scope"],
        explanation: 'The rules may all be good ideas and none of them was traded against the release date, because ' +
            'nobody was asked. Growth after the requirement was met is the shape to notice, since that is the moment ' +
            'the work stopped having a definition of finished. Sensible but unasked-for is the near miss and describes ' +
            'the additions accurately without naming the timing, which is what made them cost a release.'
    },
    {
        setup: "Your reviewer says this meets the ticket and to ship it, and you feel it could be more polished.",
        question: "What's the healthiest response?",
        a: 'Keep working until you are personally satisfied with the result',
        b: 'Merge straight away without reading the rest of the feedback',
        c: 'Ship it, and open a follow-up for the polish',
        d: 'Ship it, since the reviewer is judging against the ticket',
        e: 'Push back and argue the reviewer has misjudged the scope',
        f: 'Get a second reviewer\'s opinion on whether the polish matters',
        mmr: 45,
        tags: ["Recognizing Done", "Right-Sized Technique"],
        explanation: 'Shipping and filing keeps both things true: the ticket is done, and your judgement about the ' +
            'polish is recorded where it can be weighed against other work. Simply shipping is the near miss and ' +
            'discards the observation, which is a small loss repeated often. The word worthwhile is the test the ' +
            'follow-up has to pass, and many of these turn out not to.'
    },
    {
        setup: "You've hit every acceptance criterion, and a small edge case not mentioned in the ticket keeps bothering you.",
        question: "What's the right move?",
        a: 'Ignore it entirely, on the grounds it was never written down',
        b: 'Block the ticket from shipping until the edge case is resolved',
        c: 'Flag it to the requester and let them decide on scope',
        d: 'Raise it, then ship whatever they say is in scope',
        e: 'Rewrite the feature so that the edge case cannot arise at all',
        f: 'Leave a code comment about it and mention it to nobody',
        mmr: 55,
        tags: ["Recognizing Done", "Clarify Before Building"],
        explanation: 'You have found something the requester does not know about, and they own the scope decision, not ' +
            'you. Raising it then shipping their answer is the near miss and is nearly identical; the difference is ' +
            'that it assumes shipping is the outcome rather than leaving that to them. Deciding either way silently, ' +
            'whether by ignoring it or by blocking the release, takes their decision on their behalf.'
    },
    {
        setup: 'Continuing to refine a feature past its requirements costs time.',
        question: 'What does it typically buy you?',
        a: 'A proportionally better outcome, however long you spend on it',
        b: 'Nothing whatsoever, in any circumstance, on any kind of feature',
        c: 'Usually little beyond what the requirement already captured',
        d: 'A modest improvement that is occasionally worth having',
        e: 'A guarantee that any reviewer will approve it on first pass',
        f: 'A feature that will not need maintaining again in future',
        mmr: 50,
        tags: ["Recognizing Done", "Right-Sized Technique"],
        explanation: 'Usually little is the honest shape: the returns fall off sharply once the requirement is met, ' +
            'and the remaining gains are real but small and hard to predict. The absolute version, that it buys ' +
            'nothing ever, is as wrong as the linear one and easier to argue against. A modest occasional improvement ' +
            'is the near miss and is generous about how often it pays.'
    },
    {
        setup: "You're not sure whether a task is finished.",
        question: "What's the first question to check against?",
        a: 'Have I put in enough hours to justify closing this out?',
        b: 'Would a senior engineer be impressed by what I have built?',
        c: 'Does this meet the acceptance criteria the ticket described?',
        d: 'Have I done what was actually asked of me here?',
        e: 'Is there anything else nearby I could usefully improve?',
        f: 'Has enough time passed since I first picked this up?',
        mmr: 40,
        tags: ["Recognizing Done", "Clarify Before Building"],
        explanation: 'The criteria are the only answer here written down before you started, which is what makes them ' +
            'a check rather than an opinion formed after the fact. Have I done what was asked is the near miss and is ' +
            'the same question without the artefact, so it is answered from memory. Hours and impressiveness measure ' +
            'the effort and the author, not the work.'
    },
    {
        setup: "A dev keeps a small feature ticket open for two weeks, continually finding one more thing to improve, with no new requirement appearing.",
        question: 'What pattern is this?',
        a: 'A signal the original ticket was too small to be worth doing',
        b: 'Normal and expected for any feature that is well built',
        c: 'Scope creep driven by their own standards rather than a need',
        d: 'Work expanding to fill the time nobody has bounded',
        e: 'A signal that the requester keeps quietly changing their mind',
        f: 'An unavoidable consequence of how complex software always is',
        mmr: 55,
        tags: ["Recognizing Done", "Yak-Shaving Within Scope"],
        explanation: 'No new requirement appeared, so the growth came from inside, and internally generated scope is ' +
            'the hardest kind to see because every addition feels like conscientiousness. Work expanding to fill ' +
            'unbounded time is the near miss and describes the same two weeks from the outside. The fix is a stopping ' +
            'rule agreed with someone else, since a standard you set alone cannot tell you when to stop.'
    },
    {
        setup: 'You finish a task, then keep finding small ways to make the code more correct with no bug or requirement behind the changes.',
        question: 'What should stop you?',
        a: 'Nothing should stop you, because more correct code justifies the time',
        b: 'A teammate having to come and tell you to stop working',
        c: 'Recognising that the current version already satisfies the requirement',
        d: 'The absence of any bug or request behind the changes',
        e: 'Running out of time before your next task is due to start',
        f: 'The linter finally throwing an error on one of the changes',
        mmr: 45,
        tags: ["Recognizing Done", "Right-Sized Technique"],
        explanation: 'The stop has to come from you and from something checkable, which is what the requirement is. ' +
            'The absence of a bug behind the changes is the near miss and points at the same fact from the other ' +
            'direction. Everything else on the list is an external interruption, and relying on one means the stopping ' +
            'point is set by whoever happens to notice.'
    },
    {
        setup: 'A teammate says they never consider something done until they cannot think of any more improvements.',
        question: "What's the flaw in that standard?",
        a: 'It is the correct standard, and looser ones are simply lazy',
        b: 'It breaks down on large features but works well on small ones',
        c: 'It never resolves against an endless supply of improvements',
        d: 'The bar it sets is one that no piece of work can reach',
        e: 'It works provided you write down each improvement you skip',
        f: 'It works provided a senior engineer signs off on each one',
        mmr: 55,
        tags: ["Recognizing Done", "Yak-Shaving Within Scope"],
        explanation: 'The standard has no termination condition, so it does not set a high bar, it sets an unreachable ' +
            'one, and in practice work stops when attention runs out instead. That the bar cannot be reached is the ' +
            'near miss and says the same thing. A usable standard has to be something you can be finished against, ' +
            'which is why criteria are written before the work rather than discovered during it.'
    },
    {
        setup: 'You just learned a state-management library in a tutorial, and your next ticket is a single toggle holding one boolean.',
        question: 'What do you reach for?',
        a: 'The new library, on the basis that newer tools are better',
        b: 'A global state store of some kind, whichever library it uses',
        c: 'Plain local state in the component holding the toggle',
        d: 'The simplest thing that holds one boolean value',
        e: 'Whatever approach the last pull request you reviewed happened to use',
        f: 'A small state-management system written from scratch for this',
        mmr: 45,
        tags: ["Right-Sized Technique", "Yak-Shaving Within Scope"],
        explanation: 'The library exists to coordinate state across many components that cannot easily reach each ' +
            'other, and one boolean in one component is not that problem. Adopting it here adds indirection and a ' +
            'dependency for a benefit that cannot appear. The simplest thing that works is the near miss and is the ' +
            'same choice stated as a rule rather than as a reason, which matters when the next case is less clear-cut.'
    },
    {
        setup: 'A teammate uses a design pattern from a book they just read to solve a two-line problem.',
        question: "What's the likely cost?",
        a: 'None at all, since patterns from books are well established',
        b: 'The pattern will certainly introduce a bug into the two lines',
        c: 'Indirection that makes a simple thing harder to read',
        d: 'A longer pull request than the problem really warranted',
        e: 'A reviewer rejects it, so the cost is an extra round trip',
        f: 'There is no downside provided the pattern is well documented',
        mmr: 50,
        tags: ["Right-Sized Technique", "Recognizing Done"],
        explanation: 'Patterns buy flexibility and charge for it in indirection, and at two lines there is nothing for ' +
            'the flexibility to do, so only the charge lands. The cost is paid by every future reader rather than once ' +
            'at review, which is why a longer pull request is the near miss: it names a one-off cost where the real ' +
            'one recurs. Whether the pattern is well established is not the question; whether this problem has the ' +
            'shape it addresses is.'
    },
    {
        setup: 'A dev solves validate one form field by building a generic, pluggable validation framework for any future field type.',
        question: "What's the mismatch?",
        a: 'Building for future flexibility is the right call on any task',
        b: 'The single field should have shipped with no validation at all',
        c: 'The solution fits a problem they do not yet have',
        d: 'They built for the fields that might come, not the one here',
        e: 'The framework needs maintaining long before anything actually uses it',
        f: 'There is no mismatch, since frameworks are more professional',
        mmr: 55,
        tags: ["Right-Sized Technique", "Yak-Shaving Within Scope"],
        explanation: 'The framework is a bet that more field types are coming and that these are the right seams for ' +
            'them, and both halves are guesses made at the point of least information. Building for fields that might ' +
            'come is the near miss and states the same bet. When the second field does arrive it usually needs ' +
            'something the framework did not anticipate, so the abstraction gets reworked anyway, having cost ' +
            'maintenance in the meantime.'
    },
    {
        setup: 'You want practice with recursion, and your ticket is to sum an array of ten numbers.',
        question: "What's the tension here?",
        a: 'Recursion is the correct tool for any operation over an array',
        b: 'Using a plain loop would be considered poor practice here',
        c: 'Recursion here serves your learning goal, not the task\'s need',
        d: 'The choice is being made for your benefit, not the code\'s',
        e: 'The size of the array is what decides the correct approach',
        f: 'There is no tension, since any working solution is equivalent',
        mmr: 40,
        tags: ["Right-Sized Technique", "Clarify Before Building"],
        explanation: 'Both goals are legitimate and they are not the same goal, and the code will be maintained by ' +
            'people who did not share your learning objective. Naming whose benefit the choice serves is the whole ' +
            'skill, and the near miss says it in the general form. Practice is worth having; the question is whether ' +
            'production code is where it should happen on this particular task.'
    },
    {
        setup: 'You are wondering whether to use a task as a chance to practise a technique you just learned.',
        question: 'When is that reasonable?',
        a: 'Never, because new techniques belong outside of production work',
        b: 'Always, since every task is an opportunity to learn something',
        c: 'When the technique genuinely fits the problem, not just your interest',
        d: 'When it would be the right choice even without the novelty',
        e: 'Whenever the sprint has enough slack to absorb the extra time',
        f: 'Whenever the technique is likely to impress your reviewer',
        mmr: 50,
        tags: ["Right-Sized Technique", "Recognizing Done"],
        explanation: 'The test is whether you would choose it if it were not new, which removes your enthusiasm from ' +
            'the decision without banning learning on the job. The near miss states exactly that test in slightly ' +
            'different words. Sprint slack is the tempting wrong answer: having time available says nothing about ' +
            'whether the resulting code is the right code to leave behind.'
    },
    {
        setup: "You're about to reach for a fancy new tool on a small task.",
        question: "What's the first question worth asking?",
        a: 'Is this the newest and best-supported tool currently available?',
        b: 'Has a senior engineer already approved this tool for use?',
        c: 'Does this problem actually need what this tool solves?',
        d: 'Would the plain approach have worked just as well?',
        e: 'Is this more enjoyable to work with than the plain approach?',
        f: 'How many stars does this tool have on GitHub?',
        mmr: 45,
        tags: ["Right-Sized Technique", "Clarify Before Building"],
        explanation: 'Every tool solves a specific problem, and the useful check is whether you have that problem ' +
            'rather than whether the tool is good. Asking whether the plain approach would have worked is the near ' +
            'miss and gets to the same place from the other end. Popularity and support quality matter once you have ' +
            'established you need the category at all, and not before.'
    },
    {
        setup: 'Your ticket needs a list of twelve items rendered, and you reach for a virtualisation library built for lists of a hundred thousand.',
        question: "What is the problem here?",
        a: 'Virtualisation should be the default for rendering any list',
        b: 'A list of twelve items should not be rendered dynamically at all',
        c: 'The tool solves a scale problem this task does not have',
        d: 'The library is built for a list far larger than yours',
        e: 'There is no issue as long as the library is actively maintained',
        f: 'The only real cost here is the extra bundle size it adds',
        mmr: 55,
        tags: ["Right-Sized Technique", "Yak-Shaving Within Scope"],
        explanation: 'Virtualisation trades complexity for the ability to render far more rows than fit on screen, and ' +
            'at twelve rows there is nothing to trade for. The near miss says the same thing in terms of size rather ' +
            'than in terms of the problem, which matters because the general lesson is about matching a tool to a ' +
            'problem. Bundle size is a real cost and the smaller one; the larger is the code nobody can change ' +
            'without understanding the library.'
    },
    {
        setup: 'A teammate says they always use the most advanced approach they know so their skills do not get rusty.',
        question: "What's the flaw in applying that to every task?",
        a: 'No flaw, since keeping skills sharp should come before other concerns',
        b: 'Advanced approaches tend to age faster than simple ones do',
        c: 'It optimises for their practice rather than the task\'s requirement',
        d: 'The technique gets chosen before the problem is understood',
        e: 'Advanced approaches take longer to write than simple ones do',
        f: 'Reviewers will object, so the cost is mostly wasted review time',
        mmr: 50,
        tags: ["Right-Sized Technique", "Recognizing Done"],
        explanation: 'The habit picks the solution first and then finds work for it, which means the problem never ' +
            'gets to influence the choice. Choosing the technique before understanding the problem is the near miss ' +
            'and names the mechanism precisely. Keeping skills sharp is a real need and it is the developer\'s need, ' +
            'so it should be met somewhere it does not charge the codebase rent.'
    },
    {
        setup: 'A dev builds a custom caching layer for a page that loads once per user per day, adding significant complexity.',
        question: 'What should have been asked first?',
        a: 'Should caching be added here regardless of the traffic pattern?',
        b: 'Is caching ever appropriate on a page with low traffic?',
        c: 'Does this page\'s traffic pattern justify a cache at all?',
        d: 'Would anyone notice if the page simply loaded uncached?',
        e: 'Does the complexity matter, given that it technically works?',
        f: 'Should an infrastructure team be making this decision instead?',
        mmr: 60,
        tags: ["Right-Sized Technique", "Yak-Shaving Within Scope"],
        explanation: 'A cache pays off when the same work is repeated often, and once per user per day is close to the ' +
            'worst case for it: nearly every read is a miss, so you have added invalidation bugs and bought almost no ' +
            'hits. Asking whether anyone would notice without it is the near miss and is a good instinct, phrased as a ' +
            'guess where the traffic pattern is a fact you can look up.'
    },
    {
        setup: "You're excited about a new syntax feature and use it throughout a small pull request, including where the old syntax was clearer.",
        question: "What's worth reconsidering?",
        a: 'Nothing, since adopting newer syntax is an improvement by default',
        b: 'Whether the project\'s linter supports the new syntax yet',
        c: 'Whether it improves this code, or is just new to you',
        d: 'Whether readability actually went up in each place you changed',
        e: 'Whether the new syntax runs measurably faster at runtime',
        f: 'Whether the old syntax should be replaced across the project',
        mmr: 45,
        tags: ["Right-Sized Technique", "Recognizing Done"],
        explanation: 'Newness is a fact about your familiarity rather than about the code, and the two feel identical ' +
            'from the inside while you are excited. Checking readability at each site is the near miss and is the ' +
            'practical version of the same test. The scenario already says some places were clearer before, so the ' +
            'answer is known and the habit overrode it.'
    },
    {
        setup: "You've been heads-down on a ticket for three days. The product priorities shifted on day two and you did not check back in.",
        question: "What is the danger here?",
        a: 'No risk, provided the original ticket is technically complete',
        b: 'The estimate slips quietly without anyone downstream being told',
        c: 'The finished work no longer matches the current need',
        d: 'Three days of work could be aimed at the wrong target',
        e: 'Shifting priorities rarely affect work that is already underway',
        f: 'The risk is to how the code looks, not to what it does',
        mmr: 55,
        tags: ["Requirement Drift Check", "Clarify Before Building"],
        explanation: 'Technically complete and still wanted are different properties, and only the first survives ' +
            'without contact. The risk compounds with time, which is why it is worth checking in on multi-day work ' +
            'and rarely worth it on an afternoon. The near miss describes the same outcome in terms of the days spent ' +
            'rather than the mismatch that caused it.'
    },
    {
        setup: 'A colleague asks why you re-confirm a requirement partway through a multi-day task rather than only at the start.',
        question: 'Why is that useful?',
        a: 'It matters most on tickets that were vague to begin with',
        b: 'It is unnecessary whenever the ticket was written clearly',
        c: 'It catches the priorities that shift after work begins',
        d: 'A requirement can change while you are busy building it',
        e: 'It gives the requester a status update, which is generally polite',
        f: 'It gives you cover if the requirement turns out to have changed',
        mmr: 45,
        tags: ["Requirement Drift Check", "Recognizing Done"],
        explanation: 'A check at the start can only catch misunderstandings, never changes, because the changes have ' +
            'not happened yet. That is why clarity of the original ticket does not help: a perfectly written ticket ' +
            'goes stale exactly as fast as a vague one. Seeking cover is the answer to avoid, since it makes the ' +
            'check about blame rather than about aiming the work.'
    },
    {
        setup: 'A dev finishes a two-week feature exactly as originally scoped, then learns the underlying business need changed in week one.',
        question: 'What went wrong in those two weeks?',
        a: 'Nothing went wrong, since the ticket was completed as written',
        b: 'The feature should never have been started in the first place',
        c: 'Nobody checked whether the scope still matched the current need',
        d: 'A week of work went by with nothing verifying the target',
        e: 'The business ought not to have changed course mid-project',
        f: 'QA should have caught the mismatch ahead of the release',
        mmr: 55,
        tags: ["Requirement Drift Check", "Clarify Before Building"],
        explanation: 'The failure is the absence of a check, not the change itself, and the word nobody matters: this ' +
            'is a process gap rather than one person\'s mistake. The near miss names the same gap in terms of elapsed ' +
            'time. Blaming the business for changing course asks reality to hold still, which is the assumption that ' +
            'made a two-week unchecked stretch feel safe.'
    },
    {
        setup: 'A teammate says that once they start a ticket they do not look up until it is done, because checking in breaks focus.',
        question: "What is the risk in that approach?",
        a: 'No risk, because protecting focus is worth more than checking in',
        b: 'The risk applies to remote teams but not to co-located ones',
        c: 'They can spend days building toward a target that already moved',
        d: 'Nothing corrects their course until the work is finished',
        e: 'They may miss minor updates, but rarely anything that matters',
        f: 'Their teammates lose visibility, which mostly affects planning',
        mmr: 50,
        tags: ["Requirement Drift Check", "Yak-Shaving Within Scope"],
        explanation: 'Focus is genuinely valuable and the cost here is paid in whole days rather than in the minutes ' +
            'the check would take. The near miss describes the mechanism, that no correction can arrive, which is the ' +
            'reason the days are at risk. The answer about teammate visibility is the plausible wrong one: it frames a ' +
            'risk to the person doing the work as a courtesy owed to others.'
    },
    {
        setup: 'Halfway through building a feature, you realise the original ask may have been a proxy for a different, more specific need.',
        question: "What is the better move?",
        a: 'Keep building exactly as specified and mention none of it',
        b: 'Quietly redesign it around what you believe they really need',
        c: 'Surface what you are seeing before you finish the build',
        d: 'Raise the observation now rather than after you ship',
        e: 'Treat the written ticket as more reliable than your own read',
        f: 'Escalate to a manager rather than approach the requester',
        mmr: 55,
        tags: ["Requirement Drift Check", "Clarify Before Building"],
        explanation: 'You have information the requester does not: what the request looks like once someone tries to ' +
            'build it. Surfacing it while the work is still cheap to redirect is the whole value, and the near miss ' +
            'says the same with the emphasis on timing. Quietly redesigning is the dangerous option, because it acts ' +
            'on your guess about their intent without ever letting them confirm it.'
    },
    {
        setup: 'Checking in mid-task costs a small interruption.',
        question: 'What does skipping it risk on a multi-day task?',
        a: 'Nothing measurable, since requirements rarely move mid-task',
        b: 'Only the risk of appearing indecisive to the requester',
        c: 'Finding the mismatch after most of the work is already sunk',
        d: 'Learning about the change later than you needed to',
        e: 'It matters most on tasks that have no written ticket at all',
        f: 'It matters most where the requester has a poor memory',
        mmr: 50,
        tags: ["Requirement Drift Check", "Recognizing Done"],
        explanation: 'The cost is not that you find out late, it is what you have already spent by then, and that ' +
            'grows every day you do not look. Learning late is the near miss and leaves out the sunk work, which is ' +
            'the part that makes it expensive. It also explains the asymmetry: the interruption costs the same on day ' +
            'one and on day five, and prevents much more on day one.'
    },
    {
        setup: "You're two days into a week-long ticket and nothing seems to be going wrong.",
        question: "What's a useful question to check in on?",
        a: 'Should I add more to this feature while the ticket is open?',
        b: 'Has anybody started reviewing the code I have written so far?',
        c: 'Is this still the priority, and does the plan still fit?',
        d: 'Does this still solve the problem it was meant to?',
        e: 'Should I move to a more interesting ticket instead of this?',
        f: 'Is there a newer library I ought to be using here?',
        mmr: 45,
        tags: ["Requirement Drift Check", "Clarify Before Building"],
        explanation: 'Two questions in one, and they fail independently: the work can still be the right priority ' +
            'while the plan has gone stale, or the plan can be sound while something more urgent has appeared. Asking ' +
            'whether it still solves the problem is the near miss and covers the second half only. Nothing seeming off ' +
            'is exactly when the check is cheap, because you are not carrying bad news into it.'
    },
    {
        setup: "A feature ships matching the ticket, and the requester says it is not what they needed anymore. A related change was mentioned in a Slack thread the dev never saw.",
        question: "What's the fix for next time?",
        a: 'Nothing, because the developer built precisely what the ticket said',
        b: 'Stop requesters from changing their minds once a ticket starts',
        c: 'Check back at natural milestones rather than catching every message',
        d: 'Confirm the target periodically instead of relying on chat',
        e: 'Require every requirement change to go through the ticket system',
        f: 'Read every Slack channel each morning in case something changed',
        mmr: 55,
        tags: ["Requirement Drift Check", "Yak-Shaving Within Scope"],
        explanation: 'Any fix that depends on catching every message will fail, because the volume guarantees it, so ' +
            'the workable version pulls rather than pushes: check the target at points you choose. The near miss says ' +
            'the same and is slightly vaguer about when. Requiring all changes through the ticket system is the ' +
            'tempting process answer and it fails the same way, since people will keep talking in chat.'
    },
    {
        setup: "You're building toward a week-old spec, and a related decision was just made in a meeting you were not in.",
        question: "What's the healthiest instinct?",
        a: 'Assume meetings you were not in do not affect your ticket',
        b: 'Stop work until you have read the notes from every meeting',
        c: 'Ask whether that decision changes what you are currently building',
        d: 'Check the decision against your spec before continuing',
        e: 'Wait until somebody messages you directly about the decision',
        f: 'Treat the original spec as fixed regardless of later decisions',
        mmr: 50,
        tags: ["Requirement Drift Check", "Clarify Before Building"],
        explanation: 'One targeted question costs a minute and is aimed at the specific overlap, where reading every ' +
            'set of notes is unbounded and mostly irrelevant. Checking the decision against your spec yourself is the ' +
            'near miss and is good, with the weakness that you are checking against your own reading of both. Waiting ' +
            'to be told assumes someone in that meeting knew what you were building.'
    },
    {
        setup: 'A teammate says the ticket is the contract, and once it is written their job is to build exactly that and nothing more.',
        question: "What's missing from that view?",
        a: 'Nothing is missing, since that is a complete description of the job',
        b: 'It works well provided the tickets are written with enough care',
        c: 'It treats the ticket as the goal, not a snapshot of a need',
        d: 'A ticket records what was wanted then, not what is wanted now',
        e: 'It works except where non-technical people wrote the ticket',
        f: 'It treats the requester as the one person who can change scope',
        mmr: 55,
        tags: ["Requirement Drift Check", "Recognizing Done"],
        explanation: 'A ticket is a record of what somebody wanted at a moment, and it stops being accurate the ' +
            'instant the need moves, however well it was written. The near miss makes the same point in terms of time. ' +
            'The view is not lazy, it is defensible and it optimises for being blameless rather than for the work ' +
            'being useful, which is the trade worth naming out loud.'
    }
];
exports.default = juniorDevQuestions;
