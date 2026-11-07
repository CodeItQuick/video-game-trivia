"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toolSelection = void 0;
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
