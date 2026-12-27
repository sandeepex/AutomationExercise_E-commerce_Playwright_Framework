import dotenv from 'dotenv';

dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export interface EnvironmentConfigValues {
  baseUrl: string;
  apiBaseUrl: string;
  username: string;
  password: string;
  testEmail: string;
  loginEmail: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  workers: number;
  timeout: number;
  expectTimeout: number;
  navigationTimeout: number;
}

export class EnvironmentConfig {
  readonly values: EnvironmentConfigValues;

  constructor() {
    this.values = {
      baseUrl: required('BASE_URL', 'https://automationexercise.com'),
      apiBaseUrl: required('API_BASE_URL', 'https://automationexercise.com'),
      username: required('TEST_USERNAME', 'saroj'),
      password: required('TEST_PASSWORD', '12457'),
      testEmail: process.env.TEST_EMAIL ?? `automation-${Date.now()}@example.com`,
      loginEmail: process.env.TEST_LOGIN_EMAIL ?? '',
      browser: (process.env.BROWSER ?? 'chromium') as EnvironmentConfigValues['browser'],
      headless: (process.env.HEADLESS ?? 'true').toLowerCase() === 'true',
      workers: Number(process.env.WORKERS ?? 2),
      timeout: Number(process.env.TIMEOUT ?? 30000),
      expectTimeout: Number(process.env.EXPECT_TIMEOUT ?? 10000),
      navigationTimeout: Number(process.env.NAVIGATION_TIMEOUT ?? 30000),
    };
  }
}
