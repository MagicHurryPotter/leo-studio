import { createServer } from 'node:http';
import { readFile, rename, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const host = '127.0.0.1';
const port = 8793;
const authority = host + ':' + port;
const origin = 'http://' + authority;
const token = randomUUID();
const contentPath = fileURLToPath(new URL('../content.json', import.meta.url));
const languages = ['zh-CN', 'en', 'ja'];
const fields = ['headline', 'intro', 'practice', 'motto'];

function validate(input) {
  if (!input || typeof input.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    throw new Error('请输入有效的联系邮箱。');
  }
  const result = { email: input.email.trim() };
  for (const language of languages) {
    result[language] = {};
    for (const field of fields) {
      const value = input[language]?.[field];
      if (typeof value !== 'string' || !value.trim() || value.length > 1200) {
        throw new Error('每个语种的所有字段都必须填写，每项最多 1200 字。');
      }
      result[language][field] = value.trim();
    }
  }
  return result;
}

function send(res, code, type, body) {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

createServer(async (req, res) => {
  if (req.headers.host !== authority) return send(res, 403, 'text/plain', 'Forbidden');
  try {
    if (req.method === 'GET' && req.url === '/') {
      const page = await readFile(new URL('./editor.html', import.meta.url), 'utf8');
      return send(res, 200, 'text/html; charset=utf-8', page.replace('__LOCAL_TOKEN__', token));
    }
    if (req.method === 'GET' && req.url === '/content') {
      return send(res, 200, 'application/json; charset=utf-8', (await readFile(contentPath, 'utf8')).replace(/^\uFEFF/, ''));
    }
    if (req.method === 'PUT' && req.url === '/content') {
      if (req.headers.origin !== origin || req.headers['x-editor-token'] !== token) {
        return send(res, 403, 'text/plain', 'Forbidden');
      }
      let size = 0;
      const chunks = [];
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 64000) return send(res, 413, 'text/plain', 'Content too large');
        chunks.push(chunk);
      }
      const updates = validate(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      const current = JSON.parse((await readFile(contentPath, 'utf8')).replace(/^\uFEFF/, ''));
      const content = { ...current, ...updates };
      for (const language of languages) content[language] = { ...current[language], ...updates[language] };
      const temporary = contentPath + '.' + randomUUID() + '.tmp';
      await writeFile(temporary, JSON.stringify(content, null, 2) + '\n', { flag: 'wx' });
      await rename(temporary, contentPath);
      return send(res, 200, 'application/json', '{"saved":true}');
    }
    return send(res, 404, 'text/plain', 'Not found');
  } catch (error) {
    return send(res, 400, 'text/plain; charset=utf-8', error.message);
  }
}).listen(port, host, () => console.log('LEO & WONDER content editor: ' + origin));
