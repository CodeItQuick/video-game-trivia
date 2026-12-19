import { describe, it, expect } from 'vitest';
import { allLessons } from '../src/lessons/index.js';
import type { Graphic } from '../src/lessons/lesson.js';
import { toolSelection } from '../src/lessons/agentic-coding.js';
import { lessonGroups } from '../src/lessons/groups.js';
import { bossQuestions, lessonBanks } from '../src/lessons/boss-fight.js';
import { areaOf, lessonIndex } from '../src/lessons/lesson-view.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import midFundamentals from '../src/llm-fundamentals-questions/mid.js';

const toggleStates = () => (toolSelection.show.graphic as Extract<Graphic, { kind: 'toggle' }>).states;

describe('allLessons', () => {
    it('lists the nine lessons in order', () => {
        const ids = allLessons.map(lesson => lesson.id);

        expect(ids).toEqual(['tool-selection', 'later-turn-breaks', 'group-of-agents', 'what-drives-agent-result', 'why-agents-fail', 'agent-loop-cost', 'tool-returns-and-server-claims', 'what-a-benchmark-score-hides', 'auditing-an-agent-benchmark', 'how-agents-game-their-verifier', 'when-an-agent-says-it-is-done', 'how-often-agents-act-unsafely', 'enforce-it-do-not-ask-for-it', 'monitors-confinement-and-their-cost', 'what-an-approval-covers', 'what-a-rule-file-does', 'rules-fade-inside-a-session', 'what-agent-memory-keeps', 'how-agents-use-skills', 'step-by-step-or-all-at-once', 'who-catches-the-misalignment', 'checking-a-plan-and-stepping-in', 'recovering-a-run-that-drifted', 'parallel-agents-in-one-repository', 'what-orchestration-costs', 'when-a-team-of-agents-helps', 'when-chain-of-thought-helps', 'asking-a-modern-model-to-reason', 'what-inside-a-chain-matters', 'sampling-many-chains', 'is-the-stated-reason-the-real-reason', 'can-training-make-reasoning-faithful', 'reading-a-models-reasoning', 'how-much-format-moves-a-model', 'same-request-different-words', 'what-sensitivity-does-to-a-score', 'making-a-prompt-less-fragile', 'wording-and-structure-that-help', 'choosing-few-shot-examples', 'what-examples-teach', 'how-many-examples', 'how-many-rules-a-prompt-holds', 'specific-is-not-the-same-as-long', 'prompts-for-code', 'what-an-expert-persona-does', 'when-a-persona-hurts', 'persona-wording-and-simulated-people', 'politeness-and-tone', 'emotion-tips-and-threats', 'pressure-and-authority', 'lost-across-turns', 'instructions-fade-over-turns', 'feedback-topics-and-stale-requirements', 'agent-drift-over-long-runs', 'retrieval-handoffs-and-branches', 'prompting-techniques-age', 'prompts-do-not-travel-between-models', 'a-model-upgrade-breaks-prompts', 'prompting-or-fine-tuning', 'machine-written-prompts', 'what-makes-someone-good-at-prompting', 'order-template-and-baseline', 'surface-over-substance', 'what-a-judge-knows-about-the-author', 'fixes-for-judge-bias', 'a-judge-or-an-overlap-metric', 'a-judge-against-human-labels', 'can-a-judge-grade-correctness', 'when-judges-agree-with-each-other', 'same-input-different-result', 'what-a-pass-rate-counts', 'how-to-rank-close-models', 'the-model-changes-under-its-name', 'how-test-items-leak-into-training', 'what-contamination-does-to-a-score', 'how-to-detect-a-leak-in-a-trained-model', 'fresh-and-rewritten-test-items', 'what-a-benchmark-measures', 'what-a-reported-gap-says', 'errors-in-the-answer-key', 'arena-leaderboards', 'how-teams-evaluate-today', 'criteria-and-reference-labels', 'where-the-items-come-from', 'how-many-items-and-how-sure', 'what-temperature-changes', 'temperature-zero-still-varies', 'one-run-is-one-draw', 'many-attempts-and-a-way-to-pick', 'choosing-each-token', 'how-text-becomes-tokens', 'likely-text-over-right-text', 'how-often-a-fact-was-seen', 'a-is-b-but-not-b-is-a', 'memorized-or-generalized', 'packages-that-do-not-exist', 'code-for-an-old-api', 'apis-your-project-does-not-have', 'saying-i-do-not-know', 'references-that-do-not-exist', 'what-the-reader-believes', 'how-sure-a-model-says-it-is', 'probabilities-or-words', 'better-signals-of-confidence', 'checking-its-own-work', 'where-agreement-comes-from', 'pushback-across-turns', 'what-makes-a-model-give-way', 'debating-models', 'the-same-name-a-different-model', 'abilities-that-seem-to-jump', 'bigger-is-not-better-at-everything', 'how-long-to-let-it-think', 'where-reasoning-models-break', 'what-retrieval-buys', 'fewer-made-up-answers-not-none', 'when-retrieval-makes-it-worse', 'when-the-sources-cannot-answer', 'citations-that-do-not-back-the-answer', 'checking-the-citations', 'how-to-judge-a-retrieval-system', 'keyword-search-as-the-baseline', 'keyword-and-dense-together', 'where-retrieval-effort-pays', 'what-an-embedding-misses', 'the-limit-of-one-vector', 'the-index-sets-speed-not-quality', 'reading-a-vector-search-benchmark', 'preparation-before-the-chunker', 'no-best-chunk-size', 'chunking-moves-the-score', 'splits-that-follow-structure', 'is-semantic-chunking-worth-it', 'what-each-chunk-carries', 'more-passages-then-worse-answers', 'near-misses-hurt-most', 'fewer-tokens-better-answers', 'compressing-what-you-retrieved', 'duplicates-and-diversity', 'retrieve-less-attach-less', 'lost-in-the-middle', 'the-advertised-window-and-the-real-one', 'placement-in-a-real-pipeline', 'what-a-needle-test-misses', 'long-context-or-retrieval', 'what-long-context-costs', 'context-from-the-rest-of-the-repository', 'the-whole-repository-is-too-much', 'structure-over-similar-code', 'cutting-and-ordering-code-context', 'documentation-for-an-unfamiliar-library', 'who-vibe-codes', 'programming-knowledge-still-counts', 'saying-what-you-want', 'what-predicts-skill-with-the-tools', 'who-leads-the-build', 'a-whole-app-from-a-spec', 'benchmark-scores-do-not-carry-over', 'a-frontend-over-an-empty-backend', 'extending-code-versus-building-it', 'it-builds-but-does-it-do-the-job', 'what-a-working-build-needs', 'checking-by-running-the-app', 'cannot-read-cannot-check', 'silent-failures', 'checking-without-reading-the-code', 'handing-the-check-to-a-tool', 'a-loop-not-one-prompt', 'when-re-prompting-stops-working', 'explaining-the-error', 'fixing-it-or-asking-again', 'where-the-waiting-sits', 'where-the-evidence-stops', 'the-production-readiness-cliff', 'non-coders-past-the-prototype', 'what-fails-on-the-way-live', 'accessibility-of-generated-apps', 'what-an-issue-needs-for-an-agent', 'the-shape-of-a-spec', 'the-right-detail-not-more-detail', 'generic-and-specific-quality-instructions', 'security-starts-with-a-clear-task', 'constraints-a-spec-can-carry', 'agents-rarely-ask', 'a-gap-becomes-a-silent-guess', 'consistent-output-is-not-a-clear-task', 'when-asking-pays-off', 'which-questions-to-ask', 'from-questions-to-a-requirements-document', 'planning-before-the-code', 'a-plan-the-agent-does-not-follow', 'a-bad-plan-is-worse-than-none', 'fixed-plans-and-plans-that-adapt', 'planning-a-whole-repository', 'tests-written-apart-from-the-code', 'telling-the-agent-to-write-tests', 'the-regression-suite-as-done', 'tests-as-the-specification', 'formal-contracts-in-the-spec', 'gherkin-scenarios-as-acceptance-criteria', 'a-model-writing-its-own-spec', 'reviewing-a-requirements-document', 'checking-user-stories', 'drafting-requirements-with-a-model', 'eliciting-requirements-with-a-model', 'from-requirements-to-formal-logic', 'how-experienced-developers-use-specs', 'spec-first-moves-the-effort', 'the-model-behind-the-spec', 'one-spec-two-agents', 'when-the-spec-and-the-code-drift', 'what-spec-driven-tools-deliver', 'fewer-tools-in-front-of-the-model', 'what-makes-one-call-harder', 'calls-that-depend-on-calls', 'getting-the-arguments-right', 'when-a-tool-call-goes-wrong', 'how-the-call-is-made', 'the-format-tax', 'reason-first-format-second', 'the-same-format-on-another-model', 'a-valid-output-can-be-wrong', 'what-constrained-decoding-fixes', 'the-schema-is-a-prompt-too', 'picking-an-output-format', 'the-speed-and-repair-of-structured-output', 'prompt-caching-at-the-provider', 'what-breaks-a-prefix-cache-hit', 'cache-memory-and-eviction', 'how-much-traffic-repeats', 'when-a-semantic-cache-is-wrong', 'choosing-the-similarity-model', 'caches-that-match-more', 'routing-between-cheap-and-expensive-models', 'what-a-router-decides-on', 'routers-that-fall-short', 'a-small-model-with-more-tries', 'is-the-bigger-model-better', 'how-much-reasoning-to-pay-for', 'batching-the-work', 'how-the-wait-feels', 'output-tokens-set-the-time', 'where-the-server-wait-comes-from', 'the-long-tail-of-output', 'what-streaming-fixes', 'not-waiting-on-each-tool-call', 'rate-limits-and-retries', 'retrying-without-doing-it-twice', 'failures-you-do-not-see', 'when-the-model-is-retired', 'an-upgrade-that-regresses', 'what-an-integration-costs-to-keep', 'the-size-of-the-speed-gain', 'what-developers-think-they-gained', 'from-task-gains-to-shipped-work', 'counting-output-in-telemetry', 'why-one-measure-is-not-enough', 'the-team-decides-the-value', 'who-adopts-the-tool-and-why', 'experts-on-code-they-know', 'when-the-task-gets-harder', 'the-tasks-developers-hand-over', 'completion-or-chat', 'faster-at-what-you-already-know', 'what-developers-want-to-delegate', 'niche-languages-and-other-work', 'higher-scores-without-more-learning', 'what-students-keep-afterwards', 'the-assistant-learners-like-best', 'how-the-assistant-is-used', 'structure-around-the-tool', 'what-learners-think-they-learned', 'a-human-partner-or-an-ai-partner', 'fast-work-in-code-you-do-not-know', 'ai-explanations-as-onboarding', 'explanations-that-do-more', 'tools-for-a-new-codebase', 'where-novices-look-with-ai-help', 'asking-the-ai-instead-of-a-teammate', 'newcomers-juniors-and-agents', 'where-the-time-goes', 'the-verification-load', 'what-adds-to-the-load', 'trust-in-the-assistant', 'how-ai-code-gets-checked', 'handing-the-thinking-to-the-ai', 'confidence-and-critical-thinking', 'recurring-bug-patterns', 'invented-and-misused-apis', 'wrong-answers-that-run', 'a-different-defect-profile', 'harder-and-wider-tasks', 'passing-but-slow', 'passing-tests-are-not-proof', 'tests-that-inherit-the-bug', 'asking-it-to-check-its-own-code', 'feedback-that-fixes', 'coverage-is-not-strength', 'generated-tests-that-do-not-run', 'how-closely-reviewers-look', 'what-sways-a-reviewer', 'judging-generated-code', 'reviewing-agent-pull-requests', 'repeat-reviewers-and-ownership', 'who-stays-accountable', 'what-acceptance-measures', 'explanations-and-summaries', 'cheaper-to-check', 'when-a-suggestion-gets-used', 'setting-up-the-reviewer', 'starting-from-an-ai-review', 'models-judging-code', 'ai-reviewers-on-real-pull-requests', 'false-alarms-and-filters', 'comments-that-lead-to-change', 'ai-suggestions-against-human-ones', 'who-reviews-agent-pull-requests', 'why-agent-pull-requests-merge', 'merged-is-not-correct', 'pull-requests-that-stall', 'reverts-and-follow-up-fixes', 'the-cost-after-merge', 'finding-the-stakeholders', 'what-users-say-and-what-they-do', 'how-much-user-involvement-helps', 'which-elicitation-technique', 'structure-in-the-interview', 'interview-mistakes-and-training', 'experience-and-domain-knowledge', 'finding-the-ambiguities', 'requirements-are-made-not-collected', 'framing-the-problem', 'testing-the-idea-like-a-scientist', 'what-an-elicitation-miss-costs', 'pilots-that-do-not-scale', 'what-counts-as-success', 'proofs-of-concept-that-stall', 'from-prototype-to-production', 'after-go-live', 'bringing-the-receivers-in-early', 'what-a-handover-loses', 'what-the-next-team-reads', 'how-knowledge-moves', 'a-transition-between-vendors', 'mentoring-the-receiving-team', 'documents-that-fall-behind', 'documentation-on-agile-teams']);    });
        expect(ids).toEqual(['tool-selection', 'later-turn-breaks', 'group-of-agents', 'what-drives-agent-result', 'why-agents-fail', 'agent-loop-cost', 'tool-returns-and-server-claims', 'what-a-benchmark-score-hides', 'auditing-an-agent-benchmark', 'how-agents-game-their-verifier', 'when-an-agent-says-it-is-done', 'how-often-agents-act-unsafely', 'enforce-it-do-not-ask-for-it', 'monitors-confinement-and-their-cost', 'what-an-approval-covers', 'what-a-rule-file-does', 'rules-fade-inside-a-session', 'what-agent-memory-keeps', 'how-agents-use-skills', 'step-by-step-or-all-at-once', 'who-catches-the-misalignment', 'checking-a-plan-and-stepping-in', 'recovering-a-run-that-drifted', 'parallel-agents-in-one-repository', 'what-orchestration-costs', 'when-a-team-of-agents-helps', 'when-chain-of-thought-helps', 'asking-a-modern-model-to-reason', 'what-inside-a-chain-matters', 'sampling-many-chains', 'is-the-stated-reason-the-real-reason', 'can-training-make-reasoning-faithful', 'reading-a-models-reasoning', 'how-much-format-moves-a-model', 'same-request-different-words', 'what-sensitivity-does-to-a-score', 'making-a-prompt-less-fragile', 'wording-and-structure-that-help', 'choosing-few-shot-examples', 'what-examples-teach', 'how-many-examples', 'how-many-rules-a-prompt-holds', 'specific-is-not-the-same-as-long', 'prompts-for-code', 'what-an-expert-persona-does', 'when-a-persona-hurts', 'persona-wording-and-simulated-people', 'politeness-and-tone', 'emotion-tips-and-threats', 'pressure-and-authority', 'lost-across-turns', 'instructions-fade-over-turns', 'feedback-topics-and-stale-requirements', 'agent-drift-over-long-runs', 'retrieval-handoffs-and-branches', 'prompting-techniques-age', 'prompts-do-not-travel-between-models', 'a-model-upgrade-breaks-prompts', 'prompting-or-fine-tuning', 'machine-written-prompts', 'what-makes-someone-good-at-prompting', 'order-template-and-baseline', 'surface-over-substance', 'what-a-judge-knows-about-the-author', 'fixes-for-judge-bias', 'a-judge-or-an-overlap-metric', 'a-judge-against-human-labels', 'can-a-judge-grade-correctness', 'when-judges-agree-with-each-other', 'same-input-different-result', 'what-a-pass-rate-counts', 'how-to-rank-close-models', 'the-model-changes-under-its-name', 'how-test-items-leak-into-training', 'what-contamination-does-to-a-score', 'how-to-detect-a-leak-in-a-trained-model', 'fresh-and-rewritten-test-items', 'what-a-benchmark-measures', 'what-a-reported-gap-says', 'errors-in-the-answer-key', 'arena-leaderboards', 'how-teams-evaluate-today', 'criteria-and-reference-labels', 'where-the-items-come-from', 'how-many-items-and-how-sure', 'what-temperature-changes', 'temperature-zero-still-varies', 'one-run-is-one-draw', 'many-attempts-and-a-way-to-pick', 'choosing-each-token', 'how-text-becomes-tokens', 'likely-text-over-right-text', 'how-often-a-fact-was-seen', 'a-is-b-but-not-b-is-a', 'memorized-or-generalized', 'packages-that-do-not-exist', 'code-for-an-old-api', 'apis-your-project-does-not-have', 'saying-i-do-not-know', 'references-that-do-not-exist', 'what-the-reader-believes', 'how-sure-a-model-says-it-is', 'probabilities-or-words', 'better-signals-of-confidence', 'checking-its-own-work', 'where-agreement-comes-from', 'pushback-across-turns', 'what-makes-a-model-give-way', 'debating-models', 'the-same-name-a-different-model', 'abilities-that-seem-to-jump', 'bigger-is-not-better-at-everything', 'how-long-to-let-it-think', 'where-reasoning-models-break', 'what-retrieval-buys', 'fewer-made-up-answers-not-none', 'when-retrieval-makes-it-worse', 'when-the-sources-cannot-answer', 'citations-that-do-not-back-the-answer', 'checking-the-citations', 'how-to-judge-a-retrieval-system', 'keyword-search-as-the-baseline', 'keyword-and-dense-together', 'where-retrieval-effort-pays', 'what-an-embedding-misses', 'the-limit-of-one-vector', 'the-index-sets-speed-not-quality', 'reading-a-vector-search-benchmark', 'preparation-before-the-chunker', 'no-best-chunk-size', 'chunking-moves-the-score', 'splits-that-follow-structure', 'is-semantic-chunking-worth-it', 'what-each-chunk-carries', 'more-passages-then-worse-answers', 'near-misses-hurt-most', 'fewer-tokens-better-answers', 'compressing-what-you-retrieved', 'duplicates-and-diversity', 'retrieve-less-attach-less', 'lost-in-the-middle', 'the-advertised-window-and-the-real-one', 'placement-in-a-real-pipeline', 'what-a-needle-test-misses', 'long-context-or-retrieval', 'what-long-context-costs', 'context-from-the-rest-of-the-repository', 'the-whole-repository-is-too-much', 'structure-over-similar-code', 'cutting-and-ordering-code-context', 'documentation-for-an-unfamiliar-library', 'who-vibe-codes', 'programming-knowledge-still-counts', 'saying-what-you-want', 'what-predicts-skill-with-the-tools', 'who-leads-the-build', 'a-whole-app-from-a-spec', 'benchmark-scores-do-not-carry-over', 'a-frontend-over-an-empty-backend', 'extending-code-versus-building-it', 'it-builds-but-does-it-do-the-job', 'what-a-working-build-needs', 'checking-by-running-the-app', 'cannot-read-cannot-check', 'silent-failures', 'checking-without-reading-the-code', 'handing-the-check-to-a-tool', 'a-loop-not-one-prompt', 'when-re-prompting-stops-working', 'explaining-the-error', 'fixing-it-or-asking-again', 'where-the-waiting-sits', 'where-the-evidence-stops', 'the-production-readiness-cliff', 'non-coders-past-the-prototype', 'what-fails-on-the-way-live', 'accessibility-of-generated-apps', 'what-an-issue-needs-for-an-agent', 'the-shape-of-a-spec', 'the-right-detail-not-more-detail', 'generic-and-specific-quality-instructions', 'security-starts-with-a-clear-task', 'constraints-a-spec-can-carry', 'agents-rarely-ask', 'a-gap-becomes-a-silent-guess', 'consistent-output-is-not-a-clear-task', 'when-asking-pays-off', 'which-questions-to-ask', 'from-questions-to-a-requirements-document', 'planning-before-the-code', 'a-plan-the-agent-does-not-follow', 'a-bad-plan-is-worse-than-none', 'fixed-plans-and-plans-that-adapt', 'planning-a-whole-repository', 'tests-written-apart-from-the-code', 'telling-the-agent-to-write-tests', 'the-regression-suite-as-done', 'tests-as-the-specification', 'formal-contracts-in-the-spec', 'gherkin-scenarios-as-acceptance-criteria', 'a-model-writing-its-own-spec', 'reviewing-a-requirements-document', 'checking-user-stories', 'drafting-requirements-with-a-model', 'eliciting-requirements-with-a-model', 'from-requirements-to-formal-logic', 'how-experienced-developers-use-specs', 'spec-first-moves-the-effort', 'the-model-behind-the-spec', 'one-spec-two-agents', 'when-the-spec-and-the-code-drift', 'what-spec-driven-tools-deliver', 'fewer-tools-in-front-of-the-model', 'what-makes-one-call-harder', 'calls-that-depend-on-calls', 'getting-the-arguments-right', 'when-a-tool-call-goes-wrong', 'how-the-call-is-made', 'the-format-tax', 'reason-first-format-second', 'the-same-format-on-another-model', 'a-valid-output-can-be-wrong', 'what-constrained-decoding-fixes', 'the-schema-is-a-prompt-too', 'picking-an-output-format', 'the-speed-and-repair-of-structured-output', 'prompt-caching-at-the-provider', 'what-breaks-a-prefix-cache-hit', 'cache-memory-and-eviction', 'how-much-traffic-repeats', 'when-a-semantic-cache-is-wrong', 'choosing-the-similarity-model', 'caches-that-match-more', 'routing-between-cheap-and-expensive-models', 'what-a-router-decides-on', 'routers-that-fall-short', 'a-small-model-with-more-tries', 'is-the-bigger-model-better', 'how-much-reasoning-to-pay-for', 'batching-the-work', 'how-the-wait-feels', 'output-tokens-set-the-time', 'where-the-server-wait-comes-from', 'the-long-tail-of-output', 'what-streaming-fixes', 'not-waiting-on-each-tool-call', 'rate-limits-and-retries', 'retrying-without-doing-it-twice', 'failures-you-do-not-see', 'when-the-model-is-retired', 'an-upgrade-that-regresses', 'what-an-integration-costs-to-keep', 'the-size-of-the-speed-gain', 'what-developers-think-they-gained', 'from-task-gains-to-shipped-work', 'counting-output-in-telemetry', 'why-one-measure-is-not-enough', 'the-team-decides-the-value', 'who-adopts-the-tool-and-why', 'experts-on-code-they-know', 'when-the-task-gets-harder', 'the-tasks-developers-hand-over', 'completion-or-chat', 'faster-at-what-you-already-know', 'what-developers-want-to-delegate', 'niche-languages-and-other-work', 'higher-scores-without-more-learning', 'what-students-keep-afterwards', 'the-assistant-learners-like-best', 'how-the-assistant-is-used', 'structure-around-the-tool', 'what-learners-think-they-learned', 'a-human-partner-or-an-ai-partner', 'fast-work-in-code-you-do-not-know', 'ai-explanations-as-onboarding', 'explanations-that-do-more', 'tools-for-a-new-codebase', 'where-novices-look-with-ai-help', 'asking-the-ai-instead-of-a-teammate', 'newcomers-juniors-and-agents', 'where-the-time-goes', 'the-verification-load', 'what-adds-to-the-load', 'trust-in-the-assistant', 'how-ai-code-gets-checked', 'handing-the-thinking-to-the-ai', 'confidence-and-critical-thinking', 'recurring-bug-patterns', 'invented-and-misused-apis', 'wrong-answers-that-run', 'a-different-defect-profile', 'harder-and-wider-tasks', 'passing-but-slow', 'passing-tests-are-not-proof', 'tests-that-inherit-the-bug', 'asking-it-to-check-its-own-code', 'feedback-that-fixes', 'coverage-is-not-strength', 'generated-tests-that-do-not-run', 'how-closely-reviewers-look', 'what-sways-a-reviewer', 'judging-generated-code', 'reviewing-agent-pull-requests', 'repeat-reviewers-and-ownership', 'who-stays-accountable', 'what-acceptance-measures', 'explanations-and-summaries', 'cheaper-to-check', 'when-a-suggestion-gets-used', 'setting-up-the-reviewer', 'starting-from-an-ai-review', 'models-judging-code', 'ai-reviewers-on-real-pull-requests', 'false-alarms-and-filters', 'comments-that-lead-to-change', 'ai-suggestions-against-human-ones', 'who-reviews-agent-pull-requests', 'why-agent-pull-requests-merge', 'merged-is-not-correct', 'pull-requests-that-stall', 'reverts-and-follow-up-fixes', 'the-cost-after-merge', 'how-often-projects-fail', 'how-far-it-projects-overrun', 'when-requirements-move', 'adding-people-to-a-late-project', 'fixed-price-and-the-overrun-risk', 'what-matters-more-than-the-contract', 'picking-the-lowest-bid', 'cutting-scope-and-ranking-requirements', 'buy-or-build-the-evidence', 'how-teams-pick-components', 'what-a-bought-component-costs', 'prototype-or-production-build', 'good-enough-for-now']);
    });
});

