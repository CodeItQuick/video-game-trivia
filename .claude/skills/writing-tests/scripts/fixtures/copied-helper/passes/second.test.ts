// Both spec files import the one copy.
import { startQuiz } from './support/quiz';

it('starts the second quiz', () => {
    expect(startQuiz(secondPage)).toBe(true);
});
