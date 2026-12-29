import { svg, fit, seq, motion } from './common.mjs'
import { random } from './pixel.mjs'
import { natureRoom, natureProject } from './nature.mjs'
import { arcadeRoom, arcadeProject } from './arcade.mjs'
import { festivalRoom, festivalProject } from './festival.mjs'
import { miniCostume } from './wardrobe.mjs'
import { skyBadge, skyFooter } from './sky.mjs'

// Keep the room, screens and contents of the desk in their original positions.
// The extra scenery is rendered directly into each image before publication.
export function overlays(theme, light) {
  const [room, project] = theme.season ? [natureRoom, natureProject]
    : ['halloween','space','code'].includes(theme.id) ? [arcadeRoom, arcadeProject]
    : [festivalRoom, festivalProject]
  const { accent, secondary } = theme
  const defs = '<linearGradient id="rim" x1="0" y1="0" x2=".35" y2="1">'+
    '<stop stop-color="'+secondary+'" stop-opacity=".19"/><stop offset=".56" stop-color="'+accent+
    '" stop-opacity=".02"/><stop offset="1" stop-color="'+secondary+'" stop-opacity=".11"/></linearGradient>'
  const tint = '<rect width="100%" height="100%" fill="url(#rim)"/>'
  return {
    defs,
    hero: tint + room(theme, light) + miniCostume(theme),
    ide: tint + project(theme, true),
    expert: tint + project(theme, false),
    corner: skyBadge(theme)
  }
}

export function clockTrim(theme) {
  const icon = skyBadge(theme)
  return '<g xmlns:xlink="http://www.w3.org/1999/xlink">'+skyFooter(theme)+
    '<g transform="translate(492 -4) scale(.88)">'+icon+'</g>'+
    '<g transform="translate(665 -4) scale(.88)">'+icon+'</g></g>'
}

const marks = {
  valentine:'M-4 -1v-2h3v1h2v-1h3v2h-1v2h-2v2h-2V1h-2v-2Z',
  spring:'M-3 -2h3v-1h2v4H1v1h-4Z',
  autumn:'M-4 1v-3l3 1 1-4 1 4 3-1-1 4-3 1Z',
  code:'M-2 -4h1v5h-1zM1 0h1v3H1Z',
  space:'M-1 -4h2v3h3v2H1v3h-2V1h-3v-2h3Z',
  cats:'M-2 0h4v2h-4zM-3 -2h1v1h-1zm2-1h1v1h-1zm2 0h1v1H1zm2 1h1v1H3z',
  birthday:'M-1 -3h2v6h-2Z',
  heart:'M-4 0h3v-3h2v3h3v1H1v2h-2V1h-3Z',
  halloween:'M-4 -2l4 2 4-2-2 4-2-1-2 1Z'
}

export function atmosphere(theme) {
  const rnd = random(464)
  const flake = marks[theme.id] || marks.space
  const css = '@keyframes driftSky{0%,100%{transform:translate(-4px,-18px);opacity:.24}50%{transform:translate(7px,22px);opacity:.82}}'
  const particles = seq(32,i => {
    const x = 10 + rnd()*280, y = 20 + rnd()*350, scale = .3 + .65*rnd()
    return '<g transform="translate('+x+' '+y+') rotate('+(i*37)+') scale('+scale+')">'+
      '<path d="'+flake+'" fill="'+(i%2?theme.accent:theme.secondary)+'" '+
      motion('driftSky '+(8+i%7)+'s ease-in-out -'+(i%8)+'s')+'/></g>'
  })
  return svg(theme.title, fit(300,400), particles, css)
}
