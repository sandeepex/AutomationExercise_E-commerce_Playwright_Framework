import fs from 'node:fs';
import path from 'node:path';
import winston, { LeveledLogMethod } from 'winston';
import { LoggerConfig } from './LoggerConfig';

export class FrameworkLogger {
  readonly logger: winston.Logger;

  constructor() {
    fs.mkdirSync(LoggerConfig.logDirectory, { recursive: true });
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL ?? 'debug',
      format: winston.format.combine(
        winston.format.timestamp({ format: LoggerConfig.timestampFormat }),
        winston.format.printf(({ timestamp, level, message }) => `[${String(timestamp)}] ${String(level).toUpperCase()} - ${String(message)}`)
      ),
      transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: path.join(LoggerConfig.logDirectory, LoggerConfig.executionFile) }),
        new winston.transports.File({ filename: path.join(LoggerConfig.logDirectory, LoggerConfig.errorFile), level: 'error' }),
      ],
    });
  }

  info(message: string): void { this.logger.info(message); }
  debug(message: string): void { this.logger.debug(message); }
  warn(message: string): void { this.logger.warn(message); }
  error(message: string): void { this.logger.error(message); }
  http(message: string): void { this.logger.log('http', message); }
  api(message: string): void {
    this.logger.info(message);
    this.logger.add(new winston.transports.File({ filename: path.join(LoggerConfig.logDirectory, LoggerConfig.apiFile) }));
  }
  close(): void { this.logger.close(); }
}
