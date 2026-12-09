// Serves packs/ at / and kmc/ at /kmc/ on http://localhost:5174 with CORS, the way a real host (GitHub Pages, Netlify) would.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const here = (dir) => new URL(dir, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const roots = { packs: here('../packs/'), kmc: here('../kmc/') }
const types = { '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' }

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^[/\\]+/, '')
  const headers = { 'Access-Control-Allow-Origin': '*' }
  if (path.startsWith('..')) return res.writeHead(403, headers).end()
  try {
    const kmc = path === 'kmc' || path.startsWith('kmc/') || path.startsWith('kmc\\')
    const body = await readFile(join(kmc ? roots.kmc : roots.packs, kmc ? path.slice(4) : path))
    res.writeHead(200, { ...headers, 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(body)
  } catch {
    res.writeHead(404, headers).end('not found')
  }
}).listen(5174, () => console.log('packs on http://localhost:5174/catalog.json'))
