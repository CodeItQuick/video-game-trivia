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
            gameOverSentence,
        });
    }

    return quizzes.sort((a, b) => a.id.localeCompare(b.id));
}

/**
 * The catalog, read once at import. Both specs share this rather than each
 * calling `loadQuizzes()` into its own `quizzes` const, which is the same
 * duplication as copying a helper.
 */
export const allQuizzes: Quiz[] = loadQuizzes();

/**
 * The ids QUIZ-108's flag hides, read out of the registry source for the same
 * reason the definitions are: importing it would pull in `.vue` files.
 */
function hiddenQuizIds(): string[] {
    const source = readFileSync(join(QUIZZES_DIR, '..', 'quiz-registry', 'quiz-registry.ts'), 'utf8');
    const list = /HIDDEN_QUIZ_IDS[^=]*=\s*\[([^\]]*)\]/.exec(source);
    if (!list) throw new Error('quiz-registry.ts no longer declares HIDDEN_QUIZ_IDS');

    return [...list[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
}

export const hiddenQuizzes: Quiz[] =
    allQuizzes.filter(quiz => hiddenQuizIds().includes(quiz.id));

/** The quizzes a player can actually start. */
export const playableQuizzes: Quiz[] =
    allQuizzes.filter(quiz => !hiddenQuizIds().includes(quiz.id));

/**
 * Matches any quiz's completion sentence, so a test can assert the whole set on
 * the page rather than only that its own is present. A mis-wired quiz falls
 * back to `quizRegistry[0]` and renders the Developer Quiz's sentence, which
 * "mine is visible" would not catch if both were somehow shown.
 */
export const COMPLETION_SENTENCE = /^You completed the /;

/** The fallback every mis-wired quiz lands on: `quizRegistry[0]`. */
export const DEVELOPER_FALLBACK_SENTENCE = 'You completed the Developer Quiz by answering 10 questions!';
