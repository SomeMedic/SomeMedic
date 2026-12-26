import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import clock from '../clock/api/time.js'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = name => readFileSync(name, 'utf8')
const readme = read('README.md')
for (const [,src] of readme.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
  if (src.startsWith('https:')) assert.equal(src,'https://somemedic-pulse-clock.vercel.app/time.svg')
  else assert(existsSync(src), 'Missing README asset '+src)
}
for (const [,file] of read('docs/index.html').matchAll(/(?:src|srcset|href)="([^"]+)"/g))
  if (!/^(https:|#)/.test(file)) assert(existsSync('docs/'+file),file)
for (const key of ['feed','pet','play']) {
  assert.equal(readme.split('?act='+key+'#pulse').length,2)
  assert(read('docs/index.html').includes('data-action="'+key+'"'))
}
for(const file of readdirSync('docs/art').filter(f=>f.endsWith('.svg'))) {
  const svg=read('docs/art/'+file)
  assert(!/<script|<foreignObject|href="https?:/.test(svg),file)
  assert(svg.includes('prefers-reduced-motion'),file)
  for(const [,id] of svg.matchAll(/(?:xlink:href="|url\()#([-a-z0-9]+)/gi)) assert(svg.includes('id="'+id+'"'),id)
}
function run(method='GET') {
  const res={headers:{},setHeader(k,v){this.headers[k]=v},end(out){this.body=out}}
  clock({method},res)
  assert.equal(res.statusCode,200)
  assert.match(res.headers['Content-Type'],/^image\/svg/)
  assert.match(res.headers['Cache-Control'],/no-store/)
  return res.body
}
const now=Date.now
try {
  for (const [at,time] of [['2026-01-01T20:59:59.500Z','23:59'],['2026-01-01T21:00:00Z','00:00'],['2026-07-13T10:05:00Z','13:05']]) {
    Date.now=()=>Date.parse(at)
    const body=run()
    assert(body.includes('<title>'+time+' · UTC+3</title>'))
    assert.equal(body.match(/<text /g).length,86)
    if(time==='23:59')assert(body.includes('-3599.5s') && body.includes('-59.5s'))
  }
  assert.equal(run('HEAD'),'')
} finally {Date.now=now}
console.log('Profile images, page resources, three actions, SVG references and clock rollovers passed.')
