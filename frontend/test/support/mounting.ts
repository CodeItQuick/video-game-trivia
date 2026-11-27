import { mount, flushPromises } from '@vue/test-utils';
import type { Component } from 'vue';

/**
Mounts a component and waits for the requests it makes on mount. Every spec
here waits the same way, so the wait belongs in one place: two copies would
be two ideas of how long Vue needs.
*/
export const mountAndFlush = async (component: Component, properties: Record<string, unknown>) => {
  const wrapper = mount(component, { props: properties });
  await flushPromises();
  return wrapper;
};
