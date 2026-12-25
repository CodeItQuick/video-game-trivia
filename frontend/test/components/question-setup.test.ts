import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import QuestionSetup from '../../src/components/QuestionSetup.vue';

const mountSetup = (setup: string) => mount(QuestionSetup, { props: { setup } });

/**
QUIZ-1344. The text and the blocks of a setup.
*/
describe('QuestionSetup', () => {
  it('keeps the line breaks and the spaces of a block', () => {
    const wrapper = mountSetup('The service reads this:\n```yaml\nretry:\n  limit: 3\n\ntimeout: 5\n```\nIt retries.');
    const texts = [...wrapper.element.children].map(element => [element.tagName, element.textContent]);
    expect(texts).toEqual([['P', 'The service reads this:'], ['PRE', 'retry:\n  limit: 3\n\ntimeout: 5'], ['P', 'It retries.']]);
  });

  it('shows a script of a block as text', () => {
    const wrapper = mountSetup('```html\n<script>alert(1)</script>\n```');
    const shown = wrapper.get('pre').element.textContent;
    const scripts = wrapper.findAll('script');
    expect(shown).toBe('<script>alert(1)</script>');
    expect(scripts).toHaveLength(0);
  });

  it.each([
    ['javascript', 'Code, JavaScript'],
    ['log', 'Log'],
  ])('lets a keyboard reach a block of %s, and names it', (language, label) => {
    const wrapper = mountSetup(`\`\`\`${language}\nretry()\n\`\`\``);
    const { role, tabindex, 'aria-label': name } = wrapper.get('pre').attributes();
    expect([role, tabindex, name]).toEqual(['region', '0', label]);
  });

  it('shows a block that never closes as text', () => {
    const wrapper = mountSetup('```log\n02:00 stop');
    const texts = wrapper.findAll('p').map(element => element.element.textContent);
    const blocks = wrapper.findAll('pre');
    expect(texts).toEqual(['```log\n02:00 stop']);
    expect(blocks).toHaveLength(0);
  });
});
