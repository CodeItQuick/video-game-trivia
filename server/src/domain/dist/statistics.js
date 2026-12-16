"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Statistics = void 0;
class Statistics {
    attempts = [];
    getCategoriesInFirstSeenOrder() {
        const categoryMap = new Map();
        for (const attempt of this.attempts) {
            const current = categoryMap.get(attempt.category) || { correct: 0, total: 0 };
            current.total++;
            if (attempt.correct) {
                current.correct++;
            }
            categoryMap.set(attempt.category, current);
        }
        const categories = Array.from(categoryMap, ([category, stats]) => {
            const percentage = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
            return { category, correct: stats.correct, total: stats.total, percentage };
        });
        return categories;
    }
    recordAttempt(question, category, // Can be difficulty level or MBTI dimension
    tags, isCorrect, mmrChange, questionMmr = Math.abs(mmrChange)) {
        this.attempts.push({
            question,
            category,
            tags,
            correct: isCorrect,
            mmrChange,
            questionMmr
        });
    }
    getAttempts() {
        return [...this.attempts];
    }
    getTotalAttempts() {
        return this.attempts.length;
    }
    getCorrectAnswers() {
        const correctAttempts = this.attempts.filter(a => a.correct);
        return correctAttempts.length;
    }
    getIncorrectAnswers() {
        const incorrectAttempts = this.attempts.filter(a => !a.correct);
        return incorrectAttempts.length;
    }
    getAccuracyRate() {
        if (this.attempts.length === 0) {
            return 0;
        }
        const correctAnswers = this.getCorrectAnswers();
        return (correctAnswers / this.attempts.length) * 100;
    }
    getTagPerformance() {
        const tagStats = new Map();
        for (const attempt of this.attempts) {
            for (const tag of attempt.tags) {
                const current = tagStats.get(tag) || { correct: 0, total: 0 };
                current.total++;
                if (attempt.correct) {
                    current.correct++;
                }
                tagStats.set(tag, current);
            }
        }
        const performance = Array.from(tagStats, ([tag, stats]) => ({
            tag,
            correct: stats.correct,
            total: stats.total,
            percentage: (stats.correct / stats.total) * 100
        }));
        performance.sort((a, b) => b.total - a.total); // Sort by frequency
        return performance;
    }
    // QUIZ-626. Above half right is a strength and half or below is not, so a
    // topic sits in one list only and a 0% topic is never called strong.
    getStrongestTopics(limit = 3) {
        // Minimum 2 questions to be considered
        const tagPerformance = this.getTagPerformance();
        const strong = tagPerformance.filter(tp => tp.total >= 2 && tp.percentage > 50);
        strong.sort((a, b) => b.percentage - a.percentage);
        const strongest = strong.slice(0, limit);
        return strongest;
    }
    getWeakestTopics(limit = 3) {
        // Minimum 2 questions to be considered
        const tagPerformance = this.getTagPerformance();
        const weak = tagPerformance.filter(tp => tp.total >= 2 && tp.percentage <= 50);
        weak.sort((a, b) => a.percentage - b.percentage);
        const weakest = weak.slice(0, limit);
        return weakest;
    }
    getCategoryBreakdown() {
        const breakdown = this.getCategoriesInFirstSeenOrder();
        breakdown.sort((a, b) => b.total - a.total); // Sort by frequency
        return breakdown;
    }
    // Legacy method for backward compatibility with developer quiz
    getDifficultyBreakdown() {
        const byCategory = {};
        const categories = this.getCategoriesInFirstSeenOrder();
        for (const { category, correct, total, percentage } of categories) {
            byCategory[category] = { correct, total, percentage };
        }
        return byCategory;
    }
    getTotalMmrGained() {
        const totalMmrGained = this.attempts.reduce((sum, attempt) => sum + attempt.mmrChange, 0);
        return totalMmrGained;
    }
    /**
    What this sitting is worth on a branch. QUIZ-149.
    
    A correct answer adds the question's own MMR and a wrong answer subtracts
    it, at face value both ways. This is not `getTotalMmrGained`, which
    reports the movement in the player's MMR and halves a penalty.
    
    Net because every tiered question offers four answers. Counting only the
    correct ones puts a quarter of a bank inside guessing range, which is
    more than most branch thresholds ask for.
    
    One sitting may be negative. The floor at zero belongs to stored
    progress, not to a single sitting.
    */
    getNetMmr() {
        const netMmr = this.attempts.reduce((sum, attempt) => sum + (attempt.correct ? attempt.questionMmr : -attempt.questionMmr), 0);
        return netMmr;
    }
    reset() {
        this.attempts = [];
    }
}
exports.Statistics = Statistics;
