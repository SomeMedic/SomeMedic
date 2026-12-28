const { readFileSync } = require('node:fs')
const { gunzipSync } = require('node:zlib')
const { join } = require('node:path')
const profileTime = require('../season.js')

// Only keep the latest set in memory. A preview never changes the default.
let current, files
const read = file => readFileSync(join(process.cwd(), 'scenes', file))
function illustration(id, name) {
  if (current !== id) {
    files = JSON.parse(gunzipSync(read(id+'.json.gz')))
    current = id
  }
  if (typeof name !== 'string' || !Object.hasOwn(files, name)) return null
  return files[name].replace(/@@(\d+)@@/g, (_, key) => read(key+'.b64').toString())
}

module.exports = function scene(req, res) {
  const { name, theme } = req.query || {}
  const now = Date.now()
  const calendar = profileTime(now)
  const edition = theme === undefined ? calendar.theme : profileTime.lookup(theme)
  let image = edition && illustration(edition.id, name)
  if (!image) {
    res.statusCode = 404
    res.setHeader('Cache-Control', 'no-store')
    return res.end()
  }
  if (edition.id === 'birthday') {
    const n = profileTime.anniversary(calendar.local)
    image = image.replaceAll('>v4.0.0<', '>v'+n+'.0.0<')
    if (name.endsWith('lab')) image = image.replaceAll('>4</text>', '>'+n+'</text>')
  }
  const ttl = Math.min(86400, Math.floor((calendar.next - now) / 1000) - 120)
  res.setHeader('Cache-Control', 'public, no-cache, max-age=0, must-revalidate')
  res.setHeader('Vercel-CDN-Cache-Control', ttl > 0 ? 'public, s-maxage=' + ttl : 'no-store')
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.statusCode = 200
  res.end(req.method === 'HEAD' ? '' : image)
}
