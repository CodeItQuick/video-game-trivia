import { describe, it, expect } from 'vitest';
import { RoleTrackQuestioner } from '../src/questioners/role-track-questioner.js';
import type { SampledBranch } from '../src/questioners/role-track-questioner.js';
import { QuestionerFactory } from '../src/questioners/questioner-factory.js';
import { TieredQuestioner } from '../src/questioners/tiered-questioner.js';
import { aiAssistedDeveloperTrack, isBuilt } from '../src/role-track.js';
import type { Difficulty } from '../src/questioners/tiered-questioner.js';
import { IQuestioner } from '../src/questioners/questioner-interface.js';

/**
A branch that records what was asked of it, so a test can say which branch
answered without reaching into a real bank. QUIZ-132.
*/
class SpyQuestioner implements IQuestioner {
    readonly totalQuestionsNeeded = 10;
    public resumedAt: Difficulty[] = [];
    public climbedTo: Difficulty = 'easy';
    public displayed = 0;

    constructor(private readonly name: string) {}

    resumeAt(tier: Difficulty): void {
        this.resumedAt.push(tier);
    }

    displayQuestionAndAnswers(): [string, string, string, string, string, string, string] {
        this.displayed += 1;
        return [`${this.name} question`, 'a', 'b', 'c', 'e', '', ''];
    }

    displayCategory(): string {
        return `${this.name} category`;
    }

    getCurrentCategory(): string {
        return this.climbedTo;
    }

    answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        return { isCorrect: guess === 1, partialCredit: guess === 1 ? 1 : 0 };
    }

    onAnswerResult(): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: true, resetWrong: false };
    }

    getCurrentQuestion(): undefined {
        return;
    }

    getCurrentQuestionMmr(): number {
        return 250;
    }

    getCurrentQuestionTags(): string[] {
        return [this.name];
    }

    getCurrentAnswerOrdering(): number[] {
        return [0, 1, 2, 4];
    }

    getAnswerCount(): number {
        return 4;
    }

    getPersonalityType(): undefined {
        return;
    }

    getPersonalityScores(): undefined {
        return;
    }
}

const spyBranch = (questionerType: string): SampledBranch => ({
    questionerType,
    questioner: new SpyQuestioner(questionerType),
});

/**
No shuffle, so a test can name the order it expects.
*/
const inOrder = (branches: SampledBranch[]) => branches;

const sampler = (types: string[]) => {
    const branches = types.map(spyBranch);
    const questioner = new RoleTrackQuestioner(branches, inOrder);
    return questioner;
};

describe('RoleTrackQuestioner — rotating across branches', () => {
    it('asks the first branch first', () => {
        const questioner = sampler(['databases', 'security']);

        questioner.displayQuestionAndAnswers();

        const questionerType = questioner.currentQuestionerType();

        expect(questionerType).toBe('databases');
    });

    it('moves to the next branch for the next question', () => {
        const questioner = sampler(['databases', 'security']);

        questioner.displayQuestionAndAnswers();
        questioner.displayQuestionAndAnswers();

        const questionerType = questioner.currentQuestionerType();

        expect(questionerType).toBe('security');
    });

    it('covers ten different branches when the role has thirteen', () => {
        const types = Array.from({ length: 13 }, (unused, index) => `branch-${index}`);
        const questioner = sampler(types);

        const asked = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            const questionerType = questioner.currentQuestionerType();
            return questionerType;
        });

        const distinctBranches = new Set(asked).size;

        expect(distinctBranches).toBe(10);
    });

    it('wraps back to the first branch when the role has fewer than ten', () => {
        const questioner = sampler(['databases', 'security']);

        questioner.displayQuestionAndAnswers();
        questioner.displayQuestionAndAnswers();
        questioner.displayQuestionAndAnswers();

        const questionerType = questioner.currentQuestionerType();

        expect(questionerType).toBe('databases');
    });

    it('names no branch before the first question is drawn', () => {
        const questioner = sampler(['databases']);

        const questionerType = questioner.currentQuestionerType();

        expect(questionerType).toBeUndefined();
    });

    it('answers a blank question when the role has no built branch', () => {
        const questioner = sampler([]);

        const questionAndAnswers = questioner.displayQuestionAndAnswers();

        expect(questionAndAnswers).toEqual(['', '', '', '', '', '', '']);
    });
});

describe('RoleTrackQuestioner — one tier across the whole sitting', () => {
    it('starts every branch at easy', () => {
        const questioner = sampler(['databases']);

        questioner.displayQuestionAndAnswers();

        const branch = questioner.branches()[0]!.questioner as unknown as SpyQuestioner;
        expect(branch.resumedAt).toEqual(['easy']);
    });

    it('carries the tier the last branch climbed to into the next branch', () => {
        const questioner = sampler(['databases', 'security']);
        questioner.displayQuestionAndAnswers();
        const first = questioner.branches()[0]!.questioner as unknown as SpyQuestioner;
        first.climbedTo = 'hard';

        questioner.onAnswerResult(2, 0);
        questioner.displayQuestionAndAnswers();

        const second = questioner.branches()[1]!.questioner as unknown as SpyQuestioner;
        expect(second.resumedAt).toEqual(['hard']);
    });

    it('reports the tier of the sitting, not of the branch', () => {
        const questioner = sampler(['databases']);
        questioner.displayQuestionAndAnswers();
        (questioner.branches()[0]!.questioner as unknown as SpyQuestioner).climbedTo = 'extreme';

        questioner.onAnswerResult(2, 0);

        const category = questioner.getCurrentCategory();

        expect(category).toBe('extreme');
    });

    it('starts where a returning player left off', () => {
        const questioner = sampler(['databases']);

        questioner.resumeAt('medium');
        questioner.displayQuestionAndAnswers();

        const branch = questioner.branches()[0]!.questioner as unknown as SpyQuestioner;
        expect(branch.resumedAt).toEqual(['medium']);
    });

    it('does not climb when no question has been drawn', () => {
        const questioner = sampler(['databases']);

        const result = questioner.onAnswerResult(2, 0);

        expect(result).toEqual({
            resetCorrect: false,
            resetWrong: false,
        });
    });
});

