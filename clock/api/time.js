// The GitHub profile renders an image, so use a server time origin and CSS
// steps for subsequent minutes. No scripts, location data or API requests.
const two = n => String(n).padStart(2, '0')

function reel(name, x, count, current) {
  return `<g transform="translate(${x} 0)"><g class="${name}">
    ${Array.from({ length: count }, (_, i) =>
      `<text x="0" y="${15 + i * 26}">${two((current+i) % count)}</text>`).join('')}
  </g></g>`
}

function renderClock(ms) {
  const d = new Date(ms + 3 * 3600000)
  const h = d.getUTCHours()
  const m = d.getUTCMinutes()
  const seconds = d.getUTCSeconds() + d.getUTCMilliseconds() / 1000
  return `<svg xmlns="http://www.w3.org/2000/svg" width="727" height="27" viewBox="0 0 727 27" role="img">
  <title>${two(h)}:${two(m)} · UTC+3</title>
  <style>
    text {fill:#f5f6fb;font:500 14.5px "SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace}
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
  <path d="M145 -2V25.9" stroke="#2c313b"/>
  <g clip-path="url(#dial)">
    ${reel('hours',550.5,24,h)}
    <text x="568" y="15">:</text>
    ${reel('minutes',576.7,60,m)}
    <text x="603" y="15">· UTC+3</text>
  </g>
</svg>`
}

module.exports = function time(req, res) {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate')
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store')
  res.statusCode = 200
  res.end(req.method === 'HEAD' ? '' : renderClock(Date.now()))
}
