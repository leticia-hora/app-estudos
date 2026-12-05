// Servidor de teste: arquivos do app + banco simulado compartilhado (imita a semântica do db do artifact)
// Uso: node server.mjs <app_dir> <porta>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [root, port] = [process.argv[2], Number(process.argv[3] || 8765)];
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
let docs = {}, ver = 0;
const segs = p => p.split('/').length;
const okPath = p => typeof p === 'string' && p.split('/').every(s => /^[A-Za-z0-9_.~:@+-]+$/.test(s) && s !== '.' && s !== '..') && segs(p) % 2 === 0;
const mescla = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) mescla(a[k], v); else a[k] = v; } return a; };
const corpo = req => new Promise(r => { let s = ''; req.on('data', c => s += c); req.on('end', () => r(s)); });

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/__db/all') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ ver, docs })); }
  if (u.pathname === '/__db/reset') { docs = {}; ver++; return res.end('{}'); }
  if (u.pathname === '/__db/load' && req.method === 'POST') { docs = JSON.parse(await corpo(req)); ver++; return res.end('{}'); }
  if (u.pathname === '/__db/op' && req.method === 'POST') {
    const o = JSON.parse(await corpo(req));
    res.setHeader('content-type', 'application/json');
    if (!okPath(o.path)) return res.end(JSON.stringify({ err: 'invalid_argument' }));
    if (o.op === 'set') docs[o.path] = o.data;
    else if (o.op === 'update') { if (!(o.path in docs)) return res.end(JSON.stringify({ err: 'invalid_argument' })); mescla(docs[o.path], o.data); }
    else if (o.op === 'delete') delete docs[o.path];
    ver++;
    return res.end(JSON.stringify({ ver, docs }));
  }
  let f = path.join(root, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
  if (!f.startsWith(root)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.statusCode = 404; return res.end('404'); }
    res.setHeader('content-type', tipos[path.extname(f)] || 'application/octet-stream');
    res.end(b);
  });
}).listen(port, () => console.log('ok ' + port));
