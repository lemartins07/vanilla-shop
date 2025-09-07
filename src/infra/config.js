export class Config {
  static #instance;
  #values;

  constructor(env = 'dev', overrides = {}) {
    if (Config.#instance) return Config.#instance; // garante singleton
    const isProd = env === 'prod';
    this.#values = Object.freeze({
      appName: 'VanillaShop',
      env,
      apiBaseUrl: isProd ? 'https://api.example.com' : '/assets/mock-api',
      logLevel: isProd ? 'warn' : 'debug',
      enableHttpCache: true,
      ...overrides,
    });

    Config.#instance = this;
  }

  static getInstance(env = 'dev', overrides = {}) {
    return new Config(env, overrides);
  }

  get(key) {
    return this.#values[key];
  }

  snapshot() {
    return JSON.parse(JSON.stringify(this.#values));
  }
}
