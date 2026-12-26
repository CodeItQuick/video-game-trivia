// How a question rule splits a text. The rules of `question-rules/rules` import these.

/**
A block between two lines of ```, or lines that start with `|`.
*/
export const STRUCTURED = /```[^]*?```|(?:^[ \t]*\|.*(?:\n|$))+/gm;

/**
A step of an ordered list. Its words are prose, and its number is not a word. QUIZ-1345.
*/
export const STEP = /^\d+\. (.+)$/gm;

export const wordCount = text => text.split(/\s+/).filter(Boolean).length;

/**
The sentences of a text. A closing quote or bracket can follow the terminator, as in `... bug-free." What's ...`.
*/
export function sentencesOf(text) {
    return text.split(/(?<=[.?!]["'”)]?)\s+/).map(sentence => sentence.trim()).filter(Boolean);
}
