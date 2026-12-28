const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const profileTime = require('../season.js')

module.exports = function scene(req, res) {
  const name = req.query?.name
  const now = Date.now()
  const { winter, next } = profileTime(now)
  let image
  if (typeof name === 'string' && /^[a-z][a-z0-9-]{0,40}$/.test(name)) {
    try {
      image = readFileSync(join(process.cwd(), 'scenes', winter ? 'noel' : 'night', name + '.svg'))
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  if (!image) {
    res.statusCode = 404
    res.setHeader('Cache-Control', 'no-store')
    return res.end()
  }

  // Revalidate at the image proxy. Expire the edge copy before the next switch.
  const ttl = Math.min(86400, Math.floor((next - now) / 1000) - 120)
  res.setHeader('Cache-Control', 'public, no-cache, max-age=0, must-revalidate')
  res.setHeader('Vercel-CDN-Cache-Control', ttl > 0 ? 'public, s-maxage=' + ttl : 'no-store')
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.statusCode = 200
  res.end(req.method === 'HEAD' ? '' : image)
}
