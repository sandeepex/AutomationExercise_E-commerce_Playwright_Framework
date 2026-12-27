import fs from 'node:fs';
import path from 'node:path';

const targets = ['reports/html-report', 'reports/allure-results', 'reports/allure-report', 'reports/test-results', 'reports/screenshots', 'reports/videos', 'reports/traces'];
for (const target of targets) {
  fs.rmSync(path.resolve(process.cwd(), target), { recursive: true, force: true });
}
console.log('Cleaned generated reports and artifacts.');
