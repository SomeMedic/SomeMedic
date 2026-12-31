import assert from 'node:assert/strict'
import { crc32 } from 'node:zlib'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import clock from '../clock/api/time.js'
import profileTime from '../clock/season.js'
import { artFile } from './package-clock.mjs'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = name => readFileSync(name, 'utf8')
const readme = read('README.md')
for (const [,src] of readme.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
  const asset = new URL(src)
  assert.equal(asset.origin,'https://somemedic-pulse-clock.vercel.app')
  if (asset.pathname === '/time.svg') {
    assert.match(asset.search, /^\?theme=auto(-still)?$/)
    continue
  }
  assert.match(asset.pathname, /^\/art\/[a-z0-9-]+\.svg$/)
  const key = asset.pathname.slice(5,-4)
  const variants = profileTime.editions.flatMap(t=>
    (profileTime.lit(key) ? profileTime.lights : [undefined]).map(phase=>artFile(t.id,key,phase)))
  const revision = variants.reduce((sum,file)=>crc32(readFileSync(file),sum),0)
  assert.equal(asset.searchParams.get('v'),revision.toString(16),key)
}
for (const [,file] of read('docs/index.html').matchAll(/(?:src|srcset|href)="([^"]+)"/g))
  if (!/^(https:|#)/.test(file)) assert(existsSync('docs/'+file.split('?')[0]),file)
for(const [,asset] of read('docs/lab.css').matchAll(/url\((art\/[^)]+)\)/g))
  assert(existsSync('docs/'+asset),asset)
for (const key of ['feed','pet','play']) {
  assert.equal(readme.split('?act='+key+'#pulse').length,2)
  assert(read('docs/index.html').includes('data-action="'+key+'"'))
}
for (const folder of ['docs/art','.build']) {
  for (const file of readdirSync(folder,{recursive:true}).filter(f=>f.endsWith('.svg'))) {
    const svg=read(folder+'/'+file)
    assert(!/<script|<foreignObject|href="https?:/.test(svg),file)
    if(file.endsWith('yukon.svg')) assert.doesNotMatch(svg, /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;)/,file)
    const still=/(^|\/)still\//.test(file)||file.endsWith('desk-still.svg')
    assert(svg.includes(still ? '@media all' : 'prefers-reduced-motion'),file)
    if(still) assert(!svg.includes('image/avif'),file)
    for(const [,id] of svg.matchAll(/(?:xlink:href="|url\()#([-a-z0-9]+)/gi)) assert(svg.includes('id="'+id+'"'),id)
  }
}
assert.equal((readme.match(/<img /g)||[]).length,12)
assert.equal((readme.match(/<source /g)||[]).length,26)
for (const page of [readme, read('docs/index.html')]) {
  const projects = [...page.matchAll(/href="https:\/\/github.com\/SomeMedic\/([^"]+)"/g)]
  assert.deepEqual(projects.map(m=>m[1]),['Yukon','JDE','nic-msi-expert-test'])
  assert.match(page.slice(projects[0].index, projects[1].index), /yukon\.svg[^>]*width="(?:100%|727)"/)
}
for(const file of ['desk','desk-small','desk-still','orbit']) {
  const svg=read('docs/art/'+file+'.svg')
  assert.match(svg,/class="convoy"/)
  if (file!=='orbit') assert(!read('docs/art/night/'+file+'.svg').includes('class="convoy"'))
  assert.equal(svg.includes('image/avif'),file==='desk'||file==='desk-small')
}
function run(method='GET',theme) {
  const res={headers:{},setHeader(k,v){this.headers[k]=v},end(out){this.body=out}}
  clock({method,query:{theme}},res)
  assert.equal(res.statusCode,200)
  assert.match(res.headers['Content-Type'],/^image\/svg/)
  assert.match(res.headers['Cache-Control'],/no-store/)
  return res.body
}
const now=Date.now
try {
  for (const [at,time] of [['2026-01-01T20:59:59.500Z','23:59'],['2026-01-01T21:00:00Z','00:00'],['2026-07-13T10:05:00Z','13:05']]) {
    Date.now=()=>Date.parse(at)
    const normal=run()
    assert(!normal.includes('id="village"'))
    const calm=run('GET','noel-still')
    assert(calm.includes('@media all')&&calm.includes('id="village"'))
    const body=run('GET','noel')
    assert(body.includes('id="village"') && body.includes('id="holly"'))
    assert(!/<script|<foreignObject/.test(body))
    assert.equal(body.match(/<title>.*?<\/title>/)[0],normal.match(/<title>.*?<\/title>/)[0])
    assert(body.includes('<title>'+time+' · UTC+3</title>'))
    assert.equal(body.match(/<text /g).length,86)
    if(time==='23:59')assert(body.includes('-3599.5s') && body.includes('-59.5s'))
  }
  assert.equal(run('HEAD'),'')
  assert.equal(run('HEAD','noel'),'')
} finally {Date.now=now}
await import('./check-seasons.mjs')
console.log('Profile images, page resources, three actions, SVG references and clock rollovers passed.')
