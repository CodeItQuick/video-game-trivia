/**
QUIZ-1407. The answers to "Do you buy it?", in the order of the bars. A bet is the index of one.
*/
export const BET_ANSWERS = ['No way', 'I doubt it', 'No idea', 'I think so', 'Certain'];

/**
The bet this browser made on each lesson. A missing or broken value reads as no bet.
*/
const BET_PREFIX = 'quiz.lessonBet.';
const storageKey = (lessonId: string) => `${BET_PREFIX}${lessonId}`;

export function rememberBet(lessonId: string, index: number): void {
  try {
    const key = storageKey(lessonId);
    const storedBet = String(index);
    localStorage.setItem(key, storedBet);
  } catch {
    // Private mode or full storage. The strip shows only the belief.
  }
}

export function rememberedBet(lessonId: string): number | undefined {
  try {
    const key = storageKey(lessonId);
    const storedBet = localStorage.getItem(key);
    const index = BET_ANSWERS.findIndex((_answer, answerIndex) => String(answerIndex) === storedBet);
    return index === -1 ? undefined : index;
  } catch {
    return undefined;
  }
}

/**
A reset forgets the bets too, as it forgets the steps. QUIZ-1193.
*/
export function forgetBets(): void {
  try {
    const keys = Object.keys(localStorage).filter(key => key.startsWith(BET_PREFIX));
    for (const key of keys) {localStorage.removeItem(key);}
  } catch {
    // Private mode. There is nothing stored to forget.
  }
}
