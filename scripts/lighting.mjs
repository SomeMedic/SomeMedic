import { pic, seq, motion } from './common.mjs'
import { random } from './pixel.mjs'

// Sample the response of the materials in sRGB at 0, 16, 32, 64, 96, 128,
// 192 and 255. Keep the deepest shadows and the white lettering distinct.
const exposure = {
  dawn:   ['0f0b22','32263f','533d56','885967','b97e77','dea388','ffdbc0','fffaff'],
  day:    ['070f1e','22314a','3f5268','6a8098','95a7b7','b8c3d0','e5e5df','fffff9'],
  sunset: ['100b20','2d1828','572836','924233','c2693e','ea9152','ffca8c','fffae7'],
  dusk:   ['06081e','191936','322958','584477','89648a','b08ba9','dac4dc','fff9ff'],
  night:  ['020414','0b1024','17203c','313e62','505a7e','74799c','bcbed1','f4f9ff']
}

// Indirect light, direct light, intensity at the sill, angle of the rays,
// strength of the electric lamp and the reflection on the polished desk.
const lamps = {
  dawn:   ['ff9b82','ffe2ad',.56, 1.17,.19,.55],
  day:    ['95deff','fffcd7',.63, .38,0,.68],
  sunset: ['ff7934','ffb441',.65,-1.48,.44,.8],
  dusk:   ['ac7dff','ff83b2',.4,-.93,.93,.35],
  night:  ['417cff','97ceff',.21,-.51,1,.18]
}
function grade(light) {
  const curve = exposure[light]
  const knots = [0,1,2,4,6,8,12,16]
  const channels = ['R','G','B'].map((component,c) => {
    const samples = curve.map(color => parseInt(color.slice(c*2,c*2+2),16))
    const values = seq(17,i=>{
      const j = knots.findIndex(x=>x>=i)
      const y = knots[j] === i ? samples[j] : samples[j-1] + (samples[j]-samples[j-1])*(i-knots[j-1])/(knots[j]-knots[j-1])
      return (y/255).toFixed(3)
    }).replaceAll('\n',' ')
    return `<feFunc${component} type="table" tableValues="${values}"/>`
  }).join('')
  return `<filter id="expose" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
    <feComponentTransfer>${channels}</feComponentTransfer>
  </filter>`
}

function gradient(id, color, strength) {
  return `<radialGradient id="${id}">
    <stop stop-color="#${color}" stop-opacity="${strength}"/>
    <stop offset=".45" stop-color="#${color}" stop-opacity="${strength*.5}"/>
    <stop offset="1" stop-color="#${color}" stop-opacity="0"/>
  </radialGradient>`
}

function lampShade(key, light) {
  const on = lamps[light][4]
  if (on >= .9) return ''
  const [x,y,shape] = {
    lab: [512,97,'M479 88l20 2 2 2 22 3 1 2 23 4v4l-20 -2 -5 1 -20 -3 -3 -3 -19 -5Z'],
    ide: [83,72,'M58 77l11 -3 3 -3 16 -5 4 -1 16 -5v6l-14 5 -7 5 -10 2 -5 -1 -14 5Z'],
    expert: [265,28,'M227 18l21 2 7 -1 18 3 4 3 26 7v5l-26 -4 -4 2 -17 -2 -6 -4 -23 -5Z']
  }[key]
  return `<g opacity="${1-on}">
    <ellipse cx="${x}" cy="${y+9}" rx="81" ry="65" fill="url(#shade)"/>
    <path d="${shape}" fill="#394158" stroke="#2a2d45" stroke-width="1"/>
    <path d="M${x-7} ${y-1}h14v3h-14Z" fill="#aabac7"/>
  </g>`
}

