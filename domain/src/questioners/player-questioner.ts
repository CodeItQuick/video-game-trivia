import { QuestionerFactory, REGISTERED_QUESTIONER_TYPES } from './questioner-factory.js';
import { TieredQuestioner } from './tiered-questioner.js';
import { RoleTrackQuestioner, type SampledBranch } from './role-track-questioner.js';
import type { IQuestioner } from './questioner-interface.js';
import { Question } from '../question.js';
import { questionKey } from '../question-key.js';

/**
What a sitting gets from this file: the questioner, how many unseen questions
are left, and whether that is too few to fill a sitting. `remaining` is
undefined when the quiz does not filter. QUIZ-884.
*/
export type PlayerSitting = {
    questioner: IQuestioner;
    remaining: number | undefined;
    exhausted: boolean;
};

/**
The two reads `roleTrackForPlayer` makes of a player's history. The server
passes its store, so this file knows nothing about Postgres. QUIZ-884.
*/
export type AnsweredStore = {
    keysFor(playerId: string, questionerType: string): Promise<Set<string>>;
    wrongKeysFor(playerId: string, questionerType: string): Promise<Set<string>>;
};

/**
How many of a player's wrong answers one sitting may bring back. QUIZ-079.

A sitting serves 10, so at most three of them are questions the player has
already met and seven are unseen. The queue therefore cannot crowd out the
bank, which is what would turn a quiz into a drill of the same four
questions until they are memorised.
*/
export const REQUEUE_LIMIT = 3;

/**
How many topics a player may draft. QUIZ-078.

QUIZ-161 cut it from three to two. A bank carries five or six categories, so
three of them is half the bank: that is a filter rather than a choice, and
the narrower the pick the more the sitting measures what the player asked
for. Two of six is forty questions once each category holds twenty.
*/
export const MAX_DRAFTED_TAGS = 2;

/**
A questioner with the questions this player has already answered taken out.
QUIZ-074.

Returns `{ questioner, remaining, exhausted }`. `remaining` is how many
questions the player has never seen, or undefined when the quiz does not filter.

`exhausted` is what is left being too small to fill a sitting. An empty tier
is not the test: QUIZ-074 taught `TieredQuestioner` to draw from the nearest
stocked tier, because a tier can empty inside a single sitting and a blank
question was reachable in normal play.

**Only a tiered quiz filters.** A Likert survey measures the person rather
than teaching them, so re-asking it is the point; and its questioners hold a
fixed number of items per factor, an invariant
`work-style-questioner.ts:interleaveByFactor` relies on. Removing items would
break the draw rather than shorten it.
*/
export function questionerForPlayer(
    questionerType: string,
    answeredKeys: ReadonlySet<string>,
    wrongKeys: ReadonlySet<string> = new Set(),
    tags: readonly string[] = [],
): PlayerSitting {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) {
        return { questioner, remaining: undefined, exhausted: false };
    }

    // A player also has mistakes on questions that left the bank, or that the
    // drafted topic excludes. Those cannot come back, so they take no place.
    const repeatable = questioner.allQuestions().filter(question => !isOutsideDraftedTags(question, tags));
    const repeatableKeys = new Set(repeatable.map(question => questionKey(question)));
    const requeued = [...wrongKeys].filter(key => repeatableKeys.has(key)).slice(0, REQUEUE_LIMIT);
    const requeuedKeys = new Set(requeued);
    const requeuedQuestions: Question[] = [];

    questioner.keepOnly(question => {
        // QUIZ-078. A drafted topic narrows the bank before anything else
        // does, because a player asked for these questions and not others.
        if (isOutsideDraftedTags(question, tags)) {return false;}

        const key = questionKey(question);
        // A requeued question is not filtered as "already seen": that
        // exclusion is QUIZ-074's, and this is the one case it must not
        // apply to.
        if (requeuedKeys.has(key)) {
            requeuedQuestions.push(question);
            return true;
        }
        const isUnanswered = !answeredKeys.has(key);
        return isUnanswered;
    });
    // Counted as what the player has never met, so a requeued question
    // does not read as bank left to explore.
    const allQuestions = questioner.allQuestions();
    const neverMet = allQuestions.filter(question => {
        const key = questionKey(question);
        const isUnanswered = !answeredKeys.has(key);
        return isUnanswered;
    });
    const remaining = neverMet.length;

    questioner.prioritise(requeuedQuestions);
    // The draw is deliberately not chosen here. `roleTrackForPlayer` builds its
    // thirteen branch questioners through this function, and those must keep
    // the climb: `RoleTrackQuestioner` drives them through `resumeAt`, which a
    // random draw ignores. QUIZ-153 turns the planned mix on in `app.js`, where
    // the two formats actually part.
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
}

