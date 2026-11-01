"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLM_EVALUATION_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an Evaluating LLM Output sitting
 * from. QUIZ-371.
 *
 * The bank used to carry four free first tags across forty questions, eighteen
 * of them on LLM Judges. Every question now carries exactly two tags: one of
 * these categories, which drives the topic picker, and one free descriptive
 * tag, which keeps the mastery map and the topic chips informative.
 *
 * The lines are cut by the question a developer asks before trusting a
 * measurement of model output: what skews a model grader and how to correct it,
 * how far a model grader agrees with people, whether a result repeats, whether
 * the model saw the test, what a benchmark score says about real work, and how
 * to build and read an eval set of your own. Each one passes all three tests in
 * CONTEXT.md.
 *
 * **Two seams are drawn by hand, under ADR 0003.** The repeatability seam is
 * the variable that changes: a claim about what output variation does to a
 * measurement, such as a pass rate, a ranking or a judge verdict, belongs here,
 * and a claim about sampling and temperature as a property of the model belongs
 * to llm_fundamentals. So llm_evaluation-20, -22 and -42, which duplicate
 * llm_fundamentals-08, -57 and -09, keep their existing questions and key no
 * new one. The benchmark seam: what a general benchmark score says belongs
 * here, a single-prompt score as a prompting effect belongs to prompting
 * (prompting-71 and -72), agent benchmarks such as SWE-bench belong to
 * agentic_coding (-01 to -04), and the adequacy of the tests inside a code
 * benchmark belongs to ai_code_review (-08 and -39).
 *
 * **LLM Judges was rejected as one line.** It held eighteen of forty questions
 * against four in Benchmark Validity, more than three times its thinnest
 * neighbour, and it held two subjects: what skews a judge, and how far a judge
 * agrees with people.
 *
 * **Statistics was rejected as its own line.** Two claims sat under it, and a
 * seventh line cannot be filled. Error bars and sample size are part of
 * building an eval set, so they sit in Building Eval Sets.
 *
 * **Temperature was rejected.** It names a setting, which is the second
 * CONTEXT.md test, and llm_fundamentals grades sampling as a model property.
 *
 * **Leaderboards was rejected.** It names a product class, the second test.
 * What a leaderboard rank says is Benchmark Validity.
 *
 * **Prompt Sensitivity was rejected.** prompting-13 to -18, -71 and -72 grade
 * it.
 *
 * **Agent Benchmarks was rejected.** agentic_coding-01 to -04 grade SWE-bench
 * validity.
 *
 * **Retrieval Faithfulness Metrics was rejected.** context_retrieval-41 and -69
 * grade them.
 *
 * **Calibration & Hallucination was rejected.** llm_fundamentals grades both
 * as model properties.
 *
 * **Safety Evaluation was rejected.** ai_security-34 and -40 grade what a
 * benchmark says about an attack or a defense, and no claim here does.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.LLM_EVALUATION_CATEGORIES = [
    'Judge Bias & Mitigation',
    'Judge Validation',
    'Repeatability',
    'Benchmark Contamination',
    'Benchmark Validity',
    'Building Eval Sets',
];
