import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';
import { sitQuestions } from './support/sittings.js';
import { UNDER_CONVERSION } from './support/under-conversion.js';
import { byCodeUnit } from './support/sorting.js';

/**
QUIZ-078. A player picks up to two topics and is asked only about those.

Needs no identity and stores nothing: the picks live in the request that
starts the sitting.
*/
const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { MAX_DRAFTED_TAGS, bankQuestions } = require('../src/domain/dist/questioners/player-questioner.js');
const { TESTING_CATEGORIES } = require('../src/domain/dist/software-testing-questions/testing-categories');

const QUIZ = 'concurrency';
// A fresh app for each test, read through this holder.
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
});

const start = async (query) => {
    const startRequest = { method: 'GET', url: `/api/?questioner_type=${QUIZ}${query}` };
    const response = await server.app.inject(startRequest);
    const sitting = JSON.parse(response.body);
    return sitting;
};

const offeredTags = async () => {
    const tagsRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` };
    const response = await server.app.inject(tagsRequest);
    const offeredBody = JSON.parse(response.body);
    return offeredBody;
};

describe('the topics a player drafts', () => {
    it('are the only topics they are asked about', async () => {
        const { tags } = await offeredTags();
        const picked = tags[0].tag;

        const draftQuery = `questioner_type=${QUIZ}&tags=${encodeURIComponent(picked)}`;
        const { asked } = await sitQuestions(server.app,draftQuery, 3);

        const askedTags = asked.map(question => question.tags);
        const offTopic = askedTags.filter((questionTags) => {
            const isOnTopic = questionTags.includes(picked);
            return !isOnTopic;
        });
        expect(offTopic).toEqual([]);
    });

    it('are reported back, so a screen can show what is being asked', async () => {
        const sitting = await start('&tags=access%20control,cryptography');

        expect(sitting.draftedTags).toEqual(['access control', 'cryptography']);
    });

    it('stop at the limit, because an extra one comes from a URL and not from the picker', async () => {
        const { tags } = await offeredTags();
        const oneOverTheLimit = MAX_DRAFTED_TAGS + 1;
        const overLimit = tags.slice(0, oneOverTheLimit);
        const tooMany = overLimit.map(tag => tag.tag);
        const encoded = tooMany.map(tag => encodeURIComponent(tag));

        const tagsQuery = `&tags=${encoded.join(',')}`;
        const sitting = await start(tagsQuery);

        expect(sitting.draftedTags).toHaveLength(2); // MAX_DRAFTED_TAGS, player-questioner.ts:46
    });

    it('behave exactly as today when nothing is picked', async () => {
        const sitting = await start('');

        expect(sitting.gameInstanceMade).toBe(true);
        expect(sitting.draftedTags).toEqual([]);
    });

    it('say so before starting when they cannot fill a sitting', async () => {
        const sitting = await start('&tags=a-topic-no-question-carries');

        expect(sitting.gameInstanceMade).toBe(false);
        expect(sitting.tooFewQuestions).toBe(true);
        // Not an exhausted bank: the player picks again rather than gives up.
        expect(sitting.bankExhausted).toBe(false);
    });
});

describe('the topics a quiz offers', () => {
    it('names each tag of the bank with how many questions hold it', async () => {
        const tagsRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` };
        const response =await server.app.inject(tagsRequest);

        const { tags, maxTags } = JSON.parse(response.body);
        const bank = bankQuestions(QUIZ);
        // The bank declares categories (QUIZ-1078), so the picker offers each
        // question's category, which is its first tag.
        const bankTags = bank.map((question) => {
            const [category] = question.tags();
            return [category];
        });
        const holding = (tag) => {
            const holders = bankTags.filter((questionTags) => {
                const isHolding = questionTags.includes(tag);
                return isHolding;
            });
            return holders.length;
        };
        const offeredNames = tags.map(topic => topic.tag);
        const bankTagList = bankTags.flat();
        const bankNames = new Set(bankTagList);
        const offeredSorted = offeredNames.toSorted(byCodeUnit);
        const uniqueBankNames = [...bankNames];
        const bankSorted = uniqueBankNames.toSorted(byCodeUnit);
        expect(offeredSorted).toEqual(bankSorted);
        const offeredCounts = tags.map(topic => topic.questions);
        const bankCounts = tags.map((topic) => {
            const holderCount = holding(topic.tag);
            return holderCount;
        });
        expect(offeredCounts).toEqual(bankCounts);
        expect(maxTags).toBe(2); // MAX_DRAFTED_TAGS, player-questioner.ts:46
    });

    it('lists the most common topic first', async () => {
        const tagsRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` };
        const response =await server.app.inject(tagsRequest);

        const { tags } = JSON.parse(response.body);
        const counts = tags.map(tag => tag.questions);
        const mostFirst = counts.toSorted((first, next) => next - first);
        expect(mostFirst).toEqual(counts);
    });

    it('offers none for a survey, which has no bank to draft from', async () => {
        const response =await server.app.inject({ method: 'GET', url: '/api/tags?questioner_type=leadership' });

        const { tags } = JSON.parse(response.body);
        expect(tags).toEqual([]);
    });

    it('refuses a hidden quiz, the way starting one does', async () => {
        const response =await server.app.inject({ method: 'GET', url: '/api/tags?questioner_type=mbti' });

        expect(response.statusCode).toBe(404);
    });

    /**
    QUIZ-159. Software Testing is the first bank grouped into subcategories,
    and the picker offers those rather than the descriptive second tag. The
    banks are converted one at a time, so an unconverted one still offers its
    tags: `developer` below is the proof of that half. It was `security` until
    QUIZ-282 converted that bank on 2026-09-15, and `frontend` until QUIZ-1091.
    */
    it('offers the six categories of a converted bank, and not its tags', async () => {
        const response =await server.app.inject({ method: 'GET', url: '/api/tags?questioner_type=software-testing' });

        const { tags } = JSON.parse(response.body);
        const offered = tags.map(topic => topic.tag);
        const offeredCopy = [...offered];
        const offeredSorted = offeredCopy.toSorted(byCodeUnit);
        const categoriesCopy = [...TESTING_CATEGORIES];
        const categoriesSorted = categoriesCopy.toSorted(byCodeUnit);
        expect(offeredSorted).toEqual(categoriesSorted);
    });

    it('counts every tag of a bank with no categories, not only the first', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/tags?questioner_type=developer' });

        const { tags } = JSON.parse(response.body);
        const architecture = tags.find(topic => topic.tag === 'System Architecture & Design Patterns');
        // 65 questions carry it, and only 33 carry it first.
        expect(architecture.questions).toBe(65);
    });
});

/**
QUIZ-158. The picker offered every tag of the whole bank, so a player who had
answered most of a topic could pick it and be refused after committing to it.
*/
/**
The topics offered to an identity query; an empty one is a visitor with no GUID.
*/
const offered = async (identity) => {
    const tagsRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}${identity}` };
    const response =await server.app.inject(tagsRequest);
    const offeredBody = JSON.parse(response.body);
    return offeredBody;
};
const as = player => `&player_id=${player}`;

