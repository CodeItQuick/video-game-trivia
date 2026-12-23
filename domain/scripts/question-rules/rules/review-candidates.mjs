// QQ011, QQ012, QQ020, QQ022 to QQ024 and QQ026: questions that a paid review reads first. QUIZ-1220.
//
// No rule here proves a defect. Each one names a question in which a reader found the defect
// more often than in a random question. QQ014, QQ018, QQ019 and QQ021 have no rule: the
// signals that were tried found a true defect in about one of four questions, or fewer.
const base = { a: 'It fell', b: 'It rose', c: 'It stayed the same', e: 'It doubled' };
const A_YEAR = /\b(?:19|20)\d\d\b/;
const YEAR = new RegExp(A_YEAR, 'g');
const A_COUNT = String.raw`(?:\d+|two|three|four|five|six|seven|eight|nine|ten)\b`;

const anyOf = words => `(?:${words.join('|')})`;
const hasWord = (text, words) => new RegExp(String.raw`\b${anyOf(words)}\b`, 'i').test(text);
const withoutWords = (words, removed) => words.filter(word => !removed.includes(word));
const seen = ({ setup, question }) => `${setup} ${question}`;

/**
"a 2026 study" does not say which study. "a seven-team study", "a study of ten projects" and
"a Stack Overflow survey" each say something that a reader can use.
*/
function unnamedStudy({ setup, question }, { studyNouns, studiesNouns, researchInSetup, everydayInSetup }) {
    if (hasWord(setup, withoutWords(researchInSetup, everydayInSetup))) {return [];}
    const phrase = new RegExp(String.raw`(?:(?<!\bsuch )\b(?:an?|one) ((?:[\w-]+ ){0,2})${anyOf(studyNouns)}|${A_YEAR.source} ${anyOf(studiesNouns)})\b(?! (?:of|in|on|with|across) ${A_COUNT})`, 'i').exec(question);
    const isIdentified = phrase?.[1] && (/[A-Z]/.test(phrase[1]) || new RegExp(`${A_COUNT}-`, 'i').test(phrase[1]));
    return phrase && !isIdentified ? [{ field: 'question', message: `'${phrase[0]}' does not say which research it is` }] : [];
}

/**
A name stands before the phrase, as in "HumanEval, a coding benchmark" and "HumanEval is a coding benchmark", or after it, as in "a benchmark named
LiveBench". Another word with a capital, such as JavaScript, does not name the benchmark. After "In JavaScript,", only a second comma makes the phrase a gloss of the name.
*/
function unnamedBenchmark(one, { benchmarkParts }) {
    const text = seen(one);
    const phrase = new RegExp(String.raw`\ban? (?:[\w-]+ ){0,2}benchmark\b(?! ${anyOf(benchmarkParts)})`, 'i').exec(text);
    if (!phrase) {return [];}
    const before = text.slice(0, phrase.index);
    const after = text.slice(phrase.index + phrase[0].length);
    const isIntroduced = /(?:^|[.?!\s] ?)(?:At|For|In|On|Under|With) [^,.?!]*, $/.test(before);
    const isNamed = (/\b[A-Z][\w-]+(?: \w+){0,2}, $/.test(before) && (!isIntroduced || after.startsWith(',')))
        || /\b(?!(?:He|Here|It|She|That|There|This|What|Which)\b)[A-Z][\w-]+ (?:is|was) $/.test(before)
        || /^(?:, [A-Z][\w-]+(?: [\w-]+){0,2}[,.?;]| (?:called|named) [A-Z][\w-]+)/.test(after);
    if (isNamed || !hasWord(one.question, ['did', 'was', 'were', 'find', 'found', 'score'])) {return [];}
    const field = one.setup.includes(phrase[0]) ? 'setup' : 'question';
    return [{ field, message: `'${phrase[0]}' has no name, and the question asks for its result` }];
}

/**
"the study" speaks of a source as known, and the setup did not introduce one. An everyday word such as
"review" introduces only itself: a code review in the setup does not introduce "the study".
*/
function sourceNotIntroduced({ setup, question }, { introducedNouns, researchInSetup, everydayInSetup }) {
    const phrase = new RegExp(String.raw`\bthe (?:[\w-]+ ){0,2}(${anyOf(introducedNouns)})\b`, 'i').exec(question);
    const introducing = [...withoutWords(researchInSetup, everydayInSetup), `${phrase?.[1].replace(/s$/i, '')}s?`];
    return phrase && !hasWord(setup, introducing) ? [{ field: 'question', message: `the setup does not introduce '${phrase[0]}'` }] : [];
}

/**
A question on a measured result that never points back to the scenario has the same answer without it.
A very short question, or one that ends in "what did the studies find?", takes its topic from the setup.
*/
function scenarioNotUsed({ setup, question }, { scenarioStart, researchInSetup, pointsBack, measuredResult, shortestFullQuestion }) {
    const hasNoTopic = question.split(/\s+/).length < shortestFullQuestion
        || (/\b(?:find|found|show|report|say|conclude)(?: in (?:19|20)\d\d)?\?$/i.test(question) && !/\b(?:of|about)\b/i.test(question));
    const isScenario = new RegExp(String.raw`^${anyOf(scenarioStart)}\b`, 'i').test(setup) && !hasWord(setup, researchInSetup);
    const isNominated = isScenario && !hasNoTopic && !hasWord(question, pointsBack) && hasWord(question, measuredResult);
    return isNominated ? [{ field: 'setup', message: `the question '${question}' asks for a measured result and does not point back to the setup` }] : [];
}

