# Plan: an exhaustive end-to-end file for `validate-tests.mjs`

## The problem

`validate-tests.e2e.test.mjs` had one failing and one passing example for each
of seven rules. It had three gaps:

- The top level listed rules, not a taxonomy of test smells.
- Each rule had one example, so a variant could break and no test would fail.
- A fake clock or spy that is never restored was not checked at all. The skill
  says "`vi.useRealTimers()` in `afterEach`", but no gate enforces it.

## The new rule: a control left in place after the test

A fake, a spy or a stub that is not restored leaks into the next test. Then
the next test depends on order (software_testing-15, strong) and on state that
it does not control (software_testing-83, strong).

| Setup | Restore that must run in `afterEach` or `afterAll` |
|---|---|
| `vi.useFakeTimers()` | `vi.useRealTimers()` |
| `vi.spyOn(…)` | `vi.restoreAllMocks()` or `….mockRestore()` |
| `vi.stubGlobal(…)` | `vi.unstubAllGlobals()` |
| `vi.stubEnv(…)` | `vi.unstubAllEnvs()` |

`jest.` is read the same as `vi.`. A restore at the end of a test body does
not count: if an assertion before it fails, the restore never runs, and every
later test inherits the fake. The rule is a failure, because each pair is an
exact pattern. Measured on 2026-11-01: 3 files call `vi.stubGlobal` with no
unstub (`auth-session.test.ts`, `Statistics.test.ts`, `GamePlay.test.ts`).

**Limit:** a setup inside a `support/` helper is invisible to a per-file scan.
No vitest config sets `restoreMocks` or `unstubGlobals`. If one does later, the
rule must read it.

## The taxonomy

Each family is a top-level `describe`. Each rule is a nested `describe`. Each
case is one `it`, with several failing variants and several passing ones.

| Family | Rules |
|---|---|
| 1. An assertion that does not run on every pass | branch around an assertion, try/catch for a throw, a loop that asserts, a driving loop (warning) |
| 2. An assertion that checks too little | no assertion, comparison folded into a boolean, weak assertion (warning) |
| 3. An input that the test does not control | the clock, the random draw |
| 4. A control left in place after the test | fake timers, spies, stubbed globals, stubbed environment |
| 5. A wait for a time, not for a condition | `waitForTimeout`, `setTimeout` |
| 6. Code written twice | copied helper, one name with two bodies (warning), one test body twice |
| 7. What the validator reads as a test | callback shapes, comments and strings, regex `.test(`, `test.skip(condition)`, describe-level code |

Family 7 holds no smell. It proves that the validator reads the right span, so
the other families cannot pass by a parse error.

## Each case

- The smallest code that shows the variant, written inline with the `code` tag.
- The real CLI on a temp folder, as before.
- The exact exit code and the full report, so a case cannot pass while it also
  breaks a second rule.
- A failing variant names the reason in its title. A passing variant names the
  fix in its title.

## Done when

- Every failure and warning heading in `validate-tests.mjs` has at least two
  failing variants and at least one passing one.
- Every exemption (fake timers for the clock, a spy for the draw, a restore in a
  hook) has a case that proves it, and a case that proves its limit.
- All validator tests pass, and both test files pass the validator.
- `SKILL.md` lists the new rule, and a ticket records the three leaking files.
