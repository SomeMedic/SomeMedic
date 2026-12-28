'use strict'

const byId = id => document.getElementById(id)
const filenames = [
  'profile.json · SomeMedic. Developer tools and AI. Editor JDE on macOS. Pet Pulse.',
  'projects.md · JDE, a native IDE for macOS. Digital Expert, search PDFs with citations.',
  'stack.toml · Rust and GPUI for desktop. TypeScript and Python for services.',
  'pulse.svg · Pulse, the cat watching the snow.'
]
const files = [...document.querySelectorAll('[data-file]')]

function selectFile(index) {
  files.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)))
  const img = byId('source')
  img.previousElementSibling.srcset = `art/still/tab-${index}.svg`
  img.src = `art/tab-${index}.svg`
  img.alt = filenames[index]
}
files.forEach((btn, index) => {
  btn.addEventListener('click', () => selectFile(index))
  btn.addEventListener('keydown', event => {
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const step = ['ArrowDown','ArrowRight'].includes(event.key) ? 1 : -1
    const next = (index + step + files.length) % files.length
    selectFile(next)
    files[next].focus()
  })
})

function tick() {
  const instant = new Date()
  const local = new Date(instant.getTime() + 10800000)
  byId('local').dateTime = instant.toISOString()
  byId('local').textContent = local.toISOString().slice(11,19) + ' · UTC+3'
}
tick()
setInterval(tick, 1000)

const actions = {
  feed: { noun:'meal', text:['A holiday feast!','One more treat?','Purring by the tree'], motion:[0,4,0,5,0,3,0] },
  pet:  { noun:'pet',  text:['Purring under the lights','Cozy in my scarf','Warm paws, slow blink'], motion:[0,-2,-3,-2,-3,0] },
  play: { noun:'game', text:['Caught a snowflake!','Chasing the ribbon','One more sleigh ride?'], motion:[0,3,-12,-18,-12,2,-5,0] }
}
const key = 'somemedic.pulse.v1'
const buttons = [...document.querySelectorAll('[data-action]')]
const calm = matchMedia('(prefers-reduced-motion: reduce)')
let counts = {feed:0, pet:0, play:0}
let timer
function read() {
  try {
    const state = JSON.parse(localStorage.getItem(key))
    for (const action of Object.keys(actions)) {
      const n = state?.[action]
      if (Number.isSafeInteger(n) && n >= 0 && n < 100000000) counts[action] = n
    }
  } catch {
    byId('storage').textContent = 'This visit only'
  }
}
function showStats() {
  let sum = 0
  for (const [action, n] of Object.entries(counts)) {
    sum += n
    byId(action).textContent = `${n} ${actions[action].noun}${n === 1 ? '' : 's'}`
  }
  const level = Math.floor(sum / 12) + 1
  const points = sum % 12
  byId('level').textContent = 'Level ' + level
  document.querySelector('progress').value = points
  byId('xp').textContent = points + ' / 12 XP'
  return points
}
function interact(action) {
  if (!Object.hasOwn(actions,action)) return
  read()
  const event = actions[action]
  const count = counts[action]++
  try { localStorage.setItem(key, JSON.stringify(counts)) }
  catch { byId('storage').textContent = 'This visit only' }
  const levelUp = showStats() === 0
  byId('message').textContent = levelUp ? 'Level up!' : event.text[count % event.text.length]
  buttons.forEach(b => b.classList.toggle('active',b.dataset.action === action))
  if (!calm.matches) {
    const sprite = byId('sprite')
    const heart = byId('reward')
    const trace = document.querySelector('.trace')
    for (const el of [sprite,heart,trace]) el.getAnimations().forEach(a => a.cancel())
    sprite.animate(event.motion.map(y => ({transform:`translateY(${y}px)`})), {duration:850,easing:'ease-in-out'})
    heart.animate([
      {transform:'translate(10px, 0)',opacity:0},
      {transform:'translate(16px, -15px)',opacity:1,offset:.25},
      {transform:'translate(10px, -41px)',opacity:0}
    ], {duration:1200,easing:'ease-out'})
    trace.animate([{filter:'brightness(1)'},{filter:'brightness(1.8)'},{filter:'brightness(1)'}],{duration:620,iterations:2})
  }
  clearTimeout(timer)
  timer = setTimeout(() => {
    buttons.forEach(b => b.classList.remove('active'))
    byId('message').textContent = 'Watching the snow'
  }, 5500)
}
buttons.forEach(b => b.addEventListener('click', () => interact(b.dataset.action)))
window.addEventListener('storage', e => {
  if(e.key === key) { read(); showStats() }
})
read()
showStats()
const requested = new URLSearchParams(location.search).get('act')
if (Object.hasOwn(actions,requested)) {
  history.replaceState(null,'',location.pathname + '#pulse')
  window.addEventListener('load', () => {
    byId('pulse').scrollIntoView({block:'center'})
    interact(requested)
  }, {once:true})
}
