import { copyFileSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))

// Only ship the public illustrations referenced in the README. Both sets
// stay with the clock so a page view needs no upstream fetch or GitHub token.
export function packageClock() {
  const dir = mkdtempSync(join(tmpdir(), 'somemedic-clock-'))
  mkdirSync(join(dir, 'api'))
  for (const name of ['api/scene.js', 'api/time.js', 'season.js', 'vercel.json']) {
    copyFileSync(join(root, 'clock', name), join(dir, name))
  }

  const readme = readFileSync(join(root, 'README.md'), 'utf8')
  const names = new Set(Array.from(readme.matchAll(/\/art\/([a-z0-9-]+\.svg)\?v=/g), match => match[1]))
  if (names.size !== 34) throw new Error('Unexpected README image count: '+names.size)
  for (const theme of ['night','noel']) {
    const from = join(root, 'docs/art', theme === 'night' ? 'night' : '')
    const to = join(dir, 'scenes', theme)
    mkdirSync(to, {recursive:true})
    for (const file of names) copyFileSync(join(from, file.replace(/^still-/, 'still/')), join(to, file))
  }
  return dir
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(packageClock())
