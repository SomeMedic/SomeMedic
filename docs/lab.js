'use strict'

const byId = id => document.getElementById(id)
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const pinned = profileTime.lookup(new URLSearchParams(location.search).get('theme'))
let active
const sunlight = lightPicker(tick)
const statusText = () => active.status
const filenames = [
  'profile.json · SomeMedic. Developer tools and AI. Editor JDE on macOS. Pet Pulse.',
  'projects.md · Yukon, a web browser built with Rust, GPUI and Chromium. JDE, a native IDE for macOS. Digital Expert, search PDFs with citations.',
  'stack.toml · Rust and GPUI for desktop. TypeScript and Python for services.',
  'pulse.svg · Pulse, the lab cat.'
]
const files = [...document.querySelectorAll('[data-file]')]

function art(name, still = false) {
  const lit = profileTime.lit(name.slice(0,-4))
  if (!lit && active.id === 'noel') return 'art/' + (still ? 'still/' : '') + name
  return 'https://somemedic-pulse-clock.vercel.app/art/' + (still ? 'still-' : '') + name + '?theme=' + active.id +
    (lit ? '&light=' + sunlight.phase : '')
}
function showArt(img, name) {
  img.previousElementSibling.srcset = art(name, true)
  img.src = art(name)
}
function updateDecor() {
  for (const name of ['orbit','holly','snow','mantel','garland']) {
    const url = art(name + '.svg', calm.matches)
    document.documentElement.style.setProperty('--' + name, 'url("' + new URL(url, document.baseURI).href + '")')
  }
}
calm.addEventListener('change',updateDecor)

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

function changeSeason(theme) {
  active = theme
  const root = document.documentElement
  root.classList.toggle('noel', theme.id === 'noel')
  root.dataset.theme = theme.id
  root.style.setProperty('--link', theme.accent)
  root.style.setProperty('--mint', theme.id === 'noel' ? '#93f6cb' : theme.accent)
  root.style.setProperty('--ink', theme.ink)
  updateDecor()
  root.classList.add('decorated')
  document.title = 'SomeMedic · ' + theme.title
  byId('message').textContent = statusText()
  byId('sprite').alt = theme.cat
  document.querySelector('#earth img').alt = theme.earth
  if (pinned) {
    byId('preview').hidden = false
    byId('preview').querySelector('span').textContent = theme.title + ' preview'
  }
  relight(false)
}

function relight(litOnly) {
  for (const img of document.querySelectorAll('picture img')) {
    const name = new URL(img.src).pathname.split('/').pop()
    if (name.endsWith('.svg') && (!litOnly || profileTime.lit(name.slice(0,-4)))) showArt(img, name)
  }
}

function tick() {
  const instant = new Date()
  const time = profileTime(instant.getTime())
  const theme = pinned || time.theme
  const changed = sunlight.sync(time)
  if (active !== theme) changeSeason(theme)
  else if (changed) relight(true)
  if (changed) byId('gallery').href = sunlight.link('themes/')
  const local = time.local
  byId('local').dateTime = instant.toISOString()
  byId('local').textContent = local.toISOString().slice(11,19) + ' · UTC+3'
}
tick()
setInterval(tick, 1000)
window.addEventListener('pageshow', tick)
document.addEventListener('visibilitychange', tick)

const replies = {
  valentine: ['A treat for two', 'Two hearts, one purr', 'Caught a paper heart!'],
  space: ['Space snacks!', 'Zero-gravity purr', 'One small leap for cats'],
  birthday: ['A birthday treat!', 'Make a wish', 'Popping balloons!'],
  cats: ['Enough for everyone!', 'A chorus of purrs', 'The yarn got away!'],
  code: ['Snacks compiled', 'Purr test passed', 'Found a bug!'],
  heart: ['A healthy snack', 'Purring in sync', 'Cardio time!'],
  halloween: ['Trick or treat!', 'Purring at the moon', 'Boo! Caught a ghost!'],
  winter: ['A warm bowl', 'Toasty paws', 'Snowball fight!'],
  spring: ['Picnic time', 'Petals on my nose', 'Caught a blossom!'],
  summer: ['Cool and crunchy', 'A sunny stretch', 'Chasing fireflies'],
  autumn: ['A pumpkin snack', 'Cozy sweater weather', 'Into the leaf pile!']
}
const actions = {
  feed: { noun:'meal', text:['Bowl licked clean','Snack approved','Purring over dinner'], noel:['A holiday feast!','One more treat?','Purring by the tree'], motion:[0,4,0,5,0,3,0] },
  pet:  { noun:'pet',  text:['Purring softly','Slow blink for you','Leaning into your hand'], noel:['Purring under the lights','Cozy in my scarf','Warm paws, slow blink'], motion:[0,-2,-3,-2,-3,0] },
  play: { noun:'game', text:['Caught the bug!','Chasing the cursor','One more round?'], noel:['Caught a snowflake!','Chasing the ribbon','One more sleigh ride?'], motion:[0,3,-12,-18,-12,2,-5,0] }
}
const key = 'somemedic.pulse.v1'
const buttons = [...document.querySelectorAll('[data-action]')]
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
  const messages = active.id === 'noel' ? event.noel :
    [replies[active.id][Object.keys(actions).indexOf(action)], ...event.text]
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
  const url = new URL(location.href)
  url.searchParams.delete('act')
  url.hash = 'pulse'
  history.replaceState(null,'',url)
  window.addEventListener('load', () => {
    byId('pulse').scrollIntoView({block:'center'})
    interact(requested)
  }, {once:true})
}