/**
True when a drafted topic list exists and this question carries none of its tags. QUIZ-078.
*/
function isOutsideDraftedTags(question: Question, tags: readonly string[]): boolean {
    if (tags.length === 0) {return false;}

    const questionTags = question.tags();
    const hasNoDraftedTag = questionTags.every(tag => {
        const isUndrafted = !tags.includes(tag);
        return isUndrafted;
    });
    return hasNoDraftedTag;
}

/**
The role-track sitting, with each branch filtered by what this player has
already answered *on that branch*. QUIZ-133.

`questionerForPlayer` filters one bank against one set of keys, and the role
sitting crosses thirteen. Rather than teach it about thirteen, this calls it
once per branch and rebuilds the sampler out of the filtered questioners, so
the requeue, the drafted-tag rule and the counting all stay in one place.

The store is passed in rather than imported, because this file knows nothing
about Postgres and must not start.
*/
export async function roleTrackForPlayer(
    questionerType: string,
    playerId: string | undefined,
    answeredStore: AnsweredStore,
): Promise<PlayerSitting> {
    const roleTrack = QuestionerFactory.create(questionerType) as RoleTrackQuestioner;
    const branches = roleTrack.branches();

    let remaining = 0;
    const filtered: SampledBranch[] = [];
    for (const branch of branches) {
        const answeredKeys = playerId ? await answeredStore.keysFor(playerId, branch.questionerType) : new Set<string>();
        const wrongKeys = playerId ? await answeredStore.wrongKeysFor(playerId, branch.questionerType) : new Set<string>();

        const perBranch = questionerForPlayer(branch.questionerType, answeredKeys, wrongKeys);
        remaining += perBranch.remaining ?? 0;
        filtered.push({ questionerType: branch.questionerType, questioner: perBranch.questioner });
    }

    const questioner = new RoleTrackQuestioner(filtered);
    // A branch that runs dry is not the test running dry: the rotation moves on
    // to the next branch. Only the whole role having too little left is.
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
}

/**
True when this sitting draws from more than one bank.
*/
export function isRoleTrackType(questionerType: string): boolean {
    const questioner = QuestionerFactory.create(questionerType);
    return questioner instanceof RoleTrackQuestioner;
}

/**
The MMR of the hardest question in a bank. QUIZ-151.

The maximum over the whole bank rather than the field named `extreme`, so it
does not depend on a private property keeping its name through a refactor.
The top tier holds the highest MMR in every bank by construction.

Cached per questioner type: a bank is fixed for the life of the process, and
building one means constructing every Question in it.
*/
const topTierMmrCache = new Map<string, number>();

export function topTierMmrFor(questionerType: string): number {
    const cached = topTierMmrCache.get(questionerType);
    if (cached !== undefined) {return cached;}

    let top = 0;
    // `QuestionerFactory.create` cannot report a miss: an unknown type falls
    // back to a real quiz, so a typo would silently take the developer bank's
    // top tier as this branch's threshold. The registry is what knows whether a
    // type exists, which is what the factory's own comment says to ask.
    if (REGISTERED_QUESTIONER_TYPES.includes(questionerType)) {
        const questioner = QuestionerFactory.create(questionerType);
        const questions = questionsHeldBy(questioner);
        for (const question of questions) {
            const questionMmr = question.mmr();
            top = Math.max(top, questionMmr);
        }
    }

    // Zero reads as "cannot be rated", which `branchRating` answers as
    // not started rather than as the bottom rung.
    topTierMmrCache.set(questionerType, top);
    return top;
}

/**
A questioner that can list its questions. The tiered banks, MBTI, folklore and
grade-the-claim can. A Likert bank and a role track hold no `Question` list,
so they list none, and their top-tier MMR is zero. QUIZ-885 replaced a read
of the private fields with this.
*/
function questionsHeldBy(questioner: IQuestioner): Question[] {
    const holder = questioner as Partial<{ allQuestions(): Question[] }>;
    if (typeof holder.allQuestions !== 'function') {
        return [];
    }
    const heldQuestions = holder.allQuestions();
    return heldQuestions;
}