describe('RoleTrackQuestioner — delegating the question on the table', () => {
    it('scores the answer against the branch that asked it', () => {
        const questioner = sampler(['databases']);
        questioner.displayQuestionAndAnswers();

        const { isCorrect } = questioner.answer(1);

        expect(isCorrect).toBe(true);
    });

    it('scores nothing correct before a question is drawn', () => {
        const questioner = sampler(['databases']);

        const result = questioner.answer(1);

        expect(result).toEqual({ isCorrect: false, partialCredit: 0 });
    });

    it('takes the category from the branch that asked', () => {
        const questioner = sampler(['databases']);
        questioner.displayQuestionAndAnswers();

        const category = questioner.displayCategory();

        expect(category).toBe('databases category');
    });

    it('takes the tags from the branch that asked', () => {
        const questioner = sampler(['databases', 'security']);
        questioner.displayQuestionAndAnswers();
        questioner.displayQuestionAndAnswers();

        const tags = questioner.getCurrentQuestionTags();

        expect(tags).toEqual(['security']);
    });

    it('is not a personality quiz', () => {
        const questioner = sampler(['databases']);

        const personalityType = questioner.getPersonalityType();

        expect(personalityType).toBeUndefined();
    });
});

describe('the backend-developer sitting the factory builds', () => {
    it('is a role track questioner', () => {
        const questioner = QuestionerFactory.create('backend-developer');

        expect(questioner).toBeInstanceOf(RoleTrackQuestioner);
    });

    it('asks ten questions', () => {
        const questioner = QuestionerFactory.create('backend-developer');

        expect(questioner.totalQuestionsNeeded).toBe(10);
    });

    it('draws from every branch of the track that has a bank', () => {
        const questioner = QuestionerFactory.create('backend-developer') as RoleTrackQuestioner;
        const branches = questioner.branches();

        expect(branches).toHaveLength(11);
    });

    it('builds each branch from a real bank', () => {
        const questioner = QuestionerFactory.create('backend-developer') as RoleTrackQuestioner;

        const branches = questioner.branches();
        const notTieredBranches = branches
            .filter(branch => !(branch.questioner instanceof TieredQuestioner));
        const notTiered = notTieredBranches.map(branch => branch.questionerType);

        expect(notTiered).toEqual([]);
    });

    it('serves a question with a stem from one of its banks', () => {
        const questioner = QuestionerFactory.create('backend-developer') as RoleTrackQuestioner;

        const [stem] = questioner.displayQuestionAndAnswers();

        // The first draw comes from the first branch of the shuffled rotation.
        const firstBranch = questioner.branches()[0]!;
        const firstBranchQuestion = firstBranch.questioner.getCurrentQuestion()!;
        const firstBranchStem = firstBranchQuestion.message();
        expect(stem).toBe(firstBranchStem);
    });

    it('serves ten questions without running dry', () => {
        const questioner = QuestionerFactory.create('backend-developer');

        const stems = Array.from({ length: 10 }, () => {
            const [stem] = questioner.displayQuestionAndAnswers();
            return stem;
        });
        const nonEmptyStems = stems.filter(stem => stem.length > 0);

        expect(nonEmptyStems).toHaveLength(10);
    });
});

describe('the ai-assisted-developer sitting the factory builds, E24', () => {
    it('is a role track questioner of its own, not the developer fallback', () => {
        const questioner = QuestionerFactory.create('ai-assisted-developer');

        expect(questioner).toBeInstanceOf(RoleTrackQuestioner);
    });

    it('draws from every branch of its own track that has a bank', () => {
        const questioner = QuestionerFactory.create('ai-assisted-developer') as RoleTrackQuestioner;

        const branches = questioner.branches();
        const builtBranches = aiAssistedDeveloperTrack.branches.filter(isBuilt);

        expect(branches).toHaveLength(builtBranches.length);
    });
});

describe('the forward-deployment-engineer sitting the factory builds, E69', () => {
    it('is a role track questioner of its own, not the developer fallback', () => {
        const questioner = QuestionerFactory.create('forward-deployment-engineer');

        expect(questioner).toBeInstanceOf(RoleTrackQuestioner);
    });

    // The Backend Developer track also has eleven built branches, so a count alone cannot tell the two apart.
    it('draws from its own eleven banks, each built as of QUIZ-988', () => {
        const questioner = QuestionerFactory.create('forward-deployment-engineer') as RoleTrackQuestioner;

        const types = new Set(questioner.branches().map(branch => branch.questionerType));

        expect(types).toEqual(new Set(['agentic-coding', 'api-design', 'context-retrieval', 'customer-discovery', 'llm-apis', 'llm-evaluation', 'observability', 'pilot-delivery', 'security', 'solution-scoping', 'systems-integration']));
    });
});
