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
    headings: {
        idea: 'The Problem With a Bigger Toolbox',
        show: 'What the Agent Sees',
        why: 'Why More Tools Make the Choice Harder',
        evidence: 'What the Studies Measured',
        apply: 'What We Can Do About It',
        close: 'The Short Version',
    },
    idea: 'Have you ever opened a kitchen drawer to grab one spatula and found seven of them? An agent opens a drawer like that on every step. Before it acts, it reads the name and description of every tool that it can see, and then it picks one. The more tools we connect, the bigger the drawer gets, and the studies say that the choice gets worse. This lesson is about why that happens, and what we can do about it.',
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
    why: [
        'Think about what a tool list looks like after a few months of wiring things up. We add a search tool for one project, a grep tool for another, and a symbol finder because somebody asked nicely. Each one made sense on the day that we added it. To the model, though, they are seven names and seven descriptions that all promise roughly the same thing. In the example above, the agent has to tell them apart with nothing but that text.',
        'Now picture the same task with five tools in view. There is one search tool, and the choice is easy. The model is the same in both pictures, and only the list changed. That is the mechanism this lesson covers: the set of tools that an agent can see shapes how well it picks one.',
    ],
    evidence: [
        {
            alt: 'Correct tool selected: 13.62 percent with all MCP tools, 43.13 percent with a retrieved shortlist.',
            text: 'So how big is the effect? In one of the measurements behind this lesson, the correct tool was selected 13.62 percent of the time when every MCP tool was shown. With a retrieved shortlist, the correct tool was selected 43.13 percent of the time. That is still far from perfect, but it is more than three times better, and the difference is which tools were shown.',
            graphic: {
                kind: 'bars',
                claimId: 'llm_apis-01',
                unit: 'percent correct',
                bars: [{ label: 'All MCP tools shown', value: 13.62 }, { label: 'Retrieved shortlist shown', value: 43.13 }],
            },
        },
        {
            alt: 'More tools offered at once cut tool-calling accuracy by 7 to 85 percent in long-context models. On Claude Sonnet 4.6, a short adaptive list gave 93.1 percent against 87.1 percent for a fixed list of five. Four studies used registries of 20 to 3,251 tools.',
            text: 'This is not one lucky study. Four independent studies from 2025 to 2026 found the same direction, and the table below shows what each kind of measurement compared. The ranges are wide, so the studies do not hand us one number to expect in our own setup. The surprise is the second row, where even a fixed list of five lost to a short adaptive list. The ledger reads that as a sign that the length of the list matters as well as what is on it.',
            graphic: {
                kind: 'table',
                columns: ['What changed', 'What happened', 'Models'],
                rows: [
                    ['More tools offered at once', 'Tool-calling accuracy fell by 7 to 85 percent', 'Long-context models of 2025 and 2026'],
                    ['A short adaptive list in place of a fixed list of five', '93.1 percent against 87.1 percent', 'Claude Sonnet 4.6'],
                    ['A small relevant set in place of a registry of 20 to 3,251 tools', 'Filtering restored accuracy', 'Four independent studies, 2025 to 2026'],
                ],
            },
        },
    ],
    myth: {
        claimId: 'agentic_coding-31',
        heading: 'The Myth of the Everything Agent',
        text: 'There is a tempting idea that goes like this: give the agent every tool we have, and it will pick the right one. It sounds generous, and it saves us the work of deciding. The evidence goes the other way. Accuracy falls as tool menus grow, redundant tools add ambiguity, and filtered menus match or beat full exposure at a fraction of the tokens. Giving an agent every tool does not help it pick the right one.',
    },
    applyIntro: 'So what do we actually change on Monday morning? The first two steps below come straight from the graded claims. The last two are our own advice, and the page marks them as ungraded so that you can weigh them yourself. None of them needs a new model, only a shorter and clearer list.',
    apply: [
        { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-31' },
        { text: 'Search the registry with the task text, and show only the closest matches.', claimId: 'llm_apis-01' },
        { text: 'Rewrite each description so that it says when to use that tool.' },
        { text: 'Log wrong tool calls, and compare the rate before and after each change.' },
    ],
    close: 'An agent picks a tool from the list in front of it, and a longer list makes that pick harder. Filtering to a small, relevant set restores accuracy, and the length of the list matters as well as its content. This lesson does not cover how to write a good tool description, or which retrieval method builds the best shortlist. Those questions sit outside the claims behind this lesson, so we leave them out rather than guess.',
};
exports.laterTurnBreaks = {
    id: 'later-turn-breaks',
    area: 'agentic_coding',
    title: 'How a later turn breaks earlier work',
    claimIds: ['agentic_coding-12', 'agentic_coding-13'],
    headings: {
        idea: 'The Fix That Breaks Something Else',
        show: 'A Safety Net Between Turns',
        why: 'Why the Earlier Work Breaks',
        evidence: 'What One Study Measured',
        apply: 'Putting the Safety Net in Place',
        close: 'The Short Version',
    },
    idea: 'You ask a model to add a feature, and it does. Then you ask for one more change, and somewhere along the way the first feature quietly stops working. If that sounds familiar, the study behind this lesson suggests that you are not alone. A later turn of a coding conversation can break behavior that an earlier turn had correct. The good news is that a rerun of the earlier tests can find the break, and a rollback removes the change.',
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
        'In the study behind this lesson, the requirements grew with each turn. Every new turn asked for something on top of what was already there. The main class of failure was conflict between a new requirement and an earlier one. In other words, the trouble most often came from the place where two requirements met, not from the new requirement alone.',
        'This is where tests earn their keep. A test from an earlier turn records behavior that was correct at that turn. It does not care what the new requirement says, or how the model went about the change. It only checks that the old behavior still holds. If the test fails on the new change, the rollback removes that change before the next turn builds on top of it.',
        'The flow above shows the loop in one picture. A new requirement comes in, the model changes the code, and the tests of the earlier turns run on that change. A pass keeps the change, and the next turn starts from there. A failure rolls the change back, and the flow stops at that point on purpose, because the study does not say what the model does next.',
    ],
    evidence: [
        {
            text: 'How often does this happen? In a 2026 study, six models worked through coding conversations of eight turns, built from HumanEval+ and MBPP+ chains, with requirements that grew each turn. Between 43 and 73 percent of tasks lost behavior that an earlier turn had correct. Notice the wording: the tasks lost behavior that was already correct, not behavior that was never built. That is one study on two sets of benchmark chains, so we treat the range as a warning sign rather than a forecast for our own repository.',
        },
        {
            alt: 'With the rerun and rollback, final-turn quality went from 75.8 to 87.9 percent on DeepSeek-V3, and from 31.6 to 47.3 percent on Llama-3.1-8B.',
            text: "The same study compared strategies for keeping earlier work intact. Re-running the earlier turns' tests on each new change, with a rollback on failure, was the only strategy that improved final-turn quality on every model. The table below gives the numbers for the two models that the ledger names. Notice that the two models start in very different places, and the rerun lifts both of them. We do not average the two gains into one number, because each pair belongs to one model.",
            graphic: {
                kind: 'table',
                columns: ['Model', 'Final-turn quality went from', 'To'],
                rows: [
                    ['DeepSeek-V3', '75.8 percent', '87.9 percent'],
                    ['Llama-3.1-8B', '31.6 percent', '47.3 percent'],
                ],
            },
        },
    ],
    applyIntro: 'Most of this is a habit, not a new tool. The first three steps below are the strategy from the study, split into the parts that you actually do. The last step is our own advice, so the page marks it as ungraded. Think of it as a cheap way to learn which requirements keep fighting each other.',
    apply: [
        { text: 'Keep the tests from each earlier turn.', claimId: 'agentic_coding-13' },
        { text: 'Rerun those tests on each new change.', claimId: 'agentic_coding-13' },
        { text: 'Roll back a change that fails them.', claimId: 'agentic_coding-13' },
        { text: 'Log each rollback, and read which requirement caused it.' },
    ],
    close: 'A later turn can break what an earlier turn got right, and in one 2026 study that happened to 43 to 73 percent of tasks over eight turns. Re-running the earlier tests on each change, with a rollback on failure, was the only strategy in that study that improved every model. This lesson covers coding conversations with growing requirements, on two sets of benchmark chains. It does not cover agents with tools, long-lived repositories, or which model to pick, because the claims behind it do not cover those.',
};
exports.groupOfAgents = {
    id: 'group-of-agents',
    area: 'agentic_coding',
    title: 'Why more agents often add little',
    claimIds: ['agentic_coding-21', 'agentic_coding-22', 'agentic_coding-23', 'agentic_coding-25'],
    headings: {
        idea: 'The Appeal of a Team of Agents',
        show: 'Three Setups, One Pattern',
        why: 'Where the Group Loses Ground',
        evidence: 'What the Studies Measured',
        apply: 'Making a Group Earn Its Place',
        close: 'The Short Version',
    },
    idea: 'If one agent is good, surely five agents with job titles are better? It is an appealing picture: a planner, a coder, a reviewer and a tester, all passing work down the line like a tidy little company. The evidence is less flattering. At equal computation, more agents do not give a better result. A group of agents often gains little over one agent, and a self-organizing team can fall below its best member.',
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
        'The broadest finding is also the plainest one. A group of agents often gains little over a single agent. When both get the same computation, the single agent matches or beats the group. That condition is the fair test, because a group that spends more computation tells us about its budget, not about its teamwork.',
        "Why would a team do worse than its best member? For a self-organizing team, the study behind that result names the cause. The team compromises between the views of its expert and the views of its other members. The expert's answer gets pulled toward everyone else, and the compromise grows with team size. Telling the team who the expert is did not prevent it.",
        'Splitting the facts causes a different problem. If each agent holds only part of the facts for a decision, the group does worse than one agent that holds all of them. The gap persisted across prompting strategies and widened with group size. The study behind this result does not name a cause, so we will not invent one here.',
    ],
    evidence: [
        {
            text: 'Three independent lines of work support the first finding: a failure taxonomy over 7 frameworks, matched budgets of reasoning tokens, and a single agent that reproduced homogeneous workflows on seven benchmarks. They date from 2025 and 2026, and the ledger grades the finding strong. None of them covers a mix of different models. A team built from different models is outside what these claims can tell us.',
        },
        {
            alt: 'Equal computation: GPT-4, Claude 3, Qwen3, DeepSeek-R1-Distill and Gemini 2.5, with heterogeneous model mixes not covered. Self-organizing team: frontier models of 2026, with a compromise that grows with team size. Split facts: 15 frontier models of 2025 on 65 hidden-profile tasks, with a gap that widened with group size.',
            text: 'The second and third findings rest on one study each, and the ledger grades both moderate. The team result held even when the team was told who the expert was. The split-facts result held across prompting strategies. The table below lists the models behind each finding, and the limit or trend that each study reported.',
            graphic: {
                kind: 'table',
                columns: ['Setup', 'Models tested', 'Limit or trend'],
                rows: [
                    ['A group against one agent at equal computation', 'GPT-4, Claude 3, Qwen3, DeepSeek-R1-Distill and Gemini 2.5, from 2025 and 2026', 'Heterogeneous model mixes are not covered'],
                    ['A self-organizing team against its best member', 'Frontier models of 2026, on human-inspired and machine-learning benchmarks', 'The compromise grows with team size'],
                    ['Split facts against one agent with all the facts', '15 frontier models of 2025, on 65 hidden-profile tasks', 'The gap widened with group size'],
                ],
            },
        },
    ],
    myth: {
        claimId: 'agentic_coding-25',
        heading: 'The Myth of More Specialists',
        text: 'The belief goes like this: split a task across more specialized agents, and the system gets better. It is easy to see why it sticks, since it looks like the way that we organize people. The evidence does not back it up. At equal computation the gains are minimal or vanish, teams fall short of their expert, and distributed groups lose most of their accuracy. Performance does not even keep rising as more agents are added.',
    },
    applyIntro: 'So should you tear down your multi-agent setup tomorrow? Not necessarily, but it should earn its place. The first three steps below come from the graded claims, one for each setup in the table. The last step is our own advice, and the page marks it as ungraded.',
    apply: [
        { text: 'Give one agent the same computation budget, and measure it against the group.', claimId: 'agentic_coding-21' },
        { text: 'Do not rely on a named expert in a self-organizing team.', claimId: 'agentic_coding-22' },
        { text: 'Give all the facts for a decision to one agent.', claimId: 'agentic_coding-23' },
        { text: 'If you keep a group, measure the result each time that you add an agent.' },
    ],
    close: 'A group of agents often gains little over one agent, and at equal computation a single agent matches or beats it. A self-organizing team can fall short of its best member, and a group with split facts can fall far below one agent that has all of them. This lesson covers the three setups in the table, with the models that the studies used. It does not cover teams that mix different models, or how to find which agent caused a failure, because the claims behind it do not cover those.',
};
