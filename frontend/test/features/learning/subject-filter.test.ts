import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import type { PracticeScope } from '../../../src/learning';

const ROLES = [
  { id: 'ai-assisted-developer', label: 'AI-Assisted Developer' },
  { id: 'forward-deployment-engineer', label: 'Forward Deployment Engineer' },
];

/**
The flag is read when the module loads, so each test loads the component again.
*/
const rolesOffered = async (flag: string, scope: PracticeScope) => {
  vi.stubEnv('VITE_FORWARD_DEPLOYMENT_ENGINEER', flag);
  vi.resetModules();
  const { default: SubjectFilter } = await import('../../../src/features/learning/SubjectFilter.vue');
  const wrapper = mount(SubjectFilter, { props: { filters: { roles: ROLES, branches: [], topics: [] }, modelValue: scope } });
  return wrapper.findAll('.subject-filter__role option').map(option => option.text());
};

describe('the roles of SubjectFilter', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('leaves out Forward Deployment Engineer when its flag is off', async () => {
    const roles = await rolesOffered('', {});
    expect(roles).toEqual(['Every role', 'AI-Assisted Developer']);
  });

  it('offers Forward Deployment Engineer when its flag is on', async () => {
    const roles = await rolesOffered('true', {});
    expect(roles).toEqual(['Every role', 'AI-Assisted Developer', 'Forward Deployment Engineer']);
  });

  it('keeps the role that is already chosen when its flag is off', async () => {
    const roles = await rolesOffered('', { track: 'forward-deployment-engineer' });
    expect(roles).toEqual(['Every role', 'AI-Assisted Developer', 'Forward Deployment Engineer']);
  });
});