// QUIZ-782. A swap inside one group changes the reading order, and the id list above cannot see it.
describe('the lesson reading order inside each group', () => {
    it.each([
        ['ai_code_review', [['recurring-bug-patterns', 'invented-and-misused-apis', 'wrong-answers-that-run', 'a-different-defect-profile', 'harder-and-wider-tasks', 'passing-but-slow'], ['passing-tests-are-not-proof', 'tests-that-inherit-the-bug', 'asking-it-to-check-its-own-code', 'feedback-that-fixes', 'coverage-is-not-strength', 'generated-tests-that-do-not-run'], ['how-closely-reviewers-look', 'what-sways-a-reviewer', 'judging-generated-code', 'reviewing-agent-pull-requests', 'repeat-reviewers-and-ownership', 'who-stays-accountable'], ['what-acceptance-measures', 'explanations-and-summaries', 'cheaper-to-check', 'when-a-suggestion-gets-used', 'setting-up-the-reviewer'], ['starting-from-an-ai-review', 'models-judging-code', 'ai-reviewers-on-real-pull-requests', 'false-alarms-and-filters', 'comments-that-lead-to-change', 'ai-suggestions-against-human-ones'], ['who-reviews-agent-pull-requests', 'why-agent-pull-requests-merge', 'merged-is-not-correct', 'pull-requests-that-stall', 'reverts-and-follow-up-fixes', 'the-cost-after-merge']]],
        ['ai_workflow',[['the-size-of-the-speed-gain', 'what-developers-think-they-gained', 'from-task-gains-to-shipped-work', 'counting-output-in-telemetry', 'why-one-measure-is-not-enough', 'the-team-decides-the-value', 'who-adopts-the-tool-and-why'], ['experts-on-code-they-know', 'when-the-task-gets-harder', 'the-tasks-developers-hand-over', 'completion-or-chat', 'faster-at-what-you-already-know', 'what-developers-want-to-delegate', 'niche-languages-and-other-work'], ['higher-scores-without-more-learning', 'what-students-keep-afterwards', 'the-assistant-learners-like-best', 'how-the-assistant-is-used', 'structure-around-the-tool', 'what-learners-think-they-learned', 'a-human-partner-or-an-ai-partner'], ['fast-work-in-code-you-do-not-know', 'ai-explanations-as-onboarding', 'explanations-that-do-more', 'tools-for-a-new-codebase', 'where-novices-look-with-ai-help', 'asking-the-ai-instead-of-a-teammate', 'newcomers-juniors-and-agents'], ['where-the-time-goes', 'the-verification-load', 'what-adds-to-the-load', 'trust-in-the-assistant', 'how-ai-code-gets-checked', 'handing-the-thinking-to-the-ai', 'confidence-and-critical-thinking']]],
        ['llm_apis',[['fewer-tools-in-front-of-the-model', 'what-makes-one-call-harder', 'calls-that-depend-on-calls', 'getting-the-arguments-right', 'when-a-tool-call-goes-wrong', 'how-the-call-is-made'], ['the-format-tax', 'reason-first-format-second', 'the-same-format-on-another-model', 'a-valid-output-can-be-wrong', 'what-constrained-decoding-fixes', 'the-schema-is-a-prompt-too', 'picking-an-output-format', 'the-speed-and-repair-of-structured-output'], ['prompt-caching-at-the-provider', 'what-breaks-a-prefix-cache-hit', 'cache-memory-and-eviction', 'how-much-traffic-repeats', 'when-a-semantic-cache-is-wrong', 'choosing-the-similarity-model', 'caches-that-match-more'], ['routing-between-cheap-and-expensive-models', 'what-a-router-decides-on', 'routers-that-fall-short', 'a-small-model-with-more-tries', 'is-the-bigger-model-better', 'how-much-reasoning-to-pay-for', 'batching-the-work'], ['how-the-wait-feels', 'output-tokens-set-the-time', 'where-the-server-wait-comes-from', 'the-long-tail-of-output', 'what-streaming-fixes', 'not-waiting-on-each-tool-call'], ['rate-limits-and-retries', 'retrying-without-doing-it-twice', 'failures-you-do-not-see', 'when-the-model-is-retired', 'an-upgrade-that-regresses', 'what-an-integration-costs-to-keep']]],
        ['agent_specs',[['what-an-issue-needs-for-an-agent', 'the-shape-of-a-spec', 'the-right-detail-not-more-detail', 'generic-and-specific-quality-instructions', 'security-starts-with-a-clear-task', 'constraints-a-spec-can-carry'], ['agents-rarely-ask', 'a-gap-becomes-a-silent-guess', 'consistent-output-is-not-a-clear-task', 'when-asking-pays-off', 'which-questions-to-ask', 'from-questions-to-a-requirements-document'], ['planning-before-the-code', 'a-plan-the-agent-does-not-follow', 'a-bad-plan-is-worse-than-none', 'fixed-plans-and-plans-that-adapt', 'planning-a-whole-repository'], ['tests-written-apart-from-the-code', 'telling-the-agent-to-write-tests', 'the-regression-suite-as-done', 'tests-as-the-specification', 'formal-contracts-in-the-spec', 'gherkin-scenarios-as-acceptance-criteria'], ['a-model-writing-its-own-spec', 'reviewing-a-requirements-document', 'checking-user-stories', 'drafting-requirements-with-a-model', 'eliciting-requirements-with-a-model', 'from-requirements-to-formal-logic'], ['how-experienced-developers-use-specs', 'spec-first-moves-the-effort', 'the-model-behind-the-spec', 'one-spec-two-agents', 'when-the-spec-and-the-code-drift', 'what-spec-driven-tools-deliver']]],
        ['vibe_coding',[['who-vibe-codes', 'programming-knowledge-still-counts', 'saying-what-you-want', 'what-predicts-skill-with-the-tools', 'who-leads-the-build'], ['a-whole-app-from-a-spec', 'benchmark-scores-do-not-carry-over', 'a-frontend-over-an-empty-backend', 'extending-code-versus-building-it', 'it-builds-but-does-it-do-the-job', 'what-a-working-build-needs'], ['checking-by-running-the-app', 'cannot-read-cannot-check', 'silent-failures', 'checking-without-reading-the-code', 'handing-the-check-to-a-tool'], ['a-loop-not-one-prompt', 'when-re-prompting-stops-working', 'explaining-the-error', 'fixing-it-or-asking-again', 'where-the-waiting-sits'], ['where-the-evidence-stops', 'the-production-readiness-cliff', 'non-coders-past-the-prototype', 'what-fails-on-the-way-live', 'accessibility-of-generated-apps']]],
        ['context_retrieval', [['what-retrieval-buys', 'fewer-made-up-answers-not-none', 'when-retrieval-makes-it-worse', 'when-the-sources-cannot-answer', 'citations-that-do-not-back-the-answer', 'checking-the-citations', 'how-to-judge-a-retrieval-system'], ['keyword-search-as-the-baseline', 'keyword-and-dense-together', 'where-retrieval-effort-pays', 'what-an-embedding-misses', 'the-limit-of-one-vector', 'the-index-sets-speed-not-quality', 'reading-a-vector-search-benchmark'], ['preparation-before-the-chunker', 'no-best-chunk-size', 'chunking-moves-the-score', 'splits-that-follow-structure', 'is-semantic-chunking-worth-it', 'what-each-chunk-carries'], ['more-passages-then-worse-answers', 'near-misses-hurt-most', 'fewer-tokens-better-answers', 'compressing-what-you-retrieved', 'duplicates-and-diversity', 'retrieve-less-attach-less'], ['lost-in-the-middle', 'the-advertised-window-and-the-real-one', 'placement-in-a-real-pipeline', 'what-a-needle-test-misses', 'long-context-or-retrieval', 'what-long-context-costs'], ['context-from-the-rest-of-the-repository', 'the-whole-repository-is-too-much', 'structure-over-similar-code', 'cutting-and-ordering-code-context', 'documentation-for-an-unfamiliar-library']]],
        ['llm_fundamentals', [['what-temperature-changes', 'temperature-zero-still-varies', 'one-run-is-one-draw', 'many-attempts-and-a-way-to-pick', 'choosing-each-token'], ['how-text-becomes-tokens', 'likely-text-over-right-text', 'how-often-a-fact-was-seen', 'a-is-b-but-not-b-is-a', 'memorized-or-generalized'], ['packages-that-do-not-exist', 'code-for-an-old-api', 'apis-your-project-does-not-have', 'saying-i-do-not-know', 'references-that-do-not-exist', 'what-the-reader-believes'], ['how-sure-a-model-says-it-is', 'probabilities-or-words', 'better-signals-of-confidence'], ['checking-its-own-work', 'where-agreement-comes-from', 'pushback-across-turns', 'what-makes-a-model-give-way', 'debating-models'], ['the-same-name-a-different-model', 'abilities-that-seem-to-jump', 'bigger-is-not-better-at-everything', 'how-long-to-let-it-think', 'where-reasoning-models-break']]],
        ['llm_evaluation', [['order-template-and-baseline', 'surface-over-substance', 'what-a-judge-knows-about-the-author', 'fixes-for-judge-bias'], ['a-judge-or-an-overlap-metric', 'a-judge-against-human-labels', 'can-a-judge-grade-correctness', 'when-judges-agree-with-each-other'], ['same-input-different-result', 'what-a-pass-rate-counts', 'how-to-rank-close-models', 'the-model-changes-under-its-name'], ['how-test-items-leak-into-training', 'what-contamination-does-to-a-score', 'how-to-detect-a-leak-in-a-trained-model', 'fresh-and-rewritten-test-items'], ['what-a-benchmark-measures', 'what-a-reported-gap-says', 'errors-in-the-answer-key', 'arena-leaderboards'], ['how-teams-evaluate-today', 'criteria-and-reference-labels', 'where-the-items-come-from', 'how-many-items-and-how-sure']]],
    ])('keeps the %s order', (area, lessonIds) => {
        const groupLessonIds = lessonGroups[area]!.map(group => group.lessonIds);

        expect(groupLessonIds).toEqual(lessonIds);
    });
});

