// Completeness gate for a quiz in this repo.
// Walks the registry, then checks each registered quiz has every file the
// completed quiz commits actually touched, on both sides of the build.
//
//   node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs .
//   node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . agile
//
// The second argument narrows to one quiz id, which is how you gate the quiz
// you are building without being blocked by an unrelated one.
// Exits 1 when any checked quiz fails, so it can gate a commit.

import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const only = process.argv[3];
if (!root) {
    console.error('usage: node validate-quiz.mjs <repo-root> [quiz-id]');
    process.exit(2);
}

const REGISTRY = path.join(root, 'frontend/src/quiz-registry/quiz-registry.ts');
const FACTORY = path.join(root, 'domain/src/questioners/questioner-factory.ts');
const FRONTEND_TESTS = [
    path.join(root, 'frontend/test/features/game-over/statistics.test.ts'),
];
const ROLE_TRACK = path.join(root, 'domain/src/role-track.ts');
const FACTORY_TEST = path.join(root, 'domain/tests/questioner-factory.test.ts');

// QUIZ-010's acceptance criteria, inherited by every later bank ticket.
const TIERS_REQUIRED = 4;
const QUESTIONS_PER_TIER = 10;
const MIN_TAGS = 2;

const read = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null);

const registry = read(REGISTRY);
if (registry === null) {
    console.error(`no registry at ${REGISTRY}`);
    process.exit(2);
}
const factory = read(FACTORY) ?? '';

// Registered means both imported and present in the exported array; an import
// alone compiles and ships nothing.
const imports = new Map(
    [...registry.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*'([^']+)'/g)]
        .filter((m) => m[2].includes('/quizzes/'))
        .map((m) => [m[1], m[2]])
);
const arrayBody = registry.match(/export const quizRegistry[^=]*=\s*\[([\s\S]*?)\]/)?.[1] ?? '';
const registered = [...arrayBody.matchAll(/(\w+)\s*,/g)].map((m) => m[1]);

const field = (src, key) => src.match(new RegExp(key + ":\\s*'([^']*)'"))?.[1];

