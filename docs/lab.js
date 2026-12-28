'use strict'

const byId = id => document.getElementById(id)
let winter
const artPath = () => winter ? 'art/' : 'art/night/'
const statusText = () => winter ? 'Watching the snow' : 'Watching the build'
const filenames = [
  'profile.json · SomeMedic. Developer tools and AI. Editor JDE on macOS. Pet Pulse.',
  'projects.md · JDE, a native IDE for macOS. Digital Expert, search PDFs with citations.',
  'stack.toml · Rust and GPUI for desktop. TypeScript and Python for services.',
  'pulse.svg · Pulse, the lab cat.'
]
const files = [...document.querySelectorAll('[data-file]')]

function showArt(img, name) {
  const folder = artPath()
  img.previousElementSibling.srcset = folder + 'still/' + name
  img.src = folder + name
}

function selectFile(index) {
  files.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)))
  const img = byId('source')
  showArt(img, 'tab-' + index + '.svg')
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

function changeSeason(holiday) {
  winter = holiday
  document.documentElement.classList.toggle('noel', winter)
  document.title = winter ? 'SomeMedic · Christmas at the lab' : 'SomeMedic · The night shift'
  byId('message').textContent = statusText()
  byId('sprite').alt = winter ? 'Pulse in a Santa hat and scarf' : 'Pulse, a black cat with a mint collar'
  document.querySelector('#earth img').alt = winter
    ? 'A sleigh flying over a rotating Earth at night' : 'Rotating Earth with city lights at night'
  for (const img of document.querySelectorAll('picture img[src$=".svg"]')) {
    const name = img.getAttribute('src').split('/').pop()
    if (img.getAttribute('src') !== artPath() + name) showArt(img, name)
  }
}

function tick() {
  const instant = new Date()
  const time = profileTime(instant.getTime())
  if (winter !== time.winter) changeSeason(time.winter)
  const local = time.local
  byId('local').dateTime = instant.toISOString()
  byId('local').textContent = local.toISOString().slice(11,19) + ' · UTC+3'
}
tick()
setInterval(tick, 1000)
window.addEventListener('pageshow', tick)
document.addEventListener('visibilitychange', tick)

const actions = {
  feed: { noun:'meal', text:['Bowl licked clean','Snack approved','Purring over dinner'], noel:['A holiday feast!','One more treat?','Purring by the tree'], motion:[0,4,0,5,0,3,0] },
  pet:  { noun:'pet',  text:['Purring softly','Slow blink for you','Leaning into your hand'], noel:['Purring under the lights','Cozy in my scarf','Warm paws, slow blink'], motion:[0,-2,-3,-2,-3,0] },
  play: { noun:'game', text:['Caught the bug!','Chasing the cursor','One more round?'], noel:['Caught a snowflake!','Chasing the ribbon','One more sleigh ride?'], motion:[0,3,-12,-18,-12,2,-5,0] }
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
  const messages = winter ? event.noel : event.text
  byId('message').textContent = levelUp ? 'Level up!' : messages[count % messages.length]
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
    byId('message').textContent = statusText()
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
