/**
 * Tracks player performance statistics during the game
 */
export interface QuestionAttempt {
    question: string;
    category: string; // Changed from difficulty to category to support both quiz types
    tags: string[];
    correct: boolean;
    mmrChange: number;
}

export interface TagPerformance {
    tag: string;
    correct: number;
    total: number;
    percentage: number;
}

export interface CategoryPerformance {
    category: string;
    correct: number;
    total: number;
    percentage: number;
}

export class Statistics {
    private attempts: QuestionAttempt[] = [];

    public recordAttempt(
        question: string,
        category: string, // Can be difficulty level or MBTI dimension
        tags: string[],
        correct: boolean,
        mmrChange: number
    ): void {
        this.attempts.push({
            question,
            category,
            tags,
            correct,
            mmrChange
        });
    }

    public getAttempts(): QuestionAttempt[] {
        return [...this.attempts];
    }

    public getTotalAttempts(): number {
        return this.attempts.length;
    }

    public getCorrectAnswers(): number {
        return this.attempts.filter(a => a.correct).length;
    }

    public getIncorrectAnswers(): number {
        return this.attempts.filter(a => !a.correct).length;
    }

    public getAccuracyRate(): number {
        if (this.attempts.length === 0) return 0;
        return (this.getCorrectAnswers() / this.attempts.length) * 100;
    }

    public getTagPerformance(): TagPerformance[] {
        const tagStats = new Map<string, { correct: number; total: number }>();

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

    public getStrongestTopics(limit: number = 3): TagPerformance[] {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, limit);
    }

    public getWeakestTopics(limit: number = 3): TagPerformance[] {
        return this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .sort((a, b) => a.percentage - b.percentage)
            .slice(0, limit);
    }

    public getCategoryBreakdown(): CategoryPerformance[] {
        const categoryMap = new Map<string, { correct: number; total: number }>();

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
    public getDifficultyBreakdown(): { [key: string]: { correct: number; total: number; percentage: number } } {
        const breakdown: { [key: string]: { correct: number; total: number } } = {};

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
        }, {} as { [key: string]: { correct: number; total: number; percentage: number } });
    }

    public getTotalMmrGained(): number {
        return this.attempts.reduce((sum, attempt) => sum + attempt.mmrChange, 0);
    }

    public reset(): void {
        this.attempts = [];
    }
}
