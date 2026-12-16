// Serves packs/ at /, kmc/ at /kmc/ and stat/ at /stat/ and tr/ at /tr/ on http://localhost:5174 with CORS, the way a real host (GitHub Pages, Netlify) would.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const here = (dir) => new URL(dir, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const roots = { packs: here('../packs/'), kmc: here('../kmc/'), stat: here('../stat/'), tr: here('../tr/') }
const types = { '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' }

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^[/\\]+/, '')
  const headers = { 'Access-Control-Allow-Origin': '*' }
  if (path.startsWith('..')) return res.writeHead(403, headers).end()
  try {
    const [first, ...rest] = path.split(/[/\\]/)
    const own = first === 'kmc' || first === 'stat' || first === 'tr' // folders with their own catalog
    const body = await readFile(join(own ? roots[first] : roots.packs, ...(own ? rest : [path])))
    res.writeHead(200, { ...headers, 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(body)
  } catch {
    res.writeHead(404, headers).end('not found')
  }
}).listen(5174, () => console.log('packs on http://localhost:5174/catalog.json'))
