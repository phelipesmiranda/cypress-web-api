const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const artifactFolders = [
  'cypress/videos',
  'cypress/screenshots',
  'cypress/downloads',
  'cypress/reports/html',
  'cypress/reports/cucumber'
];

function recreateFolder(relativePath) {
  const folderPath = path.join(projectRoot, relativePath);

  fs.rmSync(folderPath, { recursive: true, force: true });
  fs.mkdirSync(folderPath, { recursive: true });
  fs.writeFileSync(path.join(folderPath, '.gitkeep'), '', 'utf8');
}

artifactFolders.forEach(recreateFolder);
console.log('Artefatos removidos e pastas recriadas com sucesso.');
