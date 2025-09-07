export class FetchHttpClient {
  constructor(baseUrl = '') {
    this.baseUrl = baseUrl;
  }
  async get(path) {
    return this.#request('GET', path);
  }
  async post(path, body) {
    return this.#request('POST', path, body);
  }
  async #request(method, path, body) {
    const url = this.baseUrl + path;
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${method} ${url}`);
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : res.text();
  }
}

// Decorator: logging
export const withLogging = (client, logger) => ({
  async get(path) {
    logger.debug('HTTP GET', path);
    const r = await client.get(path);
    logger.info('HTTP OK', path);
    return r;
  },
  async post(path, body) {
    logger.debug('HTTP POST', path, body);
    const r = await client.post(path, body);
    logger.info('HTTP OK', path);
    return r;
  },
});

// Decorator: retry/backoff simples
export const withRetry = (client, { retries = 1, baseDelayMs = 200 } = {}) => ({
  async get(path) {
    return attempt(() => client.get(path), retries, baseDelayMs);
  },
  async post(path, body) {
    return attempt(() => client.post(path, body), retries, baseDelayMs);
  },
});
async function attempt(fn, retries, baseDelay) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, baseDelay * (i + 1)));
    }
  }
  throw lastErr;
}

// Proxy: cache de GET com TTL
export const withCache = (client, { enabled = true, ttlMs = 60_000 } = {}) => {
  const cache = new Map(); // key -> { t, v }
  return {
    async get(path) {
      if (!enabled) return client.get(path);
      const k = path;
      const now = Date.now();
      const hit = cache.get(k);
      if (hit && now - hit.t < ttlMs) return hit.v; // objeto já é uma Promise resolvida
      const p = client.get(path);
      cache.set(k, { t: now, v: p });
      try {
        const v = await p;
        cache.set(k, { t: now, v: Promise.resolve(v) });
        return v;
      } catch (e) {
        cache.delete(k);
        throw e;
      }
    },
    async post(path, body) {
      return client.post(path, body);
    },
  };
};

// Facade de criação do cliente final
export function createHttpClient({
  baseUrl = '',
  logger,
  cacheTtlMs = 60_000,
  enableCache = true,
  retries = 1,
} = {}) {
  let c = new FetchHttpClient(baseUrl);
  c = withRetry(c, { retries });
  if (logger) c = withLogging(c, logger);
  c = withCache(c, { enabled: enableCache, ttlMs: cacheTtlMs });
  return c;
}
