import absentValues from '../../src/absent.json';
import type { MistakeRow } from '../../src/learning';

const { absent } = absentValues;

/**
What the learning routes send. The shapes are the ones that
`server/src/learning-routes.js` answers.
*/
export const review = (questionText: string, userAnswerIndex = 0) => ({
  questionerType: 'llm-fundamentals',
  questionKey: `key-${questionText}`,
  questionText,
  setup: '',
  answers: ['Answer A', 'Answer B', 'Answer C', 'Answer D'],
  userAnswerIndex,
  correctAnswerIndex: 1,
  explanation: 'B, because a sample differs.',
  citations: [],
});

export const mistake = (questionText: string, fields: Partial<MistakeRow> = {}): MistakeRow => ({
  questionerType: 'llm-fundamentals',
  questionKey: `key-${questionText}`,
  branch: 'How LLMs Work',
  topic: 'Sampling & Reproducibility',
  status: 'unresolved',
  changes: [{ status: 'unresolved', at: '2026-06-01T12:00:00.000Z' }],
  wrongCount: 1,
  lastWrongAt: '2026-06-01T12:00:00.000Z',
  correctedBy: absent,
  isAnswerKnown: true,
  review: review(questionText),
  ...fields,
});

export const FILTERS = {
  roles: [{ id: 'ai-assisted-developer', label: 'AI-Assisted Developer' }],
  branches: [{ questionerType: 'llm-fundamentals', label: 'How LLMs Work' }, { questionerType: 'prompting', label: 'Prompting' }],
  topics: [
    { questionerType: 'llm-fundamentals', topic: 'Sampling & Reproducibility' },
    { questionerType: 'prompting', topic: 'Chain of Thought' },
  ],
};

export const listing = (mistakes: MistakeRow[], fields: Record<string, unknown> = {}) => ({
  totals: { all: mistakes.length, unresolved: mistakes.length, corrected: 0, retained: 0 },
  found: mistakes.length,
  practicable: mistakes.length,
  mistakes,
  filters: FILTERS,
  unfinished: absent,
  ...fields,
});

export const UNFINISHED = { id: 'practice-old', mode: 'practice', left: 3, total: 5 };
