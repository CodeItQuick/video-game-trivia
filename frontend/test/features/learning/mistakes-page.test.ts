import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import MistakesPage from '../../../src/features/learning/MistakesPage.vue';
import { HOST } from '../../support/api';
import { bodiesTo, queriesTo, stubApi, stubLocation } from '../../support/learning-api';
import { UNFINISHED, listing, mistake } from '../../support/learning-data';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';
import { noHistoryState } from '../../fixtures/browser.json';

/**
QUIZ-1171 to QUIZ-1175.
*/
beforeEach(() => {
  globalThis.history.replaceState(noHistoryState, '', '/?mistakes');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  globalThis.history.replaceState(noHistoryState, '', '/');
});

const mountPage = () => mountAndFlush(MistakesPage, { hostAddress: HOST });
const LIST = '/api/mistakes';

describe('MistakesPage', () => {
  it('shows the open, the corrected and the remembered mistakes', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')], { totals: { all: 9, unresolved: 4, corrected: 3, retained: 2 } }) } });
    const wrapper = await mountPage();

    const totals = textsAt(wrapper, '.mistakes-total');
    expect(totals).toEqual(['Open4', 'Corrected3', 'Remembered later2']);
  });

  it('says of each mistake its status, place, count and last date', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1', { status: 'reopened', wrongCount: 3 })]) } });
    const wrapper = await mountPage();

    const facts = textAt(wrapper, '.mistake__facts');
    expect(facts).toBe('Wrong again · Sampling & reproducibility, How LLMs Work · Wrong 3 times, last on 1 Jun 2026');
  });

  it('shows the explanation of a mistake', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')]) } });
    const wrapper = await mountPage();

    const row = textAt(wrapper, '.mistake details');
    expect(row).toContain('B, because a sample differs.');
  });

  it('says that an early answer was not recorded', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1', { isAnswerKnown: false })]) } });
    const wrapper = await mountPage();

    const note = textAt(wrapper, '.mistake__unknown');
    expect(note).toBe('The answer that you chose was not recorded then.');
  });

  it('shows the date of each change, and the question that corrected it', async () => {
    const changes = [{ status: 'unresolved' as const, at: '2026-06-01T12:00:00.000Z' }, { status: 'corrected' as const, at: '2026-06-03T12:00:00.000Z' }];
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1', { status: 'corrected', changes, correctedBy: 'Another one?' })]) } });
    const wrapper = await mountPage();

    const dates = textsAt(wrapper, '.mistake__changes li');
    const correctedBy = textAt(wrapper, '.mistake__corrected-by');
    expect(dates).toEqual(['Answered wrong on 1 Jun 2026', 'Corrected on 3 Jun 2026']);
    expect(correctedBy).toContain('Another one?');
  });

  it('says what the page is for when there is no mistake, with a way to a quiz', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([]) } });
    const wrapper = await mountPage();

    const href = hrefAt(wrapper, '.mistakes-empty a');
    expect(href).toBe('/');
  });

  it('adds the next page to the list', async () => {
    stubApi({ [`GET ${LIST}`]: [{ body: listing([mistake('Q1')], { found: 2 }) }, { body: listing([mistake('Q2')], { found: 2 }) }] });
    const wrapper = await mountPage();
    await wrapper.get('.mistakes-more').trigger('click');
    await flushPromises();

    const questions = textsAt(wrapper, '.mistake__question');
    const queries = queriesTo(LIST);
    expect(questions).toEqual(['Q1', 'Q2']);
    expect(queries).toEqual([{}, { offset: '1' }]);
  });

  it('says that the list did not load, and loads it on a second try', async () => {
    stubApi({ [`GET ${LIST}`]: [{ status: 503 }, { body: listing([mistake('Q1')]) }] });
    const wrapper = await mountPage();
    await wrapper.get('[role="alert"] button').trigger('click');
    await flushPromises();

    const questions = textsAt(wrapper, '.mistake__question');
    expect(questions).toEqual(['Q1']);
  });
});

// QUIZ-1172.
describe('MistakesPage filters', () => {
  it('reads the filters from the address', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?mistakes&type=prompting&topic=Chain+of+Thought&status=open');
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')]) } });
    await mountPage();

    const queries = queriesTo(LIST);
    expect(queries).toEqual([{ type: 'prompting', topic: 'Chain of Thought', status: 'open' }]);
  });

  it('keeps the filters in the address, and asks for the list again', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')]) } });
    const wrapper = await mountPage();
    await wrapper.get('.subject-filter__branch').setValue('llm-fundamentals');
    await wrapper.get('#mistakes-search').setValue('sample');
    await flushPromises();

    const { search } = globalThis.location;
    const lastQuery = queriesTo(LIST).pop();
    expect(search).toBe('?mistakes&type=llm-fundamentals&q=sample');
    expect(lastQuery).toEqual({ type: 'llm-fundamentals', q: 'sample' });
  });

  it('sets the branch of a topic that is chosen first', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')]) } });
    const wrapper = await mountPage();
    await wrapper.get('.subject-filter__topic').setValue('["prompting","Chain of Thought"]');
    await flushPromises();

    const lastQuery = queriesTo(LIST).pop();
    expect(lastQuery).toEqual({ type: 'prompting', topic: 'Chain of Thought' });
  });

  it('offers to clear the filters when nothing matches', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?mistakes&q=nothing');
    const none = listing([], { totals: { all: 4, unresolved: 4, corrected: 0, retained: 0 } });
    stubApi({ [`GET ${LIST}`]: [{ body: none }, { body: listing([mistake('Q1')]) }] });
    const wrapper = await mountPage();
    await wrapper.get('.mistakes-none button').trigger('click');
    await flushPromises();

    const questions = textsAt(wrapper, '.mistake__question');
    const { search } = globalThis.location;
    expect([questions, search]).toEqual([['Q1'], '?mistakes']);
  });
});

