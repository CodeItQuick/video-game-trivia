import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import PlayerSetup from '../../../src/features/player-setup/PlayerSetup.vue';

// Stub SimpleForm so tests drive PlayerSetup behaviour directly,
// without depending on SimpleForm's internal DOM or submit mechanics.
vi.mock('../../../src/components/SimpleForm.vue', () => ({
  default: {
    name: 'SimpleForm',
    props: ['title', 'fields', 'submitButtonText', 'gridColumns', 'buttonAlignment'],
    emits: ['submit'],
    template: '<form data-testid="simple-form" :data-title="title" :data-submit-text="submitButtonText" />',
  },
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const HOST = 'http://localhost:3000';
const SESSION = 'session-42';

interface MountOptions {
  gameInstance?: boolean;
  sessionId?: string;
  questionerType?: 'developer' | 'mbti';
  hostAddress?: string;
}

const mountSetup = ({
  gameInstance = true,
  sessionId = SESSION,
  questionerType = 'developer',
  hostAddress = HOST,
}: MountOptions = {}) =>
  mount(PlayerSetup, {
    props: { gameInstance, sessionId, questionerType, hostAddress },
  });

const mockFetchSuccess = () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ newGameCreated: true }),
    }),
  );
};

const mockFetchFailure = () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ newGameCreated: false }),
    }),
  );
};

const submitForm = async (wrapper: ReturnType<typeof mountSetup>, playerName = 'Alice') => {
  await wrapper.findComponent({ name: 'SimpleForm' }).vm.$emit('submit', { playerName });
  await flushPromises();
};

// ---------------------------------------------------------------------------
// Rendering – game instance active
// ---------------------------------------------------------------------------

describe('PlayerSetup – rendering when game instance is active', () => {
  it('renders the SimpleForm when gameInstance is true', () => {
    const wrapper = mountSetup({ gameInstance: true });
    expect(wrapper.findComponent({ name: 'SimpleForm' }).exists()).toBe(true);
  });

  it('sets the form title to include the quiz name for developer type', () => {
    const wrapper = mountSetup({ questionerType: 'developer' });
    const form = wrapper.findComponent({ name: 'SimpleForm' });
    expect(form.props('title')).toContain('Senior Developer Quiz');
  });

  it('sets the form title to include the quiz name for mbti type', () => {
    const wrapper = mountSetup({ questionerType: 'mbti' });
    const form = wrapper.findComponent({ name: 'SimpleForm' });
    expect(form.props('title')).toContain('MBTI Personality Quiz');
  });

  it('sets the form title to prompt for the player name', () => {
    const wrapper = mountSetup();
    const form = wrapper.findComponent({ name: 'SimpleForm' });
    expect(form.props('title')).toContain('Enter Your Name');
  });

  it('sets the submit button text to include the quiz name for developer type', () => {
    const wrapper = mountSetup({ questionerType: 'developer' });
    const form = wrapper.findComponent({ name: 'SimpleForm' });
    expect(form.props('submitButtonText')).toContain('Senior Developer Quiz');
  });

  it('sets the submit button text to include the quiz name for mbti type', () => {
    const wrapper = mountSetup({ questionerType: 'mbti' });
    const form = wrapper.findComponent({ name: 'SimpleForm' });
    expect(form.props('submitButtonText')).toContain('MBTI Personality Quiz');
  });

  it('passes a single field definition to SimpleForm', () => {
    const wrapper = mountSetup();
    const fields = wrapper.findComponent({ name: 'SimpleForm' }).props('fields') as object[];
    expect(fields).toHaveLength(1);
  });

  it('passes a playerName field to SimpleForm', () => {
    const wrapper = mountSetup();
    const fields = wrapper.findComponent({ name: 'SimpleForm' }).props('fields') as { id: string }[];
    expect(fields[0]?.id).toBe('playerName');
  });
});

// ---------------------------------------------------------------------------
// Rendering – no game instance
// ---------------------------------------------------------------------------

describe('PlayerSetup – rendering when no game instance exists', () => {
  it('does not render SimpleForm when gameInstance is false', () => {
    const wrapper = mountSetup({ gameInstance: false });
    expect(wrapper.findComponent({ name: 'SimpleForm' }).exists()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Fetch URL construction
// ---------------------------------------------------------------------------

describe('PlayerSetup – fetch URL on form submit', () => {
  beforeEach(() => {
    mockFetchSuccess();
  });

  it('calls fetch when the form is submitted', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('includes the player name in the fetch URL', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper, 'Alice');
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('playerOne=Alice'));
  });

  it('includes the session id in the fetch URL', async () => {
    const wrapper = mountSetup({ sessionId: 'session-99' });
    await submitForm(wrapper);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-99'));
  });

  it('uses the hostAddress prop as the base URL', async () => {
    const wrapper = mountSetup({ hostAddress: 'https://custom.host' });
    await submitForm(wrapper);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('https://custom.host'));
  });

  it('calls the correct API endpoint', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/create-new-game'));
  });

  it('constructs the full fetch URL correctly', async () => {
    const wrapper = mountSetup({ hostAddress: HOST, sessionId: SESSION });
    await submitForm(wrapper, 'Alice');
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/create-new-game?playerOne=Alice&session_id=${SESSION}`,
    );
  });
});

// ---------------------------------------------------------------------------
// playersAdded emission – successful backend response
// ---------------------------------------------------------------------------

describe('PlayerSetup – playersAdded event on successful backend response', () => {
  beforeEach(() => {
    mockFetchSuccess();
  });

  it('emits playersAdded after a successful response', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(wrapper.emitted('playersAdded')).toBeTruthy();
  });

  it('emits playersAdded with the player name entered in the form', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper, 'Alice');
    const [playerName] = wrapper.emitted('playersAdded')![0] as [string];
    expect(playerName).toBe('Alice');
  });

  it('emits playersAdded with a different player name', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper, 'Bob');
    const [playerName] = wrapper.emitted('playersAdded')![0] as [string];
    expect(playerName).toBe('Bob');
  });

  it('emits playersAdded exactly once per form submission', async () => {
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(wrapper.emitted('playersAdded')).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// playersAdded NOT emitted – backend says game was not created
// ---------------------------------------------------------------------------

describe('PlayerSetup – playersAdded NOT emitted when backend fails', () => {
  it('does not emit playersAdded when newGameCreated is false', async () => {
    mockFetchFailure();
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(wrapper.emitted('playersAdded')).toBeFalsy();
  });

  it('does not emit playersAdded when the backend returns an empty object', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({}),
      }),
    );
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(wrapper.emitted('playersAdded')).toBeFalsy();
  });

  it('does not emit playersAdded when newGameCreated is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () => Promise.resolve({ someOtherField: true }),
      }),
    );
    const wrapper = mountSetup();
    await submitForm(wrapper);
    expect(wrapper.emitted('playersAdded')).toBeFalsy();
  });
});
