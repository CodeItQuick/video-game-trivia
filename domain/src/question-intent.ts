/**
The six assessment types of a question. QUIZ-1235 teaches them. Add a seventh
here, in `assessment-types.md` of the authoring skill and in its examples:
`validate-question-skills.mjs` compares the three.
*/
export const ASSESSMENT_TYPES: readonly string[] = [
    'practical-application',
    'diagnosis',
    'conceptual-understanding',
    'prediction',
    'evidence-interpretation',
    'research-calibration',
];

/**
Why one wrong answer is in the question. QUIZ-1212. It holds `evidenceClaimId`
or `isInvented`, and never the two together.
*/
export type DistractorIntent = {
    // The wrong answer: 'a', 'b' or 'e'.
    optionId: string;
    // The false belief of a player who picks this answer.
    misconception: string;
    whyPlausible: string;
    whyIncorrect: string;
    // The ledger row that documents the belief. A `folklore` row is the usual one.
    evidenceClaimId?: string;
    // True when no ledger row documents the belief, and the author made it up.
    isInvented?: boolean;
};

/**
What a question is meant to test. QUIZ-1207.

The author writes it in the bank file, inside the question. It moves with the
question, so an appended question does not change the intent of another one.
No player receives it: `loadQuestions` does not copy it into a `Question`.
*/
export type QuestionIntent = {
    // One sentence: what a player who answers correctly can do or knows.
    learningObjective: string;
    // One of ASSESSMENT_TYPES. A string, because a bank array has no annotation
    // and a literal widens to string. `check-questions.ts` checks the value.
    assessmentType: string;
    intendedAudience: string;
    // What the player must know before the question, and that it does not teach.
    requiredKnowledge: string[];
    // Each fact in the setup or the question that the key depends on.
    essentialContext: string[];
    misconceptionTested?: string;
    // Claim ids of the ledger of the area, such as software_testing-16.
    evidenceClaimIds: string[];
    // One entry for each of a, b and e. Rule QQ028 asks for them on a new or changed question.
    distractors?: DistractorIntent[];
};
