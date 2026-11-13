"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OLD_FORMAT_LESSON_IDS = void 0;
/**
 * The lessons that are not in the build order yet, by lesson group. A lesson on this list may keep the old
 * format, and a lesson off it must have `findings` and an `order`. Delete the ids of a group when the group
 * is converted, so the list only shrinks. QUIZ-732. QUIZ-744 deletes the list when it is empty.
 */
exports.OLD_FORMAT_LESSON_IDS = [
    // Agent Loops & Tools
    'what-drives-agent-result',
    'why-agents-fail',
    'tool-selection',
    'tool-returns-and-server-claims',
    'agent-loop-cost',
    // Context Files & Memory
    'what-a-rule-file-does',
    'rules-fade-inside-a-session',
    'what-agent-memory-keeps',
    'how-agents-use-skills',
    // Delegation & Oversight
    'step-by-step-or-all-at-once',
    'later-turn-breaks',
    'who-catches-the-misalignment',
    'checking-a-plan-and-stepping-in',
    'recovering-a-run-that-drifted',
    // Verification & Benchmarks
    'what-a-benchmark-score-hides',
    'auditing-an-agent-benchmark',
    'how-agents-game-their-verifier',
    'when-an-agent-says-it-is-done',
    // Guardrails & Permissions
    'how-often-agents-act-unsafely',
    'enforce-it-do-not-ask-for-it',
    'monitors-confinement-and-their-cost',
    'what-an-approval-covers',
    // Multi-Agent Coordination
    'group-of-agents',
    'when-a-team-of-agents-helps',
    'parallel-agents-in-one-repository',
    'what-orchestration-costs',
    // Prompt Format & Wording
    'same-request-different-words',
    'what-sensitivity-does-to-a-score',
    'making-a-prompt-less-fragile',
    'wording-and-structure-that-help',
    // Instructions & Examples
    'choosing-few-shot-examples',
    'what-examples-teach',
    'how-many-examples',
    'how-many-rules-a-prompt-holds',
    'specific-is-not-the-same-as-long',
    'prompts-for-code',
    // Personas & Tone
    'what-an-expert-persona-does',
    'when-a-persona-hurts',
    'persona-wording-and-simulated-people',
    'politeness-and-tone',
    'emotion-tips-and-threats',
    'pressure-and-authority',
    // Chain of Thought & Faithfulness
    'when-chain-of-thought-helps',
    'asking-a-modern-model-to-reason',
    'what-inside-a-chain-matters',
    'sampling-many-chains',
    'is-the-stated-reason-the-real-reason',
    'can-training-make-reasoning-faithful',
    'reading-a-models-reasoning',
    // Multi-Turn & Long Runs
    'lost-across-turns',
    'instructions-fade-over-turns',
    'feedback-topics-and-stale-requirements',
    'agent-drift-over-long-runs',
    'retrieval-handoffs-and-branches',
    // Technique Choice & Portability
    'prompting-techniques-age',
    'prompts-do-not-travel-between-models',
    'a-model-upgrade-breaks-prompts',
    'prompting-or-fine-tuning',
    'machine-written-prompts',
    'what-makes-someone-good-at-prompting',
];