function bankTiers(questionerSource) {
    const dirs = new Set();
    const files = [];
    for (const m of questionerSource.matchAll(/from\s*["']\.\.?\/([\w-]+)\/([\w-]+)(?:\.js)?["']/g)) {
        if (!m[1].endsWith('-questions')) continue;
        dirs.add(m[1]);
        files.push([m[1], m[2]]);
    }
    return { dirs: [...dirs], files };
}

// Every bank file in the directory, minus the index and the shared type file.
function bankDirFiles(dirs) {
    const files = [];
    for (const dir of dirs) {
        const full = path.join(root, 'domain/src', dir);
        if (!fs.existsSync(full)) continue;
        for (const entry of fs.readdirSync(full)) {
            if (!entry.endsWith('.ts')) continue;
            const base = entry.slice(0, -3);
            if (base === 'index' || base.endsWith('-question')) continue;
            files.push([dir, base]);
        }
    }
    return files;
}

function bankReport(bankFiles) {
    const report = { tiers: 0, questions: 0, thinTags: [], missing: [] };
    for (const entry of bankFiles) {
        const dir = entry[0];
        const base = entry[1];
        const file = path.join(root, 'domain/src', dir, base + '.ts');
        const src = read(file);
        if (src === null) {
            report.missing.push(`domain/src/${dir}/${base}.ts`);
            continue;
        }
        report.tiers++;
        const questions = [...src.matchAll(/question:\s*['"]/g)].length;
        report.questions += questions;
        const tagCounts = [...src.matchAll(/tags:\s*\[([^\]]*)\]/g)]
            .map((m) => m[1].split(',').filter((t) => t.trim()).length);
        tagCounts.forEach((count, i) => {
            if (count < MIN_TAGS) report.thinTags.push(`${base}#${i + 1} (${count})`);
        });
        if (tagCounts.length < questions) {
            report.thinTags.push(`${base} (${questions - tagCounts.length} with no tags)`);
        }
    }
    return report;
}

function checkQuiz(symbol) {
    const failures = [];
    const notes = [];
    const from = imports.get(symbol);
    if (!from) return { id: symbol, failures: ['not imported by quiz-registry.ts'], notes };

    const definition = path.join(root, 'frontend/src', from.replace(/^\.\.\//, '') + '.ts');
    const source = read(definition);
    if (source === null) return { id: symbol, failures: [`no definition file at ${definition}`], notes };

    const id = field(source, 'id') ?? symbol;
    const dir = path.dirname(definition);
    const relative = path.relative(root, dir).replace(/\\/g, '/');

    if (!new RegExp('export const ' + symbol + '\\b').test(source)) {
        failures.push(`${path.basename(definition)} does not export ${symbol}`);
    }
    // A view is the quiz's own file or a shared one in components/ (QUIZ-717).
    for (const [, view] of source.matchAll(/from '\.\/(\w+\.vue)'/g)) {
        if (!fs.existsSync(path.join(dir, view))) failures.push(`missing ${relative}/${view}`);
    }
    if (!/gameOverComponent:/.test(source)) failures.push(`${path.basename(definition)} sets no gameOverComponent`);
    if (!/statisticsComponent:/.test(source)) failures.push(`${path.basename(definition)} sets no statisticsComponent`);
    const statistics = read(path.join(dir, 'QuizStatistics.vue')) ?? '';
    if (/interface\s+(TagPerformance|StatisticsData|CategoryPerformance)\b/.test(statistics)) {
        failures.push(`${relative}/QuizStatistics.vue redeclares a type that belongs in quizzes/statistics-types.ts`);
    }

    const questionerType = field(source, 'questionerType');
    const answerStyle = field(source, 'answerStyle');
    if (!questionerType) {
        failures.push('definition has no questionerType');
        return { id, failures, notes };
    }
    // 'developer' predates the factory: it is the unnamed default branch, and
    // 'mbti' predates the one-file-per-questioner naming.
    const legacy = { developer: 'questioner.ts', mbti: 'mbti-questioner.ts' }[questionerType];
    const isDefaultBranch = questionerType === 'developer';

    // The factory was an if-chain and is a map of constructors as of QUIZ-118,
    // so accept either shape. Matching only the old one reported every quiz
    // unregistered against a factory that dispatches all of them.
    const dispatched = new RegExp("questionerType === '" + questionerType + "'").test(factory)
        || factory.includes("'" + questionerType + "': () =>");
    if (!dispatched) {
        const message = `questioner-factory.ts has no branch for '${questionerType}'`;
        if (isDefaultBranch) notes.push(message + ' (served by the fallthrough default)');
        else failures.push(message);
    }
    if (!new RegExp("'" + questionerType + "'").test(read(FACTORY_TEST) ?? '')) {
        failures.push(`domain/tests/questioner-factory.test.ts never names '${questionerType}'`);
    }

    const questioner = read(path.join(root, 'domain/src/questioners', questionerType + '-questioner.ts'));
    const questionerSource = questioner ?? (legacy ? read(path.join(root, 'domain/src/questioners', legacy)) : null);
    if (questionerSource === null) {
        failures.push(`missing domain/src/questioners/${questionerType}-questioner.ts`);
        return { id, failures, notes };
    }
    if (!questioner && legacy) notes.push(`questioner is the legacy domain/src/questioners/${legacy}`);

    const tiers = bankTiers(questionerSource);
    if (tiers.dirs.length === 0) {
        notes.push('questioner imports no *-questions bank directly');
        return { id, failures, notes };
    }
    // A likert survey re-exports its banks through an index, so count the
    // directory rather than the questioner's imports.
    const bank = answerStyle === 'likert'
        ? bankReport(bankDirFiles(tiers.dirs))
        : bankReport(tiers.files);
    for (const missing of bank.missing) failures.push(`missing ${missing}`);

    if (answerStyle === 'likert') {
        notes.push(`likert survey: ${bank.questions} questions in ${tiers.dirs.join(', ')}, tier rule not applied`);
        return { id, failures, notes };
    }
    if (legacy && questionerType === 'developer') {
        notes.push(`legacy bank: ${bank.questions} questions in ${bank.tiers} files, tier rule not applied`);
        return { id, failures, notes };
    }
    if (bank.tiers !== TIERS_REQUIRED) {
        failures.push(`${bank.tiers} tier files, expected ${TIERS_REQUIRED}`);
    }
    if (bank.questions !== TIERS_REQUIRED * QUESTIONS_PER_TIER) {
        failures.push(`${bank.questions} questions, expected ${TIERS_REQUIRED * QUESTIONS_PER_TIER} (${QUESTIONS_PER_TIER} per tier)`);
    }
    if (bank.thinTags.length) {
        const shown = bank.thinTags.slice(0, 4).join(', ');
        const rest = bank.thinTags.length > 4 ? ` +${bank.thinTags.length - 4} more` : '';
        failures.push(`fewer than ${MIN_TAGS} tags: ${shown}${rest}`);
    }
    return { id, failures, notes };
}

const targets = registered.filter((symbol) => {
    if (!only) return true;
    const from = imports.get(symbol) ?? '';
    const source = read(path.join(root, 'frontend/src', from.replace(/^\.\.\//, '') + '.ts')) ?? '';
    return field(source, 'id') === only || symbol === only;
});

if (only && targets.length === 0) {
    console.error(`no registered quiz with id '${only}'`);
    process.exit(2);
}

let failed = 0;
for (const symbol of targets) {
    const result = checkQuiz(symbol);
    console.log(`${result.failures.length ? 'FAIL' : 'PASS'}  ${result.id}`);
    for (const failure of result.failures) console.log(`  missing: ${failure}`);
    for (const note of result.notes) console.log(`  note:    ${note}`);
    if (result.failures.length) failed++;
}

// QUIZ-299. A registered quiz no branch names is *unplaced*: it is correct,
// it is tested, and no player can reach it, because the role tracks are the
// only way in. That is a real state and not always a mistake, so this warns
// rather than fails. The lobby check that used to live here went with the
// lobby, which rendered straight from the registry and needed no branch.
const trackSource = read(ROLE_TRACK);
if (trackSource !== null) {
    const onATrack = new Set(
        [...trackSource.matchAll(/branch\(\s*'[^']+',\s*'[^']*',\s*'([^']+)'/g)].map((m) => m[1]),
    );
    for (const symbol of targets) {
        const from = imports.get(symbol) ?? '';
        const definition = read(path.join(root, 'frontend/src', from.replace(/^\.\.\//, '') + '.ts')) ?? '';
        const type = field(definition, 'questionerType');
        const id = field(definition, 'id');
        // A role test is reachable without a branch: it shares its track's id.
        if (type && !onATrack.has(type) && !trackSource.includes(`id: '${id}'`)) {
            console.log(`WARN  ${type} is unplaced: no branch of any role track names it, so no player can start it`);
        }
    }
}

const statisticsTest = read(FRONTEND_TESTS[0]);
if (statisticsTest !== null) {
    const union = statisticsTest.match(/questionerType\?:\s*([^;\n]+)/)?.[1] ?? '';
    const absent = targets
        .map((symbol) => {
            const from = imports.get(symbol) ?? '';
            return field(read(path.join(root, 'frontend/src', from.replace(/^\.\.\//, '') + '.ts')) ?? '', 'questionerType');
        })
        .filter((type) => type && !union.includes(`'${type}'`));
    if (absent.length) {
        console.log(`WARN  frontend/test/features/game-over/statistics.test.ts questionerType union omits: ${absent.join(', ')}`);
    }
}

console.log(`\n${targets.length - failed}/${targets.length} registered quizzes complete`);
process.exit(failed ? 1 : 0);
