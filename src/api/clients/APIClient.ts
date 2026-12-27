import { APIRequestContext, APIResponse } from '@playwright/test';
import { FrameworkLogger } from '../../logger/Logger';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
interface RequestOptions {
  method: HttpMethod;
  path: string;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean>;
  data?: Record<string, unknown>;
  form?: Record<string, string>;
  timeout?: number;
}

export class APIClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly logger: FrameworkLogger,
    private readonly baseUrl: string
  ) {}

  async requestTyped<T>(options: RequestOptions): Promise<{ response: APIResponse; body: T; durationMs: number }> {
    const started = Date.now();
    const url = new URL(options.path, this.baseUrl);
    for (const [key, value] of Object.entries(options.query ?? {})) url.searchParams.set(key, String(value));
    const maskedPath = url.pathname + (options.query ? '?[query-parameters]' : '');
    this.logger.api(`API Request: ${options.method} ${maskedPath}`);

    const response = await this.request.fetch(url.toString(), {
      method: options.method,
      headers: options.headers,
      data: options.data,
      form: options.form,
      timeout: options.timeout ?? 30_000,
    });
    const durationMs = Date.now() - started;
    let body: T;
    const text = await response.text();
    try { body = text ? JSON.parse(text) as T : {} as T; } catch { body = { raw: text } as T; }
    this.logger.api(`API Response: ${options.method} ${maskedPath} status=${response.status()} duration=${durationMs}ms`);
    return { response, body, durationMs };
  }
}
