import { APIResponse } from '@playwright/test';

export class APIUtils {
  static async validateStatusCode(response: APIResponse, expected: number): Promise<void> {
    if (response.status() !== expected) {
      throw new Error(`Expected status ${expected}, received ${response.status()}`);
    }
  }
  static async validateResponseBody(response: APIResponse, predicate: (body: unknown) => boolean): Promise<void> {
    const body = await response.json();
    if (!predicate(body)) throw new Error('Response body validation failed');
  }
  static validateResponseTime(durationMs: number, maximumMs: number): void {
    if (durationMs > maximumMs) throw new Error(`Response took ${durationMs}ms; maximum is ${maximumMs}ms`);
  }
  static validateJSONSchema(body: unknown, requiredKeys: string[]): void {
    if (!body || typeof body !== 'object') throw new Error('Response body is not a JSON object');
    for (const key of requiredKeys) {
      if (!(key in body)) throw new Error(`Missing required JSON property: ${key}`);
    }
  }
  static validateHeaders(response: APIResponse, headerName: string, expected: string | RegExp): void {
    const value = response.headers()[headerName.toLowerCase()] ?? '';
    const valid = typeof expected === 'string' ? value === expected : expected.test(value);
    if (!valid) throw new Error(`Header ${headerName} did not match expected value`);
  }
  static validateResponseProperty(body: Record<string, unknown>, property: string, expected: unknown): void {
    if (body[property] !== expected) {
      throw new Error(`Property ${property} expected "${String(expected)}", received "${String(body[property])}"`);
    }
  }
}
