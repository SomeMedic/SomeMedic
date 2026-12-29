import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import profileTime from '../clock/season.js'

const root = fileURLToPath(new URL('../', import.meta.url))
export const artDir = id => join(root, id === 'noel' ? 'docs/art' : '.build/'+id)
export const lightDir = (id, light) => join(root, '.build/light', id, light)
export const artFile = (id, key, light) => join(
  light && profileTime.lit(key) ? lightDir(id, light) : artDir(id),
  key.replace(/^still-/,'still/')+'.svg')

// Desktop, phone and static versions share the same textures. Store just one
// copy per deployment, then reassemble the self-contained SVG for GitHub.
export function packageClock() {
  const dir = mkdtempSync(join(tmpdir(), 'somemedic-clock-'))
  mkdirSync(join(dir, 'api'))
  mkdirSync(join(dir, 'scenes'))
  for (const name of ['api/scene.js','api/time.js','season.js','vercel.json']) {
    copyFileSync(join(root, 'clock', name), join(dir, name))
  }
  copyFileSync(join(root,'.build/trim.json'), join(dir,'trim.json'))

  const media = new Map()
  function intern(data) {
    if (!media.has(data)) {
      media.set(data, media.size)
      writeFileSync(join(dir,'scenes',media.get(data)+'.b64'), data)
    }
    return '@@'+media.get(data)+'@@'
  }
  for (const {id} of profileTime.editions) {
    const folder = artDir(id)
    const files = {}
    for (const path of readdirSync(folder, {recursive:true, withFileTypes:true})) {
      if (!path.name.endsWith('.svg')) continue
      const full = join(path.parentPath, path.name)
      const rel = relative(folder, full)
      if (rel.includes('/') && !rel.startsWith('still/')) continue
      const key = rel.replace(/^still\//, 'still-').slice(0,-4)
      const load = file => readFileSync(file,'utf8').replace(/data:image\/(?:png|avif);base64,[a-zA-Z0-9+/=]{1800,}/g, intern)
      files[key] = profileTime.lit(key)
        ? Object.fromEntries(profileTime.lights.map(light => [light,load(artFile(id,key,light))]))
        : load(full)
    }
    if (!files.lab || !files['still-desk-small']) throw Error('Build the artwork first: '+id)
    writeFileSync(join(dir,'scenes',id+'.json.gz'), gzipSync(JSON.stringify(files)))
  }
  return dir
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(packageClock())