function otherPopulation(one, { otherPopulations, samePopulation }) {
    const phrase = new RegExp(String.raw`\b${anyOf(otherPopulations)}\b(?! (?:thesis|theses|work)\b)`, 'i').exec(one.explanation);
    const isExpected = new RegExp(anyOf(samePopulation), 'i').test(seen(one)) || /professional|industr|practitioner/i.test(one.explanation);
    return phrase && !isExpected ? [{ field: 'explanation', message: `the evidence is about '${phrase[0]}', and the question does not say so` }] : [];
}

/**
An old result can be wrong today. A reader who answers for today needs the year.
*/
function ageOnlyInExplanation(one, { oldResult }) {
    const isAmount = /^(?:\w+ )?(?:how (?:many|often|much|common|large|fast|slow|old)|what (?:share|percentage|proportion|fraction))\b/i.test(one.question);
    if (!isAmount || A_YEAR.test(seen(one))) {return [];}
    const years = (one.explanation.match(YEAR) ?? []).map(Number);
    const isOld = years.length > 0 && Math.max(...years) <= oldResult;
    const age = isOld ? String(Math.max(...years)) : /\bolder (?:measurement|study|studies|data)s?\b|\ba decade ago\b/i.exec(one.explanation)?.[0];
    return age ? [{ field: 'explanation', message: `only the explanation says how old the result is: '${age}'` }] : [];
}

const templateOf = (question, count) => question.toLowerCase().replaceAll(YEAR, '<year>').split(/\s+/).slice(0, count).join(' ');

function repeatedTemplate(questions, { templateWords, templateShare, templateMinimum }) {
    const groups = Map.groupBy(questions, one => templateOf(one.question, templateWords));
    const limit = Math.max(templateMinimum, templateShare * questions.length);
    return [...groups].filter(([, group]) => group.length > limit).flatMap(([template, group]) => group.map(question => ({
        question, field: 'question', message: `${group.length} of ${questions.length} questions start with '${template}'`,
    })));
}

const CHECKS = { QQ011: unnamedStudy, QQ012: unnamedBenchmark, QQ020: sourceNotIntroduced, QQ022: scenarioNotUsed, QQ023: otherPopulation, QQ026: ageOnlyInExplanation };

/**
Runs one rule. When other rules nominate the same question, each message says so, because a review
starts with those questions. `grep 'rules nominate'` finds them in the output. QQ024 does not count, because it
is a fact about the bank and not about one question.
*/
const nominate = id => (one, settings) => {
    const issues = CHECKS[id](one, settings);
    if (issues.length === 0) {return [];}
    const ids = Object.keys(CHECKS).filter(other => CHECKS[other](one, settings).length > 0);
    const together = ids.length > 1 ? ` (${ids.length} rules nominate this question: ${ids.join(', ')})` : '';
    return issues.map(issue => ({ ...issue, message: `${issue.message}${together}` }));
};

export const rules = [{
    id: 'QQ011',
    title: 'The question cites research that it does not identify',
    passes: { ...base, setup: 'Your team adds a linter.', question: 'What did a study of ten projects find about defects?' },
    fails: { ...base, setup: 'Your team adds a linter.', question: 'What did a 2026 study find about defects?' },
    checkQuestion: nominate('QQ011'),
}, {
    id: 'QQ012',
    title: 'The question asks for the result of a benchmark with no name',
    passes: { ...base, setup: 'A benchmark named LiveBench adds new questions each month.', question: 'How did the best models score?' },
    fails: { ...base, setup: 'A benchmark adds new questions each month.', question: 'How did the best models score?' },
    checkQuestion: nominate('QQ012'),
}, {
    id: 'QQ020',
    title: 'Missing context: the question speaks of a source that nothing introduced',
    passes: { ...base, setup: 'A study counted defects in ten projects.', question: 'What did the study show?' },
    fails: { ...base, setup: 'Your team counts its defects.', question: 'What did the study show?' },
    checkQuestion: nominate('QQ020'),
}, {
    id: 'QQ022',
    title: 'The scenario adds nothing to the answer',
    passes: { ...base, setup: 'Your team adds a linter to an old service.', question: 'What happens to its defect count?' },
    fails: { ...base, setup: 'Your team adds a linter to an old service.', question: 'What share of student prompts were debugging?' },
    checkQuestion: nominate('QQ022'),
}, {
    id: 'QQ023',
    title: 'Evidence mismatch: the evidence is about people that the question does not mention',
    passes: { ...base, question: 'What did examples do to the ideas of student designers?', explanation: 'The participants were students.' },
    fails: { ...base, question: 'What do examples do to the ideas of your team?', explanation: 'The participants were students.' },
    checkQuestion: nominate('QQ023'),
}, {
    id: 'QQ024',
    title: 'One question template is too frequent in the bank',
    passes: Array.from({ length: 8 }, () => ({ ...base, question: 'What did a 2025 study find about caches?' })),
    fails: Array.from({ length: 9 }, () => ({ ...base, question: 'What did a 2025 study find about caches?' })),
    checkBank: repeatedTemplate,
}, {
    id: 'QQ026',
    title: 'Only the explanation says how old the measured result is',
    passes: { ...base, question: 'In 2014, how many sites used compression?', explanation: 'In 2014, 95 percent did.' },
    fails: { ...base, question: 'How many sites use compression?', explanation: 'In 2014, 95 percent did.' },
    checkQuestion: nominate('QQ026'),
}];
