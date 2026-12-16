import {Question} from "../question";
import directiveFacilitativeQuestions from "../leadership-questions/directive-facilitative";
import analyticalIntuitiveQuestions from "../leadership-questions/analytical-intuitive";
import taskPeopleQuestions from "../leadership-questions/task-people";
import assertiveCollaborativeQuestions from "../leadership-questions/assertive-collaborative";
import {IQuestioner} from "./questioner-interface.js";

type Pole = 'D' | 'F' | 'A' | 'U' | 'T' | 'P' | 'S' | 'C';
type Dimension = 'DF' | 'AU' | 'TP' | 'SC';

/**
Leadership & Communication Style questioner. Four bipolar dimensions, asked
in rotation so each contributes the same number of questions to the result:
- D/F (Directive / Facilitative)
- A/U (Analytical / Intuitive)
- T/P (Task-Focused / People-Focused)
- S/C (Assertive / Collaborative)

Likert scoring is the MBTIQuestioner mechanism: four agree/disagree options
scored -3, -1, 1, 3, signed by which pole the question belongs to. There is
no correct answer and no mmr movement.
*/
export class LeadershipQuestioner implements IQuestioner {
    private static readonly DIMENSION_PAIRS: [Pole, Pole][] = [
        ['D', 'F'], ['A', 'U'], ['T', 'P'], ['S', 'C'],
    ];

    private static readonly POLE_NAMES: Record<Pole, string> = {
        D: 'Directive',    F: 'Facilitative',
        A: 'Analytical',   U: 'Intuitive',
        T: 'Task-Focused', P: 'People-Focused',
        S: 'Assertive',    C: 'Collaborative',
    };

    private pools: Record<Pole, Array<Question>> = {
        D: [], F: [], A: [], U: [], T: [], P: [], S: [], C: [],
    };

    private currentQuestion: Question | undefined;
    private currentPole: Pole | undefined;

    private questionCounts: Record<Pole, number> = {
        D: 0, F: 0, A: 0, U: 0, T: 0, P: 0, S: 0, C: 0,
    };

    private dimensionRotation = 0;

    // Positive scores indicate: Directive, Analytical, Task-Focused, Assertive.
    // Negative scores indicate: Facilitative, Intuitive, People-Focused, Collaborative.
    private styleScores: Record<Dimension, number> = {
        DF: 0, AU: 0, TP: 0, SC: 0,
    };

    readonly totalQuestionsNeeded = 24;

    constructor() {
        const standardAnswers: [string, string, string, string, string, string] = [
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', ''
        ];

        const tagToPole: Record<string, Pole> = {
            directive: 'D',
            facilitative: 'F',
            analytical: 'A',
            intuitive: 'U',
            'task-focused': 'T',
            'people-focused': 'P',
            assertive: 'S',
            collaborative: 'C',
        };

        const allSources = [
            directiveFacilitativeQuestions,
            analyticalIntuitiveQuestions,
            taskPeopleQuestions,
            assertiveCollaborativeQuestions,
        ];

        for (const source of allSources) {
            for (const q of source) {
                const question = new Question(q.question, standardAnswers, 100, q.tags);
                const matchedTag = q.tags.find(tag => {
                    const hasPole = Object.hasOwn(tagToPole, tag);
                    return hasPole;
                });
                if (matchedTag) {this.pools[tagToPole[matchedTag] as Pole].push(question);}
            }
        }
    }

    /**
    Rotates through the four dimensions, taking the pole that has been asked
    least, so a sitting is balanced across dimensions and within each pair.
    */
    private selectNextPole(): Pole {
        const [first, second] = LeadershipQuestioner.DIMENSION_PAIRS[this.dimensionRotation % 4] as [Pole, Pole];

        this.dimensionRotation++;

        const chosen = this.questionCounts[first] <= this.questionCounts[second] ? first : second;
        this.questionCounts[chosen]++;
        return chosen;
    }

