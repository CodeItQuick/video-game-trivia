/**
Tracks player performance statistics during the game
*/
export interface QuestionAttempt {
    question: string;
    category: string; // Changed from difficulty to category to support both quiz types
    tags: string[];
    correct: boolean;
    mmrChange: number;
    /**
    What the question itself is worth, before any penalty rule. QUIZ-149.
    
    `mmrChange` is the movement in the player's own MMR, which halves a
    penalty and prorates partial credit. The branch progress in E13 needs the
    question's face value instead, so it is recorded rather than inferred
    back out of `mmrChange` through a formula that can change.
    */
    questionMmr: number;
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
        mmrChange: number,
        questionMmr: number = Math.abs(mmrChange)
    ): void {
        this.attempts.push({
            question,
            category,
            tags,
            correct,
            mmrChange,
            questionMmr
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
        return this.attempts.length === 0 ? 0 : (this.getCorrectAnswers() / this.attempts.length) * 100;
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
    public getStrongestTopics(limit: number = 3): TagPerformance[] {
        const strong = this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage > 50);
        strong.sort((a, b) => b.percentage - a.percentage);
        return strong.slice(0, limit);
    }

    public getWeakestTopics(limit: number = 3): TagPerformance[] {
        const weak = this.getTagPerformance()
            .filter(tp => tp.total >= 2) // Minimum 2 questions to be considered
            .filter(tp => tp.percentage <= 50);
        weak.sort((a, b) => a.percentage - b.percentage);
        return weak.slice(0, limit);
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

        return Object.entries(breakdown).reduce((byCategory, [category, stats]) => {
            byCategory[category] = {
                ...stats,
                percentage: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
            };
            return byCategory;
        }, {} as { [key: string]: { correct: number; total: number; percentage: number } });
    }

    public getTotalMmrGained(): number {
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
    public getNetMmr(): number {
        return this.attempts.reduce(
            (sum, attempt) => sum + (attempt.correct ? attempt.questionMmr : -attempt.questionMmr),
            0
        );
    }

    public reset(): void {
        this.attempts = [];
    }
}
