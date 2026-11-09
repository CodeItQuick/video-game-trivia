"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROMPTING_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Prompting sitting from.
 * QUIZ-332.
 *
 * The bank used to carry twenty-two free first tags across forty questions,
 * twelve of them on a single question. Every question now carries exactly two
 * tags: one of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * The lines are cut by which part of a prompt a developer changes: the
 * reasoning it asks for, the format and wording it is written in, the
 * instructions and examples it carries, the voice it speaks in, how it holds
 * up over many turns, and which technique to pick and whether it travels to
 * another model. Each one passes all three tests in CONTEXT.md.
 *
 * **One seam is drawn by hand.** The ledger grades the quality of AI-written
 * code at prompting-26, -27 and -73 to -76. The subject belongs to
 * ai_code_review and code_quality under ADR 0003, so it is not a line here,
 * and QUIZ-590 settles those rows. The three questions that key them
 * (senior#9, senior#10 and staff#4) are tagged provisionally into Technique
 * Choice & Portability, and no round adds to them. QUIZ-493 retired or moved
 * the productivity rows -20 to -25, -28 and -31 to ai_workflow, and rewrote
 * their five questions in place to key prompting claims.
 *
 * **Explanations & Faithfulness was merged into Chain of Thought.** The
 * faithfulness rows measure whether the stated chain of thought is the real
 * reason for an answer, so they are one subject with chain of thought.
 *
 * **Retrieval & Grounding was rejected.** It fails ADR 0003. The
 * context_retrieval ledger owns retrieval, and QUIZ-487 retired
 * prompting-52 to -55.
 *
 * **Long Context was rejected.** It fails ADR 0003. context_retrieval owns
 * where a long input loses accuracy.
 *
 * **Developer Productivity was rejected.** It fails ADR 0003. E24 gave
 * measured productivity to ai_workflow, and the quality of AI-written code to
 * ai_code_review and code_quality.
 *
 * **Agents & Tool Use was rejected.** It fails ADR 0003. agentic_coding owns
 * the agent loop. The decay of success with step count stays here, inside
 * Multi-Turn & Long Runs, because agentic_coding.md cedes prompting-58 to -70
 * by name.
 *
 * **Benchmarks & Evaluation was rejected.** It fails ADR 0003. llm_evaluation
 * owns eval design. prompting-71 and -72 stay inside Prompt Format & Wording,
 * because they measure what a prompt template does to a score and
 * llm_evaluation grades no prompt-template row.
 *
 * **Reasoning Models was rejected.** It names a product class, which is the
 * second CONTEXT.md test.
 *
 * **System Prompts was rejected as a name.** It names one field of an API
 * call, which is the second CONTEXT.md test. Instructions & Examples names
 * what a developer puts in it.
 *
 * **Prompt Tricks That Fail was rejected.** It states a finding, which is the
 * third CONTEXT.md test.
 *
 * **Few-Shot Prompting was rejected as a line.** It is one facet of
 * Instructions & Examples.
 *
 * **Prompting or Fine-Tuning was rejected as a line.** It is one facet of
 * Technique Choice & Portability.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.PROMPTING_CATEGORIES = [
    'Chain of Thought & Faithfulness',
    'Prompt Format & Wording',
    'Instructions & Examples',
    'Personas & Tone',
    'Multi-Turn & Long Runs',
    'Technique Choice & Portability',
];
