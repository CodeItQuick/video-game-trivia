import { describe, expect, it } from 'vitest';
import { coverFor } from '../src/subject-covers';

const PLAIN_PATHS = [
  'M76 100a84 84 0 1 0 168 0a84 84 0 1 0 -168 0z',
  'M138 100a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z',
];

const pathsOf = (subject: string) => coverFor(subject).shapes.map(shape => shape.path);

// The branch ids of the AI-Assisted Developer track, in domain/src/role-track.ts.
const SUBJECTS = [
  'llm-fundamentals', 'prompting', 'context-retrieval', 'llm-evaluation',
  'llm-apis', 'agentic-coding', 'agent-specs', 'ai-security',
  'ai-code-review', 'ai-workflow', 'vibe-coding', 'ai-governance',
];

describe('the cover of a subject (QUIZ-1394)', () => {
  it.each(SUBJECTS)('draws %s, and not the plain cover', subject => {
    expect(pathsOf(subject)).not.toEqual(PLAIN_PATHS);
  });

  it('draws no two of the twelve alike', () => {
    const drawings = SUBJECTS.map(subject => pathsOf(subject).join(' '));

    expect(new Set(drawings).size).toBe(12);
  });

  it('gives a subject with no drawing the plain cover', () => {
    expect(pathsOf('databases')).toEqual(PLAIN_PATHS);
  });
});