// QUIZ-753. The first batch opens the How LLMs Work area.
describe('llm_fundamentals lessons', () => {
    const fundamentals = allLessons.filter(lesson => lesson.area === 'llm_fundamentals');

    it('has the 29 lessons of the plan in the area', () => {
        const ids = fundamentals.map(lesson => lesson.id);

        expect(ids).toEqual(['what-temperature-changes', 'temperature-zero-still-varies', 'one-run-is-one-draw', 'many-attempts-and-a-way-to-pick', 'choosing-each-token', 'how-text-becomes-tokens', 'likely-text-over-right-text', 'how-often-a-fact-was-seen', 'a-is-b-but-not-b-is-a', 'memorized-or-generalized', 'packages-that-do-not-exist', 'code-for-an-old-api', 'apis-your-project-does-not-have', 'saying-i-do-not-know', 'references-that-do-not-exist', 'what-the-reader-believes', 'how-sure-a-model-says-it-is', 'probabilities-or-words', 'better-signals-of-confidence', 'checking-its-own-work', 'where-agreement-comes-from', 'pushback-across-turns', 'what-makes-a-model-give-way', 'debating-models', 'the-same-name-a-different-model', 'abilities-that-seem-to-jump', 'bigger-is-not-better-at-everything', 'how-long-to-let-it-think', 'where-reasoning-models-break']);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['llm_fundamentals']!.map(group => group.title);

        expect(titles).toEqual(['Sampling & Reproducibility', 'Tokens & Training', 'Hallucination & Fabrication', 'Confidence & Calibration', 'Self-Correction & Sycophancy', 'Model Versions & Scale']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = fundamentals.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['llm_fundamentals']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('maps the How LLMs Work branch to the area', () => {
        const area = areaOf('llm-fundamentals');

        expect(area).toBe('llm_fundamentals');
    });

    it('uses no contested or retired row as a claim or a myth', () => {
        const leftRows = ['37', '64', '01', '02', '03', '04', '05'];
        const leftClaimIds = leftRows.map(n => `llm_fundamentals-${n}`);
        const left = new Set<string | undefined>(leftClaimIds);
        const used = fundamentals.flatMap(lesson => [...lesson.claimIds, lesson.myth?.claimId]);

        const leftUsed = used.filter(claimId => left.has(claimId));

        expect(leftUsed).toEqual([]);
    });

    it('links a question keyed by a lesson claim to that lesson', () => {
        const citations = citationsByStem[midFundamentals[1]!.question]!;
        const keys = citations.filter(c => c.role === 'key');
        const keyed = keys.find(c => c.area === 'llm_fundamentals')!;

        const lessonsForClaim = lessonIndex(allLessons)[keyed.claimId];

        expect(lessonsForClaim).toEqual([{ id: 'one-run-is-one-draw', title: 'One run is one draw' }]);
    });
});

// QUIZ-766. The first batch opens the Context & Retrieval area.
describe('context_retrieval lessons', () => {
    const retrieval = allLessons.filter(lesson => lesson.area === 'context_retrieval');

    it('has the 37 merged lessons in the area', () => {
        const ids = retrieval.map(lesson => lesson.id);

        expect(ids).toEqual(['what-retrieval-buys', 'fewer-made-up-answers-not-none', 'when-retrieval-makes-it-worse', 'when-the-sources-cannot-answer', 'citations-that-do-not-back-the-answer', 'checking-the-citations', 'how-to-judge-a-retrieval-system', 'keyword-search-as-the-baseline', 'keyword-and-dense-together', 'where-retrieval-effort-pays', 'what-an-embedding-misses', 'the-limit-of-one-vector', 'the-index-sets-speed-not-quality', 'reading-a-vector-search-benchmark', 'preparation-before-the-chunker', 'no-best-chunk-size', 'chunking-moves-the-score', 'splits-that-follow-structure', 'is-semantic-chunking-worth-it', 'what-each-chunk-carries', 'more-passages-then-worse-answers', 'near-misses-hurt-most', 'fewer-tokens-better-answers', 'compressing-what-you-retrieved', 'duplicates-and-diversity', 'retrieve-less-attach-less', 'lost-in-the-middle', 'the-advertised-window-and-the-real-one', 'placement-in-a-real-pipeline', 'what-a-needle-test-misses', 'long-context-or-retrieval', 'what-long-context-costs', 'context-from-the-rest-of-the-repository', 'the-whole-repository-is-too-much', 'structure-over-similar-code', 'cutting-and-ordering-code-context', 'documentation-for-an-unfamiliar-library']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = retrieval.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['context_retrieval']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['context_retrieval']!.map(group => group.title);

        expect(titles).toEqual(['Grounding in Sources', 'Search & Ranking', 'Chunking & Document Preparation', 'Context Selection', 'Long Context & Placement', 'Code & Repository Context']);
    });

    it('maps the Context & Retrieval branch to the area', () => {
        const area = areaOf('context-retrieval');

        expect(area).toBe('context_retrieval');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['context_retrieval']).toHaveLength(400);
    });
});

// QUIZ-783. The first batch opens the Vibe Coding area.
describe('vibe_coding lessons', () => {
    const vibe = allLessons.filter(lesson => lesson.area === 'vibe_coding');

    it('has the 26 Vibe Coding lessons in plan order', () => {
        const ids = vibe.map(lesson => lesson.id);

        expect(ids).toEqual(['who-vibe-codes', 'programming-knowledge-still-counts', 'saying-what-you-want', 'what-predicts-skill-with-the-tools', 'who-leads-the-build', 'a-whole-app-from-a-spec', 'benchmark-scores-do-not-carry-over', 'a-frontend-over-an-empty-backend', 'extending-code-versus-building-it', 'it-builds-but-does-it-do-the-job', 'what-a-working-build-needs', 'checking-by-running-the-app', 'cannot-read-cannot-check', 'silent-failures', 'checking-without-reading-the-code', 'handing-the-check-to-a-tool', 'a-loop-not-one-prompt', 'when-re-prompting-stops-working', 'explaining-the-error', 'fixing-it-or-asking-again', 'where-the-waiting-sits', 'where-the-evidence-stops', 'the-production-readiness-cliff', 'non-coders-past-the-prototype', 'what-fails-on-the-way-live', 'accessibility-of-generated-apps']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = vibe.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['vibe_coding']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['vibe_coding']!.map(group => group.title);

        expect(titles).toEqual(['Builders & Skills', 'Whole-App Generation', 'Checking Unread Code', 'Iteration & Repair', 'Prototype to Production']);
    });

    it('maps the Vibe Coding branch to the area', () => {
        const area = areaOf('vibe-coding');

        expect(area).toBe('vibe_coding');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['vibe_coding']).toHaveLength(400);
    });
});

// QUIZ-797. The first batch opens the Agent Specs & Planning area.
describe('agent_specs lessons', () => {
    const specs = allLessons.filter(lesson => lesson.area === 'agent_specs');

    it('has the 35 Agent Specs & Planning lessons in plan order', () => {
        const ids = specs.map(lesson => lesson.id);

        expect(ids).toEqual(['what-an-issue-needs-for-an-agent', 'the-shape-of-a-spec', 'the-right-detail-not-more-detail', 'generic-and-specific-quality-instructions', 'security-starts-with-a-clear-task', 'constraints-a-spec-can-carry', 'agents-rarely-ask', 'a-gap-becomes-a-silent-guess', 'consistent-output-is-not-a-clear-task', 'when-asking-pays-off', 'which-questions-to-ask', 'from-questions-to-a-requirements-document', 'planning-before-the-code', 'a-plan-the-agent-does-not-follow', 'a-bad-plan-is-worse-than-none', 'fixed-plans-and-plans-that-adapt', 'planning-a-whole-repository', 'tests-written-apart-from-the-code', 'telling-the-agent-to-write-tests', 'the-regression-suite-as-done', 'tests-as-the-specification', 'formal-contracts-in-the-spec', 'gherkin-scenarios-as-acceptance-criteria', 'a-model-writing-its-own-spec', 'reviewing-a-requirements-document', 'checking-user-stories', 'drafting-requirements-with-a-model', 'eliciting-requirements-with-a-model', 'from-requirements-to-formal-logic', 'how-experienced-developers-use-specs', 'spec-first-moves-the-effort', 'the-model-behind-the-spec', 'one-spec-two-agents', 'when-the-spec-and-the-code-drift', 'what-spec-driven-tools-deliver']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = specs.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['agent_specs']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['agent_specs']!.map(group => group.title);

        expect(titles).toEqual(['Spec Content & Structure', 'Gaps & Clarification', 'Plans & Decomposition', 'Acceptance Criteria & Tests', 'Drafting & Reviewing Specs', 'Spec-Driven Workflow']);
    });

    it('maps the Agent Specs & Planning branch to the area', () => {
        const area = areaOf('agent-specs');

        expect(area).toBe('agent_specs');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['agent_specs']).toHaveLength(400);
    });
});

// QUIZ-811. The first batch opens the Building on LLM APIs area.
describe('llm_apis lessons', () => {
    const apis = allLessons.filter(lesson => lesson.area === 'llm_apis');

    it('has the 40 Building on LLM APIs lessons in plan order', () => {
        const ids = apis.map(lesson => lesson.id);

        expect(ids).toEqual(['fewer-tools-in-front-of-the-model', 'what-makes-one-call-harder', 'calls-that-depend-on-calls', 'getting-the-arguments-right', 'when-a-tool-call-goes-wrong', 'how-the-call-is-made', 'the-format-tax', 'reason-first-format-second', 'the-same-format-on-another-model', 'a-valid-output-can-be-wrong', 'what-constrained-decoding-fixes', 'the-schema-is-a-prompt-too', 'picking-an-output-format', 'the-speed-and-repair-of-structured-output', 'prompt-caching-at-the-provider', 'what-breaks-a-prefix-cache-hit', 'cache-memory-and-eviction', 'how-much-traffic-repeats', 'when-a-semantic-cache-is-wrong', 'choosing-the-similarity-model', 'caches-that-match-more', 'routing-between-cheap-and-expensive-models', 'what-a-router-decides-on', 'routers-that-fall-short', 'a-small-model-with-more-tries', 'is-the-bigger-model-better', 'how-much-reasoning-to-pay-for', 'batching-the-work', 'how-the-wait-feels', 'output-tokens-set-the-time', 'where-the-server-wait-comes-from', 'the-long-tail-of-output', 'what-streaming-fixes', 'not-waiting-on-each-tool-call', 'rate-limits-and-retries', 'retrying-without-doing-it-twice', 'failures-you-do-not-see', 'when-the-model-is-retired', 'an-upgrade-that-regresses', 'what-an-integration-costs-to-keep']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = apis.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['llm_apis']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['llm_apis']!.map(group => group.title);

        expect(titles).toEqual(['Tool Calling & Selection', 'Structured Output & Schemas', 'Caching & Reuse', 'Cost & Model Selection', 'Latency & Streaming', 'Failures & Maintenance']);
    });

    it('maps the Building on LLM APIs branch to the area', () => {
        const area = areaOf('llm-apis');

        expect(area).toBe('llm_apis');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['llm_apis']).toHaveLength(400);
    });
});

// QUIZ-828. The first batch opens the AI-Assisted Workflow area.
describe('ai_workflow lessons', () => {
    const workflow = allLessons.filter(lesson => lesson.area === 'ai_workflow');

    it('has the 35 AI-Assisted Workflow lessons in plan order', () => {
        const ids = workflow.map(lesson => lesson.id);

        expect(ids).toEqual(['the-size-of-the-speed-gain', 'what-developers-think-they-gained', 'from-task-gains-to-shipped-work', 'counting-output-in-telemetry', 'why-one-measure-is-not-enough', 'the-team-decides-the-value', 'who-adopts-the-tool-and-why', 'experts-on-code-they-know', 'when-the-task-gets-harder', 'the-tasks-developers-hand-over', 'completion-or-chat', 'faster-at-what-you-already-know', 'what-developers-want-to-delegate', 'niche-languages-and-other-work', 'higher-scores-without-more-learning', 'what-students-keep-afterwards', 'the-assistant-learners-like-best', 'how-the-assistant-is-used', 'structure-around-the-tool', 'what-learners-think-they-learned', 'a-human-partner-or-an-ai-partner', 'fast-work-in-code-you-do-not-know', 'ai-explanations-as-onboarding', 'explanations-that-do-more', 'tools-for-a-new-codebase', 'where-novices-look-with-ai-help', 'asking-the-ai-instead-of-a-teammate', 'newcomers-juniors-and-agents', 'where-the-time-goes', 'the-verification-load', 'what-adds-to-the-load', 'trust-in-the-assistant', 'how-ai-code-gets-checked', 'handing-the-thinking-to-the-ai', 'confidence-and-critical-thinking']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = workflow.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['ai_workflow']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['ai_workflow']!.map(group => group.title);

        expect(titles).toEqual(['Productivity & Measurement', 'Task & Setting Fit', 'Learning & Skill Formation', 'Comprehension & Onboarding', 'Workload & Reliance']);
    });

    it('maps the AI-Assisted Workflow branch to the area', () => {
        const area = areaOf('ai-workflow');

        expect(area).toBe('ai_workflow');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['ai_workflow']).toHaveLength(400);
    });
});

// QUIZ-844. The first batch opens the Reviewing AI-Generated Code area.
describe('ai_code_review lessons', () => {
    const review = allLessons.filter(lesson => lesson.area === 'ai_code_review');

    it('has the 35 Reviewing AI-Generated Code lessons in plan order', () => {
        const ids = review.map(lesson => lesson.id);

        expect(ids).toEqual(['recurring-bug-patterns', 'invented-and-misused-apis', 'wrong-answers-that-run', 'a-different-defect-profile', 'harder-and-wider-tasks', 'passing-but-slow', 'passing-tests-are-not-proof', 'tests-that-inherit-the-bug', 'asking-it-to-check-its-own-code', 'feedback-that-fixes', 'coverage-is-not-strength', 'generated-tests-that-do-not-run', 'how-closely-reviewers-look', 'what-sways-a-reviewer', 'judging-generated-code', 'reviewing-agent-pull-requests', 'repeat-reviewers-and-ownership', 'who-stays-accountable', 'what-acceptance-measures', 'explanations-and-summaries', 'cheaper-to-check', 'when-a-suggestion-gets-used', 'setting-up-the-reviewer', 'starting-from-an-ai-review', 'models-judging-code', 'ai-reviewers-on-real-pull-requests', 'false-alarms-and-filters', 'comments-that-lead-to-change', 'ai-suggestions-against-human-ones', 'who-reviews-agent-pull-requests', 'why-agent-pull-requests-merge', 'merged-is-not-correct', 'pull-requests-that-stall', 'reverts-and-follow-up-fixes', 'the-cost-after-merge']);
    });

    it('gives each lesson a full boss fight from the area bank', () => {
        const counts = review.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['ai_code_review']!);
            return bossFight.length;
        });

        expect(counts).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    });

    it('groups them under a bank category title', () => {
        const titles = lessonGroups['ai_code_review']!.map(group => group.title);

        expect(titles).toEqual(['Generated Code Defects', 'Verification & Tests', 'Human Review', 'Trust & Acceptance', 'AI Reviewers', 'Pull Request Outcomes']);
    });

    it('maps the Reviewing AI-Generated Code branch to the area', () => {
        const area = areaOf('ai-code-review');

        expect(area).toBe('ai_code_review');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['ai_code_review']).toHaveLength(400);
    });
});

