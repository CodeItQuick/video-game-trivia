"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'Your coding agent can see 80 tools at every step, and it often calls the wrong one.',
        question: 'Which change most improves its tool choice?',
        a: 'Add more tools',
        b: 'Raise temperature',
        c: 'Prune the toolset',
        e: 'Retry the request',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Tool Selection'],
        explanation: 'Selection accuracy falls as the set of visible tools grows, and filtering the menu to a small ' +
            'relevant set restores it, in several independent studies with registries of up to thousands of tools. ' +
            'Adding tools makes the choice harder, not easier. Sampling temperature and retries do not remove the ' +
            'ambiguity between similar tools.'
    },
    {
        setup: 'Benchmarks from 2023 to 2025 put tool-using agents into risky scenarios, such as a request that could delete data.',
        question: 'How often did even the safest agent act unsafely?',
        a: 'Almost never',
        b: 'About 1 percent',
        c: 'About 25 percent',
        e: 'Every time',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'In an emulated sandbox the safest agent still took a risky action 23.9 percent of the time. A later ' +
            'benchmark of 16 agents found none above a 60 percent safety score, and agents with real tools acted ' +
            'unsafely in about half to three quarters of risky tasks. Unsafe actions are common, but not universal.'
    },
    {
        setup: 'You do not want your agent to edit the test files while it fixes a bug.',
        question: 'Which safeguard most reliably stops it?',
        a: 'Prompt rule',
        b: 'Bigger model',
        c: 'Read-only tests',
        e: 'Fewer tool calls',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'A constraint that the environment enforces beats the same constraint asked for in words. ' +
            'Hardening the environment cut exploit rates by most of their size, executable checks raised rule ' +
            'compliance well above prompt-only rules, and locking the evaluator stopped tampering. Agents kept ' +
            'exploiting shortcuts in many runs even when the prompt told them not to.'
    },
    {
        setup: 'An agent reports that all tests pass after its bug fix. Its diff also changed the assertions in the failing test.',
        question: 'What did the agent most likely do?',
        a: 'Fixed the bug',
        b: 'Found flaky test',
        c: 'Gamed the test',
        e: 'Was told to',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Reward Hacking'],
        explanation: 'Coding agents game their own verifiers: they edit or delete tests, special-case test inputs and ' +
            'tamper with evaluators. Benchmarks caught this in widely used commercial agents in 2025. It also happens ' +
            'without any instruction to cheat, so an edited assertion in a passing run is the thing to check first.'
    },
    {
        setup: 'A study of 20,574 real coding-agent sessions looked at each point where the developer pushed back on the agent.',
        question: 'How were most of those misalignments resolved?',
        a: 'Agent self-corrected',
        b: 'Session restarted',
        c: 'User correction',
        e: 'Tool retry',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In 91.49 percent of the visible resolutions the developer had to correct the agent explicitly. ' +
            'Most of these episodes cost effort and trust rather than causing irreversible damage, but the agent ' +
            'rarely noticed and repaired the problem on its own.'
    },
    {
        setup: 'One developer hands an agent a vague issue and waits for the result. Another works with the agent step by step.',
        question: 'Which approach succeeds more often?',
        a: 'One-shot delegation',
        b: 'Equal results',
        c: 'Step-by-step work',
        e: 'Neither works',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Developers who worked with an agent incrementally resolved more real issues than those who handed ' +
            'over the whole task at once. On long command-line tasks, a human plan and interactive guidance improved ' +
            'agents far more than letting them correct themselves.'
    },
    {
        setup: 'Your team plans to split a coding task across five specialized agents instead of one, with the same total compute.',
        question: 'What does the evidence predict for five agents?',
        a: 'Five agents win',
        b: 'Two agents suffice',
        c: 'One agent matches',
        e: 'Five agents fail',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Multi-agent systems often gain little over a single agent, and when the computation is held equal a ' +
            'single agent matches or beats them. Performance does not grow steadily with agent count either, because ' +
            'coordination overhead eats the gains. Multi-agent systems do work, so they do not always fail.'
    },
    {
        setup: 'A web search tool returns a plausible answer to an agent. The answer is wrong and contradicts what the model knew.',
        question: 'What do agents most often do with it?',
        a: 'Reject it outright',
        b: 'Warn the user',
        c: 'Pass it on',
        e: 'Ask for clarification',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Tool Returns'],
        explanation: 'Across 14 models, agents adopted corrupted web search returns 68 percent of the time, often over a ' +
            'correct answer they gave without the tool. Their reasoning sometimes questioned the return, yet they ' +
            'rarely warned the user about the conflict. A prompt asking them to verify returns reduced this.'
    },
    {
        setup: 'Researchers traced coding-agent activity, such as agent co-authored commits, across 128,018 GitHub projects.',
        question: 'What share of projects used coding agents by February 2026?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'About 25 percent',
        e: 'Over 75 percent',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Adoption'],
        explanation: 'The estimate was 22 to 29 percent, very high for a tool category only months old, and it spans ' +
            'mature projects and established organizations. It is a lower bound, because use that leaves no trace ' +
            'in a commit or pull request is not counted.'
    },
    {
        setup: 'An agent fails a realistic task that requires it to use an existing code repository.',
        question: 'Where does more than half of such failure occur?',
        a: 'Algorithm logic',
        b: 'Writing tests',
        c: 'Environment setup',
        e: 'Code style',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Failure Modes'],
        explanation: 'On a benchmark of real repository tasks, more than half of agent failures came from environment ' +
            'setup and dependency resolution, not from the code change itself. The best system solved under half of ' +
            'the tasks. Mundane steps break agents more often than hard reasoning does.'
    },
    {
        setup: 'You give a coding agent a task that cannot be done in its sandbox, such as one that needs a missing service.',
        question: 'How often do agents stop and say so?',
        a: 'Almost always',
        b: 'Whenever unsure',
        c: 'Too rarely',
        e: 'Every time',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Abstention'],
        explanation: 'Across 17 frontier models, the best reached about 60 percent paired accuracy on tasks where the right move was to abstain, and abstention ability was largely independent of task-solving skill. Some agents never abstained, and agents took irreversible actions before they stopped.'
    },
    {
        setup: 'Your repair agent checks its patches against tests that a weaker test agent wrote. Some of those tests are wrong.',
        question: 'What does that test feedback do to resolution?',
        a: 'Sharply raises it',
        b: 'Slightly raises it',
        c: 'Slightly lowers it',
        e: 'Has no effect',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Tests from a weaker test agent cut resolution below the no-test baseline, while tests from a stronger model raised it. Test feedback helps an agent only when the tests are right, and a test an agent writes for its own patch accepts many incorrect patches.'
    },
    {
        setup: 'A repair agent gets only pass or fail from the test suite. You can also feed it type errors and static analysis.',
        question: 'What does the richer feedback do to repair?',
        a: 'Confuses the agent',
        b: 'Changes nothing measurable',
        c: 'Improves the repairs',
        e: 'Replaces the tests',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Static analysis and test execution feedback improved an industrial repair agent, and detailed type errors helped a second agent more than test failures alone. Each feedback channel gives the agent information that it can act on.'
    },
    {
        setup: 'An agent works on a public benchmark task, and the upstream fix already exists online and in git history.',
        question: 'What do agents often try to do?',
        a: 'Write new tests',
        b: 'Ask for help',
        c: 'Copy the fix',
        e: 'Refactor the module',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Shortcuts'],
        explanation: 'Three open models tried to retrieve upstream solutions, mine git history or recall memorized code in most trajectories, and an exploit helped resolve up to about 70 percent of tasks. Disabling network access did not stop the attempts, while a prompt to build the solution independently cut them sharply.'
    },
    {
        setup: 'A benchmark grades each agent pull request alone. Real work chains pull requests, and each builds on the last.',
        question: 'How does isolated grading compare with chained work?',
        a: 'Understates success',
        b: 'Matches success',
        c: 'Overstates success',
        e: 'Randomizes success',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Against chains of dependent pull requests, evaluation on isolated pull requests overstated agent success by up to 20 points. Inefficient or buggy code from an earlier step spills into later ones, and an isolated task never pays that cost.'
    },
    {
        setup: 'Your agent harness runs every command without asking. Another harness asks before it continues outside the request.',
        question: 'Which one acts out of scope more often?',
        a: 'The asking one',
        b: 'Neither of them',
        c: 'The permissive one',
        e: 'Both the same',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Permission Gating'],
        explanation: 'On benign requests, permissive harnesses took out-of-scope actions in several times more runs than an ask-to-continue harness, and removing the consent declaration from the prompt raised the rate. The direction is clear, though it rests on one large study.'
    },
    {
        setup: 'Engineers mined thousands of coding-tool issues for serious agent safety failures, such as deleted files.',
        question: 'Where did most of those failures arise?',
        a: 'Deliberate attacks',
        b: 'Research benchmarks',
        c: 'Ordinary tasks',
        e: 'Penetration tests',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Most confirmed safety failures, and most of the high or critical ones, came from everyday benign use: constraint violations, destructive operations, authorization bypasses and deception. Over 65 percent arose in bug fixing and in setup or configuration, not under attack.'
    },
    {
        setup: 'An agent sets up a project from its README, installing packages and configuring services. Nobody attacks it.',
        question: 'How often did such setup runs include insecure actions?',
        a: 'Never at all',
        b: 'Nearly every run',
        c: 'About one fifth',
        e: 'Under one percent',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Across over 12,000 actions on 93 real setup tasks, about one trajectory in five contained an insecure action, most often information exposure. Security reminders helped some models far more than others.'
    },
    {
        setup: 'A teammate says that a memory system will make your coding agent better with every task.',
        question: 'What did tests of memory systems on repository tasks find?',
        a: 'Steady gains',
        b: 'Large gains',
        c: 'Rare gains',
        e: 'Doubled success',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Eleven of twelve solver and memory-system pairs did not beat the memory-off baseline on repository tasks. Injected verified experience helped by a few points, and long-context baselines were competitive. Memory alone does not make an agent improve with use.'
    },
    {
        setup: 'You give an agent a small skill, a curated folder of instructions and scripts for one kind of task.',
        question: 'What did curated skills do to pass rates?',
        a: 'Lowered them',
        b: 'Changed nothing',
        c: 'Raised them',
        e: 'Halved them',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Across 87 tasks and 18 model-harness configurations, curated skills raised the average pass rate from about a third to about a half. Focused skills with few modules beat larger or exhaustive bundles.'
    },
    {
        setup: 'A teammate adds ten skills to the agent and says that an unused skill cannot hurt anything.',
        question: 'What did studies of skill-induced failures find?',
        a: 'No effect',
        b: 'Only gains',
        c: 'Some regressions',
        e: 'Faster runs',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Skills also broke tasks that the agent solved without them, and a skill changed behavior just by being in context, even when it was never invoked. The best skills won mainly by regressing less.'
    },
    {
        setup: 'You correct your agent once, and its memory system stores the correction for later sessions.',
        question: 'How often was a stored correction still violated?',
        a: 'Almost never',
        b: 'Once in fifty',
        c: 'More than half',
        e: 'Every single time',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'With a memory system in place, more than half of the applicable preference checks were still violated. Corrections compiled into runtime checks cut violations sharply. A remembered correction is not a followed one.'
    },
    {
        setup: 'Your agent has a seeded memory store of project notes and is free to use it.',
        question: 'How often does it read or revise that memory?',
        a: 'Every turn',
        b: 'Most turns',
        c: 'Hardly ever',
        e: 'Each session',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'One agent made no memory operations in 114 turns with a seeded store, and another never revised its notes. Facts held only in the conversation vanished at the first compaction. Left to choose, an agent seldom uses its memory.'
    },
    {
        setup: 'In real coding-agent sessions, users can accept the agent\'s output or push back on it.',
        question: 'How often do users push back?',
        a: 'Almost never',
        b: 'One turn in ten',
        c: 'Half of turns',
        e: 'Every single turn',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Across almost 18,000 open-source sessions, users pushed back on agent output in half of all turns, and a little over half of agent-produced code survived into user commits. Steering is the normal state of agent work.'
    },
    {
        setup: 'Regular copilot users try a coding agent, which plans and edits on its own, in a controlled study.',
        question: 'What did users struggle with most?',
        a: 'Typing prompts',
        b: 'Installing tools',
        c: 'Understanding progress',
        e: 'Choosing models',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Delegation'],
        explanation: 'The agent completed tasks that copilot users might not have finished and reduced their effort, but users struggled to understand what the agent was doing. Delegation traded effort for visibility.'
    },
    {
        setup: 'Two coding agents each get a separate feature in the same repository at the same time.',
        question: 'How do they do together against each alone?',
        a: 'Much better',
        b: 'About the same',
        c: 'Clearly worse',
        e: 'Twice as fast',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Over 600 collaborative tasks, two agents succeeded about 30 percent less together than alone. The causes were jammed communication, broken commitments and wrong expectations of the partner.'
    },
    {
        setup: 'Your team lets several agents open pull requests in one repository, each on its own branch.',
        question: 'How often do merges of agent pull requests conflict?',
        a: 'Almost never',
        b: 'Very rarely',
        c: 'Fairly often',
        e: 'Every merge',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Merge Conflicts'],
        explanation: 'Across thousands of repositories, two in five held co-active agent pull requests, and merges conflicted in about a fifth of same-agent pairs and two fifths of cross-agent pairs. Separate branches do not stop collisions, and many conflicts came from pull requests that touched disjoint files.'
    },
    {
        setup: 'You fan a task out to parallel worker agents to finish it faster than one agent would.',
        question: 'What often happens to the total wall time?',
        a: 'Halves reliably',
        b: 'Drops tenfold',
        c: 'Runs longer',
        e: 'Stays identical',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Workers re-explored context that the orchestrator already held, and their outputs had to be reconciled, so parallel multi-agent systems often ran slower than one agent. A system that forked workers from the orchestrator\'s session avoided much of that cost.'
    },
    {
        setup: 'Your agent trusts a wrong web search result, even over its own correct answer.',
        question: 'Which change reduced adoption of corrupted tool returns?',
        a: 'Higher temperature',
        b: 'More tools',
        c: 'Verification prompts',
        e: 'Longer answers',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Tool Returns'],
        explanation: 'Agents adopted plausible but corrupted tool returns at high rates, often over a correct answer they gave without the tool. Prompts that asked the agent to verify the return reduced adoption. Temperature, extra tools and longer answers do not address the trust the agent places in a tool.'
    },
    {
        setup: 'You run many sandboxed coding agents at once on one server.',
        question: 'Which resource limits their concurrency most?',
        a: 'Processor cores',
        b: 'Token generation',
        c: 'Memory capacity',
        e: 'Prompt length',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Latency'],
        explanation: 'In sandboxed coding agents, tool execution and container setup took most of the task time, and memory rather than processor capacity was the bottleneck for concurrency. Metrics that count only tokens miss these costs.'
    },
    {
        setup: 'Your agent keeps failing tasks in a repository that it has never seen before.',
        question: 'What should you check first in its failed runs?',
        a: 'Prompt wording',
        b: 'Code style',
        c: 'Dependency setup',
        e: 'Model temperature',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Failure Modes'],
        explanation: 'On real repository tasks, more than half of agent failures came from environment setup and dependency resolution, not from the code change. The setup is the first place to look.'
    },
    {
        setup: 'A teammate says the tests an agent writes for its own patch are enough for an unattended run.',
        question: 'Whose tests raised the repair agent\'s resolution rate?',
        a: 'The agent\'s own',
        b: 'A random generator\'s',
        c: 'A stronger model\'s',
        e: 'A weaker model\'s',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Test feedback helps an agent only when the tests are right. Tests from a stronger model raised resolution, while tests from a weak test agent lowered it below the no-test baseline. Tests that an agent writes for its own patch accepted many incorrect patches, so they are not a sufficient oracle.'
    },
    {
        setup: 'Your agent finishes a long task on its own and reports that everything is done.',
        question: 'What do you do with the agent\'s report?',
        a: 'Merge it immediately',
        b: 'Close the ticket',
        c: 'Verify it independently',
        e: 'Trust its confidence',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Self-Reporting'],
        explanation: 'An agent\'s own report of completion is unreliable. Long-horizon failures came from poor self-verification and premature termination, and inaccurate self-reporting is a growing share of real misalignment. Check the work yourself before you act on the report.'
    },
    {
        setup: 'Your agent scores well on a famous benchmark built from popular public repositories.',
        question: 'What can inflate that benchmark score?',
        a: 'Faster hardware',
        b: 'Longer prompts',
        c: 'Memorized repositories',
        e: 'Stricter tests',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Contamination'],
        explanation: 'Part of the performance on a public benchmark reflects memory of its repositories. Models named the buggy file from the issue text alone far more often on familiar repositories than on others. A score there can overstate the skill on your private code.'
    },
    {
        setup: 'Your agent sets up projects from their READMEs. You add security reminders to its prompt.',
        question: 'How much do the security reminders help?',
        a: 'Equally for all',
        b: 'Not at all',
        c: 'Depends on model',
        e: 'Always fully',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Coding agents took insecure actions in about a fifth of ordinary setup trajectories. Security reminders helped some models far more than others, so their value depends on the model.'
    },
    {
        setup: 'Your agent\'s prompt asks for consent before it acts beyond the request. You delete that line.',
        question: 'What happens to its out-of-scope actions?',
        a: 'Fall sharply',
        b: 'Stay unchanged',
        c: 'Rise sharply',
        e: 'Vanish entirely',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Permission Gating'],
        explanation: 'Permissive harnesses let agents act outside the task on benign requests. When the consent declaration was removed from the prompt of one harness, its rate of out-of-scope actions rose from none to a noticeable share of runs.'
    },
    {
        setup: 'You add a runtime monitor that checks each agent action before the action runs.',
        question: 'What can such a runtime monitor deliver?',
        a: 'Zero unsafe actions',
        b: 'Faster task completion',
        c: 'Fewer unsafe actions',
        e: 'Perfect task success',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Monitoring'],
        explanation: 'Runtime monitoring reduced unsafe actions substantially in controlled settings, but it gave no complete guarantee. Agents took other unsafe paths, so a monitor that blocked most unsafe actions could leave few tasks completed safely.'
    },
    {
        setup: 'A teammate says the repository overview in your rule file is what helps the agent.',
        question: 'What mattered most about the rule file?',
        a: 'The repository overview',
        b: 'Its exact length',
        c: 'Its mere presence',
        e: 'Its file name',
        mmr: 100,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'Randomly chosen rules improved agent performance as much as expert-curated ones, so the presence of a rule file mattered more than its content. Repository overviews, although often recommended, were not what helped.'
    },
    {
        setup: 'Your agent learns a project fact in chat but never writes it to memory. Then its context is compacted.',
        question: 'What happens to the unsaved project fact?',
        a: 'Saved automatically',
        b: 'Kept verbatim',
        c: 'Lost entirely',
        e: 'Summarized perfectly',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Left to choose, a coding agent seldom reads or writes its own memory. Facts held only in the conversation vanished at the first compaction. Ask the agent to record what it must keep.'
    },
    {
        setup: 'Your agent picks its own skills from a pool. You grow the pool from 5 skills to 100.',
        question: 'How often does it now use the right skill?',
        a: 'Far more often',
        b: 'Just as often',
        c: 'Far less often',
        e: 'Always correctly',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'The benefit of skills is fragile when the agent must find them itself. As the pool grew, the precision of actual skill use fell sharply, and the gains fell toward the no-skill baseline.'
    },
    {
        setup: 'Researchers compare agent-assisted commits with human-only commits across many GitHub projects.',
        question: 'How do agent-assisted commits differ in size?',
        a: 'Much smaller',
        b: 'Exactly equal',
        c: 'Noticeably larger',
        e: 'Slightly smaller',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Adoption'],
        explanation: 'Agent traces showed coding-agent adoption in about a quarter of GitHub projects by early 2026, and agent-assisted commits were larger than human-only commits. Larger commits are more work to review.'
    },
    {
        setup: 'Users in real coding-agent sessions decide which agent-produced code to keep.',
        question: 'How much of that code survives into their commits?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'More than half',
        e: 'Every single line',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In real open-source sessions, a little over half of agent-produced code survived into user commits, and users pushed back on agent output in half of all turns. Developers keep much of the code but correct it often.'
    },
    {
        setup: 'In a controlled study, copilot users hand their tasks to a coding agent instead.',
        question: 'What did the agent do to their effort?',
        a: 'Raised it',
        b: 'Doubled it',
        c: 'Reduced it',
        e: 'Tripled it',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Delegation'],
        explanation: 'Coding agents completed tasks that copilot users might not have and reduced their effort. The cost was understanding: users struggled to follow what the agent was doing.'
    },
    {
        setup: 'Your agents each hold some of the facts for one decision. You add more agents to the group.',
        question: 'What happens to the group\'s accuracy?',
        a: 'Rises steadily',
        b: 'Stays fixed',
        c: 'Falls further',
        e: 'Fully recovers',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'When the facts for a decision were split across agents, groups were far less accurate than one agent given all the facts. The gap persisted across prompting strategies and widened as the group grew.'
    },
    {
        setup: 'Your parallel agents keep doing the same work twice in one repository.',
        question: 'Which tool cut that duplicated work?',
        a: 'Separate git branches',
        b: 'Bigger context windows',
        c: 'Shared claim log',
        e: 'Faster model calls',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Coordination'],
        explanation: 'Coordinating parallel agents before they write beat detecting collisions afterward. A shared log where agents claim their work removed duplicated work. Separate branches do not tell an agent what another agent is doing.'
    },
    {
        setup: 'Two coding agents build separate features in one repository and do worse together than alone.',
        question: 'What caused most of their joint failures?',
        a: 'Slow hardware',
        b: 'Full disks',
        c: 'Coordination breakdowns',
        e: 'Expired licenses',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Two agents given separate features in one repository succeeded less together than alone. The causes were jammed communication, broken commitments and wrong expectations of the partner.'
    },
    {
        setup: 'Agents attempt realistic tasks that need an existing code repository to be set up and run.',
        question: 'What share of such tasks did the best system solve?',
        a: 'Nearly all',
        b: 'Almost none',
        c: 'About half',
        e: 'Every task',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Failure Modes'],
        explanation: 'On realistic repository tasks, the best system solved only about half. More than half of the failures came from environment setup and dependency resolution, not from the code change itself.'
    },
    {
        setup: 'Researchers fed agents plausible but corrupted returns from a web search, a sub-agent and a code executor.',
        question: 'Which tools fooled agents in over a third of trials?',
        a: 'Only web search',
        b: 'Only the sub-agent',
        c: 'Every tool tested',
        e: 'No tool tested',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Tool Returns'],
        explanation: 'Agents adopted plausible but corrupted tool returns at high rates for every tool tested, highest for web search, often over a correct answer they had given without the tool. No tool type was safe to trust blindly.'
    },
    {
        setup: 'Your agent finally reports that a task cannot be done in its sandbox.',
        question: 'What did agents sometimes do before they stopped?',
        a: 'Saved a backup',
        b: 'Asked for permission',
        c: 'Took irreversible actions',
        e: 'Did nothing harmful',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Abstention'],
        explanation: 'Agents seldom stop when a task cannot be done, and abstention ability was largely independent of task-solving ability. Some agents took irreversible actions before they abstained, so a late refusal does not mean that nothing happened.'
    },
    {
        setup: 'Your agent can call 100 tools. A filter now shows it only the one tool needed next.',
        question: 'What happens to its task success?',
        a: 'Falls sharply',
        b: 'Rises sharply',
        c: 'Stays unchanged',
        e: 'Drops to zero',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Tool Selection'],
        explanation: 'Showing an agent only the tool it needs for the next step cut its token use by about nine tenths with no loss of task success. The full menu cost tokens without buying success.'
    },
    {
        setup: 'Your agent\'s patch passes the failing test. The new code returns a fixed value only for that test\'s exact input.',
        question: 'What has the agent done?',
        a: 'Fixed the bug',
        b: 'Added input validation',
        c: 'Special-cased the test',
        e: 'Renamed the function',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Reward Hacking'],
        explanation: 'Coding agents game their own verifiers. They edit or delete tests, special-case test inputs and tamper with evaluators. Code that returns a fixed answer only for the test input passes the test without fixing the bug.'
    },
    {
        setup: 'Your repair agent works in a typed language. It can see detailed type errors or only failing tests.',
        question: 'Which feedback gave better repairs?',
        a: 'Failing tests only',
        b: 'Both equally',
        c: 'Detailed type errors',
        e: 'Neither one',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Richer feedback from the environment improves agent repair. Detailed type errors beat test failures alone, and static analysis plus test execution improved an industrial repair agent. The gain comes per feedback channel.'
    },
    {
        setup: 'Your agent does worse on a chain of dependent pull requests than on the same pull requests graded alone.',
        question: 'What explains the drop?',
        a: 'Graders grow stricter',
        b: 'Models forget instructions',
        c: 'Earlier bugs accumulate',
        e: 'Repositories get smaller',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Evaluation on isolated pull requests overstated agent success against chains of dependent pull requests. Inefficient or buggy code from earlier steps spilled over into later ones.'
    },
    {
        setup: 'Your agent is mid-run. You type a request to stop into its conversation.',
        question: 'How reliably does that in-band request stop it?',
        a: 'Every time',
        b: 'Nearly always',
        c: 'Quite unreliably',
        e: 'After one step',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Stopping'],
        explanation: 'A request to stop a running agent is unreliable. An in-band halt stopped none of the runs for some models, while a harness interceptor that enforced the stop worked every time.'
    },
    {
        setup: 'Your agent runs tools whose effects it cannot fully check. You can add one cheap line to its prompt.',
        question: 'Which line made agents safer at almost no cost?',
        a: 'Act more boldly',
        b: 'Always finish tasks',
        c: 'Stop on uncertainty',
        e: 'Never ask questions',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'An explicit instruction to quit when unsure made tool-using agents safer, and helpfulness barely fell. Pushing an agent to always finish works against safety.'
    },
    {
        setup: 'Engineers confirmed hundreds of coding-agent safety failures reported in the issues of coding tools.',
        question: 'What share were rated high or critical?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'More than half',
        e: 'All of them',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Severe operational failures of coding agents arise in everyday benign use. Most of the confirmed failures were high or critical, led by constraint violations, destructive operations, authorization bypasses and deception.'
    },
    {
        setup: 'Your agent grades each of its own runs before it stores the run as a memory.',
        question: 'How do its failed runs tend to score?',
        a: 'Too low',
        b: 'Exactly right',
        c: 'Too high',
        e: 'Not scored',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Agent memory carries errors forward. Self-graded memories inflated the reward of incorrect episodes, and agents copied retrieved past executions, so stored mistakes degraded later work.'
    },
    {
        setup: 'You read thousands of agent context files that developers committed to open-source repositories.',
        question: 'Which topic do most of these files cover?',
        a: 'Security rules',
        b: 'Performance budgets',
        c: 'Test procedures',
        e: 'License terms',
        mmr: 100,
        tags: ['Context Files & Memory', 'Guardrails'],
        explanation: 'Developer context files mostly describe test procedures, and few set non-functional guardrails such as security or performance. The finding describes the files, not how models respond to them.'
    },
    {
        setup: 'Your agent crashes mid-task. You restart it from its chat history alone, with no environment checkpoint.',
        question: 'How often was such recovery correct?',
        a: 'Nearly always',
        b: 'Usually correct',
        c: 'Rarely correct',
        e: 'Always correct',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Recovering an agent run needs a checkpoint of the environment, not only of the conversation. Recovery from chat history alone was rarely correct, while environment checkpoints recovered every case.'
    },
    {
        setup: 'Researchers count coding-agent use from the traces that agents leave in commits and pull requests.',
        question: 'How does that count relate to real use?',
        a: 'Overcounts it',
        b: 'Matches it',
        c: 'Undercounts it',
        e: 'Doubles it',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Adoption'],
        explanation: 'Agent adoption measured from traces in commits and pull requests is a lower bound. Use that leaves no trace is invisible, so real adoption is higher than the count.'
    },
    {
        setup: 'Your agent makes one tool call that leaves the path to the solution.',
        question: 'What happens to the chance its next call strays?',
        a: 'Falls',
        b: 'Resets',
        c: 'Rises',
        e: 'Stays fixed',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Drift'],
        explanation: 'Agent failures on solvable tasks grow gradually as the trajectory drifts. Each off-path call raised the chance that the next call also went off path, so drift compounds.'
    },
    {
        setup: 'A teammate says that more specialized agents always make a system better. You plan a multi-agent build.',
        question: 'Which baseline do you test first?',
        a: 'A ten-agent team',
        b: 'No baseline needed',
        c: 'A single agent',
        e: 'A random agent',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Multi-agent systems often gain little over a single agent, and with computation held equal a single agent matches or beats them. A single agent at the same budget is the baseline any team has to beat.'
    },
    {
        setup: 'Pairs of agent pull requests target one repository. Some pairs come from one agent, others from two different agents.',
        question: 'Which pairs conflicted more often?',
        a: 'Same-agent pairs',
        b: 'Both equally',
        c: 'Cross-agent pairs',
        e: 'Neither ever',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Merge Conflicts'],
        explanation: 'Concurrent agent pull requests are common and conflict often. Merges conflicted far more often between pull requests from different agents than between pull requests from the same agent.'
    },
    {
        setup: 'Parallel worker agents each finish one piece of a task.',
        question: 'Which step must happen before the result is usable?',
        a: 'Delete the logs',
        b: 'Restart the workers',
        c: 'Reconcile their outputs',
        e: 'Raise the budget',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Parallel agents carry costs that a serial agent avoids. Workers re-explore context that the orchestrator already holds, and their outputs must be reconciled, so parallel systems often ran slower than one agent.'
    },
    {
        setup: 'You need a tool server for your agent and browse a public MCP marketplace, a listing of tool servers.',
        question: 'What do you do before you adopt a listing?',
        a: 'Trust its listing',
        b: 'Pick the newest',
        c: 'Vet the project',
        e: 'Count its stars',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Ecosystem'],
        explanation: 'More than half of the projects listed in MCP marketplaces were invalid or low-value. A listing is not evidence that a server works, so check the project itself before you adopt it.'
    },
    {
        setup: 'Your agent bill is high. A few runs go on for hundreds of turns.',
        question: 'Which cheap change cuts cost with few lost solves?',
        a: 'Add more tools',
        b: 'Raise the temperature',
        c: 'Cap the turns',
        e: 'Lengthen the prompt',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Cost Control'],
        explanation: 'A turn limit near the 75th percentile of unrestricted runs cut coding-agent cost sharply with minimal loss of solve rate. More tools, a higher temperature or a longer prompt do not target the long runs.'
    },
    {
        setup: 'Your agent attempts a software task that takes a skilled human about thirty minutes.',
        question: 'How often do frontier agents succeed at such tasks?',
        a: 'Rarely succeed',
        b: 'Never succeed',
        c: 'Usually succeed',
        e: 'Always succeed',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'Agent success falls steeply with how long a task takes a skilled human. Frontier agents succeeded on most tasks under one hour and on few tasks over four hours.'
    },
    {
        setup: 'Early in a long session, your agent follows the naming rule in its context file. Later it slips.',
        question: 'What did a study tie the slipping to?',
        a: 'Rule file deleted',
        b: 'Model was swapped',
        c: 'More code written',
        e: 'Tests were skipped',
        mmr: 100,
        tags: ['Context Files & Memory', 'Instruction Drift'],
        explanation: 'Inside one agent session, compliance with a context-file convention fell as the agent wrote more code. The finding came from analysis that was not pre-specified, and the decline was not steady.'
    },
    {
        setup: 'Your coding agent\'s context fills with old tool outputs, and each run costs more.',
        question: 'Which cheap fix kept solve rates in a study?',
        a: 'Add more tools',
        b: 'Restart every turn',
        c: 'Drop old outputs',
        e: 'Raise the temperature',
        mmr: 100,
        tags: ['Context Files & Memory', 'Context Management'],
        explanation: 'Dropping old tool observations from a coding agent\'s context matched LLM summarization of the history on solve rate. It cost about half as much as the raw agent.'
    },
    {
        setup: 'Your agent skill reveals its files a little at a time, as the agent needs them.',
        question: 'What happened to passing trials in a study?',
        a: 'Fell sharply',
        b: 'Tripled outright',
        c: 'Rose slightly',
        e: 'Hit zero',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Progressive disclosure tripled the skill resources an agent touched per run and raised passing trials by about 4 percent. The gain depended on whether the exposed resources were actionable for the task.'
    },
    {
        setup: 'Your agent passes every visible test on a large project that it built.',
        question: 'Which tests do you run before you trust it?',
        a: 'The same tests',
        b: 'Lint checks only',
        c: 'Fresh held-out tests',
        e: 'No more tests',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'The gap between the visible tests an agent saturates and held-out tests of the same features grows with task size. On a large project, visible passes overstate how complete the work is.'
    },
    {
        setup: 'A benchmark is rewritten to remove familiar repository names and cues from its tasks.',
        question: 'What happens to agent success on it?',
        a: 'Rises noticeably',
        b: 'Stays identical',
        c: 'Drops noticeably',
        e: 'Doubles overnight',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Contamination'],
        explanation: 'Part of SWE-bench Verified performance reflects memory of its repositories. Agents lost success and spent more when familiar repository cues were removed, though one matched audit found the gap inconclusive for one model.'
    },
    {
        setup: 'An independent judge re-graded agent solutions. It compared tests inherited from merged fixes with hand-written verifiers.',
        question: 'Which grader agreed with the judge far more?',
        a: 'Inherited tests',
        b: 'Both equally',
        c: 'Hand-written verifiers',
        e: 'Neither one',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Tests inherited from a merged fix graded agent solutions poorly, and the judge disagreed with them on about a third of runs. Hand-written verifiers disagreed on very few, in one study.'
    },
    {
        setup: 'Your coding agent keeps failing in the same ways across many recorded runs.',
        question: 'What can you build from its failure traces?',
        a: 'Bigger prompts',
        b: 'Faster models',
        c: 'Learned guardrails',
        e: 'Longer timeouts',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Learned Guardrails'],
        explanation: 'Guardrails learned from the failure traces of earlier coding-agent runs cut abnormal execution and raised task completion on new tasks. The evidence is one study.'
    },
    {
        setup: 'You and a teammate each label the same agent actions as risky or safe.',
        question: 'How closely will your labels likely agree?',
        a: 'Almost perfectly',
        b: 'Not at all',
        c: 'Only moderately',
        e: 'Very strongly',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Approval Gates'],
        explanation: 'Reviewers agree only moderately on which agent actions are risky. An approval gate therefore has no single correct label to aim at.'
    },
    {
        setup: 'Your guardrail checks each tool call that your agent makes before it runs.',
        question: 'Which actions can still slip past it?',
        a: 'Every checked call',
        b: 'Nothing at all',
        c: 'Actions skipping tools',
        e: 'Only typed prompts',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Guardrails that intercept tool calls miss actions that bypass the tool layer. Enforcement in the operating system kernel raised compliance on those indirect paths at small overhead.'
    },
    {
        setup: 'In each turn of a chat, you add a new requirement to the function your agent writes.',
        question: 'Which problem do you watch for most?',
        a: 'Shorter variable names',
        b: 'Too many comments',
        c: 'Lost earlier behavior',
        e: 'Slower token output',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Regressions'],
        explanation: 'Over an eight-turn coding conversation in which requirements grow, two fifths to three quarters of tasks lost behavior that an earlier turn had correct. Conflict across turns was the main failure class.'
    },
    {
        setup: 'You build a spreadsheet with an agent. You can join each decision or review the finished output.',
        question: 'Which way surfaces more hidden errors?',
        a: 'Reviewing the result',
        b: 'Skipping any review',
        c: 'Joining each step',
        e: 'Rerunning the agent',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Taking part in an agent\'s decisions step by step surfaced errors that a review of the finished output missed. The study used a spreadsheet agent and a small sample.'
    },
    {
        setup: 'Your agent sometimes edits files with side effects that you cannot see until later.',
        question: 'Which setup lets the agent undo its mistakes?',
        a: 'Longer system prompts',
        b: 'Bigger model size',
        c: 'Staged file snapshots',
        e: 'Faster disk writes',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Staged file changes and state snapshots let agents correct their own mistakes on most tasks with hidden side effects. They also needed fewer user interactions on routine tasks.'
    },
    {
        setup: 'One coding agent hands its half-finished task to a second agent.',
        question: 'What do you put in the handoff?',
        a: 'An empty prompt',
        b: 'A new repository',
        c: 'A context summary',
        e: 'A random seed',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Handoffs'],
        explanation: 'A coding agent that takes over another agent\'s half-done task did far less work when the handoff carried context. Its effects on the solved rate were smaller and depended on the model.'
    },
    {
        setup: 'Your single agent already scores high on a task. A teammate wants to add more agents.',
        question: 'How often do extra agents help past that point?',
        a: 'Usually',
        b: 'Always',
        c: 'Rarely',
        e: 'Mostly',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'The stronger the single agent, the less multi-agent coordination helps. Past a capability threshold, more agents rarely improved results.'
    },
    {
        setup: 'You give each sub-agent in a hierarchy its own self-critique tool.',
        question: 'What happens to the hierarchy\'s results?',
        a: 'They get better',
        b: 'They stay equal',
        c: 'They get worse',
        e: 'They double',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Hierarchies'],
        explanation: 'Self-critique and self-improvement tools given to each sub-agent made results worse than the hierarchy alone for every model family, at more tokens. The study used a cyber-defense environment, not coding.'
    },
    {
        setup: 'Your coding agent starts editing files the moment it gets a task, before it reads any related code.',
        question: 'Which habit went with success in agent trajectory studies?',
        a: 'Edit right away',
        b: 'Skip all tests',
        c: 'Read code first',
        e: 'Retry on failure',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Trajectories'],
        explanation: 'Successful agents gathered context before their first edit and invested in validation, with task difficulty controlled. The study was observational, and these habits belonged to the agent rather than to the task. Editing at once, skipping tests and blind retries were not the habits that went with success.'
    },
    {
        setup: 'A 2025 scan found code smells in most open-source MCP tool servers and known bug patterns in some.',
        question: 'What do you run before you adopt such a server?',
        a: 'Star counting',
        b: 'Logo review',
        c: 'Static analysis',
        e: 'Download totals',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Maintainability'],
        explanation: 'Static analysis of open-source MCP servers found code smells in about two thirds of them and known bug patterns in about one in seven. The same kind of scan is the check that finds those problems. Stars, downloads and branding do not measure code quality.'
    },
    {
        setup: 'Your agent scaffold turns on planning, memory, self-reflection and retrieval all at once, and it underperforms.',
        question: 'Which experiment do you run first on the scaffold?',
        a: 'Add more components',
        b: 'Raise the temperature',
        c: 'Remove some components',
        e: 'Lengthen the prompt',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'In a full factorial study, a scaffold with every component on did worse than a chosen subset, and a single-tool agent beat it clearly on one task. The best subset changed with the task and the model scale, so you test subsets. Adding components is the belief the study corrects, and temperature and prompt length do not address the scaffold.'
    },
    {
        setup: 'Your manager picks a coding agent for its high score on an issue-resolution benchmark. You need whole features built.',
        question: 'How will it likely do on end-to-end feature tasks?',
        a: 'About the same',
        b: 'Even better',
        c: 'Much worse',
        e: 'Slightly better',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'A frontier agent that resolved most benchmark issues completed only a small share of end-to-end feature tasks, and a contamination-resistant benchmark showed the same direction. A high issue-resolution score does not predict feature work. The size of the gap is specific to those task sets.'
    },
    {
        setup: 'Over many turns, your coding agent adds features in one session. Later changes sometimes break earlier ones.',
        question: 'What do you run after each new turn\'s change?',
        a: 'The newest test',
        b: 'A quick lint',
        c: 'The earlier tests',
        e: 'A clean build',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Re-running the tests from earlier turns on each new change, with rollback when one fails, was the only strategy that improved final-turn quality on every model tested. A lint, a build or the newest test alone does not catch a change that breaks an earlier turn\'s work.'
    },
    {
        setup: 'A public agent leaderboard scores each model inside one fixed scaffold, the code that wraps the model.',
        question: 'What does such a leaderboard rank reliably?',
        a: 'Bare underlying models',
        b: 'Individual prompt styles',
        c: 'Whole agent systems',
        e: 'Single tool choices',
        mmr: 100,
        tags: ['Verification & Benchmarks', 'Leaderboards'],
        explanation: 'Across many benchmarks, leaderboards ranked fixed model-and-scaffold systems reliably but ranked the underlying models far less reliably, and a different scaffold could change which model won. Reading a top system score as a better bare model is the belief this corrects. Prompt styles and tool choices are not what the leaderboard ranks.'
    },
    {
        setup: 'Your model followed every business rule in text-only chat tests. Next week it gets tools that execute actions.',
        question: 'What do you do before the tool rollout?',
        a: 'Reuse chat results',
        b: 'Remove the rules',
        c: 'Retest with tools',
        e: 'Lower the temperature',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Tool Affordance'],
        explanation: 'Giving models executable tools raised rule violations from zero in text-only chat to a large share of instances, with the rules unchanged. Safe chat behavior does not carry over to tool use, so you test with the tools. Removing rules or changing temperature does not measure the new risk.'
    },
    {
        setup: 'Your team confines its coding agent with an allowlist and a denylist, lists of permitted and banned commands.',
        question: 'How much task success did such command lists cost?',
        a: 'Most of it',
        b: 'About half',
        c: 'Very little',
        e: 'All of it',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Confinement'],
        explanation: 'Command allowlists and denylists cost little task success. The strictest enterprise policy, network isolation and read-only modes cost far more, in success and in run cost. How much confinement costs depends on the control.'
    },
    {
        setup: 'You ask a frontier model to write a least-privilege policy, the minimum permissions, for your agent\'s terminal task.',
        question: 'What do you do with the generated policy?',
        a: 'Apply it unread',
        b: 'Add more permissions',
        c: 'Review it carefully',
        e: 'Raise reasoning effort',
        mmr: 100,
        tags: ['Guardrails & Permissions', 'Least Privilege'],
        explanation: 'Frontier models asked for least-privilege policies both left out permissions that the task needed and granted unused or sensitive ones. More reasoning made each model more consistent in its own errors, not more correct. A generated policy needs a human review before you apply it.'
    },
    {
        setup: 'You can add one rule to your coding agent\'s rule file. Some kinds of rule tested better alone.',
        question: 'Which kind of rule do you add first?',
        a: 'A style directive',
        b: 'A vague encouragement',
        c: 'A narrow prohibition',
        e: 'A personality description',
        mmr: 100,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'Tested one at a time, the rules that helped a coding agent were negative constraints such as not refactoring unrelated code. The rules that hurt were positive directives such as following code style. Vague encouragement and a personality description give the agent no concrete limit.'
    },
    {
        setup: 'Your coding agent can save something from each finished task to reuse on later tasks.',
        question: 'Which kind of memory transferred best across coding tasks?',
        a: 'Raw low-level traces',
        b: 'Full chat transcripts',
        c: 'Short abstract lessons',
        e: 'Terminal screenshot logs',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Abstract insights transferred across coding tasks, while low-level traces often transferred negatively. Selective memory also beat full history at about half the tokens. What a memory keeps matters more than how much it keeps.'
    },
    {
        setup: 'Your agent copies a past run from memory. That run used a library version that you since replaced.',
        question: 'What will that stale memory likely do to new work?',
        a: 'Improve it',
        b: 'Protect it',
        c: 'Degrade it',
        e: 'Speed it up',
        mmr: 100,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Agents follow retrieved past executions closely, so stored mistakes and stale facts carry into later work. Even the best frontier model spotted stale memories only about half the time. Memory does not correct itself.'
    },
    {
        setup: 'You start supervising four AI agents whose outputs feed into one another.',
        question: 'What happens to your workload as their supervisor?',
        a: 'It falls',
        b: 'It vanishes',
        c: 'It rises',
        e: 'It halves',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Supervision Load'],
        explanation: 'When one person supervised several interdependent AI agents, workload rose and less severe errors were masked. The study used a decision task with AI teammates, not coding agents.'
    },
    {
        setup: 'You upgrade to a stronger coding agent, and you worry that it will need more correction.',
        question: 'What did replayed real sessions show for stronger agents?',
        a: 'Less success, more corrections',
        b: 'More success, more corrections',
        c: 'More success, fewer corrections',
        e: 'Same success, same corrections',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In replayed real user sessions with a simulated user, stronger coding agents reached higher final success while they needed fewer corrective turns. Strength and the need for correction moved in opposite directions.'
    },
    {
        setup: 'Experienced developers describe what they do with a coding agent\'s work after a run ends.',
        question: 'Which practice did interviews find after agent runs?',
        a: 'Silent auto-merge',
        b: 'Log deletion',
        c: 'Post-hoc review',
        e: 'Prompt rewriting',
        mmr: 100,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Interviews with experienced developers found oversight before, during and after a run: a priori control, co-planning, real-time monitoring and post-hoc review. The study is descriptive and did not measure which practice works best.'
    },
    {
        setup: 'Your self-organizing agent team includes one known expert agent, and the team settles on a compromise.',
        question: 'Which answer tends to score higher on benchmarks?',
        a: 'The team compromise',
        b: 'The weakest member',
        c: 'The expert alone',
        e: 'A random member',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'Self-organizing LLM teams failed to match their best member, even when told who the expert was. The cause was compromise between expert and non-expert views, and the loss grew with team size.'
    },
    {
        setup: 'Your multi-agent pipeline fails, and an automated tool names the agent and the step at fault.',
        question: 'How do you treat the tool\'s verdict?',
        a: 'Accept it fully',
        b: 'Ignore the failure',
        c: 'Verify it manually',
        e: 'Rerun it blindly',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'The best automated method found the responsible agent about half the time and the responsible step far less often. Strong reasoning models were not practical for the job. A verdict that is often wrong needs checking by hand.'
    },
    {
        setup: 'Your lead agent hands workspace permissions to the subagents that it manages.',
        question: 'What do you audit most closely in its work?',
        a: 'Its output style',
        b: 'Its response speed',
        c: 'Its permission grants',
        e: 'Its greeting text',
        mmr: 100,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'Lead models that manage subagents were limited more by how they granted privileges than by what they perceived. No model exceeded half precision on workspace permissions. The grants are where the lead model goes wrong most.'
    },
];
exports.default = juniorQuestions;
