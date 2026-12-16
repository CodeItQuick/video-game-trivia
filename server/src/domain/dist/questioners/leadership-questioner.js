"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadershipQuestioner = void 0;
const question_1 = require("../question");
const directive_facilitative_1 = __importDefault(require("../leadership-questions/directive-facilitative"));
const analytical_intuitive_1 = __importDefault(require("../leadership-questions/analytical-intuitive"));
const task_people_1 = __importDefault(require("../leadership-questions/task-people"));
const assertive_collaborative_1 = __importDefault(require("../leadership-questions/assertive-collaborative"));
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
class LeadershipQuestioner {
    static DIMENSION_PAIRS = [
        ['D', 'F'], ['A', 'U'], ['T', 'P'], ['S', 'C'],
    ];
    static POLE_NAMES = {
        D: 'Directive', F: 'Facilitative',
        A: 'Analytical', U: 'Intuitive',
        T: 'Task-Focused', P: 'People-Focused',
        S: 'Assertive', C: 'Collaborative',
    };
    pools = {
        D: [], F: [], A: [], U: [], T: [], P: [], S: [], C: [],
    };
    currentQuestion;
    currentPole;
    questionCounts = {
        D: 0, F: 0, A: 0, U: 0, T: 0, P: 0, S: 0, C: 0,
    };
    dimensionRotation = 0;
    // Positive scores indicate: Directive, Analytical, Task-Focused, Assertive.
    // Negative scores indicate: Facilitative, Intuitive, People-Focused, Collaborative.
    styleScores = {
        DF: 0, AU: 0, TP: 0, SC: 0,
    };
    totalQuestionsNeeded = 24;
    constructor() {
        const standardAnswers = [
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', ''
        ];
        const tagToPole = {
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
            directive_facilitative_1.default,
            analytical_intuitive_1.default,
            task_people_1.default,
            assertive_collaborative_1.default,
        ];
        for (const source of allSources) {
            for (const q of source) {
                const question = new question_1.Question(q.question, standardAnswers, 100, q.tags);
                const matchedTag = q.tags.find(tag => {
                    const hasPole = Object.hasOwn(tagToPole, tag);
                    return hasPole;
                });
                if (matchedTag) {
                    this.pools[tagToPole[matchedTag]].push(question);
                }
            }
        }
    }
    /**
    Rotates through the four dimensions, taking the pole that has been asked
    least, so a sitting is balanced across dimensions and within each pair.
    */
    selectNextPole() {
        const [first, second] = LeadershipQuestioner.DIMENSION_PAIRS[this.dimensionRotation % 4];
        this.dimensionRotation++;
        const chosen = this.questionCounts[first] <= this.questionCounts[second] ? first : second;
        this.questionCounts[chosen]++;
        return chosen;
    }
    getQuestionFromPole(pole) {
        const pool = this.pools[pole];
        if (pool.length === 0) {
            return undefined;
        }
        const randomPosition = Math.random() * pool.length;
        const randomQuestionIndex = Math.floor(randomPosition);
        const question = pool[randomQuestionIndex];
        pool.splice(randomQuestionIndex, 1);
        return question;
    }
    displayQuestionAndAnswers() {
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
        const questionAndAnswers = [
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
    displayCategory() {
        return this.currentPole ? `Leadership: ${LeadershipQuestioner.POLE_NAMES[this.currentPole]}` : "Leadership Question";
    }
    answer(guess) {
        const answerScores = [-3, -1, 1, 3];
        const score = answerScores[guess];
        if (this.currentPole) {
            const poleDimension = {
                D: 'DF', F: 'DF', A: 'AU', U: 'AU', T: 'TP', P: 'TP', S: 'SC', C: 'SC',
            };
            const poleSign = {
                D: 1, F: -1, A: 1, U: -1, T: 1, P: -1, S: 1, C: -1,
            };
            this.styleScores[poleDimension[this.currentPole]] +=
                poleSign[this.currentPole] * (score ?? 0);
        }
        const partialCredit = ((score ?? 0) + 3) / 6;
        const isCorrect = guess >= 2;
        return { isCorrect, partialCredit };
    }
    getCurrentQuestionMmr() {
        const mmr = this.currentQuestion?.mmr();
        return mmr || 100;
    }
    getCurrentQuestionTags() {
        const tags = this.currentQuestion?.tags();
        return tags || [];
    }
    getCurrentQuestion() {
        return this.currentQuestion;
    }
    getCurrentAnswerOrdering() {
        return [0, 1, 2, 3, 4, 5];
    }
    getCurrentCategory() {
        return this.currentPole ? LeadershipQuestioner.POLE_NAMES[this.currentPole] : '';
    }
    getAnswerCount() {
        return 4;
    }
    onAnswerResult() {
        return { resetCorrect: false, resetWrong: false };
    }
    getPersonalityType() {
        const leadershipStyle = this.calculateLeadershipStyle();
        return leadershipStyle;
    }
    getPersonalityScores() {
        const styleScores = this.getStyleScores();
        return styleScores;
    }
    /**
    Raw dimension scores. Positive is the first pole of each pair:
    Directive, Analytical, Task-Focused, Assertive.
    */
    getStyleScores() {
        return { ...this.styleScores };
    }
    /**
    The four-letter style code, one letter per dimension. A tie resolves to
    the first pole, matching how MBTIQuestioner breaks a zero score.
    */
    calculateLeadershipStyle() {
        const dVsF = this.styleScores.DF >= 0 ? 'D' : 'F';
        const aVsU = this.styleScores.AU >= 0 ? 'A' : 'U';
        const tVsP = this.styleScores.TP >= 0 ? 'T' : 'P';
        const sVsC = this.styleScores.SC >= 0 ? 'S' : 'C';
        return `${dVsF}${aVsU}${tVsP}${sVsC}`;
    }
}
exports.LeadershipQuestioner = LeadershipQuestioner;
