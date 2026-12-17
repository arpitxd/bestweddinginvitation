import { spawn } from 'node:child_process';
import path from 'node:path';
import readline from 'node:readline';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const IS_WINDOWS = process.platform === 'win32';
const NPM_CMD = IS_WINDOWS ? 'npm.cmd' : 'npm';

const services = [
  { name: 'backend', color: '\x1b[36m', cwd: path.join(ROOT_DIR, 'backend') },
  { name: 'frontend', color: '\x1b[35m', cwd: path.join(ROOT_DIR, 'frontend') },
];

const RESET = '\x1b[0m';
const children = [];
let shuttingDown = false;

function pipePrefixed(stream, prefix) {
  if (!stream) return;
  const rl = readline.createInterface({ input: stream });
  rl.on('line', (line) => {
    process.stdout.write(`${prefix} ${line}\n`);
  });
}

function stopAll(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;

  for (const child of children) {
    if (!child.pid) continue;
    if (IS_WINDOWS) {
      spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      child.kill('SIGTERM');
    }
  }

  setTimeout(() => process.exit(exitCode), 250);
}

for (const svc of services) {
  const prefix = `${svc.color}[${svc.name}]${RESET}`;
  const child = spawn(NPM_CMD, ['run', 'dev'], {
    cwd: svc.cwd,
    shell: IS_WINDOWS,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: process.env,
  });

  children.push(child);
  pipePrefixed(child.stdout, prefix);
  pipePrefixed(child.stderr, prefix);

  child.on('exit', (code) => {
    if (!shuttingDown) {
      process.stderr.write(
        `${prefix} exited with code ${code ?? 0}; stopping all services.\n`
      );
      stopAll(code ?? 1);
    }
  });
}

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));