/**
The tags a quiz's bank carries, each with how many questions this player can
still be asked, most answerable first. QUIZ-078: a player drafts from this
list, so it names what can actually be asked rather than what a question
happens to be tagged with once.

QUIZ-158: the count is the bank count less what the player already answered,
because `questionerForPlayer` narrows the bank before the seen-question
filter. A tag counted across the whole bank offers a topic that then refuses
the sitting it was picked for. An anonymous caller passes no keys and sees
the whole-bank counts.

QUIZ-159: a bank that declares categories offers those and nothing else, so
the player chooses between six subjects rather than thirty labels. A bank
with no categories yet falls back to its tags, because the banks are
converted one at a time and the picker must keep working meanwhile.

Returns `{ questionsNeeded, tags }`, or undefined when the quiz has no bank. The
sitting size travels with the counts because a count alone does not say
whether it is enough.
*/
export function bankTags(
    questionerType: string,
    answeredKeys: ReadonlySet<string> = new Set(),
): { questionsNeeded: number; tags: { tag: string; questions: number }[] } | undefined {
    const bank = bankQuestions(questionerType);
    if (!bank) {return undefined;}

    const counts = new Map<string, number>();
    for (const question of bank) {
        const key = questionKey(question);
        const isAnswered = answeredKeys.has(key);
        // A tag every one of whose questions is answered still appears, at
        // zero: the picker shows it as unpickable rather than hiding it.
        const questionTags = reportedTags(questionerType, question);
        for (const tag of questionTags) {
            const tagCount = (counts.get(tag) ?? 0) + (isAnswered ? 0 : 1);
            counts.set(tag, tagCount);
        }
    }

    const tags = Array.from(counts, ([tag, questions]) => ({ tag, questions }));
    tags.sort((first, second) => {
        const countDifference = second.questions - first.questions;
        if (countDifference !== 0) {
            return countDifference;
        }
        const tagOrder = first.tag.localeCompare(second.tag);
        return tagOrder;
    });
    const questionsNeeded = questionsNeededFor(questionerType);
    return { questionsNeeded, tags };
}

/**
The tags a bank reports about one of its questions. QUIZ-159.

A bank that declares categories reports the category alone, because the
category is what a player picks and what the mastery map is a map of. The
second tag is descriptive, and a bank does not police its tag vocabulary, so
reporting it would put a singleton beside a subject and call them peers.
*/
export function reportedTags(questionerType: string, question: Question): string[] {
    const categories = bankCategories(questionerType);
    const questionTags = question.tags();
    if (!categories) {
        return questionTags;
    }
    const categoryTags = questionTags.slice(0, 1);
    return categoryTags;
}

/**
The categories a bank declares, or undefined when it has none yet. QUIZ-159.

Memoised by QUIZ-176. `reportedTags` asks per question, and every miss built
a whole questioner: `/api/tags` on a 121-question bank constructed the bank
121 times to read one static field off it, and the mastery map did the same.
The field cannot change while the process lives, which is the same reasoning
`topTierMmrCache` above already records.
*/
const categoriesCache = new Map<string, readonly string[] | undefined>();
export function bankCategories(questionerType: string): readonly string[] | undefined {
    if (!categoriesCache.has(questionerType)) {
        const questioner = QuestionerFactory.create(questionerType) as IQuestioner & { categories?: readonly string[] };
        categoriesCache.set(questionerType, questioner.categories);
    }
    const categories = categoriesCache.get(questionerType);
    return categories;
}

/**
How many questions one sitting asks. Static per quiz, so memoised with it.
*/
const questionsNeededCache = new Map<string, number>();
function questionsNeededFor(questionerType: string): number {
    const cached = questionsNeededCache.get(questionerType);
    if (cached !== undefined) {return cached;}
    const needed = QuestionerFactory.create(questionerType).totalQuestionsNeeded;
    questionsNeededCache.set(questionerType, needed);
    return needed;
}

/**
Every question of an unfiltered bank, or undefined when the quiz has no tiers.
QUIZ-076 needs the whole bank rather than what is left of it: a tag the
player has covered is missing from a filtered questioner, and a map built
from one would lose exactly the tags it is meant to report.
*/
export function bankQuestions(questionerType: string): Question[] | undefined {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) {
        return undefined;
    }
    const questions = questioner.allQuestions();
    return questions;
}
