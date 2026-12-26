// What a branch changed that decides which question checks must run. QUIZ-1239 and QUIZ-1240.

const SKILLS = '.claude/skills/';

// The code, the settings and the examples that decide what a rule finds. question-rules/README.md
// names the scripts of the skills that a rule can import.
const RULE_PLACES = [
    'domain/scripts/question-rules/',
    'domain/scripts/question-rules.mjs',
    'domain/scripts/measure-rules.mjs',
    'domain/scripts/question-text.mjs',
    'domain/scripts/read-bank.mjs',
    'domain/tests/question-rules/',
    'docs/question-quality/fixtures/',
    'docs/question-quality/rule-baseline.json',
    `${SKILLS}evidence-based-practice-questions/scripts/validate-ledger.mjs`,
];

export const isRuleChanged = files => files.some(file => !file.endsWith('.md') && RULE_PLACES.some(place => file.startsWith(place)));
