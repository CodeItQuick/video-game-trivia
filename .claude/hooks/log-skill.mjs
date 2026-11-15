// PreToolUse hook for the Skill tool: append one line per skill call to
// .claude/skill-usage.jsonl in the main checkout, so worktree sessions and
// subagents land in the same log. It never blocks the call.
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

try {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  const projectDir = (process.env.CLAUDE_PROJECT_DIR || input.cwd || '.').replace(/\\/g, '/');
  const mainCheckout = projectDir.split('/.claude/worktrees/')[0];
  const entry = {
    ts: new Date().toISOString(),
    skill: input.tool_input?.skill,
    session: input.session_id,
    agent: input.agent_type ?? null,
    worktree: projectDir === mainCheckout ? null : projectDir.split('/').pop(),
  };
  appendFileSync(join(mainCheckout, '.claude', 'skill-usage.jsonl'), JSON.stringify(entry) + '\n');
} catch {
  // A broken log must not stop a skill from loading.
}