/**
Answers a whole sitting, so the player has ten questions behind them.
*/
const sit = player => {
    const playerQuery = `questioner_type=${QUIZ}&player_id=${player}`;
    const sitting = sitQuestions(server.app,playerQuery, 10);
    return sitting;
};

const totalQuestions = (body) => body.tags.reduce((sum, topic) => sum + topic.questions, 0);

describe('the topics a returning player is offered', () => {
    const anonymously = '';

    it('says how many questions a sitting asks, so a short topic can be shown as such', async () => {
        const body = await offered(anonymously);

        expect(body.questionsNeeded).toBe(10);
    });

    it('counts what the player can still be asked, not what the bank holds', async () => {
        const player = 'tag-counts';
        const identity = as(player);
        const before = await offered(identity);

        await sit(player);
        const after = await offered(identity);

        const totalAfter = totalQuestions(after);
        const totalBefore = totalQuestions(before);
        expect(totalAfter).toBeLessThan(totalBefore);
    });

    it('gives an anonymous player the whole-bank counts', async () => {
        const player = 'tag-anon';
        const before = await offered(anonymously);

        await sit(player);

        const after = await offered(anonymously);
        expect(after).toEqual(before);
    });

    it('still lists the most answerable topic first', async () => {
        const player = 'tag-order';
        await sit(player);

        const identity = as(player);
        const { tags } = await offered(identity);
        const counts = tags.map(topic => topic.questions);
        const mostFirst = counts.toSorted((first, next) => next - first);

        expect(mostFirst).toEqual(counts);
    });
});

