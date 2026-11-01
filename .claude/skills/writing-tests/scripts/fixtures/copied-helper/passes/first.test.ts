// Both spec files import the one copy.
import { startQuiz } from './support/quiz';

it('starts the first quiz', () => {
    expect(startQuiz(firstPage)).toBe(true);
});
