import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'reports/execution-summary');
fs.mkdirSync(root, { recursive: true });
const summary = {
  generatedAt: new Date().toISOString(),
  status: process.env.PLAYWRIGHT_TEST_STATUS ?? 'unknown',
};
fs.writeFileSync(path.join(root, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(`Execution summary written to ${path.join(root, 'summary.json')}`);
