// Compile API (real g++) on 127.0.0.1 only. Also serves ./dist after `npm run build`.
import http from 'http'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFile } from 'child_process'
const PORT = process.env.PORT || (fs.existsSync('dist') && !process.env.DEV ? 3000 : 3001)
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }
http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/compile') {
    let b = ''; req.on('data', d => { b += d; if (b.length > 200000) req.destroy() })
    req.on('end', () => {
      const send = (ok, output) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ ok, output })) }
      let code; try { code = JSON.parse(b).code } catch { return send(false, 'Bad request') }
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpp-')), src = path.join(dir, 'main.cpp'), exe = path.join(dir, process.platform === 'win32' ? 'a.exe' : 'a.out')
      fs.writeFileSync(src, code)
      execFile('g++', ['-std=c++17', '-Wall', src, '-o', exe], { timeout: 15000 }, (err, so, se) => {
        if (err) return send(false, (se || String(err)) + (err.code === 'ENOENT' ? '\ng++ not found. See README.' : ''))
        execFile(exe, [], { timeout: 5000, maxBuffer: 100000 }, (e2, out, er2) => send(true, (out || '') + (er2 || '') + (e2 && e2.killed ? '\n[stopped: over 5 seconds]' : '')))
      })
    }); return
  }
  const f = path.join('dist', req.url === '/' ? 'index.html' : req.url.split('?')[0])
  if (req.method === 'GET' && f.startsWith('dist') && fs.existsSync(f) && fs.statSync(f).isFile()) {
    res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream'); return res.end(fs.readFileSync(f))
  }
  res.statusCode = 404; res.end()
}).listen(PORT, '127.0.0.1', () => console.log('Server on http://localhost:' + PORT))
