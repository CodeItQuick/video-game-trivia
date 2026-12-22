export type CitationSource = {
  n: number;
  title: string;
  url: string;
  authors: string;
  // Absent when the ledger gives no year (QUIZ-861).
  year?: number;
};

// One researched claim behind the question. `key` backs the correct answer;
// `distractor` names folklore a wrong answer deliberately encodes. Folklore
// claims carry no sources by design, so `sources` is often empty.
export type PracticeCitation = {
  area: string;
  claimId: string;
  claim: string;
  grade: 'strong' | 'moderate' | 'contested' | 'folklore' | 'unsupported' | 'retired';
  role: 'key' | 'distractor';
  sources: CitationSource[];
};

// What /api/answer-question and /api/question-history return per question.
export type QuestionReviewData = {
  questionText: string;
  answers: string[];
  userAnswerIndex: number;
  correctAnswerIndex: number;
  partialCredit?: number;
  explanation?: string;
  citations?: PracticeCitation[];
  setup?: string;
  // QUIZ-1178. What a report names. Absent on a survey.
  questionerType?: string;
  questionKey?: string;
};