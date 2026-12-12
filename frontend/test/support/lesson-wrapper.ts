import type { mount } from '@vue/test-utils';

type Wrapper = ReturnType<typeof mount>;

/**
Reads from a mounted lesson component. The lesson specs read the same way,
so the reads live in one place. `get` fails loudly when the element is missing.
*/
export const textAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  return element.text();
};

export const textsAt = (wrapper: Wrapper, selector: string) => {
  const elements = wrapper.findAll(selector);
  return elements.map(element => element.text());
};

export const hrefAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  return element.attributes('href');
};

export const classesAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  return element.classes();
};
