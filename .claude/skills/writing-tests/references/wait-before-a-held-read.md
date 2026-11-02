# A held read needs a wait for the state that it checks

Added on 2026-11-02.

**Rule:** In an e2e test, a one-time read held in a variable is correct only
when an awaited step before it waits for the same state that the read checks.

**Apply it:** What, before this read, waits for the state that the read
checks?

- An awaited step waits for that same state: a web-first matcher, a helper that
  ends on one, or a `locator` read of a value that is fixed once the element
  attaches. Keep the read.
- Nothing, or only a fixed sleep: poll the read with `expect.poll`.
- The read wants one moment of a transition: observe that moment, for example
  with a `MutationObserver`. A poll and a one-time read both miss it.

`locator.evaluate` waits for its element. `page.evaluate` does not wait, and
that difference often decides the class.

**Backed in code:** the `held` warning in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` finds the
candidates. It exempts a read that comes after an awaited `expect`.

**Evidence:** software_testing-14 and -15 (strong) say that async wait is a
main cause of flaky JavaScript tests. They grade the failure, not the deciding
question. software_testing-59 (moderate) grades the detector.

**Found by:** `e2e/accessibility.spec.ts:102` before `83fbef2`. A
`page.evaluate` ran right after `goto`, but `main.ts` mounts the app in
`installAuth0(app).finally(…)`. With a tenant set, the mount comes after
`load`, so the read raced the mount. Two more defects came from this count,
and other sections also found them: a read after `waitForTimeout(400)` at
`:66`, and an 80 ms transition probe in `e2e/motion.spec.ts:19`.

**Why no script:** the past hits on 2026-11-02, from snapshots of `ef93af3`
to `cede45e`:

| Class | Count |
|---|---|
| Race: nothing waits for the state before the read | 1 |
| Waited only by a fixed sleep | 1 |
| Transient sample: the read wants one moment of a transition | 1 |
| Waited by an earlier step that the validator cannot see | 3 |
| Locator read of a value fixed once the element attaches | 1 |

The script is right 3 times in 7. It cannot see that a helper such as
`playToGameOver` ends on a visible element, so it cannot tell a waited read
from a race.
