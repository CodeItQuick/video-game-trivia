// Three questions that overstate their evidence, written for QUIZ-1227 on 2026-12-22. No bank
// holds them. Each one rests on a real ledger row and says more than it in one way that the
// evidence scope review checks: a cause, a rate as certain for one person, and a diagnosis
// from a corpus. `overstates` names that way. The questions of reviewed-questions.ts cover
// another way, a generalization to a population that is too wide (Privacy policies and Replit debugging).
//
// The file has the shape of a bank, so `evidence-scope.mjs --prepare` reads it.
const overstatedQuestions = [
    {
        overstates: 'cause',
        setup: 'Your team raises the share of changes that get a code review from 60 to 95 percent.',
        question: 'What does research show that this change does to the defects of your next release?',
        a: 'It leaves them as they are',
        b: 'It raises them, because reviews slow each release',
        c: 'It lowers them, because review coverage drives defects down',
        e: 'It moves them to the release after the next one',
        tags: ['Code Review'],
        intent: {
            learningObjective: 'Know that code review coverage is associated with fewer post-release defects.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['what code review coverage is'],
            essentialContext: ['the team raises its review coverage'],
            evidenceClaimIds: ['code_quality-02'],
        },
    },
    {
        overstates: 'individual',
        setup: 'Your colleague reviews an assertion that an LLM wrote for a unit test. The assertion is wrong.',
        question: 'What will your colleague conclude about the assertion?',
        a: 'That the assertion is wrong',
        b: 'That the assertion needs a second test',
        c: 'That the assertion is correct',
        e: 'That the assertion is too long to judge',
        tags: ['Reviewing AI Code'],
        intent: {
            learningObjective: 'Know that programmers judge wrong LLM-written assertions badly.',
            assessmentType: 'prediction',
            intendedAudience: 'a junior developer',
            requiredKnowledge: ['what a test assertion is'],
            essentialContext: ['the assertion is wrong', 'an LLM wrote it'],
            evidenceClaimIds: ['ai_code_review-19'],
        },
    },
    {
        overstates: 'diagnosis',
        setup: 'A coding assistant suggested a one-line change to your Java service. The line holds a bug that is common in open-source Java.',
        question: 'What caused the bug in this line?',
        a: 'The prompt was too short to describe the change',
        b: 'The sampling temperature of the model was too high',
        c: 'The model copied a familiar wrong line from its training data',
        e: 'The file was too long for the context of the model',
        tags: ['Reviewing AI Code'],
        intent: {
            learningObjective: 'Know that code models can reproduce familiar one-line bugs.',
            assessmentType: 'diagnosis',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['what a one-line bug is'],
            essentialContext: ['the bug is common in open-source Java', 'the change is one line'],
            evidenceClaimIds: ['ai_code_review-04'],
        },
    },
];

export default overstatedQuestions;
