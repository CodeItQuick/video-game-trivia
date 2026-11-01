"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTEXT_RETRIEVAL_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Context & Retrieval sitting from.
 * QUIZ-358.
 *
 * The bank used to carry nine free first tags across forty questions, three of
 * them on a single question. Every question now carries exactly two tags: one
 * of these categories, which drives the topic picker, and one free descriptive
 * tag, which keeps the mastery map and the topic chips informative.
 *
 * The lines are cut by the decision a developer makes when a model must answer
 * from material it was not trained on: whether the answer rests on a source,
 * how the passages are found, how the documents are cut up, which passages go
 * in, how a long input is laid out, and what context a code task gets. Each one
 * passes all three tests in CONTEXT.md.
 *
 * **Two seams are drawn by hand, under ADR 0003.** The long-context seam is
 * the variable that changes: a claim about what the developer puts in the
 * context, how much and where, belongs here, and a claim about the model's
 * window as a property of the model belongs to llm_fundamentals. So
 * context_retrieval-17 and -18, the advertised against the effective window and
 * the needle test, keep their two existing questions and key no new one,
 * because llm_fundamentals-04 and -05 grade the same subject. The grounding
 * seam: retrieval as a mitigation for made-up answers belongs here, as the
 * llm_fundamentals header says, and hallucination as a model property belongs
 * there.
 *
 * **Embeddings was rejected as a name.** It names a tool class, which is the
 * second CONTEXT.md test. Search & Ranking names the problem a retriever is
 * asked to solve, and keyword, dense, hybrid and reranked search sit inside it.
 *
 * **Vector Databases was rejected.** A product class, and the ledger grades the
 * index structure as a negligible factor (context_retrieval-09).
 *
 * **Hallucination was rejected.** llm_fundamentals grades it as a model
 * property. Retrieval as its mitigation is Grounding in Sources.
 *
 * **Context Window Limits was rejected.** llm_fundamentals-02 to -05 grade the
 * window as a model property.
 *
 * **Conversation Memory was rejected.** prompting-58 to -70 grade multi-turn
 * degradation, and agentic_coding-69 to -73 grade agent memory.
 *
 * **Context Files & Rules was rejected.** agentic_coding-15 to -20 grade
 * AGENTS.md and rule files.
 *
 * **Retrieval Poisoning was rejected.** ai_security-12 and -13 grade attacks
 * through a knowledge base.
 *
 * **Tool Retrieval was rejected.** llm_apis-01 and -02 grade retrieval of tool
 * descriptions as a fix for a long tool list.
 *
 * **Graph Retrieval was rejected.** It names a technique, and its only row,
 * context_retrieval-54, is unsupported.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.CONTEXT_RETRIEVAL_CATEGORIES = [
    'Grounding in Sources',
    'Search & Ranking',
    'Chunking & Document Preparation',
    'Context Selection',
    'Long Context & Placement',
    'Code & Repository Context',
];
