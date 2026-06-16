const { spawnSync } = require('child_process');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

function run(command, args) {
  return spawnSync(command, args, {
    cwd: projectRoot,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });
}

const cleanResult = run('node', ['scripts/clean-artifacts.js']);

if (cleanResult.status !== 0) {
  process.exit(cleanResult.status || 1);
}

const cypressArgs = ['cypress', 'run', '--browser', 'chrome'];
const cypressResult = run('npx', cypressArgs);

run('node', ['scripts/generate-html-report.js']);

process.exit(cypressResult.status || 0);
