import { Config } from './config.js';

export class ConfigFactory {
  static create(env = import.meta?.env?.MODE || 'dev') {
    switch (env) {
      case 'prod':
        return Config.getInstance('prod', { enableHttpCache: true });
      case 'test':
        return Config.getInstance('test', {
          apiBaseUrl: '/assets/mock-api-test',
          logLevel: 'error',
        });
      default:
        return Config.getInstance('dev', { enableHttpCache: true });
    }
  }
}
