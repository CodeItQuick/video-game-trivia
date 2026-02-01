"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const turn_1 = require("./turn");
const questioner_1 = require("./questioner");
const mbti_questioner_1 = require("./mbti-questioner");
const displayMessages_1 = require("./displayMessages");
const statistics_1 = require("./statistics");
/**
 * Responsibility: Keeps track of the current game state
 */
class Game {
    turn = new turn_1.Turn();
    questioner;
    statistics = new statistics_1.Statistics();
    questionerType;
    totalQuestionsNeeded; // 10 for developer, 24 for MBTI
    console;
    _displayMessages;
    currentQuestionDifficulty = 'hard'; // Start at senior level
    currentQuestionMmr = 100;
    lastQuestionText = '';
    lastQuestionAnswers = [];
    lastCorrectAnswerIndex = -1;
    lastAnswerOrdering = [];
    // MBTI-specific tracking
    mbtiCategoryScores = new Map();
    currentMBTICategory = '';
    constructor(consoleWrapper = console, displayMessages = new displayMessages_1.DisplayMessages(), questionerType = 'developer') {
        this.console = consoleWrapper;
        this._displayMessages = displayMessages;
        this.questionerType = questionerType;
        // Set total questions needed based on questioner type
        this.totalQuestionsNeeded = questionerType === 'mbti' ? 24 : 10;
        // Instantiate the appropriate questioner based on type
        if (questionerType === 'mbti') {
            this.questioner = new mbti_questioner_1.MBTIQuestioner();
            // Initialize MBTI category tracking
            this.mbtiCategoryScores.set('Extraversion', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Introversion', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Sensing', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Intuition', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Thinking', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Feeling', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Judging', { correct: 0, total: 0 });
            this.mbtiCategoryScores.set('Perceiving', { correct: 0, total: 0 });
        }
        else {
            this.questioner = new questioner_1.Questioner();
        }
    }
    add(name) {
        this.turn.addPlayer(name);
        this.console.log(name + " was added");
        this.console.log(this._displayMessages.displayPlayerNumber(this.turn.numberOfPlayers()));
    }
    movePlayer(roll) {
        this.console.log(this._displayMessages.displayRollPlayerMessage(roll));
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        currentPlayer?.movePlayer(roll);
        this.console.log(this._displayMessages.displayPlayerLocation(currentPlayer.name, currentPlayer.place));
    }
    answerQuestion(guess) {
        const result = this.questioner.answer(guess);
        return result;
    }
    adjustDifficulty(currentPlayer) {
        // Move up if 2 correct in a row
        if (currentPlayer.consecutiveCorrect >= 2) {
            if (this.currentQuestionDifficulty === 'easy') {
                this.currentQuestionDifficulty = 'medium';
            }
            else if (this.currentQuestionDifficulty === 'medium') {
                this.currentQuestionDifficulty = 'hard';
            }
            else if (this.currentQuestionDifficulty === 'hard') {
                this.currentQuestionDifficulty = 'extreme';
            }
            // Reset streak after difficulty change
            currentPlayer.consecutiveCorrect = 0;
        }
        // Move down if 3 wrong in a row
        else if (currentPlayer.consecutiveWrong >= 3) {
            if (this.currentQuestionDifficulty === 'extreme') {
                this.currentQuestionDifficulty = 'hard';
            }
            else if (this.currentQuestionDifficulty === 'hard') {
                this.currentQuestionDifficulty = 'medium';
            }
            else if (this.currentQuestionDifficulty === 'medium') {
                this.currentQuestionDifficulty = 'easy';
            }
            // Reset streak after difficulty change
            currentPlayer.consecutiveWrong = 0;
        }
    }
    wrongAnswer() {
        this.console.log('Question was incorrectly answered');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        // Track MBTI category performance
        if (this.questionerType === 'mbti' && this.currentMBTICategory) {
            const categoryScore = this.mbtiCategoryScores.get(this.currentMBTICategory);
            if (categoryScore) {
                categoryScore.total++;
                // correct stays the same (wrong answer)
            }
        }
        const mmrBefore = currentPlayer.mmr;
        // Deduct penalty MMR (50% of what they would have earned)
        currentPlayer.deductPenalty(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty, currentQuestion.tags(), false, mmrChange);
        }
        this.console.log(this._displayMessages.displayPenaltyMessage(currentPlayer.name, currentPlayer.mmr, this.currentQuestionDifficulty));
        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }
    partialCreditAnswer(creditPercentage) {
        this.console.log('Question was partially answered correctly');
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        // Track streaks - partial credit counts as correct (only for developer quiz)
        if (this.questionerType === 'developer') {
            currentPlayer.consecutiveCorrect++;
            currentPlayer.consecutiveWrong = 0;
        }
        // Track MBTI category performance (partial credit counts as correct)
        if (this.questionerType === 'mbti' && this.currentMBTICategory) {
            const categoryScore = this.mbtiCategoryScores.get(this.currentMBTICategory);
            if (categoryScore) {
                categoryScore.correct++;
                categoryScore.total++;
            }
        }
        const mmrBefore = currentPlayer.mmr;
        // Award partial MMR based on credit percentage
        const partialMmr = Math.round(this.currentQuestionMmr * creditPercentage);
        currentPlayer.addPartialCredit(partialMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        // Record statistics - partial credit counts as correct for tracking
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty, currentQuestion.tags(), true, mmrChange);
        }
        this.console.log(`${currentPlayer.name} earned ${partialMmr} MMR (${creditPercentage * 100}% credit). Total MMR: ${currentPlayer.mmr}`);
        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }
    correctAnswer() {
        this.console.log("Answer was correct!!!!");
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return;
        }
        // Track MBTI category performance
        if (this.questionerType === 'mbti' && this.currentMBTICategory) {
            const categoryScore = this.mbtiCategoryScores.get(this.currentMBTICategory);
            if (categoryScore) {
                categoryScore.correct++;
                categoryScore.total++;
            }
        }
        const mmrBefore = currentPlayer.mmr;
        currentPlayer.addCorrectAnswer(this.currentQuestionMmr);
        const mmrChange = currentPlayer.mmr - mmrBefore;
        // Record statistics
        const currentQuestion = this.questioner.getCurrentQuestion();
        if (currentQuestion) {
            this.statistics.recordAttempt(currentQuestion.message(), this.questionerType === 'mbti' ? this.currentMBTICategory : this.currentQuestionDifficulty, currentQuestion.tags(), true, mmrChange);
        }
        this.console.log(this._displayMessages.displayRewardPlayer(currentPlayer.name, currentPlayer.correctAnswers, currentPlayer.totalQuestionsAnswered, currentPlayer.mmr));
        // Adjust difficulty based on performance (only for developer quiz)
        if (this.questionerType === 'developer') {
            this.adjustDifficulty(currentPlayer);
        }
    }
    askQuestion() {
        let currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return ['', [], false];
        }
        let category;
        let question;
        let fourChoices = Math.floor(Math.random() * 24);
        if (this.questionerType === 'mbti') {
            // MBTI questioner doesn't use difficulty levels - it uses balanced distribution
            const mbtiQuestioner = this.questioner;
            question = mbtiQuestioner.displayQuestionAndAnswers(fourChoices) || [];
            category = mbtiQuestioner.displayCategory();
            // Extract the MBTI category name from the display category (e.g., "MBTI: Extraversion" -> "Extraversion")
            const categoryMatch = category.match(/MBTI: (.+)/);
            if (categoryMatch && categoryMatch[1]) {
                this.currentMBTICategory = categoryMatch[1];
            }
        }
        else {
            // Developer questioner uses adaptive difficulty
            let boardPositionForQuestion;
            if (this.currentQuestionDifficulty === 'easy') {
                boardPositionForQuestion = 0;
            }
            else if (this.currentQuestionDifficulty === 'medium') {
                boardPositionForQuestion = 1;
            }
            else if (this.currentQuestionDifficulty === 'hard') {
                boardPositionForQuestion = 2;
            }
            else {
                boardPositionForQuestion = 3;
            }
            const devQuestioner = this.questioner;
            category = devQuestioner.displayCategory(boardPositionForQuestion);
            question = devQuestioner.displayQuestionAndAnswers(boardPositionForQuestion, fourChoices) || [];
        }
        // Get the current question's MMR
        this.currentQuestionMmr = this.questioner.getCurrentQuestionMmr();
        // Store question details for potential wrong answer display
        this.lastQuestionText = question[0] || '';
        this.lastQuestionAnswers = [
            question[1] || '',
            question[2] || '',
            question[3] || '',
            question[4] || ''
        ];
        this.lastAnswerOrdering = this.questioner.getCurrentAnswerOrdering();
        // Find which index in the shuffled answers is the correct one (originally index 2)
        this.lastCorrectAnswerIndex = this.lastAnswerOrdering.indexOf(2);
        this.console.log(category);
        this.console.log(question?.[0] || '');
        return [category, question, false];
    }
    // Code Smell: middleman - but moving it would be worse
    rotatePlayer() {
        this.turn.rotatePlayer();
    }
    // Code Smell: middleman - but moving it would be worse
    currentPlayerWon() {
        const currentPlayer = this.turn.retrieveCurrentPlayer();
        if (currentPlayer === undefined) {
            return false;
        }
        return currentPlayer.hasPlayerWon(this.totalQuestionsNeeded);
    }
    currentPlayer() {
        return this.turn.retrieveCurrentPlayer();
    }
    getStatistics() {
        return this.statistics;
    }
    getCurrentQuestionTags() {
        return this.questioner.getCurrentQuestionTags();
    }
    getLastQuestionDetails() {
        return {
            questionText: this.lastQuestionText,
            answers: this.lastQuestionAnswers,
            correctAnswerIndex: this.lastCorrectAnswerIndex
        };
    }
    getQuestionerType() {
        return this.questionerType;
    }
    getTotalQuestionsNeeded() {
        return this.totalQuestionsNeeded;
    }
    getMBTIPersonalityType() {
        if (this.questionerType !== 'mbti') {
            return '';
        }
        // Determine each dimension based on correct answers
        const eScore = this.mbtiCategoryScores.get('Extraversion')?.correct || 0;
        const iScore = this.mbtiCategoryScores.get('Introversion')?.correct || 0;
        const sScore = this.mbtiCategoryScores.get('Sensing')?.correct || 0;
        const nScore = this.mbtiCategoryScores.get('Intuition')?.correct || 0;
        const tScore = this.mbtiCategoryScores.get('Thinking')?.correct || 0;
        const fScore = this.mbtiCategoryScores.get('Feeling')?.correct || 0;
        const jScore = this.mbtiCategoryScores.get('Judging')?.correct || 0;
        const pScore = this.mbtiCategoryScores.get('Perceiving')?.correct || 0;
        const eVsI = eScore > iScore ? 'E' : 'I';
        const sVsN = sScore > nScore ? 'S' : 'N';
        const tVsF = tScore > fScore ? 'T' : 'F';
        const jVsP = jScore > pScore ? 'J' : 'P';
        return `${eVsI}${sVsN}${tVsF}${jVsP}`;
    }
    getMBTICategoryScores() {
        return new Map(this.mbtiCategoryScores);
    }
}
exports.Game = Game;
