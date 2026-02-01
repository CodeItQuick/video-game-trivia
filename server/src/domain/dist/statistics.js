"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Statistics = void 0;
class Statistics {
    attempts = [];
    recordAttempt(question, category, // Can be difficulty level or MBTI dimension
    tags, correct, mmrChange) {
        this.attempts.push({
            question,
            category,
            tags,
            correct,
            mmrChange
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
    getStrongestTopics(limit = 3) {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, limit);
    }
    getWeakestTopics(limit = 3) {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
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
    reset() {
        this.attempts = [];
    }
}
exports.Statistics = Statistics;
