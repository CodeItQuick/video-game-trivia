/**
 * The lessons that are not in the build order yet, by lesson group. A lesson on this list may keep the old
 * format, and a lesson off it must have `findings` and an `order`. Delete the ids of a group when the group
 * is converted, so the list only shrinks. QUIZ-732. QUIZ-744 deletes the list when it is empty.
 */
export const OLD_FORMAT_LESSON_IDS: readonly string[] = [



    // Instructions & Examples
    'choosing-few-shot-examples',
    'what-examples-teach',
    'how-many-examples',
    'how-many-rules-a-prompt-holds',
    'specific-is-not-the-same-as-long',
    'prompts-for-code',

    // Personas & Tone
    'what-an-expert-persona-does',
    'when-a-persona-hurts',
    'persona-wording-and-simulated-people',
    'politeness-and-tone',
    'emotion-tips-and-threats',
    'pressure-and-authority',
];
