"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonGroups = void 0;
const prompting_categories_js_1 = require("../prompting_questions/prompting-categories.js");
const promptingGroup = (title, lessonIds) => ({ title, lessonIds });
const [chainOfThought, formatWording, instructionsExamples, personasTone, multiTurn, techniqueChoice] = prompting_categories_js_1.PROMPTING_CATEGORIES;
exports.lessonGroups = {
    prompting: [
        promptingGroup(formatWording, [
            'how-much-format-moves-a-model', 'same-request-different-words', 'what-sensitivity-does-to-a-score',
            'making-a-prompt-less-fragile', 'wording-and-structure-that-help',
        ]),
        promptingGroup(instructionsExamples, [
            'choosing-few-shot-examples', 'what-examples-teach', 'how-many-examples', 'how-many-rules-a-prompt-holds',
            'specific-is-not-the-same-as-long', 'prompts-for-code',
        ]),
        promptingGroup(personasTone, [
            'what-an-expert-persona-does', 'when-a-persona-hurts', 'persona-wording-and-simulated-people',
            'politeness-and-tone', 'emotion-tips-and-threats', 'pressure-and-authority',
        ]),
        promptingGroup(chainOfThought, [
            'when-chain-of-thought-helps', 'asking-a-modern-model-to-reason', 'what-inside-a-chain-matters',
            'sampling-many-chains', 'is-the-stated-reason-the-real-reason', 'can-training-make-reasoning-faithful',
            'reading-a-models-reasoning',
        ]),
        promptingGroup(multiTurn, [
            'lost-across-turns', 'instructions-fade-over-turns', 'feedback-topics-and-stale-requirements',
            'agent-drift-over-long-runs', 'retrieval-handoffs-and-branches',
        ]),
        promptingGroup(techniqueChoice, [
            'prompting-techniques-age', 'prompts-do-not-travel-between-models', 'a-model-upgrade-breaks-prompts',
            'prompting-or-fine-tuning', 'machine-written-prompts', 'what-makes-someone-good-at-prompting',
        ]),
    ],
};
