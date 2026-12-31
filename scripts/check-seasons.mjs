import assert from 'node:assert/strict'
import { readFileSync, readdirSync, rmSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import profileTime from '../clock/season.js'
import { artDir, artFile, packageClock } from './package-clock.mjs'

const require = createRequire(import.meta.url)
const root = process.cwd()
const realNow = Date.now
function sample(handler, query, method = 'GET') {
  const res = {
    headers: {}, setHeader(k, v) { this.headers[k] = v },
    end(body) { this.body = body }
  }
  handler({method, query}, res)
  return res
}

// Independent expected switch dates, including the return to winter on Jan 31.
const events = [
  [101,'noel'], [131,'winter'], [212,'valentine'], [216,'winter'], [301,'spring'],
  [408,'space'], [416,'spring'], [601,'summer'], [711,'birthday'], [714,'summer'],
  [805,'cats'], [811,'summer'], [901,'autumn'], [910,'code'], [916,'autumn'],
  [927,'heart'], [1001,'autumn'], [1015,'halloween'], [1101,'autumn'], [1201,'noel']
]
const utc = (y, md) => Date.UTC(y,Math.floor(md/100)-1,md%100) - 10800000
const cycle = ['night','dawn','day','sunset','dusk','night']
function checkDay(start) {
  let instant = start
  for (const light of cycle) {
    const point = profileTime(instant)
    assert.equal(point.light,light)
    assert(point.nextLight>instant)
    assert.equal((point.nextLight-start)%900000,0)
    const before = profileTime(point.nextLight-1)
    assert.equal(before.light,light)
    assert.equal(before.nextLight,point.nextLight)
    instant = point.nextLight
  }
  assert(instant > start + 86400000 && instant < start + 86400000*1.5)
  assert.equal(profileTime(instant).light,'dawn')
}
assert.equal(profileTime(utc(2027,621)).nextLight,utc(2027,621)+210*60000)
assert.equal(profileTime(utc(2027,1221)).nextLight,utc(2027,1221)+450*60000)
let days = 0
for (let y = 2026; y <= 2036; y++) {
  for (let i = 0; i < events.length; i++) {
    const [md,id] = events[i]
    const until = events[i+1] ? utc(y,events[i+1][0]) : utc(y+1,101)
    const next = events[i+1] ? until : utc(y+1,131)
    for (let start = utc(y,md); start < until; start += 86400000) {
      days++
      checkDay(start)
      for (const ms of [start,start+86399999]) {
        const value = profileTime(ms)
        assert.equal(value.theme.id, id, value.local.toISOString())
        assert.equal(value.next, next, value.local.toISOString())
      }
    }
  }
}

const readme = readFileSync('README.md', 'utf8')
const names = Array.from(readme.matchAll(/\/art\/([a-z0-9-]+)\.svg\?v=/g), m => m[1])
assert.equal(new Set(names).size,36)
assert.equal(readFileSync('docs/season.js','utf8'),readFileSync('clock/season.js','utf8'))
assert.equal(JSON.parse(readFileSync('docs/themes/profile.js','utf8').split(' = ').slice(1).join(' = ')),
  readme.slice(0,readme.lastIndexOf('\n\n')))
assert(readme.includes('https://somemedic.github.io/SomeMedic/themes/'))
assert.equal(profileTime.editions.length,12)
const bundle = packageClock()
let files = 0
try {
  const clock = require(join(bundle,'api/time.js'))
  const scene = require(join(bundle,'api/scene.js'))
  process.chdir(bundle)
  for (const {id} of profileTime.editions) {
    assert(existsSync(join(root,'docs/themes/thumbs',id+'.jpg')),id)
    const [date] = events.find(event=>event[1]===id)
    const now = utc(2027,date)
    Date.now = () => now
    for (const suffix of ['','-still']) {
      const auto = sample(clock,{theme:'auto'+suffix})
      assert.equal(auto.statusCode,200)
      assert(auto.body.includes('<title>00:00 · UTC+3</title>'))
      assert(auto.body === sample(clock,{theme:id+suffix}).body,id+' clock')
      assert.equal(auto.body.includes('id="village"'),id==='noel')
      assert(!/<script|<foreignObject/.test(auto.body))
    }
    const keys = readdirSync(artDir(id), {recursive:true})
      .filter(path=>/^(still\/)?[a-z0-9-]+\.svg$/.test(path))
      .map(path=>path.slice(0,-4).replace('still/','still-'))
    for (const key of names) assert(keys.includes(key),id+'/'+key)
    for (const name of keys) {
      const expected = readFileSync(artFile(id,name,'night'),'utf8')
      const file = sample(scene,{name})
      assert.equal(file.statusCode,200)
      assert(file.body === expected,id+'/'+name+' automatic')
      assert(sample(scene,{name,theme:id}).body === expected,id+'/'+name+' preview')
      assert.match(file.headers['Cache-Control'],/no-cache/)
      assert.match(file.headers['Vercel-CDN-Cache-Control'],/^public, s-maxage=[0-9]+$/)
      files++
    }
    const timed = keys.filter(profileTime.lit)
    assert.equal(timed.length,12)
    for (const key of ['yukon','still-yukon']) assert(timed.includes(key))
    for (const key of ['desk','desk-small','tab-1','still-tab-1']) {
      assert.match(sample(scene,{name:key}).body,/Yukon/)
    }
    let change = profileTime(now).nextLight
    const outputs = new Map(timed.map(key=>[key,new Set()]))
    for (const light of profileTime.lights) {
      if (id!=='birthday') {
        const file = id + (light==='night' ? '' : '-'+light) + '.jpg'
        assert(existsSync(join(root,'docs/themes/thumbs',file)),file)
      }
      Date.now = () => change-1
      const previous = sample(scene,{name:'lab'})
      assert.equal(previous.headers['Vercel-CDN-Cache-Control'],'no-store')
      Date.now = () => change
      assert.equal(profileTime(change).light,light)
      assert(previous.body !== sample(scene,{name:'lab'}).body)
      for (const name of timed) {
        const expected = readFileSync(artFile(id,name,light),'utf8')
        const automatic = sample(scene,{name})
        assert(automatic.body === expected,[id,name,light].join('/'))
        const age = Number(automatic.headers['Vercel-CDN-Cache-Control'].split('=')[1])
        assert(age>0 && change+age*1000<profileTime(change).nextLight)
        outputs.get(name).add(expected)
        Date.now = () => utc(2027,319)
        assert(sample(scene,{name,theme:id,light}).body===expected,'forced '+[id,name,light])
        Date.now = () => change
        if (light!=='night') files++
      }
      change = profileTime(change).nextLight
    }
    for(const [name,variants] of outputs) assert.equal(variants.size,5,id+'/'+name)
    assert(sample(scene,{name:'cat',light:'day'}).body === sample(scene,{name:'cat',light:'night'}).body)
    const cutoff = profileTime(now).next
    Date.now = () => cutoff-1
    assert.equal(sample(scene,{name:'lab'}).headers['Vercel-CDN-Cache-Control'],'no-store')
    Date.now = () => cutoff
    assert(sample(scene,{name:'lab'}).body !== sample(scene,{name:'lab',theme:id}).body)
    assert(sample(clock,{theme:'auto'}).body !== sample(clock,{theme:id}).body)
  }
  for (const year of [2026,2027,2028,2033]) {
    Date.now = () => utc(year,712)
    for(const name of ['lab','still-lab']) assert(sample(scene,{name}).body.includes('>'+(year-2023)+'</text>'))
    for(const name of ['desk','tab-1','still-desk-small']) assert(sample(scene,{name}).body.includes('>v'+(year-2023)+'.0.0<'))
  }
  for (const bad of ['../outside','constructor','__proto__',null,['lab']]) {
    assert.equal(sample(scene,{name:bad}).statusCode,404)
    assert.equal(sample(scene,{theme:bad,name:'lab'}).statusCode,404)
    if (bad!==null) assert.equal(sample(scene,{light:bad,name:'lab'}).statusCode,404)
  }
  assert.equal(sample(scene,{name:'lab'},'HEAD').body,'')
  assert.equal(sample(clock,{theme:'auto'},'HEAD').body,'')
} finally {
  Date.now = realNow
  process.chdir(root)
  rmSync(bundle,{recursive:true,force:true})
}
console.log(days+' calendar days, 12 themes and '+files+' bundled illustrations passed.')
