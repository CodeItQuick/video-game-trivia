import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import AppButton from '../../src/components/AppButton.vue';

describe('AppButton', () => {
  it('renders a button of type button with no href', () => {
    const wrapper = mount(AppButton, { slots: { default: 'Start' } });

    const type = wrapper.attributes('type');
    const label = wrapper.text();

    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(type).toBe('button');
    expect(label).toBe('Start');
  });

  it('renders a link with an href', () => {
    const wrapper = mount(AppButton, { props: { href: '?lesson=one' } });

    const href = wrapper.attributes('href');

    expect(wrapper.element.tagName).toBe('A');
    expect(href).toBe('?lesson=one');
  });

  it('is primary by default', () => {
    const wrapper = mount(AppButton);
    const classes = wrapper.classes();

    expect(classes).toContain('app-button--primary');
  });

  it('carries the variant it is given', () => {
    const wrapper = mount(AppButton, { props: { variant: 'text' } });
    const classes = wrapper.classes();

    expect(classes).toContain('app-button--text');
  });

  it('keeps the class and id of the page that uses it', () => {
    const wrapper = mount(AppButton, { attrs: { class: 'branch__start', id: 'start-branch-x' } });

    const classes = wrapper.classes();
    const id = wrapper.attributes('id');

    expect(classes).toContain('branch__start');
    expect(id).toBe('start-branch-x');
  });

  it('does not emit a click while disabled', async () => {
    const onClick = vi.fn();
    const wrapper = mount(AppButton, { props: { disabled: true }, attrs: { onClick } });

    await wrapper.trigger('click');

    expect(onClick).not.toHaveBeenCalled();
  });
});