    private getQuestionFromPole(pole: Pole): Question | undefined {
        const pool = this.pools[pole];
        if (pool.length === 0) {return undefined;}

        const randomPosition = Math.random() * pool.length;
        const randomQuestionIndex = Math.floor(randomPosition);
        const question = pool[randomQuestionIndex];
        pool.splice(randomQuestionIndex, 1);

        return question;
    }

    public displayQuestionAndAnswers():
        [string, string, string, string, string, string, string] {
        // Likert answers keep their order, so nothing is shuffled here.
        const pole = this.selectNextPole();
        this.currentPole = pole;

        const question = this.getQuestionFromPole(pole);
        if (!question) {
            return ["", "", "", "", "", "", ""];
        }

        this.currentQuestion = question;

        // Slots 4 and 5 keep their fallback: a Likert question carries four
        // labels, so those two really are empty. The stem and the first four
        // are always non-empty, so a fallback there is a branch no execution
        // can take. QUIZ-060.
        const questionAndAnswers: [string, string, string, string, string, string, string] = [
            question.message(),
            question.answer(0),
            question.answer(1),
            question.answer(2),
            question.answer(3),
            question.answer(4) || "",
            question.answer(5) || ""
        ];
        return questionAndAnswers;
    }

    public displayCategory(): string {
        return this.currentPole ? `Leadership: ${LeadershipQuestioner.POLE_NAMES[this.currentPole]}` : "Leadership Question";
    }

    public answer(guess: number): { isCorrect: boolean; partialCredit: number } {
        const answerScores = [-3, -1, 1, 3];
        const score = answerScores[guess];

        if (this.currentPole) {
            const poleDimension: Record<Pole, Dimension> = {
                D: 'DF', F: 'DF', A: 'AU', U: 'AU', T: 'TP', P: 'TP', S: 'SC', C: 'SC',
            };
            const poleSign: Record<Pole, number> = {
                D: 1, F: -1, A: 1, U: -1, T: 1, P: -1, S: 1, C: -1,
            };
            this.styleScores[poleDimension[this.currentPole]] +=
                poleSign[this.currentPole] * (score ?? 0);
        }

        const partialCredit = ((score ?? 0) + 3) / 6;
        const isCorrect = guess >= 2;

        return { isCorrect, partialCredit };
    }

    public getCurrentQuestionMmr(): number {
        const mmr = this.currentQuestion?.mmr();
        return mmr || 100;
    }

    public getCurrentQuestionTags(): string[] {
        const tags = this.currentQuestion?.tags();
        return tags || [];
    }

    public getCurrentQuestion(): Question | undefined {
        return this.currentQuestion;
    }

    public getCurrentAnswerOrdering(): number[] {
        return [0, 1, 2, 3, 4, 5];
    }

    public getCurrentCategory(): string {
        return this.currentPole ? LeadershipQuestioner.POLE_NAMES[this.currentPole] : '';
    }

    public getAnswerCount(): number {
        return 4;
    }

    public onAnswerResult(): { resetCorrect: boolean; resetWrong: boolean } {
        return { resetCorrect: false, resetWrong: false };
    }

    public getPersonalityType(): string | undefined {
        const leadershipStyle = this.calculateLeadershipStyle();
        return leadershipStyle;
    }

    public getPersonalityScores(): Record<string, number> | undefined {
        const styleScores = this.getStyleScores();
        return styleScores;
    }

    /**
    Raw dimension scores. Positive is the first pole of each pair:
    Directive, Analytical, Task-Focused, Assertive.
    */
    public getStyleScores(): { DF: number; AU: number; TP: number; SC: number } {
        return { ...this.styleScores };
    }

    /**
    The four-letter style code, one letter per dimension. A tie resolves to
    the first pole, matching how MBTIQuestioner breaks a zero score.
    */
    public calculateLeadershipStyle(): string {
        const dVsF = this.styleScores.DF >= 0 ? 'D' : 'F';
        const aVsU = this.styleScores.AU >= 0 ? 'A' : 'U';
        const tVsP = this.styleScores.TP >= 0 ? 'T' : 'P';
        const sVsC = this.styleScores.SC >= 0 ? 'S' : 'C';

        return `${dVsF}${aVsU}${tVsP}${sVsC}`;
    }
}
