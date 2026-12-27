import fs from 'node:fs';
import path from 'node:path';
import { Page } from '@playwright/test';

export class ScreenshotUtils {
  static async capture(page: Page, outcome: 'passed' | 'failed', testName: string): Promise<string> {
    const directory = path.resolve(process.cwd(), 'reports', 'screenshots', outcome);
    fs.mkdirSync(directory, { recursive: true });
    const safeName = testName.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    const file = path.join(directory, `${safeName}-${process.pid}-${Date.now()}.png`);
    await page.screenshot({ path: file, fullPage: true });
    return file;
  }
}
