const Levels = { debug: 10, info: 20, warn: 30, error: 40 };

class ConsoleLogger {
  // alvo "real"
  debug(...args) {
    console.debug(...args);
  }
  info(...args) {
    console.info(...args);
  }
  warn(...args) {
    console.warn(...args);
  }
  error(...args) {
    console.error(...args);
  }
}

// Decorators funcionais
const withTimestamp = (logger) => ({
  debug: (...a) => logger.debug(new Date().toISOString(), ...a),
  info: (...a) => logger.info(new Date().toISOString(), ...a),
  warn: (...a) => logger.warn(new Date().toISOString(), ...a),
  error: (...a) => logger.error(new Date().toISOString(), ...a),
});

const withContext = (logger, ctx) => ({
  debug: (...a) => logger.debug(`[${ctx}]`, ...a),
  info: (...a) => logger.info(`[${ctx}]`, ...a),
  warn: (...a) => logger.warn(`[${ctx}]`, ...a),
  error: (...a) => logger.error(`[${ctx}]`, ...a),
});

const withLevelThreshold = (logger, threshold = 'debug') => {
  const min = Levels[threshold] ?? Levels.debug;
  const gate =
    (level, fn) =>
    (...a) => {
      if (Levels[level] >= min) fn(...a);
    };
  return {
    debug: gate('debug', logger.debug),
    info: gate('info', logger.info),
    warn: gate('warn', logger.warn),
    error: gate('error', logger.error),
  };
};

// Facade de criação
export function makeLogger({ level = 'debug', context = 'APP' } = {}) {
  let logger = new ConsoleLogger();
  logger = withTimestamp(logger);
  logger = withContext(logger, context);
  logger = withLevelThreshold(logger, level);
  return logger;
}
