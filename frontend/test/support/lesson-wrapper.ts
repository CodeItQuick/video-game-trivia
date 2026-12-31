import { flushPromises, type mount } from '@vue/test-utils';

type Wrapper = ReturnType<typeof mount>;

/**
Reads from a mounted lesson component. The lesson specs read the same way,
so the reads live in one place. `get` fails loudly when the element is missing.
*/
export const textAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  const text = element.text();
  return text;
};

export const textsAt = (wrapper: Wrapper, selector: string) => {
  const elements = wrapper.findAll(selector);
  const texts = elements.map(element => {
    const text = element.text();
    return text;
  });
  return texts;
};

export const hrefAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  const href = element.attributes('href');
  return href;
};

export const classesAt = (wrapper: Wrapper, selector: string) => {
  const element = wrapper.get(selector);
  const classes = element.classes();
  return classes;
};

export const press = async (wrapper: Wrapper, selector: string) => {
  const button = wrapper.get(selector);
  await button.trigger('click');
  await flushPromises();
};
