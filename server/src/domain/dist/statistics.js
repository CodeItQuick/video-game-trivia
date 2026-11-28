"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Statistics = void 0;
class Statistics {
    attempts = [];
    recordAttempt(question, category, // Can be difficulty level or MBTI dimension
    tags, correct, mmrChange, questionMmr = Math.abs(mmrChange)) {
        this.attempts.push({
            question,
            category,
            tags,
            correct,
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
        return this.attempts.filter(a => a.correct).length;
    }
    getIncorrectAnswers() {
        return this.attempts.filter(a => !a.correct).length;
    }
    getAccuracyRate() {
        return this.attempts.length === 0 ? 0 : (this.getCorrectAnswers() / this.attempts.length) * 100;
    }
    getTagPerformance() {
        const tagStats = new Map();
        this.attempts.forEach(attempt => {
            attempt.tags.forEach(tag => {
                const current = tagStats.get(tag) || { correct: 0, total: 0 };
                current.total++;
                if (attempt.correct) {
                    current.correct++;
                }
                tagStats.set(tag, current);
            });
        });
        const performance = Array.from(tagStats)
            .map(([tag, stats]) => ({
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
        const strong = this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage > 50);
        strong.sort((a, b) => b.percentage - a.percentage);
        return strong.slice(0, limit);
    }
    getWeakestTopics(limit = 3) {
        const weak = this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage <= 50);
        weak.sort((a, b) => a.percentage - b.percentage);
        return weak.slice(0, limit);
    }
    getCategoryBreakdown() {
        const categoryMap = new Map();
        this.attempts.forEach(attempt => {
            const current = categoryMap.get(attempt.category) || { correct: 0, total: 0 };
            current.total++;
            if (attempt.correct) {
                current.correct++;
            }
            categoryMap.set(attempt.category, current);
        });
        const breakdown = Array.from(categoryMap)
            .map(([category, stats]) => ({
            category,
            correct: stats.correct,
            total: stats.total,
            percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
        }));
        breakdown.sort((a, b) => b.total - a.total); // Sort by frequency
        return breakdown;
    }
    // Legacy method for backward compatibility with developer quiz
    getDifficultyBreakdown() {
        const breakdown = {};
        this.attempts.forEach(attempt => {
            if (!breakdown[attempt.category]) {
                breakdown[attempt.category] = { correct: 0, total: 0 };
            }
            breakdown[attempt.category].total++;
            if (attempt.correct) {
                breakdown[attempt.category].correct++;
            }
        });
        return Object.entries(breakdown).reduce((byCategory, [category, stats]) => {
            byCategory[category] = {
                ...stats,
                percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
            };
            return byCategory;
        }, {});
    }
    getTotalMmrGained() {
        return this.attempts.reduce((sum, attempt) => sum + attempt.mmrChange, 0);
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
        return this.attempts.reduce((sum, attempt) => sum + (attempt.correct ? attempt.questionMmr : -attempt.questionMmr), 0);
    }
    reset() {
        this.attempts = [];
    }
}
exports.Statistics = Statistics;
