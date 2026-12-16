import { Question } from '../question.js';
import { IQuestioner } from './questioner-interface.js';
import { Difficulty } from './tiered-questioner.js';

/**
A questioner that can be started at a tier. Every tiered bank is one.
*/
type Resumable = IQuestioner & { resumeAt(tier: Difficulty): void };

const canResume = (questioner: IQuestioner): questioner is Resumable =>
    typeof (questioner as Partial<Resumable>).resumeAt === 'function';

/**
One branch of a role, and the quiz behind it.
*/
export type SampledBranch = {
    /**
    The questioner type this branch's questions belong to. QUIZ-133 keys on it.
    */
    questionerType: string;
    questioner: IQuestioner;
};

/**
One sitting that crosses every bank in a role. QUIZ-132.

The Backend Developer track holds thirteen branches and thirteen separate
sittings, which nobody plays through on a first visit. This asks ten
questions across the branches instead, and reports one score for the role.

It composes the branch questioners rather than merging their banks. A merged
bank draws at random and can spend four of its ten questions on databases;
more importantly, a merged question no longer knows which bank it came from,
and QUIZ-133 needs exactly that to credit the answer to the right branch.

The branch order is shuffled per sitting, so ten of the thirteen branches are
covered and a second sitting covers a different ten.
*/
export class RoleTrackQuestioner implements IQuestioner {
    private readonly rotation: SampledBranch[];
    private drawn = 0;
    private current?: SampledBranch;

    /**
    The tier for the whole sitting, held here rather than per branch.
    
    Each branch questioner is asked at most once, so its own climb never runs
    and every question would come back at `easy`. The tier is pushed into the
    branch before it draws, and read back after it scores, so the climbing
    rules stay in `TieredQuestioner` and are not written twice.
    */
    private difficulty: Difficulty = 'easy';

    readonly totalQuestionsNeeded = 10;

    constructor(branches: SampledBranch[], shuffle: (branches: SampledBranch[]) => SampledBranch[] = shuffleBranches) {
        this.rotation = shuffle(branches);
    }

    /**
    The branch the question on the table came from. QUIZ-133 records against it.
    */
    public currentQuestionerType(): string | undefined {
        return this.current?.questionerType;
    }

    /**
    The branches this sitting can draw from, so a caller can filter each one.
    */
    public branches(): readonly SampledBranch[] {
        return this.rotation;
    }

    public displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        if (this.rotation.length === 0) {return ['', '', '', '', '', '', ''];}

        this.current = this.rotation[this.drawn % this.rotation.length];
        this.drawn += 1;

        const questioner = this.current.questioner;
        if (canResume(questioner)) {questioner.resumeAt(this.difficulty);}

        const questionAndAnswers = questioner.displayQuestionAndAnswers();
        return questionAndAnswers;
    }

    /**
    Climbs the way a single bank does, by asking the branch that just scored.
    
    The branch owns the rules and answers with the tier it moved to, which
    becomes the tier the next branch is asked at.
    */
    public onAnswerResult(
        consecutiveCorrect: number,
        consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean } {
        if (!this.current) {return { resetCorrect: false, resetWrong: false };}

        const result = this.current.questioner.onAnswerResult(consecutiveCorrect, consecutiveWrong);
        this.difficulty = this.current.questioner.getCurrentCategory() as Difficulty;
        return result;
    }

    /**
    Starts this sitting at the tier a returning player reached. QUIZ-075.
    */
    public resumeAt(tier: Difficulty): void {
        this.difficulty = tier;
    }

    public displayCategory(): string {
        const displayedCategory = this.current?.questioner.displayCategory();
        return displayedCategory ?? '';
    }

    public getCurrentCategory(): string {
        return this.difficulty;
    }

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const outcome = this.current?.questioner.answer(guess);
        return outcome ?? { isCorrect: false, partialCredit: 0 };
    }

    public getAnswerCount(): number {
        const answerCount = this.current?.questioner.getAnswerCount();
        return answerCount ?? 4;
    }

    public getCurrentQuestion(): Question | undefined {
        const currentQuestion = this.current?.questioner.getCurrentQuestion();
        return currentQuestion;
    }

    public getCurrentQuestionMmr(): number {
        const mmr = this.current?.questioner.getCurrentQuestionMmr();
        return mmr ?? 100;
    }

    public getCurrentQuestionTags(): string[] {
        const tags = this.current?.questioner.getCurrentQuestionTags();
        return tags ?? [];
    }

    public getCurrentAnswerOrdering(): number[] {
        const answerOrdering = this.current?.questioner.getCurrentAnswerOrdering();
        return answerOrdering ?? [0, 1, 2, 4];
    }

    public getPersonalityType(): undefined {
        return;
    }

    public getPersonalityScores(): undefined {
        return;
    }
}

/**
A copy in a random order. Injected in the constructor so a test can say which
branch comes first, which is the only way to assert on the rotation.
*/
export function shuffleBranches(branches: SampledBranch[]): SampledBranch[] {
    const shuffled = [...branches];
    for (let index = shuffled.length - 1; index > 0; index--) {
        const randomPosition = Math.random() * (index + 1);
        const swap = Math.floor(randomPosition);
        const held = shuffled[index];
        shuffled[index] = shuffled[swap];
        shuffled[swap] = held;
    }
    return shuffled;
}
