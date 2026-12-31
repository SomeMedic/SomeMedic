import { copyFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { writer } from './common.mjs'
import { renderRoom } from './room.mjs'
import { renderYukon } from './yukon.mjs'
import { renderDesk } from './frame.mjs'
import { renderPulse } from './cat.mjs'
import profileTime from '../clock/season.js'
import { overlays, atmosphere, clockTrim } from './editions.mjs'
import { artDir, lightDir } from './package-clock.mjs'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const trims = {}
for (const edition of [...profileTime.editions, {id:'night'}]) {
  const noel = edition.id === 'noel'
  const theme = noel || edition.id === 'night' ? null : edition
  const out = writer(edition.id === 'night' ? '../docs/art/night/' : artDir(edition.id)+'/')
  renderRoom(noel, out, theme, theme && overlays(theme))
  const valley = edition.id === 'night' ? profileTime.lookup('winter') : edition
  renderYukon(out, valley, 'night')
  if (edition.id !== 'night') {
    for (const light of profileTime.lights) {
      const writeLight = writer(lightDir(edition.id, light)+'/')
      renderRoom(noel, writeLight, theme, theme && overlays(theme, light), light)
      renderYukon(writeLight, valley, light)
    }
  }
  renderDesk(noel, out, theme)
  renderPulse(noel, out, theme)
  if (theme) {
    trims[theme.id] = clockTrim(theme)
    out('snow.svg', atmosphere(theme))
  }
}
writeFileSync('../.build/trim.json', JSON.stringify(trims))
for (const name of ['heart','dots']) copyFileSync('tiles/'+name+'.png', '../docs/art/'+name+'.png')
copyFileSync('../clock/season.js', '../docs/season.js')
await import('./layout.mjs')
