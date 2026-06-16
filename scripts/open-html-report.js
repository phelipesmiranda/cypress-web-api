const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const reportPath = path.join(projectRoot, 'cypress', 'reports', 'html', 'index.html');

if (!fs.existsSync(reportPath)) {
  console.log('Relatório HTML não encontrado. Execute npm run test:report antes de abrir o relatório.');
  process.exit(0);
}

const commandByPlatform = {
  win32: `start "" "${reportPath}"`,
  darwin: `open "${reportPath}"`,
  linux: `xdg-open "${reportPath}"`
};

const command = commandByPlatform[process.platform];

if (!command) {
  console.log(`Relatório gerado em: ${reportPath}`);
  process.exit(0);
}

exec(command, (error) => {
  if (error) {
    console.log(`Relatório gerado em: ${reportPath}`);
  }
});
