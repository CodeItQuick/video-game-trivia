// Claude Code Stop hook (QUIZ-926): hold the turn while the domain type check
// is red. It runs the check only when a file under domain/ is newer than the
// last green check, and it prints nothing on success. Exit code 2 holds the
// turn and sends stderr to the agent.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const WATCHED = ['src', 'tests', 'tsconfig.json', 'tsconfig.test.json', 'package.json'];

function newestChange(path) {
  const stats = statSync(path, { throwIfNoEntry: false });
  if (!stats) return 0;
  if (!stats.isDirectory()) return stats.mtimeMs;
  const entries = readdirSync(path, { recursive: true, withFileTypes: true });
  // A folder counts too. A deleted file changes only the time of its folder.
  const times = entries.map(entry => statSync(join(entry.parentPath, entry.name)).mtimeMs);
  return Math.max(stats.mtimeMs, ...times);
}

function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    return {};
  }
}

const input = readInput();
// Claude Code sets this on the stop that follows a block. A second block
// here can loop, so the hook lets that stop through.
if (input.stop_hook_active) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || '.';
// tsc runs with domain as its cwd, so a relative path would resolve twice.
const domain = resolve(projectDir, 'domain');
const tsc = join(domain, 'node_modules', 'typescript', 'bin', 'tsc');
// No install, no check. A checkout without node_modules must not hold a turn.
if (!existsSync(tsc)) process.exit(0);

const stamp = join(domain, 'node_modules', '.cache', 'stop-typecheck.stamp');
const lastGreen = statSync(stamp, { throwIfNoEntry: false })?.mtimeMs ?? 0;
const changes = WATCHED.map(name => newestChange(join(domain, name)));
if (Math.max(...changes) <= lastGreen) process.exit(0);

// tsconfig.test.json has noEmit and includes src and tests. The node binary
// runs tsc directly, so the npm and npx .cmd shims on Windows are not used.
const startedAt = Date.now();
const check = spawnSync(process.execPath, [tsc, '-p', 'tsconfig.test.json', '--pretty', 'false'], {
  cwd: domain,
  encoding: 'utf8',
});
if (check.status === 0) {
  mkdirSync(join(domain, 'node_modules', '.cache'), { recursive: true });
  writeFileSync(stamp, '');
  // A file that changed while tsc ran must be newer than the stamp.
  utimesSync(stamp, startedAt / 1000, startedAt / 1000);
  process.exit(0);
}

const output = `${check.stdout ?? ''}${check.stderr ?? ''}`.trim() || String(check.error ?? 'tsc did not run');
process.stderr.write(`The domain type check is red. Fix these errors before the turn ends.\n${output}\n`);
process.exit(2);
