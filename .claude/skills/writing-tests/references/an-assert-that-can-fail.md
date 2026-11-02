# An assert must be able to fail

Added on 2026-11-02.

**Rule:** A weak matcher is correct only when presence, sign or range is the
whole promise. Every other weak assert either checks less than the test knows,
or it cannot fail at all.

**Apply it:** Name one wrong value that this assert rejects. If you cannot name
one, the assert is dead: rewrite it. If the test controls every input, assert
the exact value. If an input comes from a random draw or the clock, control
that input first, as "Fixing the shapes" in `SKILL.md` says. Then check the
title: does an assert in the test check the property that the title names?

**Example:** before `cede45e`, `e2e/motion.spec.ts:82` held
`expect(s.animationName ?? s.duration).toBeTruthy()`. The object has the key
`name`, not `animationName`, so `??` always gave `duration`, a string such as
`'0s'`. A string is truthy, so the assert could not fail.

**Backed in code:** the `weak` warning in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` finds eight weak
matcher shapes and a boolean collapsed by `every`, `some` or `has`. It does not
flag `toBeTypeOf`, `expect.any(String)`, `expect.stringMatching(/./)` or
`not.toHaveLength(0)` (QUIZ-529).

**Evidence:** software_testing-100 (moderate) says that written asserts observe
less state than they can, and software_testing-97 (strong) says that more
asserts find more faults. software_testing-99 (moderate) limits the rule: a
check on part of the output finds nearly as many failures as a check on all of
it. So a presence check stays where presence is the whole promise.
software_testing-59 (moderate) grades the detector.

**Found by:** QUIZ-527. `domain/tests/leadership-questioner.test.ts:15`,
"never runs out of questions during a sitting", reads the categories. A dry
pool still gives a category, so blank stems go unseen. It survives at HEAD.
The count also found the `motion.spec.ts:82` assert above, and QUIZ-528.

**Why no script:** 114 distinct asserts on 2026-11-02, from snapshots of
`85a3eb6` to `726cd91`:

| Class | Count |
|---|---|
| Uncontrolled: the exact value comes from a random draw or the clock | 31 |
| Collapsed: the predicate is right, and a failure shows only `false` | 27 |
| Knowable: the test fixes the exact value and checks less | 23 |
| Contract: presence, sign or range is the whole promise | 15 |
| Guard: a later assert checks the same subject exactly | 10 |
| Vacuous, carried: cannot fail, but another assert checks the title | 5 |
| Defect: cannot fail, or the title names a property that nothing checks | 3 |

Two independent tables agreed on 57 of 114. The split was the defect bar.
"A realistic wrong value passes" is the warning's own target, and it holds for
almost every knowable hit. The bar here is narrower: the assert cannot fail,
or the title names a property that nothing checks.

The collapsed hits are the exception: the script was right on 27 of 30. That
part can become its own validator section.
