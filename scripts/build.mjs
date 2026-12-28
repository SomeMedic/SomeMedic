import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { writer } from './common.mjs'
import { renderRoom } from './room.mjs'
import { renderDesk } from './frame.mjs'
import { renderPulse } from './cat.mjs'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
for (const winter of [true, false]) {
  const out = writer(winter ? '../docs/art/' : '../docs/art/night/')
  renderRoom(winter, out)
  renderDesk(winter, out)
  renderPulse(winter, out)
}
for (const name of ['heart','dots']) copyFileSync('tiles/'+name+'.png', '../docs/art/'+name+'.png')
copyFileSync('../clock/season.js', '../docs/season.js')
await import('./layout.mjs')