// The bright stripes follow two panes of glass. The mullion, the monitor and
// the cat break up their projection. The bright edge falls on the other side
// of the desk in the evening.
function windowLight(light) {
  const [, sun, amount, slope, on, reflection] = lamps[light]
  const left = slope < 0
  const high = light === 'day'
  const start = left ? 430 : 321
  const hit = Math.round(380 + slope*(high?180:128))
  const volume = high ? .19 : light==='sunset' ? .24 : .15
  const beam = (x,y,w,endY,opacity) => {
    const dx = Math.round((endY-y)*slope)
    return `<path fill="url(#beam)" opacity="${opacity}" d="M${x} ${y}h${w}l${dx+18} ${endY-y}h-${w+36}Z"/>`
  }
  const cast = Math.round(slope*27)
  const seeds = random(109)
  const motes = seq(35, i=>{
    const y=85+Math.floor(170*seeds())
    const x=Math.round(373+(y-100)*slope + (seeds()-.5)*155)
    if(x<289 && y<215 || x>717 || x>412&&x<552&&y>126&&y<226) return ''
    const delay=(seeds()*11).toFixed(2)
    return `<rect class="motion" x="${x}" y="${y}" width="${i%4?1:2}" height="1.5" fill="#${sun}" ${motion('dust '+(8+i%6)+'s ease-in-out -'+delay+'s')}/>`
  })
  return `<ellipse cx="378" cy="99" rx="180" ry="181" fill="url(#bounce)" opacity=".82"/>
  <ellipse cx="${hit}" cy="261" rx="198" ry="28" fill="url(#reflection)" opacity=".64"/>
  <g clip-path="url(#surfaces)" mask="url(#wallFalloff)">
    <g opacity="${volume}" fill="#${sun}">
      ${beam(323,48,55,261,1)}${beam(391,39,44,261,.84)}
      ${beam(start,71,4,255,.8)}${beam(left?403:355,110,8,261,.9)}
    </g>
    <ellipse cx="${hit}" cy="222" rx="159" ry="136" fill="url(#bounce)" opacity=".32"/>
    <path d="M${hit-81} 257h68l${Math.round(slope*25)} 21h-78ZM${hit+8} 257h74l${Math.round(slope*25)} 21h-67Z" fill="#${sun}" opacity="${reflection*.37}"/>
    <path d="M${hit-83} 260h70v2h-70ZM${hit+8} 260h74v2h-74Z" fill="#${sun}" opacity="${reflection}"/>
  </g>
  <path fill="#110e27" opacity="${reflection*.66}" d="M316 257h57l${cast} 8h-49ZM391 257h20l${cast*.48} 6h-20Z"/>
  <path stroke="#${sun}" stroke-opacity="${amount}" stroke-width="1.5" fill="none" d="M318 197V73Q318 12 383 12Q439 12 439 70V130M318 94H438M386 14V201"/>
  <path stroke="#${sun}" stroke-width="1.6" opacity="${reflection}" fill="none" d="M417 212V138L422 132H534M428 247l6 -11h91M392 250V233H410M345 183v-7l7 6M335 225l4 -8 6 -3M299 252v-29l5 -5M${left?270:215} 224h22"/>
  <path d="M320 200h19m39 0h37M190 237h50m-44 -10h47M42 226h40" stroke="#${sun}" stroke-width="2" opacity="${reflection*.78}"/>
  <ellipse cx="507" cy="128" rx="79" ry="87" fill="url(#warmBulb)" opacity="${on}"/>
  <g opacity="${.45+amount*.65}">${motes}</g>`
}

function projectLight(key, light) {
  const [,sun,amount,slope,on,reflection] = lamps[light]
  const ide = key === 'ide'
  const x = slope > 0 ? 36 : 329
  const dx = Math.round(slope*152)
  const y = ide ? 172 : 182
  const bands = seq(2,i=>`<path d="M${x+(i-1)*87} 0h71l${dx+28} 200h-100Z" fill="url(#beam)"/>`)
  const rim = ide ? 'M118 117V34L133 17H243M105 166V142H265M286 152v-27h30M54 168H95' :
    'M80 169l40 -110 109 -11M137 56v-11h17M7 93h66M16 80V22H92M181 84l10 -9 22 -5 19 6'
  return `<ellipse cx="${x}" cy="65" rx="221" ry="192" fill="url(#bounce)" opacity=".68"/>
  <g opacity="${amount*.31}">${bands}</g>
  <ellipse cx="${x+dx*.65}" cy="${y}" rx="123" ry="29" fill="url(#reflection)" opacity=".64"/>
  <path fill="none" stroke="#${sun}" stroke-width="2" opacity="${reflection}" d="${rim}"/>
  <ellipse cx="${ide?81:265}" cy="${ide?84:49}" rx="82" ry="98" fill="url(#warmBulb)" opacity="${on}"/>`
}

export function lighting(light, key) {
  const hero = key === 'lab'
  const width = hero ? 727 : key === 'ide' ? 352 : 357
  const name = hero ? 'scene' : 'base'
  const source = pic(hero?'night':key,0,0,width,hero?300:199,'id="'+name+'"')
  if (!light) return {source, layer:'',lamp:content=>content}
  const [sky,sun,amount,,on,reflection] = lamps[light]
  const defs = grade(light) + gradient('bounce', sky, amount) +
    gradient('reflection', sun, reflection*.78) + gradient('warmBulb','ff922f',.19) +
    gradient('shade',light==='day'?'364866':'492b42',.86) +
    `<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#${sun}" stop-opacity=".15"/><stop offset=".42" stop-color="#${sun}"/>
      <stop offset="1" stop-color="#${sun}" stop-opacity=".22"/></linearGradient>
      <style>@keyframes dust{0%,100%{transform:translate(-4px,3px);opacity:0}35%{opacity:.87}78%{transform:translate(6px,-11px);opacity:.1}}</style>` +
    (hero ? `<linearGradient id="fadeWall" gradientUnits="userSpaceOnUse" x1="90" x2="355">
      <stop stop-color="white" stop-opacity="0"/><stop offset=".71" stop-color="white" stop-opacity=".12"/>
      <stop offset="1" stop-color="white"/>
    </linearGradient>
    <mask id="wallFalloff" maskUnits="userSpaceOnUse" x="0" y="0" width="727" height="300">
      <path fill="url(#fadeWall)" d="M0 0H727V300H0Z"/>
      <rect y="217" width="727" height="83" fill="white"/>
    </mask><clipPath id="surfaces"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 0H727V300H0Z M416 131H546V223H416Z M343 183L370 182L376 195V260H321V232H338Z M603 186H671V244H603Z"/></clipPath>` : '')
  const layer = lampShade(key,light) + (hero ? windowLight(light) : projectLight(key,light))
  return {
    source:defs + source.replace('id="'+name+'"','id="'+name+'" filter="url(#expose)"'),
    layer,
    lamp:content => on ? `<g opacity="${on}">${content}</g>` : ''
  }
}
