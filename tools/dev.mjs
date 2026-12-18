import { createServer } from 'node:http'
import { onChange } from './changes.mjs'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'

const clients = new Set()
const types = { '.pdf': 'application/pdf', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' }
let timer
onChange(() => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    for (const client of clients) client.write('data: reload\n\n')
  }, 150)
})

const port = Number(process.env.PORT || 5173)
createServer(async (req, res) => {
  if (!['localhost:' + port, '127.0.0.1:' + port].includes(req.headers.host)) {
    return res.writeHead(403).end()
  }
  const path = req.url.split('?')[0]
  res.setHeader('Cache-Control', 'no-store')
  if (path === '/events') {
    res.writeHead(200, {'Content-Type': 'text/event-stream'})
    res.write(': ready\n\n')
    clients.add(res)
    res.on('close', () => clients.delete(res))
    return
  }
  const file = path === '/' ? 'index.html' : path.slice(1)
  const type = types[extname(file)]
  if (!type || !/^(?:poses\/)?[\w-]+\.\w+$/.test(file)) return res.writeHead(404).end()
  try {
    let body = await readFile('docs/' + file)
    if (file === 'index.html') {
      body = body.toString().replace('</body>', '<script>new EventSource("/events").onmessage = () => location.reload()</script></body>')
    }
    res.writeHead(200, {'Content-Type': type + (type.startsWith('text/') ? '; charset=utf-8' : '')})
    res.end(body)
  } catch {
    res.writeHead(404).end()
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
