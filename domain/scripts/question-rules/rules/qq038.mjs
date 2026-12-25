// QQ038: a block of code, a log or a configuration is long. QUIZ-1344.
import { STRUCTURED } from '../../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';

const logOf = lines => `The nightly job stops.\n\`\`\`log\n${'02:00:01 connect ECONNREFUSED 10.0.0.4:5432\n'.repeat(lines)}\`\`\``;
const base = {
    question: 'Which part failed first?',
    a: 'The scheduler',
    b: 'The log service',
    c: 'The database',
    e: 'The network card',
};

function checkQuestion({ setup }, { maxLines }) {
    // `STRUCTURED` finds a table too, and only a block starts with a fence. The two fences are no lines of it.
    const blocks = (setup.match(STRUCTURED) ?? []).filter(text => text.startsWith('```'));
    const lengths = blocks.map(block => block.split('\n').length - 2);
    return lengths.filter(lines => lines > maxLines).map(lines => ({ field: 'setup', message: `a block has ${lines} lines (limit ${maxLines})` }));
}

export const rules = [{
    id: 'QQ038',
    title: 'A block of code, a log or a configuration has too many lines',
    passes: { ...base, setup: logOf(12) },
    fails: { ...base, setup: logOf(13) },
    checkQuestion,
}];
