import fs from 'node:fs';
export class FileUtils {
  static ensureDirectory(directory: string): void { fs.mkdirSync(directory, { recursive: true }); }
  static exists(filePath: string): boolean { return fs.existsSync(filePath); }
}
