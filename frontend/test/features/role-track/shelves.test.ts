import { describe, expect, it } from 'vitest';
import { shelvesOf } from '../../../src/features/role-track/shelves';
import type { TrackBranch } from '../../../src/features/role-track/track-branch';
import { unbuiltBranchStanding } from '../../fixtures/api.json';

const subject = (id: string): TrackBranch => ({ id, label: id, dependsOn: [], ...unbuiltBranchStanding });

const namesOn = (trackId: string, ids: string[]) => {
  const branches = ids.map(id => subject(id));
  const shelves = shelvesOf(trackId, branches);
  return shelves.map(shelf => [shelf.title, shelf.branches.map(branch => branch.id)]);
};

// The branch ids of domain/src/role-track.ts, in the order that the server sends.
const AI_ASSISTED = [
  'llm-fundamentals', 'prompting', 'context-retrieval', 'llm-evaluation', 'ai-code-review', 'ai-workflow',
  'vibe-coding', 'llm-apis', 'agentic-coding', 'agent-specs', 'ai-security', 'ai-governance',
];
const BACKEND = [
  'fundamentals', 'agile', 'software-testing', 'databases', 'api-design', 'code-quality',
  'concurrency', 'security', 'devops', 'system-design', 'observability',
];

describe('the shelves of a track (QUIZ-1397)', () => {
  it('puts each of the twelve subjects on one shelf, in the order of the shelf', () => {
    const shelves = namesOn('ai-assisted-developer', AI_ASSISTED);

    expect(shelves).toEqual([
      ['Understand the model', ['llm-fundamentals', 'prompting', 'context-retrieval', 'llm-evaluation']],
      ['Build with it', ['llm-apis', 'agentic-coding', 'agent-specs', 'ai-security']],
      ['Work with it every day', ['ai-code-review', 'ai-workflow', 'vibe-coding', 'ai-governance']],
    ]);
  });

  it('puts a subject that it does not know on a last shelf, and leaves out an empty one', () => {
    const shelves = namesOn('ai-assisted-developer', ['new-subject', 'prompting']);

    expect(shelves).toEqual([
      ['Understand the model', ['prompting']],
      ['More subjects', ['new-subject']],
    ]);
  });

  it('gives a track with no shelves one, with its eleven subjects in the order of the server', () => {
    const shelves = namesOn('backend-developer', BACKEND);

    expect(shelves).toEqual([['Subjects', [
      'fundamentals', 'agile', 'software-testing', 'databases', 'api-design', 'code-quality',
      'concurrency', 'security', 'devops', 'system-design', 'observability',
    ]]]);
  });
});
