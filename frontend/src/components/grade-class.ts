import type { PracticeCitation } from './question-review-types';

// Green and red already mean correct and incorrect on this screen, so grades
// use a separate range. 'contested' must look hedged: the ledger uses it for
// claims where the evidence genuinely disagrees.
export const gradeClass = (grade: PracticeCitation['grade']) => ({
  strong: 'bg-surface border border-grade-strong text-grade-strong',
  moderate: 'bg-surface border border-grade-moderate text-grade-moderate',
  contested: 'bg-surface border border-grade-contested text-grade-contested',
  folklore: 'bg-surface border border-grade-folklore text-grade-folklore',
  unsupported: 'bg-surface border border-grade-unsupported text-grade-unsupported',
  retired: 'bg-surface border border-grade-retired text-grade-retired',
}[grade]);
