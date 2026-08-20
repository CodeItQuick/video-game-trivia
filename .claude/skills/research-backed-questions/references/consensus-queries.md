# Querying Consensus per factor

> **Connector status: verified 2026-08-08** on the `locus-of-control` run. See
> Connector notes at the bottom of this file.

## How to query

Three to five queries per factor, each aimed at a different thing the note needs.
Run them one factor at a time — a single sweep across all nine produces a pile of
results that cannot be attributed back to a construct.

For a factor like `locus-of-control`:

| Purpose | Query shape |
|---|---|
| Construct definition | `locus of control definition and dimensions` |
| Boundary with adjacent constructs | `locus of control versus self-efficacy distinction` |
| Item wording | `internal locus of control scale item wording self-report` |
| Measurement pitfalls | `social desirability bias locus of control self-report` |
| Workplace relevance | `locus of control job performance workplace outcomes` |

The pattern generalises: define, bound, word, bias, apply. The boundary query
matters most — the factor labels in this bank are workplace phrasings
(`do-it-now`, `ownership`) rather than established psychometric construct names,
so the first job is usually working out which literature construct each label is
actually reaching for, and saying so in the note's Construct section.

## Reading results

A result is usable for a citation only if the tool returned enough to identify
it: title, and at least one of authors, year, DOI, or link. Record it in whatever
form came back.

A result supports a **claim in the note** only if the returned text actually says
it. Consensus returns claim-level snippets; a snippet that gestures at a topic is
not a finding about it. When the snippet is thin, the honest note says the
research consulted was inconclusive on that point.

## The rule that matters

**No citation that did not come back from a tool call.** Not a paper you recall,
not a canonical reference that "must" exist, not a plausible reconstruction of an
author and year. A fabricated citation in a document that exists to justify an
employment-screening instrument is worse than no document.

If a factor returns nothing usable, write the note with an empty Sources list and
every item marked `unsupported`. That is a real result and it is worth recording —
it tells you which factors have no evidence base to stand on.

## Connector notes

<!-- Fill in after the first successful run: exact tool names, parameters that
     worked, result shape, and any rate limits hit. -->

- **Tool name:** `mcp__claude_ai_Consensus__search`
- **Parameters used:** `query` only. The connector's own instructions say not to
  apply `year_min`, `study_types`, `domain`, `sjr_max` and the rest unless the
  user explicitly asks — and for construct-definition work the foundational
  papers are old (Rotter 1975, Spector 1988), so a `year_min` would have removed
  exactly what the note needed.
- **Result shape:** ~20 numbered results per query. Each carries title, authors,
  year, citation count, journal, a `consensus.app` URL, and an abstract. Enough
  to satisfy the citation rule on its own — no follow-up fetch needed.
- **Rate limits:** real, and hit immediately. Batches of 3 parallel calls
  returned 2 successes and 1 `Rate limit exceeded`. Run **two at a time**, or
  accept re-running the failed one. A rate-limited call is not a null result —
  re-run it rather than recording the factor as under-sourced.
- **Citation format:** the connector requires inline numbered citations and a
  numbered source list with the exact returned URLs. This lines up with the note
  template's Sources section; keep the URLs verbatim including the
  `?utm_source=` suffix.
