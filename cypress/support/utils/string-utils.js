export class StringUtils {
  static normalizeText(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  static buildUniqueSuffix() {
    const timestamp = Date.now();
    const randomNumber = Math.floor(Math.random() * 100000);
    return `${timestamp}${randomNumber}`;
  }
}
