import type { PracticeCitation } from './question-review-types';

// Green and red already mean correct and incorrect on this screen, so grades
// use a separate range. 'contested' must look hedged: the ledger uses it for
// claims where the evidence genuinely disagrees.
export const gradeClass = (grade: PracticeCitation['grade']) => ({
  strong: 'bg-sky-500/30 text-sky-900',
  moderate: 'bg-indigo-500/30 text-indigo-900',
  contested: 'bg-amber-500/30 text-amber-900',
  folklore: 'bg-gray-500/30 text-gray-900',
  unsupported: 'bg-gray-500/30 text-gray-900',
  retired: 'bg-gray-500/30 text-gray-900',
}[grade]);
