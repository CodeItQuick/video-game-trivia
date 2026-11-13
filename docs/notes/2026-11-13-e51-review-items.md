# E51 review items

All 61 lessons are in the build order on `fill-out-epics` (not pushed). The
group tickets QUIZ-731 and QUIZ-733 to QUIZ-743 stay open until you read each
batch (`writing-a-lesson`, step 8). QUIZ-744 waits for an `interface-review`
(`.claude/rules/interface-review.md`), because it changed `LessonPage.vue` and
`TruthCheckView.vue`.

Checks on 2026-11-13 after the last merge: domain 678 tests, frontend 1130
tests and server 358 tests pass. The domain lint and both builds pass. All 61
lessons render the same 625 pages before and after QUIZ-744.

## Sentences and choices for you to judge

Each agent marked these. The decision log has the reasons, but its entry
numbers 342 to 369 repeat across branches, because seven agents appended in
parallel.

### QUIZ-731 Prompt Format & Wording
- The roulette finding lost "45 points", because the next page asks for it.
- The paragraph "Notice what the three methods share" is now an aside.

### QUIZ-733 Instructions & Examples
- The `how-many-rules-a-prompt-holds` hook says "90 rules" before the guess of 80.
- New check: "Every multimodal model tested kept improving with up to about 2,000 examples." (False)
- New check: "Students who reworded a problem got more accurate answers from ChatGPT." (True)

### QUIZ-734 Personas & Tone
- "Can a role-play prompt ever help? The next finding points the other way." (`-90`)
- "Does urgency get you better code?" (`-127`)

### QUIZ-735 Chain of Thought & Faithfulness
- `is-the-stated-reason-the-real-reason`: the hint bars became a recap table.
- `reading-a-models-reasoning`: the lineup heading does not fit its use as a recap.
- `when-chain-of-thought-helps`: two table rows take their words from the old paragraphs.

### QUIZ-736 and QUIZ-737 Multi-Turn and Technique Choice
- Six asides explain a term and report no finding, for example "What a branch means".
- "Does a higher score mean that nothing broke?" leans toward its answer.
- New idea ending in `machine-written-prompts`: "So before you spend a second afternoon, ask: could a machine do this rewording for you, and could it do it better?"

### QUIZ-738 and QUIZ-743 Agent Loops & Tools and Multi-Agent Coordination
- `tool-selection`: the finding "Five tools in view" uses `llm_apis-01`, so its page shows the guess "13.62 percent" beside a paragraph without that figure.
- New sentence: "That pipeline ran on GPT-4o."

### QUIZ-739 and QUIZ-742 Context Files & Memory and Guardrails & Permissions
- New idea sentences that name the route of a lesson, for example "We start with risky scenarios, then look at the step from chat to tools, and end with ordinary work."
- The `-123` check (False) and the `-96` check (True).
- The table cell "The enforced constraint won".
- The lineups of `what-a-rule-file-does` and `what-agent-memory-keeps` have no card for `-20`, `-76` or `-72`.

### QUIZ-740 Delegation & Oversight
- The `-12` reveal keeps "one 2026 study", but its boundary does not say "one study".
- New idea sentence in `step-by-step-or-all-at-once` on the studies behind it.

### QUIZ-741 Verification & Benchmarks
- "That is one study, in conversational and requirement-document settings." (`-115`)
- "The review checked those 17 benchmarks by hand, in one matrix." (`-91`)
- New check: "Grading an agent on isolated pull requests overstates its success."

## Defects found during the run, not filed

- In a worktree with CRLF line endings, `generate-citations --check` reports the citation files as stale when no content changed. Its message names `npm run generate:citations`, which exists only in the root `package.json`.
- `npm run build` in `frontend` rewrites `server/public` with new hashes when no source changed.
- The server suite times out ("Hook timed out in 10000ms") when other suites run on the machine. It passes alone.
- A new agent worktree starts on `main`, not on the current branch.
- The QUIZ-732 commit `06a838d4` claims `^` with more than 8 lines changed.
