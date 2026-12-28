// The GitHub profile renders an image, so use a server time origin and CSS
// steps for subsequent minutes. No scripts, location data or API requests.
const profileTime = require('../season.js')
const two = n => String(n).padStart(2, '0')

function reel(name, x, count, current) {
  return `<g transform="translate(${x} 0)"><g class="${name}">
    ${Array.from({ length: count }, (_, i) =>
      `<text x="0" y="${15 + i * 26}">${two((current+i) % count)}</text>`).join('')}
  </g></g>`
}

// The strip lines up with the two panels above it. Build it once per cold start.
function winterVillage() {
  const place = (id, x, y, fill) =>
    `<use xlink:href="#${id}" x="${x}" y="${y}"${fill ? ` fill="${fill}"` : ''}/>`
  const roofs = ['#9a4047', '#43597a', '#673e54', '#226460']
  const cottages = [
    [21, 11], [43, 8], [79, 12], [108, 6], [127, 10], [163, 9], [181, 13],
    [241, 9], [263, 12], [298, 8], [317, 12], [352, 7], [378, 10], [418, 8], [436, 12]
  ]
  const pines = [2, 13, 34, 55, 66, 72, 94, 119, 142, 150, 172, 195, 204,
    234, 253, 277, 285, 309, 334, 342, 365, 390, 401, 410, 430, 451, 458]
  const stars = Array.from({length: 54}, (_, i) => `M${(i * 137) % 463} ${(i * 7) % 11 + 2}h1v1h-1Z`).join('')
  return `<g xmlns:xlink="http://www.w3.org/1999/xlink" shape-rendering="crispEdges">
  <style>
    @keyframes glint {0%,100%{opacity:.38}42%,60%{opacity:1}}
    .glint {animation:glint 3.6s ease-in-out infinite}
    .glint.alt {animation-delay:-1.8s}
    @media(prefers-reduced-motion:reduce){.glint{animation:none!important}}
  </style>
  <defs>
    <clipPath id="village"><rect x="1.1" y="-10" width="461.8" height="35.9" rx="10.9"/></clipPath>
    <linearGradient id="sky" x2="0" y2="100%">
      <stop stop-color="#1c345a" stop-opacity="0"/><stop offset=".68" stop-color="#2e4869"/><stop offset="1" stop-color="#6b7084"/>
    </linearGradient>
    <g id="house">
      <path d="M1 6h16v11H1Z"/><path fill="#141f34" d="M9 6h8v11H9ZM13 1h2v4h-2Z"/>
      <path fill="#b9d9ed" d="M0 6h1V5h1V4h1V3h1V2h1V1h8v1h1v1h1v1h1v1h1v1h1v1H9V6H8V5H7V4H6V3H4v1H3v1H2v1H1v1H0Z"/>
      <path fill="#fffcdf" d="M4 1h9v1h-9ZM3 2h2v1H3ZM2 3h2v1H2ZM1 4h2v1H1ZM0 5h2v1H0Z"/>
      <path fill="#f7974c" d="M2 9h2v3H2ZM6 9h2v3H6ZM11 9h1v3h-1ZM14 9h1v3h-1Z"/>
      <path fill="#ffeb9e" d="M4 5h2v2H4ZM2 9h2v2H2ZM6 9h2v2H6ZM11 9h1v2h-1Z"/>
    </g>
    <g id="pine">
      <path fill="#0b2933" d="M0 0h1v2h1v2h1v2H2v1h1v2h1v1H3v1h1v2h1v2H1v3H0v-3h-4v-2h1v-2h1v-1h-1V8h1V7h1V6h-1V4h1V2h1Z"/>
      <path fill="#317269" d="M0 2h1v2H0v2h-2V4h1V3h1ZM0 6h1v2H0v2h-3V9h1V8h1V7h1ZM0 10h1v2H0v2h-3v-2h2v-1h1Z"/>
      <path fill="#aed3e2" d="M0 0h1v3h1v1H0v1h-2V4h1V2h1ZM0 6h1v1h1v1H0v1h-2v1h-1V8h2V7h1ZM-2 11h2v1h-1v1h-2v1h-1v-2h2Z"/>
    </g>
    <path id="spark" fill="#ffdf8f" d="M0 -3h1v2h1v1h2v1H2v1H1v2H0V2h-1V1h-2V0h2v-1h1Z"/>
    <g id="holly">
      <path fill="#185143" d="M509 14l-6 -3 -1 -4 -4 -4 6 1 3 -1 2 3 4 1 1 6 3 -4 4 -1 3 -4 4 1 5 -1 -3 5v3l-4 1 -2 3 -8 -1 -6 6 -4 -1 -5 1 2 -5Z"/>
      <path fill="#54a379" d="M501 6h4v1h3v2h2v2h-2v-1h-2V8h-3V7h-2ZM519 12h3v-2h2V8h4v1h-2v2h-3v2h-4ZM505 17h3v-1h3v1h-2v1h-4Z"/>
      <path fill="#a41937" d="M511 11h5v4h5v4h-5v2h-5v-4h-2v-4h2Z"/>
      <path fill="#f44742" d="M511 11h4v4h-4ZM516 14h4v4h-4ZM512 16h3v3h-3Z"/>
      <path fill="#ffbe7b" d="M512 11h2v1h-2ZM517 14h2v1h-2ZM512 16h1v1h-1Z"/>
      ${place('spark', 491, 11)}${place('spark', 535, 12)}
    </g>
  </defs>
  <g clip-path="url(#village)">
    <path fill="url(#sky)" d="M1 0h462v26H1Z"/>
    <path fill="#aec9ef" d="${stars}"/>
    <path fill="#172d4c" d="M0 21L37 13 82 17 140 11 171 19 223 14 293 17 348 10 389 18 440 13 464 19V26H0Z"/>
    <g class="glint">${place('spark', 85, 5)}${place('spark', 271, 5)}${place('spark', 396, 6)}</g>
    <g class="glint alt">${place('spark', 146, 5)}${place('spark', 324, 5)}</g>
    ${cottages.map(([x,y], i) => place('house', x, y, roofs[i%4])).join('')}
    <path fill="#84505a" d="M211 12h9v3h12v10h-21Z"/>
    <path fill="#283147" d="M215 3h1v3h1v2h1v2h1v2h2v1h-11v-1h2v-2h1V8h1V6h1ZM219 15h13v9h-13Z"/>
    <path fill="#d4e7f0" d="M214 7h1v2h-1v2h-1v1h-2v-1h1V9h1V8h1ZM210 12h10v1h-10ZM220 12h9v1h1v1h2v1h1v1h-13Z"/>
    <path fill="#ffda76" d="M215 1h1v5h-1ZM214 2h3v1h-3ZM214 14h3v3h-3ZM214 20h3v4h-3ZM222 18h2v3h-2ZM227 18h2v3h-2Z"/>
    ${pines.map((x, i) => place('pine', x, 6 + (i * 5) % 8)).join('')}
    <path fill="#6785a6" d="M0 22q33 -3 65 0t62 0 63 0 51 1 72 -2 81 1 70 -1v5H0Z"/>
    <path fill="#d6e7f2" d="M0 23q38 -3 61 0t55 0 73 0 59 1 59 -1 68 0 89 0v3H0Z"/>
  </g>
  <use xlink:href="#holly"/><use xlink:href="#holly" transform="translate(1206 0) scale(-1 1)"/>
</g>`
}

