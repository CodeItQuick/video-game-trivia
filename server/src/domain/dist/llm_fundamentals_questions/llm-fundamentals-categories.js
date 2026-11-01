"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLM_FUNDAMENTALS_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a How LLMs Work sitting from.
 * QUIZ-345.
 *
 * The bank used to carry ten free first tags across forty questions, one of
 * them on a single question. Every question now carries exactly two tags: one
 * of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * The lines are cut by which property of the model a developer runs into:
 * what one call returns, what the tokens and the training put in, what the
 * model invents, how sure it says it is, how its answer moves under feedback,
 * and how a model changes between versions and sizes. Each one passes all
 * three tests in CONTEXT.md.
 *
 * **Long context is not a line here, under ADR 0003.** The ledger grades the
 * position and length effects at llm_fundamentals-01 to -05, and the
 * context_retrieval ledger grades the same findings at context_retrieval-15,
 * -18, -45 and -50, inside the subject it owns: what to put in a context
 * window. The five existing long-context questions (junior#4, mid#4,
 * senior#2, senior#3 and staff#7) are tagged provisionally into Tokens &
 * Training, which holds the positional attention bias, and no round adds to
 * them.
 *
 * **Long Context & Context Windows was rejected.** It fails ADR 0003, since
 * context_retrieval grades the subject.
 *
 * **Retrieval Augmentation was rejected.** It fails ADR 0003 for the same
 * reason. The context_retrieval ledger owns retrieval as a mitigation.
 *
 * **Prompt Wording & Chain of Thought was rejected.** It fails ADR 0003. The
 * prompting ledger owns wording, format sensitivity and chain of thought.
 *
 * **Benchmarks & Contamination was rejected.** It fails ADR 0003. The
 * llm_evaluation ledger owns benchmark validity and contamination.
 *
 * **Temperature was rejected as a name.** It names one setting on an API
 * call, which is the second CONTEXT.md test. Sampling & Reproducibility
 * names the problem a developer has with it.
 *
 * **Package Hallucination was rejected as a line.** It names one facet of a
 * subject, and the attack on a squatted name belongs to ai_security. It sits
 * inside Hallucination & Fabrication.
 *
 * **Reasoning Models was rejected.** It names a product class, which is the
 * second CONTEXT.md test. What a newer or larger model changes sits under
 * Model Versions & Scale.
 *
 * **Model Limitations was rejected as a name.** It states a finding, which is
 * the third CONTEXT.md test, and every line here is a limitation of some kind.
 *
 * **Transformers & Attention was rejected.** It is definitional, so it has
 * no entry rung to grade, which is the first CONTEXT.md test.
 *
 * **Cost & Latency was rejected.** The llm_apis ledger owns what a team pays
 * for a call.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.LLM_FUNDAMENTALS_CATEGORIES = [
    'Sampling & Reproducibility',
    'Tokens & Training',
    'Hallucination & Fabrication',
    'Confidence & Calibration',
    'Self-Correction & Sycophancy',
    'Model Versions & Scale',
];
