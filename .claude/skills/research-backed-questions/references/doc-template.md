# Research note template

One file per factor at `docs/research/work-style/<factor>.md`, where `<factor>` is
the `WorkStyleFactorTag` (e.g. `locus-of-control.md`).

The item table is the payload. Everything above it exists to make the verdicts in
that table defensible.

---

```markdown
# <Factor Label>

- **Factor tag:** `<factor-tag>`
- **Bank file:** `domain/src/work-style-questions/<file>.ts`
- **Researched:** YYYY-MM-DD
- **Sources consulted:** N (see Sources)

## Construct

What this factor is, in two or three sentences, as the literature defines it —
not as the label suggests. Where the research draws a boundary the label does
not (locus of control is not the same as self-efficacy; conscientiousness is not
the same as attention to detail), say so explicitly. This is the definition
every verdict below is measured against.

## What the research supports

Three to six bullets. Each one cites a source by its number below. Cover only
what bears on item wording or scoring:

- Established facets or sub-dimensions of the construct
- Known measurement pitfalls (social desirability, acquiescence, self-report ceiling)
- Findings on item phrasing — first person, frequency vs agreement, behavioural
  vs attitudinal framing
- Anything about reverse-scored items for this construct specifically

## Item-design implications

What the above means for this bank, concretely. This is the bridge between the
literature and the verdict column — if an implication does not change how an
item should be written, leave it out.

## Item review

All 11 items, in bank order. Verdict is one of:

| Verdict | Meaning |
|---|---|
| `supported` | Measures the construct as defined, in a form the research supports |
| `weak` | Plausibly on-construct but poorly worded for it — ambiguous, double-barrelled, or attitudinal where behavioural is called for |
| `off-construct` | Measures something adjacent but different from the factor |
| `unsupported` | No basis found either way — the research consulted does not speak to it |

| # | Item | Rev | Verdict | Note | Source |
|---|---|---|---|---|---|
| 1 | <verbatim item text> | no | supported | <one sentence> | [2] |

`unsupported` is a legitimate and expected verdict. It means the research was
silent, not that the item is bad — do not upgrade it to `weak` to look decisive.

## Flagged for revision

Only the `weak` and `off-construct` rows, restated as a numbered list with a
proposed direction for each. **Proposed direction, not replacement text** — this
skill flags, it does not rewrite. Replacement wording is a separate, explicitly
requested pass.

## Open questions

Anything the research raised that this note cannot settle — including questions
about the instrument as a whole rather than individual items.

## Sources

Numbered, in the form the connector returned them. Title, authors, year, and
link or DOI exactly as given. Nothing in this list that did not come back from a
tool call.

1. ...
```
