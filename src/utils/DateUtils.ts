export class DateUtils {
  static timestamp(): string { return new Date().toISOString().replace(/[:.]/g, '-'); }
}
