export class RetryUtils {
  static async execute<T>(operation: () => Promise<T>, retries = 1, delayMs = 250): Promise<T> {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try { return await operation(); } catch (error) {
        lastError = error;
        if (attempt < retries) await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
    throw lastError instanceof Error ? lastError : new Error('Retry operation failed');
  }
}