// QUIZ-989. One batch opens the Customer Discovery area. Its bank has no categories, so it has no groups.
describe('customer_discovery lessons', () => {
    const discovery = allLessons.filter(lesson => lesson.area === 'customer_discovery');

    it('has the 12 Customer Discovery lessons in order', () => {
        const ids = discovery.map(lesson => lesson.id);

        expect(ids).toEqual(['finding-the-stakeholders', 'what-users-say-and-what-they-do', 'how-much-user-involvement-helps', 'which-elicitation-technique', 'structure-in-the-interview', 'interview-mistakes-and-training', 'experience-and-domain-knowledge', 'finding-the-ambiguities', 'requirements-are-made-not-collected', 'framing-the-problem', 'testing-the-idea-like-a-scientist', 'what-an-elicitation-miss-costs']);
    });

    it('gives each lesson a boss fight from the area bank', () => {
        const counts = discovery.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['customer_discovery']!);
            return bossFight.length;
        });

        expect(counts).toEqual([3, 4, 3, 3, 4, 3, 4, 3, 3, 3, 4, 3]);
    });

    it('maps the Customer Discovery branch to the area', () => {
        const area = areaOf('customer-discovery');

        expect(area).toBe('customer_discovery');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['customer_discovery']).toHaveLength(40);
    });
});