// QUIZ-1173, QUIZ-1175.
describe('MistakesPage practice', () => {
  const PRACTICE = '/api/practice';
  const seven = listing([mistake('Q1')], { found: 7, practicable: 7 });

  it('says the length and the estimate before it starts', async () => {
    stubApi({ [`GET ${LIST}`]: { body: seven } });
    const wrapper = await mountPage();
    await wrapper.get('input[value="5"]').setValue();

    const start = textAt(wrapper, '.practice-start__go');
    const estimate = textAt(wrapper, '.practice-start__estimate');
    expect([start, estimate]).toEqual(['Start 5 questions', 'About 5 minutes, an estimate']);
  });

  it('starts at the length that the player saved', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')], { practicable: 7, sessionLength: 5 }) } });
    const wrapper = await mountPage();

    const start = textAt(wrapper, '.practice-start__go');
    expect(start).toBe('Start 5 questions');
  });

  it('keeps the track that the player came from, and does not filter by it', async () => {
    const assign = stubLocation('?mistakes&from=forward-deployment-engineer');
    stubApi({ [`GET ${LIST}`]: { body: seven }, [`POST ${PRACTICE}`]: { body: { id: 'practice-1' } } });
    const wrapper = await mountPage();
    const back = hrefAt(wrapper, '.mistakes-back');
    await wrapper.get('.practice-start__go').trigger('click');
    await flushPromises();

    const [body] = bodiesTo(PRACTICE);
    expect([back, body.scope]).toEqual(['/?track=forward-deployment-engineer', {}]);
    expect(assign).toHaveBeenCalledWith('?practice=practice-1&track=forward-deployment-engineer');
  });

  it('opens a session of the chosen subject', async () => {
    const assign = stubLocation('?mistakes&type=prompting');
    stubApi({ [`GET ${LIST}`]: { body: seven }, [`POST ${PRACTICE}`]: { body: { id: 'practice-1' } } });
    const wrapper = await mountPage();
    await wrapper.get('.practice-start__go').trigger('click');
    await flushPromises();

    const bodies = bodiesTo(PRACTICE);
    expect(bodies).toEqual([{ mode: 'practice', size: 10, scope: { type: 'prompting' } }]);
    expect(assign).toHaveBeenCalledWith('?practice=practice-1');
  });

  it.each([
    ['yes', true, [undefined, true]],
    ['no', false, [undefined]],
  ])('asks before it replaces an unfinished session: %s', async (_answer, isConfirmed, replaces) => {
    stubLocation('?mistakes');
    vi.stubGlobal('confirm', vi.fn(() => isConfirmed));
    stubApi({ [`GET ${LIST}`]: { body: seven }, [`POST ${PRACTICE}`]: [{ status: 409, body: { unfinished: UNFINISHED } }, { body: { id: 'practice-2' } }] });
    const wrapper = await mountPage();
    await wrapper.get('.practice-start__go').trigger('click');
    await flushPromises();

    const sent = bodiesTo(PRACTICE).map(body => body.replace);
    expect(sent).toEqual(replaces);
  });

  it('says that a session did not start', async () => {
    stubApi({ [`GET ${LIST}`]: { body: seven }, [`POST ${PRACTICE}`]: { status: 0 } });
    const wrapper = await mountPage();
    await wrapper.get('.practice-start__go').trigger('click');
    await flushPromises();

    const error = textAt(wrapper, '.practice-start__error');
    expect(error).toBe('The session did not start. Try again.');
  });

  it('offers to continue an unfinished session', async () => {
    stubApi({ [`GET ${LIST}`]: { body: listing([mistake('Q1')], { unfinished: UNFINISHED }) } });
    const wrapper = await mountPage();

    const text = textAt(wrapper, '.mistakes-unfinished p');
    const href = hrefAt(wrapper, '.mistakes-unfinished a');
    expect([text, href]).toEqual(['You have a practice session with 3 questions left of 5.', '?practice=practice-old']);
  });

  it('starts nothing from a search, because a session follows a subject', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?mistakes&q=sample');
    stubApi({ [`GET ${LIST}`]: { body: seven } });
    const wrapper = await mountPage();

    const starts = wrapper.findAll('.practice-start__go');
    expect(starts).toHaveLength(0);
  });
});
