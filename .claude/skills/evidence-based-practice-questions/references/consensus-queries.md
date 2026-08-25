# Querying Consensus per area

## The rule that matters

**No citation that did not come back from a tool call.** Not a paper you recall,
not a canonical reference that "must" exist, not a plausible reconstruction of
an author and year. A fabricated citation in a document that exists to justify
an employment-screening instrument is worse than no document.

If an area returns nothing usable, that is a finding. Record the claim as
`unsupported` with an empty Sources cell.

## Connector notes

- **Tool:** `mcp__claude_ai_Consensus__search`
- **Parameters:** `query` only. Do not set `year_min`, `study_types`, `domain`
  or `sjr_max`, since the foundational delivery-performance work is not recent, and
  a year filter removes exactly what a landscape pass needs.
- **Rate limits are real.** Run **two queries at a time**. Batches of three
  reliably return one `Rate limit exceeded`. A rate-limited call is not a null
  result, so re-run it rather than recording the area as under-sourced.
- **Result shape:** ~20 numbered results per query with title, authors, year,
  citation count, journal, a `consensus.app` URL and an abstract. Enough to
  satisfy the citation rule without a follow-up fetch.
- Keep URLs verbatim, including the `?utm_source=` suffix.

## Queries by maturity level

The level determines what to ask, which is what stops a second pass from
repeating the first.

| Level | Query shape | Aim |
|---|---|---|
| **L1** landscape | `<area> practices outcomes empirical study`, `<area> systematic literature review` | Enumerate what claims exist |
| **L2** graded | One query per claim, phrased as the claim: `trunk based development delivery performance` | Find support or its absence |
| **L3** bounded | `<claim> moderating factors team size context` | Find where it stops holding |
| **L4** question-ready | None, since L4 is a mapping pass over the bank, not a research pass |

**Before running anything, read the ledger's `### Queries already run` list. A
run must not repeat a logged query.** If every useful query for the current
level is already logged, the area is done at that level, so advance it.

## Reading results

A result is usable for a citation only if the tool returned enough to identify
it: title, plus at least one of authors, year, DOI or link.

A result supports a **claim** only if the returned text actually says it.
Consensus returns claim-level snippets; a snippet that gestures at a topic is
not a finding about it. When the snippet is thin, grade the claim `unsupported`
rather than `moderate`.