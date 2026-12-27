import fs from 'node:fs';
import path from 'node:path';

export class DataUtils {
  static readJson<T>(relativePath: string): T {
    const filePath = path.resolve(process.cwd(), relativePath);
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  }

  static uniqueEmail(prefix = 'qa'): string {
    return `${prefix}-${Date.now()}-${process.pid}@example.com`;
  }
}