// QUIZ-992. One batch writes the Pilots & Handover area. Its bank has no categories, so it has no groups.
describe('pilot_delivery lessons', () => {
    const pilots = allLessons.filter(lesson => lesson.area === 'pilot_delivery');

    it('has the 13 Pilots & Handover lessons in reading order', () => {
        const ids = pilots.map(lesson => lesson.id);

        expect(ids).toEqual(['pilots-that-do-not-scale', 'what-counts-as-success', 'proofs-of-concept-that-stall', 'from-prototype-to-production', 'after-go-live', 'bringing-the-receivers-in-early', 'what-a-handover-loses', 'what-the-next-team-reads', 'how-knowledge-moves', 'a-transition-between-vendors', 'mentoring-the-receiving-team', 'documents-that-fall-behind', 'documentation-on-agile-teams']);
    });

    it('gives each lesson a boss fight of the questions its claims key', () => {
        const counts = pilots.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['pilot_delivery']!);
            return bossFight.length;
        });

        expect(counts).toEqual([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 3]);
    });

    it('lists them under no group heading', () => {
        expect(lessonGroups['pilot_delivery']).toBeUndefined();
    });

    it('maps the Pilots & Handover branch to the area', () => {
        const area = areaOf('pilot-delivery');

        expect(area).toBe('pilot_delivery');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['pilot_delivery']).toHaveLength(40);
    });
});

