/**
The category a question belongs to. The topic picker reads the first tag.
*/
export const categoryOf = (question: { tags: string[] }): string => question.tags[0];

/**
How many of these questions belong to the category.
*/
export const countIn = (questions: { tags: string[] }[], category: string): number => {
    const inCategory = questions.filter(question => categoryOf(question) === category);

    return inCategory.length;
};
