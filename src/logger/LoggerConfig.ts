import path from 'node:path';

export const LoggerConfig = {
  logDirectory: path.resolve(process.cwd(), 'logs'),
  executionFile: 'execution.log',
  errorFile: 'error.log',
  apiFile: 'api.log',
  timestampFormat: 'YYYY-MM-DD HH:mm:ss',
};