// QUIZ-990. One batch opens the Solution Scoping area. The bank has no categories, so the area has no groups.
describe('solution_scoping lessons', () => {
    const scoping = allLessons.filter(lesson => lesson.area === 'solution_scoping');

    it('has the 13 Solution Scoping lessons in reading order', () => {
        const ids = scoping.map(lesson => lesson.id);

        expect(ids).toEqual(['how-often-projects-fail', 'how-far-it-projects-overrun', 'when-requirements-move', 'adding-people-to-a-late-project', 'fixed-price-and-the-overrun-risk', 'what-matters-more-than-the-contract', 'picking-the-lowest-bid', 'cutting-scope-and-ranking-requirements', 'buy-or-build-the-evidence', 'how-teams-pick-components', 'what-a-bought-component-costs', 'prototype-or-production-build', 'good-enough-for-now']);
    });

    it('gives each lesson one boss question for each claim it keys', () => {
        const counts = scoping.map(lesson => {
            const bossFight = bossQuestions(lesson, citationsByStem, lessonBanks['solution_scoping']!);
            return bossFight.length;
        });

        expect(counts).toEqual([3, 3, 4, 1, 3, 4, 3, 3, 3, 3, 4, 3, 3]);
    });

    it('lists the lessons under no group heading', () => {
        expect(lessonGroups['solution_scoping']).toBeUndefined();
    });

    it('maps the Solution Scoping branch to the area', () => {
        const area = areaOf('solution-scoping');

        expect(area).toBe('solution_scoping');
    });

    it('fills a boss fight from the area bank', () => {
        expect(lessonBanks['solution_scoping']).toHaveLength(40);
    });
});

describe('the tool selection lesson toggle', () => {
    it('shows 80 tools with 7 marked warn', () => {
        const items = toggleStates()[0]!.items;

        expect(items).toHaveLength(80);
        const warned = items.filter(item => item.mark === 'warn');
        expect(warned).toHaveLength(7);
    });

    it('shows 5 tools with 1 marked good', () => {
        const items = toggleStates()[1]!.items;

        expect(items).toHaveLength(5);
        const good = items.filter(item => item.mark === 'good');
        expect(good).toHaveLength(1);
    });
});
