/** The category a question belongs to. The topic picker reads the first tag. */
export const categoryOf = (question: { tags: string[] }): string => question.tags[0];
