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
The technical difficulty of each tier. QUIZ-1340. This is the one map from a tier to its level, and
docs/question-quality/difficulty.md says which reasoning each level needs. A question gets its level
from the file that holds it, so it has no field for it.
*/
export const DIFFICULTY_OF_TIER = {
    junior: 'Beginner',
    mid: 'Intermediate',
    senior: 'Advanced',
    staff: 'Expert',
} as const;

export type Tier = keyof typeof DIFFICULTY_OF_TIER;

const TIERS = Object.keys(DIFFICULTY_OF_TIER) as Tier[];

// The files of each bank that does not name them by tier, from the junior file to the staff file.
// The order is the one of the `super` call of its questioner.
const TIER_FILES: Readonly<Record<string, readonly string[]>> = {
    'agile-questions': ['team-member', 'scrum-master', 'agile-coach', 'enterprise-coach'],
    'api-design-questions': ['api-consumer', 'api-developer', 'api-designer', 'principal-api-architect'],
    'code-quality-questions': ['code-reviewer', 'clean-coder', 'software-craftsperson', 'principal-engineer'],
    'concurrency-questions': ['concurrent-novice', 'concurrent-developer', 'systems-engineer', 'principal-systems-engineer'],
    'databases-questions': ['application-developer', 'backend-engineer', 'database-engineer', 'principal-data-engineer'],
    'dev-questions': ['junior-developer', 'mid-level-developer', 'senior-developer', 'staff-developer'],
    'devops-questions': ['rookie', 'sre', 'platform', 'staff'],
    'frontend-questions': ['ui-developer', 'frontend-developer', 'senior-frontend', 'principal-frontend'],
    'observability-questions': ['on-call-developer', 'service-owner', 'sre', 'principal-sre'],
    'security-questions': ['security-analyst', 'penetration-tester', 'security-engineer', 'ciso'],
    'software-testing-questions': ['junior-tester', 'mid-tester', 'senior-tester', 'staff-tester'],
    'system-design-questions': ['architect', 'principal', 'staff', 'distinguished'],
};

/**
The tier of a bank file, such as `devops-questions/sre.ts`, or undefined for a file with no known tier.
*/
export function tierOf(file: string): Tier | undefined {
    const [bank = '', name = ''] = file.replace(/\.ts$/, '').split('/', 2);
    const files = TIER_FILES[bank] ?? TIERS;
    return TIERS[files.indexOf(name)];
}

/**
What the player does to reach the key, from the least to the most reasoning. QUIZ-1340.
*/
export const REASONING_KINDS: readonly string[] = ['recall', 'apply', 'analyze', 'evaluate'];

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
    // True when the player needs the knowledge or the experience of a software developer. Then
    // `requiredKnowledge` names it. Rule QQ037 asks for this field and the next one on a new or changed question.
    needsSoftwareKnowledge?: boolean;
    // One of REASONING_KINDS. A string, as `assessmentType` is.
    reasoning?: string;
    // Why an introductory or nontechnical objective needs only recall or no software knowledge.
    depthException?: string;
    // True when a block of the setup has a syntax error, and the player must find it. QUIZ-1344.
    hasSyntaxErrorOnPurpose?: boolean;
};
