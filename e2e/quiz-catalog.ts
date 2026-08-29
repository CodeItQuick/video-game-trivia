import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The quizzes, read from their definition files at collection time.
 *
 * Importing `quiz-registry.ts` directly would be the obvious move, but each
 * definition imports two `.vue` components, which only resolve inside Vite. So
 * the fields the tests need are parsed out of the same source files instead —
 * still one source of truth, still fails loudly when a quiz is added and this
 * is not.
 */
export interface Quiz {
    /** Directory under frontend/src/quizzes, e.g. `frontend-specialisation`. */
    dir: string;
    /** URL-facing id. Need not equal the directory or the questionerType. */
    id: string;
    /** Lobby card heading, and part of the Start button's accessible name. */
    label: string;
    /** What the domain switches on. */
    questionerType: string;
    /** Questions in one sitting. */
    totalQuestions: number;
    /** 'multiple-choice' | 'likert' */
    answerStyle: string;
    /** Displayed options per question. */
    answerCount: number;
    /** Likert surveys advance themselves; multiple-choice waits for a click. */
    autoAdvance: boolean;
    /**
     * The sentence this quiz's own GameOver.vue renders. The whole point of the
     * smoke test: a mis-wired quiz falls back to `quizRegistry[0]` and shows the
     * Developer Quiz's sentence instead of its own.
     */
    gameOverSentence: string;
}

const QUIZZES_DIR = join(process.cwd(), 'frontend', 'src', 'quizzes');

const field = (source: string, name: string): string | undefined =>
    source.match(new RegExp(`\\b${name}:\\s*'([^']*)'`))?.[1];

const numericField = (source: string, name: string): number | undefined => {
    const found = source.match(new RegExp(`\\b${name}:\\s*(\\d+)`));
    return found ? Number(found[1]) : undefined;
};

const booleanField = (source: string, name: string): boolean =>
    source.match(new RegExp(`\\b${name}:\\s*(true|false)`))?.[1] === 'true';

const decodeEntities = (text: string): string =>
    text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");

/** The static "You completed the ..." line, as rendered. */
function gameOverSentenceOf(dir: string): string | undefined {
    const path = join(QUIZZES_DIR, dir, 'GameOver.vue');
    const found = readFileSync(path, 'utf8').match(/>(You completed[^<]*)</);
    return found ? decodeEntities(found[1]).trim() : undefined;
}

export function loadQuizzes(): Quiz[] {
    const quizzes: Quiz[] = [];

    for (const dir of readdirSync(QUIZZES_DIR, { withFileTypes: true })) {
        if (!dir.isDirectory()) continue;

        const definitionFile = readdirSync(join(QUIZZES_DIR, dir.name))
            .find(file => file.endsWith('.definition.ts'));
        if (!definitionFile) continue;

        const source = readFileSync(join(QUIZZES_DIR, dir.name, definitionFile), 'utf8');
        const id = field(source, 'id');
        const label = field(source, 'label');
        const questionerType = field(source, 'questionerType');
        const totalQuestions = numericField(source, 'totalQuestions');
        const answerCount = numericField(source, 'answerCount');
        const gameOverSentence = gameOverSentenceOf(dir.name);

        if (!id || !label || !questionerType || !totalQuestions || !answerCount || !gameOverSentence) {
            throw new Error(
                `${dir.name}: could not read a complete quiz definition. ` +
                `Got id=${id} label=${label} questionerType=${questionerType} ` +
                `totalQuestions=${totalQuestions} answerCount=${answerCount} ` +
                `gameOverSentence=${gameOverSentence ? 'yes' : 'no'}`,
            );
        }

        quizzes.push({
            dir: dir.name,
            id,
            label,
            questionerType,
            totalQuestions,
            answerStyle: field(source, 'answerStyle') ?? 'multiple-choice',
            answerCount,
            autoAdvance: booleanField(source, 'autoAdvance'),
            gameOverSentence,
        });
    }

    return quizzes.sort((a, b) => a.id.localeCompare(b.id));
}

/** The fallback every mis-wired quiz lands on: `quizRegistry[0]`. */
export const DEVELOPER_FALLBACK_SENTENCE = 'You completed the Developer Quiz by answering 10 questions!';