const village = winterVillage()
let trims
function trim(id) {
  trims ??= JSON.parse(require('node:fs').readFileSync(require('node:path').join(process.cwd(), 'trim.json'), 'utf8'))
  return trims[id]
}

function renderClock(ms, theme) {
  const { local: d, theme: automatic } = profileTime(ms)
  const key = typeof theme === 'string' ? theme.replace(/-still$/, '') : ''
  const edition = key === 'auto' ? automatic : profileTime.lookup(key)
  const holiday = edition?.id === 'noel'
  const still = theme !== key
  const raw = holiday ? village : edition ? trim(edition.id) : ''
  const scene = still ? raw.replaceAll('@media(prefers-reduced-motion:reduce)', '@media all') : raw
  const h = d.getUTCHours()
  const m = d.getUTCMinutes()
  const seconds = d.getUTCSeconds() + d.getUTCMilliseconds() / 1000
  return `<svg xmlns="http://www.w3.org/2000/svg" width="727" height="27" viewBox="0 0 727 27" role="img">
  <title>${two(h)}:${two(m)} · UTC+3</title>
  <style>
    text {fill:${holiday ? '#ffe9c4' : edition?.ink || '#f5f6fb'};font:500 14.5px "SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace}
    .hours {animation:hours 86400s steps(24,end) -${m*60+seconds}s infinite}
    .minutes {animation:minutes 3600s steps(60,end) -${seconds}s infinite}
    @keyframes hours {to {transform:translateY(-624px)}}
    @keyframes minutes {to {transform:translateY(-1560px)}}
  </style>
  <defs><clipPath id="dial"><rect x="543" y="0" width="121" height="21"/></clipPath></defs>
  <g stroke="#484f5b" stroke-width="1.1">
    <rect x=".55" y="-250" width="462.9" height="276.45" rx="11.6" fill="#0c0f17"/>
    <rect x="479.55" y="-250" width="246.9" height="276.45" rx="11.6" fill="#02050a"/>
  </g>
  <path d="M1.1 -2H145V25.9H12A10.9 10.9 0 0 1 1.1 15Z" fill="#151922"/>
  <path d="M145 -2V25.9" stroke="#2c313b"/>${scene}
  <g clip-path="url(#dial)">
    ${reel('hours',550.5,24,h)}
    <text x="568" y="15">:</text>
    ${reel('minutes',576.7,60,m)}
    <text x="${edition ? 600 : 603}" y="15">· UTC+3</text>
  </g>
</svg>`
}

module.exports = function time(req, res) {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate')
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store')
  res.statusCode = 200
  res.end(req.method === 'HEAD' ? '' : renderClock(Date.now(), req.query?.theme))
}
// Reuse the identical village below the interactive editor in GitHub Pages.
module.exports.village = village
