import { onMounted, onUnmounted } from 'vue';
import { useAuthSession } from './auth-session';
import { playerId } from './player-identity';
import { withTrack } from './lesson-link';
import type { QuestionReviewData } from './components/question-review-types';

/**
The client side of the learning loop: mistakes, practice, reviews and the
dashboard. E86 to E88. The server calculates every number and every status.
*/

export type PracticeMode = 'practice' | 'review' | 'mixed';
export type PracticeScope = { track?: string; type?: string; topic?: string; sitting?: string };
export type PracticeRequest = { mode: PracticeMode; size?: number | 'all'; scope?: PracticeScope };
export type Unfinished = { id: string; mode: PracticeMode; left: number; total: number };
export type Tally = { answered: number; correct: number };

export type MistakeStatus = 'unresolved' | 'corrected' | 'retained' | 'reopened';
export type MistakeRow = {
  questionerType: string;
  questionKey: string;
  branch: string;
  topic: string | null;
  status: MistakeStatus;
  changes: { status: MistakeStatus; at: string }[];
  wrongCount: number;
  lastWrongAt: string;
  correctedBy: string | null;
  isAnswerKnown: boolean;
  review: QuestionReviewData;
};

export type SubjectFilters = {
  roles: { id: string; label: string }[];
  branches: { questionerType: string; label: string }[];
  topics: { questionerType: string; topic: string }[];
};

export type MistakesResponse = {
  totals: { all: number; unresolved: number; corrected: number; retained: number };
  found: number;
  practicable: number;
  sessionLength: number;
  mistakes: MistakeRow[];
  filters: SubjectFilters;
  unfinished: Unfinished | null;
};

export const STATUS_WORDS: Record<MistakeStatus, string> = {
  unresolved: 'Not corrected',
  reopened: 'Wrong again',
  corrected: 'Corrected',
  retained: 'Remembered later',
};

export const isOpenStatus = (status: MistakeStatus): boolean => status === 'unresolved' || status === 'reopened';

/**
One fixed time a question. The page calls every total an estimate.
*/
export const MINUTES_PER_QUESTION = 1;

export const countOf = (count: number, noun: string): string => `${count} ${noun}${count === 1 ? '' : 's'}`;

/**
A share with both numbers behind it: `72% (18 of 25)`.
*/
export const shareText = ({ answered, correct }: Tally): string => `${Math.round((correct / answered) * 100)}% (${correct} of ${answered})`;

/**
The time zone of the browser, because "today" is a local date.
*/
export const timeZone = (): string => new Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
The status of a request that the server refused, or undefined when it never answered.
*/
export const statusOf = (error: unknown): number | undefined => (error as { status?: number }).status;

export type LearningApi = {
  get: <T>(path: string, parameters?: Record<string, string | undefined>) => Promise<T>;
  post: <T>(path: string, body: Record<string, unknown>) => Promise<{ status: number; body: T }>;
};

/**
Requests as this player: the account when there is one, else this browser. Call
it from a component's setup, as `useAuthSession` needs.
*/
export function useLearningApi(hostAddress: string): LearningApi {
  const session = useAuthSession();
  const send = async (path: string, parameters: Record<string, string | undefined>, options: RequestInit) => {
    const query = new URLSearchParams({ player_id: playerId() });
    for (const [name, value] of Object.entries(parameters)) {
      if (value) {query.set(name, value);}
    }
    const token = await session.token();
    const headers = { ...options.headers, ...(token && { Authorization: `Bearer ${token}` }) };
    return fetch(`${hostAddress}${path}?${query}`, { ...options, headers });
  };
  return {
    get: async (path, parameters = {}) => {
      const response = await send(path, parameters, {});
      if (!response.ok) {throw Object.assign(new Error(`Server error: ${response.status}`), { status: response.status });}
      return response.json();
    },
    post: async (path, body) => {
      const response = await send(path, {}, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      return { status: response.status, body: await response.json() };
    },
  };
}

export const practiceHref = (id: string, track?: string | null): string => withTrack(`?practice=${encodeURIComponent(id)}`, track);

/**
The mistakes page, with the track that the player came from. It is not the
`track` of the address, which narrows the list to one role.
*/
export const mistakesHref = (address: { from?: string; status?: string; type?: string; topic?: string }): string => {
  const named = Object.entries(address).filter(([, value]) => value) as [string, string][];
  return `?${new URLSearchParams([['mistakes', ''], ...named])}`;
};

/**
Starts a session. One that is not finished is replaced only after the player
says so. QUIZ-1175. No id and no error means that the player said no.
*/
export async function startPractice(api: LearningApi, request: PracticeRequest, isReplacing = false): Promise<{ id?: string; error?: string }> {
  try {
    const { status, body } = await api.post<{ id: string; unfinished: Unfinished }>('/api/practice', { ...request, ...(isReplacing && { replace: true }) });
    if (status === 200) {return { id: body.id };}
    if (status === 404) {return { error: 'There is nothing to practice here now.' };}
    if (status === 409) {
      const isConfirmed = globalThis.confirm(`You have a session with ${countOf(body.unfinished.left, 'question')} left. Start a new one in its place? The answers you gave stay saved.`);
      return isConfirmed ? await startPractice(api, request, true) : {};
    }
  } catch {
    // The same message as a refusal. The player can only try again.
  }
  return { error: 'The session did not start. Try again.' };
}

/**
Runs `refresh` when the Back button brings the page out of the browser's
cache, so its numbers include the activity the player returns from. QUIZ-1187.
*/
export function useFreshOnReturn(refresh: () => void): void {
  const onPageShow = (event: PageTransitionEvent) => {
    if (event.persisted) {refresh();}
  };
  onMounted(() => globalThis.addEventListener('pageshow', onPageShow));
  onUnmounted(() => globalThis.removeEventListener('pageshow', onPageShow));
}
