import type { TrackBranch } from './track-branch';

/**
QUIZ-1397. The shelves of each track, by track id, with the subject ids in the
order of docs/design/catalogue.md.
*/
const SHELVES: Record<string, { title: string; subjects: string[] }[]> = {
  'ai-assisted-developer': [
    { title: 'Understand the model', subjects: ['llm-fundamentals', 'prompting', 'context-retrieval', 'llm-evaluation'] },
    { title: 'Build with it', subjects: ['llm-apis', 'agentic-coding', 'agent-specs', 'ai-security'] },
    { title: 'Work with it every day', subjects: ['ai-code-review', 'ai-workflow', 'vibe-coding', 'ai-governance'] },
  ],
};

export type Shelf = { title: string; branches: TrackBranch[] };

/**
The subjects of a track on their shelves. A subject on no shelf is never lost: it
goes on a last one. An empty shelf is left out.
*/
export const shelvesOf = (trackId: string, branches: TrackBranch[]): Shelf[] => {
  const named = SHELVES[trackId];
  if (!named) {return [{ title: 'Subjects', branches }];}
  const shelves = named.map(({ title, subjects }) => ({
    title,
    branches: subjects.flatMap(subject => branches.filter(branch => branch.id === subject)),
  }));
  const placed = new Set(named.flatMap(shelf => shelf.subjects));
  const others = branches.filter(branch => !placed.has(branch.id));
  const allShelves = [...shelves, { title: 'More subjects', branches: others }];
  return allShelves.filter(shelf => shelf.branches.length > 0);
};
