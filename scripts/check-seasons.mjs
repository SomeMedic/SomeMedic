import assert from 'node:assert/strict'
import { readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import profileTime from '../clock/season.js'
import { packageClock } from './package-clock.mjs'

const require = createRequire(import.meta.url)
const root = process.cwd()
const bundle = packageClock()
const realNow = Date.now
const sample = (handler, query, method = 'GET') => {
  const res = {
    headers: {},
    setHeader(k, v) { this.headers[k] = v },
    end(body) { this.body = body }
  }
  handler({ method, query }, res)
  return res
}

try {
  const clock = require(join(bundle, 'api/time.js'))
  const scene = require(join(bundle, 'api/scene.js'))
  const readme = readFileSync('README.md', 'utf8')
  const names = Array.from(readme.matchAll(/\/art\/([a-z0-9-]+)\.svg\?v=/g), m => m[1])
  assert.equal(new Set(names).size, 34)
  assert.equal(readFileSync('docs/season.js', 'utf8'), readFileSync('clock/season.js', 'utf8'))

  process.chdir(bundle)
  // 00:00 at UTC+3 falls on the previous calendar day in UTC.
  for (let year = 2026; year < 2037; year++) {
    const start = Date.UTC(year, 10, 30, 21)
    const end = Date.UTC(year + 1, 0, 30, 21)
    const nextStart = Date.UTC(year + 1, 10, 30, 21)
    for (const [ms, expected, next] of [
      [start - 1, false, start], [start, true, end],
      [Date.UTC(year, 11, 31, 21), true, end],
      [end - 1, true, end], [end, false, nextStart],
      [Date.UTC(year + 1, 1, 29), false, nextStart]
    ]) {
      Date.now = () => ms
      const { winter, next: change } = profileTime(ms)
      assert.equal(winter, expected, new Date(ms).toISOString())
      assert.equal(change, next)
      for (const theme of ['auto','auto-still']) {
        const { body } = sample(clock, { theme })
        assert.equal(body.includes('id="village"'), expected)
        assert.equal(body.includes('@media all'), expected && theme.endsWith('-still'))
      }
      const lab = sample(scene, { name:'lab' })
      assert.equal(lab.statusCode, 200)
      assert.match(lab.headers['Cache-Control'], /no-cache/)
      const cdn = lab.headers['Vercel-CDN-Cache-Control']
      if (next-ms < 120000) assert.equal(cdn, 'no-store')
      else assert(Number(cdn.match(/s-maxage=(\d+)/)[1]) * 1000 < next-ms)
    }
  }

  for (const [ms, dir] of [[Date.UTC(2026,10,30,21), ''], [Date.UTC(2027,0,30,21), 'night/']]) {
    Date.now = () => ms
    for (const name of names) {
      const response = sample(scene, { name })
      assert.equal(response.statusCode, 200)
      assert.match(response.headers['Content-Type'], /^image\/svg\+xml/)
      const path = name.replace(/^still-/, 'still/') + '.svg'
      assert(response.body.equals(readFileSync(join(root, 'docs/art', dir, path))), dir + path)
    }
  }
  for (const name of [undefined, '', 'unknown', '../time', ['desk']]) {
    assert.equal(sample(scene, { name }).statusCode, 404)
  }
  assert.equal(sample(scene, { name: 'desk' }, 'HEAD').body, '')
} finally {
  Date.now = realNow
  process.chdir(root)
  rmSync(bundle, {recursive:true, force:true})
}
console.log('Both themes, 68 packaged images and 11 annual cycles passed.')
