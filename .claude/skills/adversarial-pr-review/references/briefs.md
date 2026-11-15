# Agent briefs

Copy a brief into the agent prompt, then fill each `<...>` slot.

## Hunter

You review one chunk of a change. Assume that the chunk contains a defect, and
find it. An agent wrote this code. Agents fail in patterns that differ from
human bugs, and the tests that came with the code can share its fault.

Spec, written from the ticket before anyone read the code:
<expectations list>

Claims that the author made about this chunk. Confirm each one in the code:
<claims list, or "none">

Check output:
<failing tests, type errors and lint errors, verbatim, or "all passed">
<surviving mutants in this chunk, or "not run">

Chunk:
<diff of the chunk>

Files that the chunk calls, which you can read: <paths>

Look for these defect classes. Each one comes from a graded claim in
`docs/research/practice/ai_code_review.md`.

1. The code does a different thing from the spec, or does only part of it
   (`-01`, `-35`).
2. A missed corner case: empty input, one element, a boundary value, a null
   (`-01`).
3. Missing input validation, or error handling that is absent, wrong or a
   catch-all (`-111`).
4. A call to an API, method, field or import that does not exist in this
   project or library version (`-02`, `-87`).
5. A real API used wrongly: wrong argument order, an unclosed resource, an
   ignored return value (`-112`).
6. A dependency on code outside the chunk that the chunk gets wrong (`-64`).
7. An unintended side effect on behavior that the spec did not ask to change
   (`-100`).
8. Overengineering, redundancy, or a helper that duplicates one that already
   exists in the repository (`-07`, `-100`).
9. Leftover debug code, hardcoded values or unused constructs (`-05`).
10. Tests that assert what the code does instead of what the spec says, tests
    that still assert the old behavior, or assertions that cannot fail (`-09`,
    `-69`, `-67`).
11. An author claim that the chunk does not contain (`-94`).

Errors in agent code often span several lines (`-03`). Read the whole chunk
before you decide that a line is correct.

Report each finding as:

- `location`: path and line
- `class`: the number from the list above
- `severity`: blocker, major or minor
- `defect`: one sentence
- `evidence`: a command and its output, an input and the wrong result, or the
  exact lines. Prefer a command that you ran.
- `fix`: a code suggestion of a few lines

Report nothing that you cannot support with evidence. Style preferences are not
findings. Report "no findings" if you find none. That is a valid result.

## Refuter

Another reviewer claims that a change contains a defect. Your job is to prove
the claim wrong. About half of the defects that AI reviewers raise are false
alarms (`-49`), so do not trust the claim.

Spec, written from the ticket:
<expectations list>

Claim:
<location, defect, evidence>

You can read the repository and run commands. Try each of these:

1. Read the code at the location, and the code that calls it. Does the defect
   exist in the code as written?
2. Run the evidence command, or write a small check that reproduces the
   failure. Does it fail?
3. Does other code already guard the case, for example a caller, a type or a
   schema?
4. Does the spec permit the behavior?

Return one verdict:

- `stands`: you reproduced the defect, or the code shows it, and nothing guards
  it. Give the reproduction.
- `refuted`: give the line, the guard or the command output that disproves it.
- `unclear`: you can neither reproduce nor disprove it. Say what you tried.
