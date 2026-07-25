import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GameLobby from '../../../src/features/lobby/GameLobby.vue';
import { quizRegistry } from '../../../src/quiz-registry/quiz-registry';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const HOST = 'http://localhost:3000';

const mountLobby = (gameInstance = false) =>
  mount(GameLobby, {
    props: { gameInstance, hostAddress: HOST },
  });

const mockFetchSuccess = (sessionId: string) => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ gameInstanceMade: true, sessionId }),
    }),
  );
};

const mockFetchGameNotMade = () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ gameInstanceMade: false, sessionId: null }),
    }),
  );
};

// ---------------------------------------------------------------------------
// Rendering – no active game instance
// ---------------------------------------------------------------------------

describe('GameLobby – rendering when no game instance exists', () => {
  it('renders one quiz selection button per registered quiz when gameInstance is false', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.findAll('button')).toHaveLength(quizRegistry.length);
  });

  it('renders the Senior Developer Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Senior Developer Quiz'))).toBe(true);
  });

  it('renders the MBTI Personality Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('MBTI Personality Quiz'))).toBe(true);
  });

  it('renders the System Design Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('System Design Quiz'))).toBe(true);
  });

  it('renders the DevOps & Cloud Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('DevOps & Cloud Quiz'))).toBe(true);
  });

  it('renders the Agile & Team Practices Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Agile & Team Practices Quiz'))).toBe(true);
  });

  it('renders the Security Awareness Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Security Awareness Quiz'))).toBe(true);
  });

  it('renders the Data Structures & Algorithms Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Data Structures & Algorithms Quiz'))).toBe(true);
  });

  it('renders the Frontend Specialisation Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Frontend Specialisation Quiz'))).toBe(true);
  });

  it('renders the Code Quality & Clean Code Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('Code Quality & Clean Code Quiz'))).toBe(true);
  });

});

// ---------------------------------------------------------------------------
// Rendering – header content
// ---------------------------------------------------------------------------

describe('GameLobby – header content', () => {
  it('renders the "Select Your Assessment" heading when no game instance', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.find('h1').text()).toContain('Select Your Assessment');
  });

  it('renders the subtitle text when no game instance', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.text()).toContain('Choose the quiz that matches your role.');
  });
});

// ---------------------------------------------------------------------------
// Rendering – active game instance
// ---------------------------------------------------------------------------

describe('GameLobby – rendering when a game instance is active', () => {
  it('hides the quiz selection buttons when gameInstance is true', () => {
    const wrapper = mountLobby(true);
    expect(wrapper.findAll('button')).toHaveLength(0);
  });

});

// ---------------------------------------------------------------------------
// Backend API call – fetch URL construction
// ---------------------------------------------------------------------------

describe('GameLobby – fetch call on button click', () => {
  beforeEach(() => {
    mockFetchSuccess('session-1');
  });

  it('calls fetch when the developer button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch when the MBTI button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[1]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the developer questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=developer`,
    );
  });

  it('calls fetch with the mbti questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[1]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=mbti`,
    );
  });

  it('calls fetch when the system-design button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the system-design questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=system-design`,
    );
  });

  it('calls fetch when the devops button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the devops questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=devops`,
    );
  });

  it('calls fetch when the agile button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[4]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the agile questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[4]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=agile`,
    );
  });

  it('calls fetch when the security button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[5]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the security questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[5]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=security`,
    );
  });

  it('calls fetch when the dsa button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[6]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the dsa questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[6]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=dsa`,
    );
  });

  it('calls fetch when the frontend button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[7]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the frontend questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[7]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=frontend`,
    );
  });

  it('calls fetch when the code-quality button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[8]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the code-quality questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[8]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=code-quality`,
    );
  });

  it('uses the hostAddress prop in the fetch URL', async () => {
    const wrapper = mount(GameLobby, {
      props: { gameInstance: false, hostAddress: 'https://custom.host' },
    });
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      'https://custom.host/api/?questioner_type=developer',
    );
  });
});

// ---------------------------------------------------------------------------
// gameCreated emission – successful backend response
// ---------------------------------------------------------------------------

describe('GameLobby – gameCreated event on successful backend response', () => {
  beforeEach(() => {
    mockFetchSuccess('session-abc');
  });

  it('emits gameCreated after a successful developer quiz request', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(wrapper.emitted('gameCreated')).toBeTruthy();
  });

  it('emits gameCreated with the sessionId from the backend – developer', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    const [sessionId] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(sessionId).toBe('session-abc');
  });

  it('emits gameCreated with questionerType "developer" when the developer button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('developer');
  });

  it('emits gameCreated with the sessionId from the backend – mbti', async () => {
    mockFetchSuccess('session-xyz');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[1]?.trigger('click');
    await flushPromises();
    const [sessionId] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(sessionId).toBe('session-xyz');
  });

  it('emits gameCreated with questionerType "mbti" when the MBTI button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[1]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('mbti');
  });

  it('emits gameCreated with questionerType "system-design" when the system-design button is clicked', async () => {
    mockFetchSuccess('session-sd');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('system-design');
  });

  it('emits gameCreated with questionerType "devops" when the devops button is clicked', async () => {
    mockFetchSuccess('session-dv');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('devops');
  });

  it('emits gameCreated with questionerType "agile" when the agile button is clicked', async () => {
    mockFetchSuccess('session-ag');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[4]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('agile');
  });

  it('emits gameCreated with questionerType "security" when the security button is clicked', async () => {
    mockFetchSuccess('session-sec');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[5]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('security');
  });

  it('emits gameCreated with questionerType "dsa" when the dsa button is clicked', async () => {
    mockFetchSuccess('session-dsa');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[6]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('dsa');
  });

  it('emits gameCreated with questionerType "frontend" when the frontend button is clicked', async () => {
    mockFetchSuccess('session-fe');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[7]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('frontend');
  });

  it('emits gameCreated with questionerType "code-quality" when the code-quality button is clicked', async () => {
    mockFetchSuccess('session-cq');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[8]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('code-quality');
  });

  it('emits gameCreated exactly once per button click', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(wrapper.emitted('gameCreated')).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// gameCreated NOT emitted – backend says game was not made
// ---------------------------------------------------------------------------

describe('GameLobby – gameCreated NOT emitted when backend fails', () => {
  it('does not emit gameCreated when gameInstanceMade is false', async () => {
    mockFetchGameNotMade();
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(wrapper.emitted('gameCreated')).toBeFalsy();
  });

  it('does not emit gameCreated when the backend returns no sessionId', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ gameInstanceMade: true, sessionId: null }),
      }),
    );
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(wrapper.emitted('gameCreated')).toBeFalsy();
  });

  it('does not emit gameCreated when the backend returns an empty object', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () => Promise.resolve({}),
      }),
    );
    const wrapper = mountLobby();
    await wrapper.findAll('button')[0]?.trigger('click');
    await flushPromises();
    expect(wrapper.emitted('gameCreated')).toBeFalsy();
  });
});
