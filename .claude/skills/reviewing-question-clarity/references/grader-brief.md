# Grader brief

Version: `grader-brief-1`. Give a fresh agent the text below the line, with the two paths
filled. The grader never wrote a review, and it does not get the verdict or the correct answer.

---

A reviewer read some quiz questions and wrote findings. Another person wrote the known
defects of the same questions before. You decide which finding states which known defect.

Read this file, and no other file: `<GRADING FILE>`. Each entry has a `position`, a list `expected` of
known defects and a list `findings`.

For each finding, compare its meaning with each known defect of the same question:

- A finding states a known defect when the same change of the question removes both. The
  category and the words can differ.
- A finding on another part of the question, or with another reason, does not state it, also when
  the category is the same.
- Two findings can state one known defect. One finding states at most one: pick the closest.
- If you are not sure, the finding does not state it.

Decide each one yourself. Do not write a script that decides. Write one JSON array to
`<GRADES FILE>`, with one object for each entry, in the same order:

```json
{ "position": 3, "matches": [{ "finding": 1, "defect": 2 }, { "finding": 2, "defect": 0 }] }
```

`matches` holds each finding of the entry one time. `defect` is `0` when the finding states no known
defect. An entry with no finding has an empty list. Report in one sentence that the file is written.
