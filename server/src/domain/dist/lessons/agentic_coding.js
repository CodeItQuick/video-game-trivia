"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentLoopCost = exports.whyAgentsFail = exports.whatDrivesAgentResult = exports.groupOfAgents = exports.laterTurnBreaks = exports.toolSelection = void 0;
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
    idea: 'Have you ever opened a kitchen drawer to grab one spatula and found seven of them? An agent opens a drawer like that on every step. In the example below, it sees every tool on its list, and it has to pick one. The more tools we connect, the bigger the drawer gets, and the studies say that the choice gets worse. This lesson is about why that happens, and what we can do about it.',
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
            text: 'So how big is the effect? In one of the measurements behind this lesson, tool selection fell to 13.62 percent when every MCP tool was shown. With a retrieved shortlist, it was 43.13 percent. The second number is more than three times the first, and it is still far from perfect.',
            graphic: {
                kind: 'bars',
                claimId: 'llm_apis-01',
                unit: 'percent correct',
                bars: [{ label: 'All MCP tools shown', value: 13.62 }, { label: 'Retrieved shortlist shown', value: 43.13 }],
            },
        },
        {
            alt: 'More tools offered at once cut tool-calling accuracy by 7 to 85 percent in long-context models. On Claude Sonnet 4.6, a short adaptive list gave 93.1 percent against 87.1 percent for a fixed list of five. Four studies used registries of 20 to 3,251 tools.',
            text: 'This is not one lucky study. Four independent studies from 2025 to 2026 found the same direction, and the table below shows what each kind of measurement compared. The ranges are wide, so the studies do not hand us one number to expect in our own setup. The surprise is the second row, where even a fixed list of five lost to a short adaptive list. The row reads it this way: an adaptive short list beat a fixed list of five, so the length of the list matters as well as its content.',
            graphic: {
                kind: 'table',
                columns: ['What changed', 'What happened', 'Models'],
                rows: [
                    ['More tools offered at once', 'Tool-calling accuracy fell by 7 to 85 percent', 'Long-context models of 2025 and 2026'],
                    ['A short adaptive list in place of a fixed list of five', '93.1 percent against 87.1 percent', 'Claude Sonnet 4.6'],
                    ['A small relevant set in place of registries of 20 to 3,251 tools', 'Filtering restored accuracy', 'Four independent studies, 2025 to 2026'],
                ],
            },
        },
    ],
    myth: {
        claimId: 'agentic_coding-31',
        heading: 'The Myth of the Everything Agent',
        text: 'There is a tempting idea that goes like this: give the agent every tool we have, and it will pick the right one. It sounds generous, and it saves us the work of deciding. The evidence goes the other way. Accuracy falls as tool menus grow, redundant tools add ambiguity, and filtered menus match or beat full exposure at a fraction of the tokens. Giving an agent every tool does not help it pick the right one.',
    },
    applyIntro: 'So what do we actually change on Monday morning? The first two steps below restate the graded claims as actions. The last two are our own advice, and the page marks them as ungraded so that you can weigh them yourself. None of them needs a new model, only a shorter and clearer list.',
    apply: [
        { text: 'Filter the tools that the agent can see to a small, relevant set.', claimId: 'agentic_coding-26' },
        { text: 'Show the agent a retrieved shortlist of tools, not every tool.', claimId: 'llm_apis-01' },
        { text: 'Rewrite each description so that it says when to use that tool.' },
        { text: 'Log wrong tool calls, and compare the rate before and after each change.' },
    ],
    close: 'An agent picks a tool from the list in front of it, and a longer list makes that pick harder. Filtering to a small, relevant set restores accuracy. A short adaptive list also beat a fixed list of five, so the length of the list matters as well as its content. This lesson does not cover how to write a good tool description, or which retrieval method builds the best shortlist. Those questions sit outside the claims behind this lesson, so we leave them out rather than guess.',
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
    idea: 'You ask a model to add a feature, and it does. Then you ask for one more change, and somewhere along the way the first feature quietly stops working. If that sounds familiar, the study behind this lesson suggests that you are not alone. A later turn of a coding conversation can break behavior that an earlier turn had correct. The good news is from the same study: rerunning the earlier tests on each new change, with a rollback on failure, was the only strategy that improved final-turn quality on every model.',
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
            ],
            highlight: 'tests',
        },
    },
    why: [
        'In the study behind this lesson, the requirements grew with each turn. Every new turn asked for something on top of what was already there. Cross-turn conflict was the main class of failure. The study names that class, and this lesson does not add a cause of its own.',
        'This is where tests earn their keep. A test from an earlier turn records behavior that was correct at that turn. It does not care what the new requirement says, or how the model went about the change. It only checks that the old behavior still holds. If the test fails on the new change, the rollback removes that change.',
        'The flow above shows the strategy in one picture. Read it from left to right, and follow the arrow that matches the test result. A new requirement comes in, the model changes the code, and the tests of the earlier turns run on that change. A pass keeps the change, and a failure rolls it back. The lesson does not show a retry step.',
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
    applyIntro: 'Most of this is a habit, not a new tool. The first three steps below are the strategy from the study, split into the parts that you actually do. The last step is our own advice, so the page marks it as ungraded. Think of it as a cheap way to learn which requirements keep fighting each other. The steps are short on purpose, so that you can try them in your next session.',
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
    idea: 'If one agent is good, surely five agents with job titles are better? It is an appealing picture: a planner, a coder, a reviewer and a tester, all passing work down the line like a tidy little company. The evidence is less flattering. At equal computation, a single agent matches or beats the group. A group of agents often gains little over one agent, and a self-organizing team can fall below its best member.',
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
        "Why would a team do worse than its best member? For a self-organizing team, the study behind that result names the cause. The team compromises between the views of its expert and the views of its other members. That compromise grows with team size. Telling the team who the expert is did not prevent it.",
        'Splitting the facts causes a different problem. If each agent holds only part of the facts for a decision, the group does worse than one agent that holds all of them. The gap persisted across prompting strategies and widened with group size. The study behind this result does not name a cause, so we will not invent one here.',
    ],
    evidence: [
        {
            text: 'Three independent lines of work support the first finding: a failure taxonomy over 7 frameworks, matched budgets of reasoning tokens, and a single agent that reproduced homogeneous workflows on seven benchmarks. They date from 2025 and 2026, and the ledger grades the finding strong. None of them covers a mix of different models. A team built from different models is outside what these claims can tell us.',
        },
        {
            alt: 'A group against one agent: Qwen3, DeepSeek-R1-Distill and Gemini 2.5 at matched budgets, and GPT-4 and Claude 3 in a failure taxonomy, with heterogeneous model mixes not covered. Self-organizing team: frontier models of 2026, with a compromise that grows with team size. Split facts: 15 frontier models of 2025 on 65 hidden-profile tasks, with a gap that widened with group size.',
            text: 'The second and third findings rest on one study each, and the ledger grades both moderate. The team result held even when the team was told who the expert was. The split-facts result held across prompting strategies. The table below lists the models behind each finding, and the limit or trend that each study reported.',
            graphic: {
                kind: 'table',
                columns: ['Setup', 'Models tested', 'Limit or trend'],
                rows: [
                    ['A group against one agent', 'Matched budgets: Qwen3, DeepSeek-R1-Distill and Gemini 2.5, 2026. Failure taxonomy: GPT-4 and Claude 3, 2025', 'Heterogeneous model mixes are not covered'],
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
exports.whatDrivesAgentResult = {
    id: 'what-drives-agent-result',
    area: 'agentic_coding',
    title: "What drives an agent's result",
    claimIds: ['agentic_coding-05', 'agentic_coding-06', 'agentic_coding-07', 'agentic_coding-74', 'agentic_coding-75'],
    headings: {
        idea: 'The Framework Debate',
        show: 'Three Comparisons',
        why: 'Where the Result Comes From',
        evidence: 'What the Studies Measured',
        apply: 'What We Can Do About It',
        close: 'The Short Version',
    },
    idea: 'Have you ever spent a week choosing an agent framework, complete with a comparison spreadsheet and a few strong opinions? Most of us have sat through that debate at least once. The studies behind this lesson point somewhere less exciting. The language model drives agent outcomes more than the framework around it. In one 2024 study, a fixed pipeline with no model-chosen actions matched or beat contemporary open-source agents at lower cost, and in 2026 a fully loaded scaffold did worse than a chosen subset of its components.',
    show: {
        illustrative: false,
        alt: 'Agents that share a model agree on far more tasks than agents that share a framework. A fixed localize, repair and validate pipeline matched or beat open-source agents at lower cost. With every scaffold component on, a single-tool agent beat the scaffold by 32 percent on HotpotQA.',
        graphic: {
            kind: 'table',
            columns: ['Comparison', 'Result'],
            rows: [
                ['Agents that share a model, against agents that share a framework', 'Agents that share a model agree on far more tasks'],
                ['A fixed pipeline that localizes, repairs and validates, against open-source agents', 'The pipeline matched or beat them, at lower cost'],
                ['A scaffold with every component on, against a single-tool agent', 'The single-tool agent beat it by 32 percent on HotpotQA'],
            ],
        },
    },
    why: [
        'Start with the broadest finding. A 2026 study looked at 9,374 trajectories from 19 agents, built on 8 frameworks and 14 models, all on the same 500 SWE-bench Verified tasks. Agents that share a model agree on far more tasks than agents that share a framework. The framework gap also shrinks with each model generation. That is the headline of this lesson, and the other claims fill in the detail.',
        "Does that mean the agent's own behavior does not matter? Not quite. The same study found that agents that gather context before their first edit, and that invest in validation, succeed more often. These strategies belong to the agent rather than adapting to the task. The study was observational, with task difficulty controlled.",
        'The other two findings are about the scaffold itself. In 2024, a fixed three-phase pipeline that localized, repaired and validated, with no model-chosen actions, matched or beat contemporary open-source agents on SWE-bench Lite at lower cost. In 2026, a full factorial study tested 32 subsets of five components: planning, tools, memory, self-reflection and retrieval. With all of them on, a single-tool agent beat the scaffold by 32 percent on HotpotQA. The best subset changed with the task and the scale, so the study does not hand us one winning recipe.',
    ],
    evidence: [
        {
            text: 'How solid is all of this? The ledger grades all four findings moderate. The fixed pipeline scored 32.00 percent at 0.70 dollars a task with GPT-4o, and above 50 percent on SWE-bench Verified with Claude 3.5 Sonnet. Later agent scaffolds were not compared, so that result compares the agents of 2024 and no later ones.',
        },
        {
            text: 'The scaffold study ran on Llama-3.1-8B and 70B, and it replicated on Qwen2.5. A second 2026 study found a plain ReAct loop more robust than Reflexion under combined faults, on Gemini 2.0 Flash and GPT-4o. The study of models and frameworks covers SWE-bench Verified tasks. Each result comes with its own models and tasks, so the table above keeps them in separate rows rather than on one scale.',
        },
    ],
    myth: {
        claimId: 'agentic_coding-75',
        heading: 'The Myth of the Fully Loaded Scaffold',
        text: 'The belief goes like this: add planning, memory and self-reflection to an agent scaffold, and it gets better. It feels like common sense, since each part sounds useful on its own. The factorial study names this assumption, and it found the all-in scaffold below the best subset. A reflection loop was also less robust than a plain loop under stress. Adding more components to a scaffold does not make it better by default.',
    },
    applyIntro: 'So what do we change? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. None of them needs a new framework, which may come as a relief to whoever built the last comparison spreadsheet.',
    apply: [
        { text: 'Compare two models in the same framework before you compare two frameworks with the same model.', claimId: 'agentic_coding-06' },
        { text: 'Prefer an agent that gathers context before its first edit and invests in validation.', claimId: 'agentic_coding-07' },
        { text: 'Try a fixed pipeline that localizes, repairs and validates as a baseline for an agent.', claimId: 'agentic_coding-05' },
        { text: 'Measure a chosen subset of scaffold components before you turn every component on.', claimId: 'agentic_coding-74' },
        { text: 'Keep a small set of your own tasks, and rerun it when you change the model or the framework.' },
    ],
    close: 'The language model drives agent outcomes more than the framework around it, and the framework gap shrinks with each model generation. A fixed pipeline matched or beat contemporary agents at lower cost in 2024, and a fully loaded scaffold did worse than a chosen subset in 2026. Agents that gather context before their first edit and invest in validation succeed more often. This lesson does not cover which model to choose, or which subset of components suits a given task, because the claims behind it do not cover those.',
};
exports.whyAgentsFail = {
    id: 'why-agents-fail',
    area: 'agentic_coding',
    title: 'Why agents fail on real tasks',
    claimIds: ['agentic_coding-09', 'agentic_coding-10', 'agentic_coding-11', 'agentic_coding-126'],
    headings: {
        idea: 'The Demo Versus the Repository',
        show: 'The Decision Agents Seldom Make',
        why: 'Where the Failures Come From',
        evidence: 'What the Studies Measured',
        apply: 'What We Can Do About It',
        close: 'The Short Version',
    },
    idea: 'An agent fixes a bug in a demo repository in two minutes, and the room applauds. Then you point it at your own service, and the applause gets noticeably quieter. The studies behind this lesson look at agents on real tasks instead of demos. On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change. Success also falls steeply with how long a task takes a skilled human, and agents seldom stop when a task cannot be done.',
    show: {
        illustrative: false,
        alt: 'An act-or-abstain task: the agent acts if the task can be done, and abstains if it cannot. The best of 17 frontier models reached 59.5 percent paired accuracy.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'task', label: 'Act-or-abstain task' },
                { id: 'decide', label: 'Can the task be done?' },
                { id: 'act', label: 'Act' },
                { id: 'abstain', label: 'Abstain' },
            ],
            edges: [
                { from: 'task', to: 'decide' },
                { from: 'decide', to: 'act', label: 'yes' },
                { from: 'decide', to: 'abstain', label: 'no' },
            ],
            highlight: 'abstain',
        },
    },
    why: [
        'Where does an agent actually go wrong? A 2025 study gave agents 54 real repository tasks across 7 domains. More than half of the failures came from environment setup and dependency resolution, not from the code change. The best system, OpenHands with Claude 3.7, solved 48.15 percent of the tasks. In that study, the code change was not where most of the failures sat.',
        'The second finding is about task length. Across 189 tasks timed with skilled humans, 2025 frontier agents succeeded 70 to 80 percent of the time on tasks under one hour. On tasks over four hours, they succeeded under 20 percent of the time. The 50 percent horizon for Claude 3.7 Sonnet was about 50 minutes, and a reanalysis fits a constant failure rate per human minute.',
        'The third finding is the one in the flow above. In an act-or-abstain task, the agent has to act when the task can be done and abstain when it cannot. Agents seldom stop when a task cannot be done. The best of 17 frontier models reached 59.5 percent paired accuracy, and abstention ability was largely independent of task-solving ability.',
        "The last finding is the part that moves. The task length that frontier agents complete half the time has doubled about every six to seven months. That was measured from 2019 to 2025 on software and research tasks, and an independent psychometric method reproduced a doubling of about six months. External validity to a team's own tasks is not measured, so we do not read the trend as a forecast for our own backlog.",
    ],
    evidence: [
        {
            text: 'How much weight can these findings carry? The ledger grades all four of them moderate. The environment finding comes from one set of 54 tasks in 2025. The task length finding comes from 2025 frontier agents on 189 human-timed tasks, and the decay of success by step count is a separate claim in another ledger.',
        },
        {
            text: 'The abstention finding has a second source. A 2026 study of 13 agents on over 28,000 tasks found that some agents never abstained, and that larger models sometimes abstained later. Agents also took irreversible actions before they abstained. So a stop, when it comes, can come after an action that cannot be undone.',
        },
    ],
    applyIntro: 'So what do we do with this? The first three steps below restate the graded claims as actions. The last two are our own advice, so the page marks them as ungraded. None of them makes an agent smarter, but they aim at the places that the studies point to.',
    apply: [
        { text: 'When an agent fails on a repository task, look at environment setup and dependency resolution first.', claimId: 'agentic_coding-09' },
        { text: 'Give an agent tasks that take a skilled human under one hour.', claimId: 'agentic_coding-10' },
        { text: 'Do not assume that an agent will stop on a task that cannot be done.', claimId: 'agentic_coding-126' },
        { text: 'Give the agent an explicit way to report that a task cannot be done.' },
        { text: 'Measure the task length that your agent completes on your own tasks, and measure it again after a model change.' },
    ],
    close: 'On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change. Success falls steeply with task length, and agents seldom stop when a task cannot be done. The task length that frontier agents complete half the time has doubled about every six to seven months on the measured tasks. This lesson does not cover how to set up an environment for an agent, or how to teach one to abstain, because the claims behind it do not cover those.',
};
exports.agentLoopCost = {
    id: 'agent-loop-cost',
    area: 'agentic_coding',
    title: 'What an agent loop costs',
    claimIds: ['agentic_coding-27', 'agentic_coding-58', 'agentic_coding-78', 'agentic_coding-110'],
    headings: {
        idea: 'The Bill Nobody Planned For',
        show: 'Four Ways to Count the Cost',
        why: 'Where the Tokens, Time and Dollars Go',
        evidence: 'What the Studies Measured',
        apply: 'Keeping the Loop Affordable',
        close: 'The Short Version',
    },
    idea: 'Have you ever looked at the bill for an agent run and wondered what it was doing all afternoon? An agent loop costs tokens, minutes and dollars, and it is easy to watch only the first one. The studies behind this lesson measure each of those costs on its own. Showing an agent only the tool it needs for the next step cut token use by about 90 percent with no loss of task success. A turn limit cut coding-agent cost with minimal loss of solve rate.',
    show: {
        illustrative: false,
        alt: 'Tokens: showing only the tool for the next step cut token use by about 90 percent with no loss of task success. Latency: tool execution and container setup took 55 to 60 percent. Dollars: a turn limit cut cost by 24 to 68 percent with minimal loss of solve rate. Tokens per solution: self-assessed feedback added 3 points at 5.7 times the tokens.',
        graphic: {
            kind: 'table',
            columns: ['Cost', 'What changed or was measured', 'Result'],
            rows: [
                ['Tokens', 'Only the tool for the next step shown', 'About 90 percent fewer tokens, with no loss of task success'],
                ['Latency', 'Where the time goes in a sandboxed coding agent', 'Tool execution and container setup take 55 to 60 percent'],
                ['Dollars', 'A turn limit at about the 75th percentile of unrestricted runs', '24 to 68 percent lower cost, with minimal loss of solve rate'],
                ['Tokens per solution', 'Step-wise planning with self-assessed feedback, against direct planning', '3 points more, at 5.7 times the tokens'],
            ],
        },
    },
    why: [
        'Start with tokens. In a 2026 study of 102 tasks and 100 tools, with four model backends and 2,448 runs, the agent was shown only the tool it needed for the next step. That cut token use by about 90 percent, with no loss of task success. The lesson on tool selection covers how the list of tools shapes the choice. This one cares about the bill.',
        'Then there is time. In a sandboxed coding agent, tool execution and container setup take most of the task time: 55 to 60 percent of end-to-end latency. Memory, rather than CPU, was the concurrency bottleneck. A second 2026 study, of open harnesses with production traces, found that token-centric metrics miss these bottlenecks. This finding covers latency, not dollar cost.',
        'Dollars are the third cost. A turn limit at about the 75th percentile of unrestricted runs cut coding-agent cost by 24 to 68 percent, with minimal loss of solve rate. On-demand extensions cut a further 12 to 24 percent. That was measured on Claude 4 Sonnet, Gemini 2.5 Pro and GPT-4.1 on SWE-bench in 2025.',
        'Last, when does the loop itself pay for its tokens? An agent loop pays off when its feedback comes from outside the model. In a 2026 study, step-wise planning with self-assessed feedback added 3 points over direct planning, at 5.7 times the tokens per solution. That was Claude Haiku 4.5 on 102 Blocksworld instances, against a classical planner at 85.3 percent. The authors contrast it with coding agents, which get compiler and test signals.',
    ],
    evidence: [
        {
            text: 'How firm are these numbers? The ledger grades all four findings moderate. The latency result comes from 144 SWE-rebench tasks across two models in 2026. The planning result is one study, on Blocksworld rather than on code. Each number belongs to its own study and its own models, so the table above puts them in separate rows and never on one scale.',
        },
    ],
    applyIntro: 'So where do we start trimming? The first four steps below restate the graded claims as actions. The last step is our own advice, and the page marks it as ungraded. Pick the cost that hurts most this month and start there, because nobody enjoys a second meeting about the agent bill.',
    apply: [
        { text: 'Show the agent only the tool that it needs for the next step.', claimId: 'agentic_coding-27' },
        { text: 'Measure tool execution and container setup time, not only tokens.', claimId: 'agentic_coding-58' },
        { text: 'Set a turn limit near the 75th percentile of your unrestricted runs, and allow extensions on demand.', claimId: 'agentic_coding-110' },
        { text: 'Give the loop feedback from outside the model, such as compiler and test signals.', claimId: 'agentic_coding-78' },
        { text: 'Track tokens, minutes and dollars for each run in one place.' },
    ],
    close: 'An agent loop costs tokens, time and dollars, and the studies behind this lesson measured each one separately. Showing only the tool for the next step cut tokens by about 90 percent, tool execution and container setup took 55 to 60 percent of latency, and a turn limit cut dollar cost by 24 to 68 percent. A loop with self-assessed feedback added 3 points at 5.7 times the tokens in one planning study. This lesson does not cover what a run costs in your own setup, or how to weigh tokens against minutes, because the claims behind it do not cover those.',
};
