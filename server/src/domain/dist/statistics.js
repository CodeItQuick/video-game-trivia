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
        if (this.attempts.length === 0)
            return 0;
        return (this.getCorrectAnswers() / this.attempts.length) * 100;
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
        return Array.from(tagStats.entries())
            .map(([tag, stats]) => ({
            tag,
            correct: stats.correct,
            total: stats.total,
            percentage: (stats.correct / stats.total) * 100
        }))
            .sort((a, b) => b.total - a.total); // Sort by frequency
    }
    // QUIZ-626. Above half right is a strength and half or below is not, so a
    // topic sits in one list only and a 0% topic is never called strong.
    getStrongestTopics(limit = 3) {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage > 50)
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, limit);
    }
    getWeakestTopics(limit = 3) {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage <= 50)
            .sort((a, b) => a.percentage - b.percentage)
            .slice(0, limit);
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
        return Array.from(categoryMap.entries())
            .map(([category, stats]) => ({
            category,
            correct: stats.correct,
            total: stats.total,
            percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
        }))
            .sort((a, b) => b.total - a.total); // Sort by frequency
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
        return Object.entries(breakdown).reduce((acc, [category, stats]) => {
            acc[category] = {
                ...stats,
                percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
            };
            return acc;
        }, {});
    }
    getTotalMmrGained() {
        return this.attempts.reduce((sum, attempt) => sum + attempt.mmrChange, 0);
    }
    /**
     * What this sitting is worth on a branch. QUIZ-149.
     *
     * A correct answer adds the question's own MMR and a wrong answer subtracts
     * it, at face value both ways. This is not `getTotalMmrGained`, which
     * reports the movement in the player's MMR and halves a penalty.
     *
     * Net because every tiered question offers four answers. Counting only the
     * correct ones puts a quarter of a bank inside guessing range, which is
     * more than most branch thresholds ask for.
     *
     * One sitting may be negative. The floor at zero belongs to stored
     * progress, not to a single sitting.
     */
    getNetMmr() {
        return this.attempts.reduce((sum, attempt) => sum + (attempt.correct ? attempt.questionMmr : -attempt.questionMmr), 0);
    }
    reset() {
        this.attempts = [];
    }
}
exports.Statistics = Statistics;