/**
QUIZ-159. Two files have to agree: the questioner declares its categories,
and the quiz definition says the lobby and the track may offer a picker for
it. A bank converted without the second one offers six good categories that
nobody is shown, which is silent, so it fails here instead.

The definitions are read as text rather than imported, because they are Vue
components' TypeScript and this suite is plain Node.

QUIZ-178 added the exception. A bank is converted in two sittings: it
declares its categories in one, and gains its picker in another once every
category holds enough questions to fill a sitting. Between the two it is
categorised and hidden on purpose. Naming it here keeps that state legal and
keeps the accident this test was written for illegal.
*/
const questionerTypeOf = source => source.match(/questionerType:\s*'([^']+)'/)?.[1];

describe('the banks that offer a topic picker', () => {
    const { readdirSync, readFileSync } = require('node:fs');
    const path = require('node:path');
    const { QuestionerFactory, REGISTERED_QUESTIONER_TYPES } = require('../src/domain/dist/questioners/questioner-factory');

    const thisFolder = import.meta.dirname;
    const QUIZZES = path.join(thisFolder, '..', '..', 'frontend', 'src', 'quizzes');
    const PICKABLE_FLAG = /topicsPickable:\s*true/;

    /**
    Every questioner type the frontend marks as offering a picker.
    */
    const definitionsIn = (entry) => {
        const folder = path.join(QUIZZES, entry.name);
        const read = file => {
            const filePath = path.join(folder, file);
            const source = readFileSync(filePath, 'utf8');
            return source;
        };
        const files = readdirSync(folder);
        const definitions = files.filter((file) => {
            const isDefinition = file.endsWith('.definition.ts');
            return isDefinition;
        });
        const sources = definitions.map(file => read(file));
        return sources;
    };

    const pickableInTheInterface = () => {
        const entries = readdirSync(QUIZZES, { withFileTypes: true });
        const folders = entries.filter((entry) => {
            const isFolder = entry.isDirectory();
            return isFolder;
        });
        const sources = folders.flatMap(entry => definitionsIn(entry));
        const pickable = sources.filter(source => PICKABLE_FLAG.test(source));
        const types = pickable.map(source => questionerTypeOf(source));
        const named = types.filter(Boolean);
        const sortedTypes = named.toSorted(byCodeUnit);
        return sortedTypes;
    };

    const categorisedBanks = () => {
        const declaring = REGISTERED_QUESTIONER_TYPES.filter((type) => {
            const { categories } = QuestionerFactory.create(type);
            return categories;
        });
        const sortedBanks = declaring.toSorted(byCodeUnit);
        return sortedBanks;
    };

    it('are exactly the banks that declare categories, less any under conversion', () => {
        const banks = categorisedBanks();
        const converted = banks.filter((type) => {
            const isUnderConversion = UNDER_CONVERSION.has(type);
            return !isUnderConversion;
        });
        const pickable = pickableInTheInterface();
        expect(pickable).toEqual(converted);
    });
});

/**
QUIZ-176. `bankCategories` is memoised, and `questionerForPlayer` mutates the
questioner it builds, so the risk is that a cached thing leaks a filtered
bank into the next request. These check that it does not.
*/
describe('a bank built for one request', () => {
    it('reports the same topics however many times it is asked', async () => {
        const firstRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` };
        const first = await server.app.inject(firstRequest);
        const secondRequest = { method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` };
        const second = await server.app.inject(secondRequest);

        const secondBody = JSON.parse(second.body);
        const firstBody = JSON.parse(first.body);
        expect(secondBody).toEqual(firstBody);
    });

    it('is not narrowed for everyone by one player drafting a topic', async () => {
        const before = await offeredTags();

        const { tags } = before;
        const draftQuery = `&tags=${encodeURIComponent(tags[0].tag)}&player_id=cache-check`;
        await start(draftQuery);
        const after = await offeredTags();

        expect(after).toEqual(before);
    });

    it('gives a second sitting the whole bank again', async () => {
        const first = await start('&player_id=cache-sitting-a');
        const second = await start('&player_id=cache-sitting-b');

        expect(first.gameInstanceMade).toBe(true);
        expect(second.gameInstanceMade).toBe(true);
    });
});
