import { api } from '../api.js';

export function vercelHandler(path, env = process.env, fetcher = fetch) {
  return async (req, res) => {
    try {
      const method = req.method || 'GET';
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers || {})) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
      }
      let body;
      if (!['GET', 'HEAD'].includes(method)) {
        const parsed = req.body;
        if (parsed !== undefined) body = typeof parsed === 'string' || Buffer.isBuffer(parsed) ? parsed : JSON.stringify(parsed);
        else {
          const parts = []; let size = 0;
          for await (const part of req) {
            const buffer = Buffer.from(part); size += buffer.length;
            if (size > 600000) { res.statusCode = 413; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ error: '입력 용량을 초과했습니다.' })); return; }
            parts.push(buffer);
          }
          body = Buffer.concat(parts);
        }
      }
      const host = headers.get('host') || 'localhost';
      const response = await api(new Request(`https://${host}${path}`, { method, headers, ...(body !== undefined ? { body } : {}) }), env, fetcher);
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(method === 'HEAD' ? undefined : Buffer.from(await response.arrayBuffer()));
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: '입력 데이터를 읽을 수 없습니다.' }));
    }
  };
}
