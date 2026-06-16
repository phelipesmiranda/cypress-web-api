export class ScenarioDataContext {
  static data = {};

  static set(key, value) {
    this.data[key] = value;
  }

  static get(key) {
    return this.data[key];
  }

  static remove(key) {
    delete this.data[key];
  }

  static clear() {
    this.data = {};
  }
}
