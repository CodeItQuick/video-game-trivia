"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupOfAgents = exports.laterTurnBreaks = exports.toolSelection = void 0;
/** Invented tool names. The first 7 all search code. */
const searchTools = [
    'search_code', 'grep_repo', 'find_symbol', 'code_lookup', 'scan_source', 'locate_text', 'query_codebase',
];
const otherTools = [
    'deploy_app', 'read_file', 'write_file', 'list_dir', 'run_tests', 'format_code', 'lint_code', 'git_status',
    'git_commit', 'git_diff', 'git_log', 'git_push', 'open_issue', 'close_issue', 'comment_issue', 'list_prs',
    'merge_pr', 'review_pr', 'send_email', 'read_email', 'create_event', 'list_events', 'delete_event',
    'query_db', 'migrate_db', 'backup_db', 'restore_db', 'tail_logs', 'rotate_logs', 'ping_host',
    'restart_service', 'stop_service', 'start_service', 'scale_service', 'build_image', 'push_image',
    'pull_image', 'scan_image', 'create_ticket', 'update_ticket', 'assign_ticket', 'list_tickets',
    'post_chat', 'read_chat', 'upload_file', 'download_file', 'zip_files', 'unzip_files', 'resize_image',
    'convert_audio', 'transcribe_audio', 'translate_text', 'summarize_doc', 'spell_check', 'render_chart',
    'export_csv', 'import_csv', 'parse_json', 'validate_schema', 'fetch_url', 'screenshot_page', 'click_element',
    'fill_form', 'set_env_var', 'get_env_var', 'rotate_secret', 'create_user', 'delete_user', 'list_users',
    'check_quota', 'estimate_cost', 'start_timer', 'stop_timer',
];
exports.toolSelection = {
    id: 'tool-selection',
    area: 'agentic_coding',
    title: 'How an agent chooses a tool',
    claimIds: ['agentic_coding-26', 'agentic_coding-31', 'llm_apis-01'],
    idea: 'At each step, an agent reads the name and description of every tool that it can see. Then it picks one.',
    show: {
        illustrative: true,
        alt: 'With 80 tools visible, 7 tools search code. With 5 tools visible, 1 tool searches code.',
        graphic: {
            kind: 'toggle',
            prompt: 'Find where the session timeout is set.',
            states: [
                {
                    label: '80 tools visible',
                    caption: 'The 7 marked tools all search code.',
                    items: [
                        ...searchTools.map(name => ({ name, mark: 'warn' })),
                        ...otherTools.map(name => ({ name })),
                    ],
                },
                {
                    label: '5 tools visible',
                    caption: 'One search tool remains.',
                    items: [
                        { name: 'grep_repo', mark: 'good' },
                        { name: 'read_file' },
                        { name: 'write_file' },
                        { name: 'run_tests' },
                        { name: 'git_diff' },
                    ],
                },
            ],
        },
    },
    why: ['Many tools do almost the same job. The model must separate them with only their descriptions.'],
    evidence: [
        {
            alt: 'Correct tool selected: 13.62 percent with all MCP tools, 43.13 percent with a retrieved shortlist.',
            text: 'Four independent studies from 2025 to 2026 found the same direction.',
            graphic: {
                kind: 'bars',
                claimId: 'llm_apis-01',
                unit: 'percent correct',
                bars: [{ label: 'All MCP tools shown', value: 13.62 }, { label: 'Retrieved shortlist shown', value: 43.13 }],
            },
        },
    ],
    myth: { claimId: 'agentic_coding-31', text: 'Giving an agent every tool does not help it pick the right one.' },
    apply: [
        { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-31' },
        { text: 'Search the registry with the task text, and show only the closest matches.', claimId: 'llm_apis-01' },
        { text: 'Rewrite each description so that it says when to use that tool.' },
        { text: 'Log wrong tool calls, and compare the rate before and after each change.' },
    ],
};
exports.laterTurnBreaks = {
    id: 'later-turn-breaks',
    area: 'agentic_coding',
    title: 'How a later turn breaks earlier work',
    claimIds: ['agentic_coding-12', 'agentic_coding-13'],
    idea: 'A later turn of a coding conversation can break behavior that an earlier turn had correct. A rerun of the earlier tests can find the break, and a rollback removes the change.',
    show: {
        illustrative: false,
        alt: 'A new requirement leads to a code change. The tests of the earlier turns run on that change. A pass keeps the change, and a failure rolls it back.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'requirement', label: 'New requirement' },
                { id: 'change', label: 'Model changes the code' },
                { id: 'tests', label: 'Rerun the tests of earlier turns' },
                { id: 'keep', label: 'Keep the change' },
                { id: 'rollback', label: 'Roll back the change' },
            ],
            edges: [
                { from: 'requirement', to: 'change' },
                { from: 'change', to: 'tests' },
                { from: 'tests', to: 'keep', label: 'pass' },
                { from: 'tests', to: 'rollback', label: 'fail' },
                { from: 'keep', to: 'requirement', label: 'next turn' },
            ],
            highlight: 'tests',
        },
    },
    why: [
        'In the study, requirements grew each turn. Conflict between a new requirement and an earlier one was the main class of failure.',
        'A test from an earlier turn records behavior that was correct at that turn. If the test fails on the new change, the rollback removes that change.',
    ],
    evidence: [
        { text: 'Over eight turns of growing requirements, 43 to 73 percent of tasks lost behavior that an earlier turn had correct. The study used six models on HumanEval+ and MBPP+ chains in 2026.' },
        { text: 'In the same study, only the rerun with rollback improved final-turn quality on every model. Quality went from 75.8 to 87.9 percent on DeepSeek-V3, and from 31.6 to 47.3 percent on Llama-3.1-8B.' },
    ],
    apply: [
        { text: 'Keep the tests from each earlier turn.', claimId: 'agentic_coding-13' },
        { text: 'Rerun those tests on each new change.', claimId: 'agentic_coding-13' },
        { text: 'Roll back a change that fails them.', claimId: 'agentic_coding-13' },
        { text: 'Log each rollback, and read which requirement caused it.' },
    ],
};
exports.groupOfAgents = {
    id: 'group-of-agents',
    area: 'agentic_coding',
    title: 'Why more agents often add little',
    claimIds: ['agentic_coding-21', 'agentic_coding-22', 'agentic_coding-23', 'agentic_coding-25'],
    idea: 'At equal computation, more agents do not give a better result. A group of agents often gains little over one agent, and a self-organizing team can fall below its best member.',
    show: {
        illustrative: false,
        alt: 'With equal computation, one agent matches or beats the group. A self-organizing team falls up to 41.1 percent short of its best member. With split facts, a group reaches 30.1 percent accuracy against 80.7 percent for one agent with all the facts.',
        graphic: {
            kind: 'table',
            columns: ['Setup', 'Group of agents', 'Compared with'],
            rows: [
                ['Equal computation for the group and for one agent', 'Matches one agent or falls below it', 'One agent'],
                ['A self-organizing team, told who the expert is', 'Falls short of its best member, by up to 41.1 percent', 'The best member of the team'],
                ['The facts for a decision split across agents', '30.1 percent accuracy', '80.7 percent accuracy for one agent given all the facts'],
            ],
        },
    },
    why: [
        'A self-organizing team compromises between the views of its expert and of its other members. The compromise grows with team size.',
        'If each agent holds only part of the facts, the group does worse than one agent that holds all of them. The gap persisted across prompting strategies and widened with group size.',
    ],
    evidence: [
        { text: 'Three independent lines of work support the first row: a failure taxonomy over 7 frameworks in 2025, matched budgets of reasoning tokens in 2026, and a single agent that reproduced homogeneous workflows on seven benchmarks in 2026. These lines do not cover a mix of different models.' },
        { text: 'The second row comes from frontier models of 2026 on human-inspired and machine-learning benchmarks. The third row comes from 15 frontier models of 2025 on a benchmark of 65 hidden-profile tasks.' },
    ],
    myth: {
        claimId: 'agentic_coding-25',
        text: 'Splitting a task across more specialized agents does not by itself make the system better. At equal computation, the gains are minimal or vanish.',
    },
    apply: [
        { text: 'Give one agent the same computation budget, and measure it against the group.', claimId: 'agentic_coding-21' },
        { text: 'Do not rely on a named expert in a self-organizing team.', claimId: 'agentic_coding-22' },
        { text: 'Give all the facts for a decision to one agent.', claimId: 'agentic_coding-23' },
        { text: 'If you keep a group, measure the result each time that you add an agent.' },
    ],
};
