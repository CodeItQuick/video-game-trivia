// What a branch changed that decides which question checks must run. QUIZ-1239 and QUIZ-1240.
import path from 'node:path';
import { QUESTION_SKILLS } from '../../.claude/skills/sharpening-quiz-questions/scripts/validate-question-skills.mjs';

const SKILLS = '.claude/skills/';
const ASSESSMENT_TYPES = 'domain/src/question-intent.ts';

// The code, the settings and the examples that decide what a rule finds. question-rules/README.md
// names the scripts of the skills that a rule can import.
const RULE_PLACES = [
    'domain/scripts/question-rules/',
    'domain/scripts/question-rules.mjs',
    'domain/scripts/measure-rules.mjs',
    'domain/scripts/read-bank.mjs',
    'domain/tests/question-rules/',
    'docs/question-quality/fixtures/',
    'docs/question-quality/rule-baseline.json',
    `${SKILLS}sharpening-quiz-questions/scripts/word-budgets.`,
    `${SKILLS}sharpening-quiz-questions/scripts/answer-length-stats.mjs`,
    `${SKILLS}sharpening-quiz-questions/scripts/stem-stats.mjs`,
    `${SKILLS}evidence-based-practice-questions/scripts/validate-ledger.mjs`,
];

/**
The names of the question skills to check. The list of assessment types belongs to all of them.
*/
export function skillsToCheck(files) {
    return files.includes(ASSESSMENT_TYPES)
        ? QUESTION_SKILLS
        : QUESTION_SKILLS.filter(name => files.some(file => file.startsWith(`${SKILLS}${name}/`)));
}

/**
The targets to check when only `changed` skills count. The check refuses a name that is no question
skill, so such a target stays.
*/
export const changedTargets = (targets, changed) => targets.filter(target => {
    const name = path.basename(target.endsWith('SKILL.md') ? path.dirname(target) : target);
    return !QUESTION_SKILLS.includes(name) || changed.includes(name);
});

export const isRuleChanged = files => files.some(file => !file.endsWith('.md') && RULE_PLACES.some(place => file.startsWith(place)));
