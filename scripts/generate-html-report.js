const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const cucumberReportPath = path.join(projectRoot, 'cypress', 'reports', 'cucumber', 'cucumber-report.json');
const htmlReportFolder = path.join(projectRoot, 'cypress', 'reports', 'html');
const htmlReportPath = path.join(htmlReportFolder, 'index.html');

function ensureFolder(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function readCucumberReport() {
  if (!fs.existsSync(cucumberReportPath)) {
    return [];
  }

  try {
    const content = fs.readFileSync(cucumberReportPath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    return [];
  }
}

function getScenarioStatus(scenario) {
  const failedStep = (scenario.steps || []).find((step) => step.result?.status === 'failed');
  return failedStep ? 'failed' : 'passed';
}

function buildRows(features) {
  const rows = [];

  features.forEach((feature) => {
    (feature.elements || []).forEach((scenario) => {
      const status = getScenarioStatus(scenario);
      const duration = (scenario.steps || []).reduce((total, step) => {
        return total + Number(step.result?.duration || 0);
      }, 0);

      rows.push({
        feature: feature.name,
        scenario: scenario.name,
        tags: (scenario.tags || []).map((tag) => tag.name).join(' '),
        status,
        durationSeconds: (duration / 1000000000).toFixed(2)
      });
    });
  });

  return rows;
}

function buildHtml(rows) {
  const total = rows.length;
  const passed = rows.filter((row) => row.status === 'passed').length;
  const failed = rows.filter((row) => row.status === 'failed').length;
  const generatedAt = new Date().toLocaleString('pt-BR');

  const bodyRows = rows.map((row) => `
    <tr>
      <td>${escapeHtml(row.feature)}</td>
      <td>${escapeHtml(row.scenario)}</td>
      <td>${escapeHtml(row.tags)}</td>
      <td class="status ${row.status}">${escapeHtml(row.status)}</td>
      <td>${escapeHtml(row.durationSeconds)}s</td>
    </tr>
  `).join('');

  const emptyMessage = `
    <tr>
      <td colspan="5">Nenhum cenário foi encontrado no JSON do Cucumber. A execução pode ter falhado antes da geração do arquivo.</td>
    </tr>
  `;

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>ServeRest Cypress Tests</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; margin: 32px; color: #1f2937; }
    h1 { margin-bottom: 8px; }
    .subtitle { color: #4b5563; margin-top: 0; }
    .cards { display: flex; gap: 16px; margin: 24px 0; }
    .card { border: 1px solid #d1d5db; border-radius: 6px; padding: 16px; min-width: 120px; }
    .card strong { display: block; font-size: 28px; margin-top: 8px; }
    table { width: 100%; border-collapse: collapse; margin-top: 24px; }
    th, td { border: 1px solid #d1d5db; padding: 10px; text-align: left; }
    th { background: #f3f4f6; }
    .status { font-weight: bold; text-transform: uppercase; }
    .passed { color: #166534; }
    .failed { color: #991b1b; }
    .paths { margin-top: 32px; background: #f9fafb; border: 1px solid #d1d5db; padding: 16px; border-radius: 6px; }
    code { background: #f3f4f6; padding: 2px 4px; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>ServeRest Cypress Tests</h1>
  <p class="subtitle">Relatório HTML gerado a partir do JSON do Cucumber. Data de geração: ${escapeHtml(generatedAt)}</p>

  <div class="cards">
    <div class="card">Total<strong>${total}</strong></div>
    <div class="card">Passou<strong>${passed}</strong></div>
    <div class="card">Falhou<strong>${failed}</strong></div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Funcionalidade</th>
        <th>Cenário</th>
        <th>Tags</th>
        <th>Status</th>
        <th>Duração</th>
      </tr>
    </thead>
    <tbody>
      ${rows.length ? bodyRows : emptyMessage}
    </tbody>
  </table>

  <div class="paths">
    <p><strong>Vídeos:</strong> <code>cypress/videos</code></p>
    <p><strong>Screenshots:</strong> <code>cypress/screenshots</code></p>
    <p><strong>JSON Cucumber:</strong> <code>cypress/reports/cucumber/cucumber-report.json</code></p>
  </div>
</body>
</html>`;
}

ensureFolder(htmlReportFolder);
const features = readCucumberReport();
const rows = buildRows(features);
const html = buildHtml(rows);
fs.writeFileSync(htmlReportPath, html, 'utf8');
console.log(`Relatório HTML gerado em: ${htmlReportPath}`);
