import { describe, it, expect } from 'vitest';
import { allLessons } from '../src/lessons/index.js';
import type { Graphic } from '../src/lessons/lesson.js';
import { toolSelection } from '../src/lessons/agentic_coding.js';

const toggleStates = () => (toolSelection.show.graphic as Extract<Graphic, { kind: 'toggle' }>).states;

describe('allLessons', () => {
    it('lists the nine lessons in order', () => {
        expect(allLessons.map(lesson => lesson.id)).toEqual(['tool-selection', 'later-turn-breaks', 'group-of-agents', 'what-drives-agent-result', 'why-agents-fail', 'agent-loop-cost', 'tool-returns-and-server-claims', 'what-a-benchmark-score-hides', 'auditing-an-agent-benchmark', 'how-agents-game-their-verifier', 'when-an-agent-says-it-is-done', 'how-often-agents-act-unsafely', 'enforce-it-do-not-ask-for-it', 'monitors-confinement-and-their-cost', 'what-an-approval-covers', 'what-a-rule-file-does', 'rules-fade-inside-a-session', 'what-agent-memory-keeps', 'how-agents-use-skills', 'step-by-step-or-all-at-once', 'who-catches-the-misalignment', 'checking-a-plan-and-stepping-in', 'recovering-a-run-that-drifted', 'parallel-agents-in-one-repository', 'what-orchestration-costs', 'when-a-team-of-agents-helps', 'when-chain-of-thought-helps', 'asking-a-modern-model-to-reason', 'what-inside-a-chain-matters', 'sampling-many-chains', 'is-the-stated-reason-the-real-reason', 'can-training-make-reasoning-faithful', 'reading-a-models-reasoning', 'how-much-format-moves-a-model', 'same-request-different-words', 'what-sensitivity-does-to-a-score', 'making-a-prompt-less-fragile', 'wording-and-structure-that-help', 'choosing-few-shot-examples', 'what-examples-teach', 'how-many-examples', 'how-many-rules-a-prompt-holds', 'specific-is-not-the-same-as-long', 'prompts-for-code', 'what-an-expert-persona-does', 'when-a-persona-hurts', 'persona-wording-and-simulated-people', 'politeness-and-tone', 'emotion-tips-and-threats', 'pressure-and-authority', 'lost-across-turns', 'instructions-fade-over-turns', 'feedback-topics-and-stale-requirements', 'agent-drift-over-long-runs', 'retrieval-handoffs-and-branches', 'prompting-techniques-age', 'prompts-do-not-travel-between-models', 'a-model-upgrade-breaks-prompts', 'prompting-or-fine-tuning', 'machine-written-prompts', 'what-makes-someone-good-at-prompting', 'order-template-and-baseline', 'surface-over-substance', 'what-a-judge-knows-about-the-author', 'fixes-for-judge-bias', 'a-judge-or-an-overlap-metric', 'a-judge-against-human-labels', 'can-a-judge-grade-correctness', 'when-judges-agree-with-each-other', 'same-input-different-result', 'what-a-pass-rate-counts', 'how-to-rank-close-models', 'the-model-changes-under-its-name', 'how-test-items-leak-into-training', 'what-contamination-does-to-a-score', 'how-to-detect-a-leak-in-a-trained-model', 'fresh-and-rewritten-test-items', 'what-a-benchmark-measures', 'what-a-reported-gap-says', 'errors-in-the-answer-key', 'arena-leaderboards', 'how-teams-evaluate-today', 'criteria-and-reference-labels', 'where-the-items-come-from', 'how-many-items-and-how-sure']);
    });
});

describe('the tool selection lesson toggle', () => {
    it('shows 80 tools with 7 marked warn', () => {
        const items = toggleStates()[0]!.items;

        expect(items).toHaveLength(80);
        expect(items.filter(item => item.mark === 'warn')).toHaveLength(7);
    });

    it('shows 5 tools with 1 marked good', () => {
        const items = toggleStates()[1]!.items;

        expect(items).toHaveLength(5);
        expect(items.filter(item => item.mark === 'good')).toHaveLength(1);
    });
});
