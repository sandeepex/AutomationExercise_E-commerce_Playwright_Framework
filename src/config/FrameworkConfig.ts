export class FrameworkConfig {
  static readonly retryCount = Number(process.env.RETRY_COUNT ?? 1);
  static readonly reportDirectory = 'reports';
  static readonly screenshotDirectory = 'reports/screenshots';
  static readonly traceDirectory = 'reports/traces';
  static readonly videoDirectory = 'reports/videos';
  static readonly logDirectory = 'logs';
}
