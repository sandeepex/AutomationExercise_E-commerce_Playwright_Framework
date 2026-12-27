export type ApiResponse<T> = {
  status: number;
  ok: boolean;
  body: T;
  headers: Record<string, string>;
  durationMs: number;
};
