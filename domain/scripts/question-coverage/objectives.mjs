// Reads the optional catalogue and mapping of an area. QUIZ-1329. The format is in docs/learning-objectives/README.md.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const isFilled = value => typeof value === 'string' && value.trim() !== '';

function listOf(file, name, fields) {
    if (!existsSync(file)) {return;}
    let content;
    try {
        content = JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
        throw new Error(`cannot read ${file}: ${error.message}`, { cause: error });
    }
    const list = content?.[name];
    if (!Array.isArray(list)) {throw new TypeError(`${file} holds no list '${name}'`);}
    for (const [index, one] of list.entries()) {
        const missing = fields.filter(field => !isFilled(one?.[field]));
        if (missing.length > 0) {throw new Error(`${file}: ${name} #${index + 1} has no ${missing.join(', ')}`);}
    }
    return list;
}

function checkUnique(file, ids) {
    const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
    if (repeated) {throw new Error(`${file} holds '${repeated}' two times`);}
}

function catalogueOf(file) {
    const objectives = listOf(file, 'objectives', ['id']);
    if (!objectives) {return;}
    for (const { id, situations } of objectives) {
        const isReadable = Array.isArray(situations) && situations.every(one => isFilled(one?.id) && isFilled(one.pattern));
        if (!isReadable) {throw new Error(`${file}: the objective ${id} needs situations with an id and a pattern`);}
    }
    const scenarios = objectives.flatMap(one => one.situations.map(({ id, pattern }) => ({ id, pattern, objectiveId: one.id })));
    checkUnique(file, objectives.map(one => one.id));
    checkUnique(file, scenarios.map(one => one.id));
    return { objectiveIds: objectives.map(one => one.id), scenarios };
}

/**
The catalogue and the mapping of an area. Each one is undefined when its file does not exist. A mapping that
names an objective or a scenario that the catalogue does not hold is an error, because its counts mean nothing.
*/
export function readObjectives(folder, area) {
    const catalogue = catalogueOf(path.join(folder, `${area}.json`));
    const file = path.join(folder, 'mappings', `${area}.json`);
    const mapping = listOf(file, 'questions', ['questionKey', 'version', 'file', 'objectiveId', 'scenarioId']);
    checkUnique(file, (mapping ?? []).map(one => one.questionKey));
    const isKnown = one => catalogue.scenarios.some(({ id, objectiveId }) => id === one.scenarioId && objectiveId === one.objectiveId);
    const unknown = catalogue && mapping?.find(one => !isKnown(one));
    if (unknown) {throw new Error(`${file}: ${unknown.questionKey} names ${unknown.objectiveId} with ${unknown.scenarioId}, and the catalogue does not hold that pair`);}
    return { catalogue, mapping };
}
