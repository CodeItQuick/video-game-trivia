/** The defense of one answer, as a review writes it. */
export const defense = (answer, standing = 'wrong', fields = {}) => ({
    answer,
    argument: `A colleague can pick ${answer}.`,
    assumptions: [],
    contradictsScenario: false,
    standing,
    reason: `The facts decide on ${answer}.`,
    resolvedBy: '',
    ...fields,
});

/** A review with no defect that picks D. */
export const VALID = {
    questionKey: 'Ejt4I3JOPmor',
    promptVersion: 'reviewer-brief-9',
    paraphrase: 'A test fails only when it runs after one other test. Why?',
    inferredObjective: 'Diagnose state that one test leaves for the next test.',
    givenInformation: ['The test passes alone', 'It fails after test_create_user'],
    selectedAnswer: 'D',
    selectedReason: 'Only leftover data explains a failure that depends on the order.',
    confidence: 0.9,
    inferredConcept: 'Shared state couples tests.',
    solutionMethod: 'relevant-knowledge',
    developerFindsAnswer: true,
    outsiderFindsAnswer: false,
    difficulty: 'Beginner',
    decisiveClues: ['It fails after test_create_user'],
    assumedKnowledge: ['A test can leave data behind.'],
    assumptions: [],
    otherReadings: [],
    answerDefenses: [defense('A'), defense('B', 'edge-case'), defense('C'), defense('D', 'defensible')],
    strongestCompetitor: 'B',
    comparisons: [],
    removableSentences: [],
    unclearPhrases: [],
    readingEffort: 'low',
    answerShownByForm: '',
    giveaways: [],
    findings: [],
    verdict: 'keep',
};

/** The four defenses of VALID, with these in place of the ones for the same answer. */
export const defending = (...changed) => VALID.answerDefenses.map(one => changed.find(other => other.answer === one.answer) ?? one);
