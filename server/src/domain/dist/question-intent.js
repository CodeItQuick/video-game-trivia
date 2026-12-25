"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REASONING_KINDS = exports.DIFFICULTY_OF_TIER = exports.ASSESSMENT_TYPES = void 0;
exports.tierOf = tierOf;
/**
The six assessment types of a question. QUIZ-1235 teaches them. Add a seventh
here, in `assessment-types.md` of the authoring skill and in its examples:
`validate-question-skills.mjs` compares the three.
*/
exports.ASSESSMENT_TYPES = [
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
exports.DIFFICULTY_OF_TIER = {
    junior: 'Beginner',
    mid: 'Intermediate',
    senior: 'Advanced',
    staff: 'Expert',
};
const TIERS = Object.keys(exports.DIFFICULTY_OF_TIER);
// The files of each bank that does not name them by tier, from the junior file to the staff file.
// The order is the one of the `super` call of its questioner.
const TIER_FILES = {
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
function tierOf(file) {
    const [bank = '', name = ''] = file.replace(/\.ts$/, '').split('/', 2);
    const files = TIER_FILES[bank] ?? TIERS;
    return TIERS[files.indexOf(name)];
}
/**
What the player does to reach the key, from the least to the most reasoning. QUIZ-1340.
*/
exports.REASONING_KINDS = ['recall', 'apply', 'analyze', 'evaluate'];
