/**
The cover of each subject. E108, docs/design/catalogue.md.

A cover is drawn on a canvas 320 wide and 200 high, and its shapes are drawn in
order, so a later shape lies over an earlier one. A shape with a `lineWidth` is
drawn as a line, and a shape without one is filled.
*/
export type CoverFamily = 'navy' | 'teal' | 'wine';
export type CoverTone = 'base' | 'mid' | 'light' | 'highlight';
export type CoverShape = { tone: CoverTone; path: string; lineWidth?: number };
export type Cover = { family: CoverFamily; shapes: CoverShape[] };

/**
Keyed by branch id, which is also the `questionerType` of these twelve quizzes.
*/
const COVERS: Record<string, Cover> = {
  'llm-fundamentals': {
    family: 'navy',
    shapes: [
      { tone: 'light', path: 'M28 166h26v34h-26z' },
      { tone: 'mid', path: 'M66 134h26v66h-26z' },
      { tone: 'highlight', path: 'M104 44h26v156h-26z' },
      { tone: 'mid', path: 'M142 142h26v58h-26z' },
      { tone: 'light', path: 'M180 160h26v40h-26z' },
      { tone: 'mid', path: 'M218 173h26v27h-26z' },
      { tone: 'light', path: 'M256 182h26v18h-26z' },
    ],
  },
  prompting: {
    family: 'navy',
    shapes: [
      { tone: 'mid', path: 'M60 44h200v170h-200z' },
      { tone: 'light', path: 'M90 84l32 30l-32 30', lineWidth: 13 },
      { tone: 'highlight', path: 'M140 136h74v13h-74z' },
    ],
  },
  'context-retrieval': {
    family: 'navy',
    shapes: [
      { tone: 'mid', path: 'M34 74h35v140h-35z' },
      { tone: 'light', path: 'M77 83h35v140h-35z' },
      { tone: 'mid', path: 'M120 92h35v140h-35z M206 83h35v140h-35z' },
      { tone: 'light', path: 'M249 92h35v140h-35z' },
      { tone: 'highlight', path: 'M163 28h35v132h-35z' },
    ],
  },
  'llm-evaluation': {
    family: 'navy',
    shapes: [
      { tone: 'mid', path: 'M76 100a84 84 0 1 0 168 0a84 84 0 1 0 -168 0z' },
      { tone: 'light', path: 'M102 100a58 58 0 1 0 116 0a58 58 0 1 0 -116 0z M128 100a32 32 0 1 0 64 0a32 32 0 1 0 -64 0z', lineWidth: 8 },
      { tone: 'highlight', path: 'M171 82a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z' },
    ],
  },
  'llm-apis': {
    family: 'teal',
    shapes: [
      { tone: 'light', path: 'M0 56H140 M0 100H140 M0 144H140', lineWidth: 8 },
      { tone: 'mid', path: 'M118 30h84v140h-84z' },
      { tone: 'highlight', path: 'M202 100H320', lineWidth: 14 },
    ],
  },
  'agentic-coding': {
    family: 'teal',
    shapes: [
      { tone: 'light', path: 'M100 100a60 60 0 1 0 120 0a60 60 0 1 0 -120 0z', lineWidth: 8 },
      { tone: 'mid', path: 'M138 40a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z M78 100a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z M138 160a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z' },
      { tone: 'highlight', path: 'M198 100a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z' },
    ],
  },
  'agent-specs': {
    family: 'teal',
    shapes: [
      { tone: 'mid', path: 'M0 40H320 M0 80H320 M0 120H320 M0 160H320 M40 0V200 M80 0V200 M120 0V200 M160 0V200 M200 0V200 M240 0V200 M280 0V200', lineWidth: 1.5 },
      { tone: 'highlight', path: 'M200 80h40v80h-40z' },
      { tone: 'light', path: 'M80 40H240V160H80z M160 40V160 M80 120H160 M200 80H240 M200 80V160', lineWidth: 6 },
    ],
  },
  'ai-security': {
    family: 'teal',
    shapes: [
      { tone: 'mid', path: 'M160 18l72 24v56c0 44 -32 70 -72 84c-40 -14 -72 -40 -72 -84v-56z' },
      { tone: 'light', path: 'M160 44.2l49 16.3v38.1c0 29.9 -21.8 47.6 -49 57.1c-27.2 -9.5 -49 -27.2 -49 -57.1v-38.1z', lineWidth: 8 },
      { tone: 'highlight', path: 'M160 75.4l21.6 7.2v16.8c0 13.2 -9.6 21 -21.6 25.2c-12 -4.2 -21.6 -12 -21.6 -25.2v-16.8z' },
    ],
  },
  'ai-code-review': {
    family: 'wine',
    shapes: [
      { tone: 'mid', path: 'M28 26h210v14h-210z M28 52h150v14h-150z M28 78h200v14h-200z M28 104h120v14h-120z M28 130h190v14h-190z M28 156h168v14h-168z' },
      { tone: 'base', path: 'M170 96a44 44 0 1 0 88 0a44 44 0 1 0 -88 0z' },
      { tone: 'highlight', path: 'M188 89h52v14h-52z' },
      { tone: 'light', path: 'M170 96a44 44 0 1 0 88 0a44 44 0 1 0 -88 0z', lineWidth: 10 },
      { tone: 'light', path: 'M246 128L284 166', lineWidth: 14 },
    ],
  },
  'ai-workflow': {
    family: 'wine',
    shapes: [
      { tone: 'mid', path: 'M24 158h55v160h-55z' },
      { tone: 'light', path: 'M79 132h55v160h-55z' },
      { tone: 'mid', path: 'M134 106h55v160h-55z' },
      { tone: 'light', path: 'M189 80h55v160h-55z' },
      { tone: 'mid', path: 'M244 54h55v160h-55z' },
      { tone: 'highlight', path: 'M255 32a16 16 0 1 0 32 0a16 16 0 1 0 -32 0z' },
    ],
  },
  'vibe-coding': {
    family: 'wine',
    shapes: [
      { tone: 'mid', path: 'M-20 56c30 -44 60 -44 90 0s60 44 90 0s60 -44 90 0s60 44 90 0s60 -44 90 0', lineWidth: 14 },
      { tone: 'light', path: 'M-20 90c30 -44 60 -44 90 0s60 44 90 0s60 -44 90 0s60 44 90 0s60 -44 90 0', lineWidth: 14 },
      { tone: 'highlight', path: 'M-20 124c30 -44 60 -44 90 0s60 44 90 0s60 -44 90 0s60 44 90 0s60 -44 90 0', lineWidth: 14 },
      { tone: 'mid', path: 'M-20 158c30 -44 60 -44 90 0s60 44 90 0s60 -44 90 0s60 44 90 0s60 -44 90 0', lineWidth: 14 },
    ],
  },
  'ai-governance': {
    family: 'wine',
    shapes: [
      { tone: 'light', path: 'M160 24L280 72H40z' },
      { tone: 'mid', path: 'M62 84h26v80h-26z M119 84h26v80h-26z' },
      { tone: 'highlight', path: 'M176 84h26v80h-26z' },
      { tone: 'mid', path: 'M233 84h26v80h-26z' },
      { tone: 'light', path: 'M40 172h240v12h-240z' },
    ],
  },
};

/**
For a subject with no drawing of its own, such as those of a hidden track.
*/
const PLAIN_COVER: Cover = {
  family: 'navy',
  shapes: [
    { tone: 'mid', path: 'M76 100a84 84 0 1 0 168 0a84 84 0 1 0 -168 0z' },
    { tone: 'highlight', path: 'M138 100a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z' },
  ],
};

export const coverFor = (subjectId: string): Cover => COVERS[subjectId] ?? PLAIN_COVER;
