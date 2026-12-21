/**
E78. One finished quiz sitting, and the summary of a list of them, as
`/api/track` sends them.
*/
export const attemptAt = (correct: number, finishedAt = '2026-12-19T09:12:00.000Z') => ({ correct, total: 10, finishedAt });

export const summaryOf = (attempts: ReturnType<typeof attemptAt>[]) => ({ attempts: attempts.length, latest: attempts[0]!, best: attempts[0]!, history: attempts });
