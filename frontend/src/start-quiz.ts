import { playerId } from './player-identity';
import absentValues from './absent.json';

const { absent } = absentValues;

/**
Starting a sitting, in one place. QUIZ-120 gave it a second caller: a role
track node starts the same quiz the lobby card does, and a second copy of
this would be a second set of messages for the same three refusals.
*/
export type StartedQuiz = {
  sessionId: string | null;
  error: string | null;
  /**
  The bank was spent and has come round again. QUIZ-155: not an error, so a
  caller shows it beside the sitting rather than instead of one.
  */
  notice?: string;
};

const refused = (error: string): StartedQuiz => ({ sessionId: absent, error });

const RECYCLED_NOTICE =
  'You have answered every question here. They come round again, and only a changed answer moves your score.';

/**
QUIZ-074. The player id is what makes a second sitting new questions rather than a rerun.
*/
/**
QUIZ-135. The token is passed in rather than read here, because the Auth0
composable only works inside a component's setup and this is not one. A
caller with no session passes nothing and the request is anonymous.
*/
export async function startQuiz(
  hostAddress: string,
  questionerType: string,
  draftedTags: string[] = [],
  token?: string | null,
): Promise<StartedQuiz> {
  const tags = draftedTags.length > 0
    ? `&tags=${draftedTags.map(tag => encodeURIComponent(tag)).join(',')}`
    : '';

  try {
    // Spread rather than a second argument, so an anonymous request is the
    // one-argument call it has always been.
    const response = await fetch(
      `${hostAddress}/api/?questioner_type=${questionerType}&player_id=${playerId()}${tags}`,
      ...(token ? [{ headers: { Authorization: `Bearer ${token}` } }] : []),
    );
    if (!response.ok) {throw new Error(`Server error: ${response.status}`);}
    const started = await response.json();

    if (started?.bankExhausted) {
      return refused('You have answered every question in this quiz. Try another one.');
    }

    // QUIZ-078. The picks are the problem, not the bank, so the message asks for
    // a different pick rather than a different quiz.
    if (started?.tooFewQuestions) {
      return refused('Those topics do not hold enough questions for a full sitting. Pick another one.');
    }

    if (started?.gameInstanceMade && started.sessionId) {
      return {
        sessionId: started.sessionId,
        error: absent,
        ...(started.recycled && { notice: RECYCLED_NOTICE }),
      };
    }

    return refused('Failed to start game. Please try again.');
  } catch {
    return refused('Failed to start game. Please try again.');
  }
}
