'use strict'

const find = selector => document.querySelector(selector)
const scenes = profileTime.editions
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
let previous, scrollPosition = 0, nextTick
const sunlight = lightPicker(refresh)

function dates({start, end, id, season}) {
  if (id === 'winter') return 'Jan 31 – end of February'
  const a = months[Math.floor(start/100)-1]
  const b = months[Math.floor(end/100)-1]
  if (season) return a + ' – ' + b
  return a + ' ' + start%100 + (a === b ? '–' : ' – ' + b + ' ') + end%100
}

function collection() {
  const grid = find('.grid')
  if (!grid.childElementCount) {
    for (const t of scenes) {
      const tile = document.createElement('a')
      tile.href = '#' + t.id
      tile.className = 'tile'
      tile.style.setProperty('--accent', t.accent)
      tile.dataset.kind = t.season ? 'seasons' : 'holidays'
      tile.innerHTML = '<img width="727" height="300" alt="">' +
        '<div class="meta"><h2>' + t.title + '</h2><span></span></div><div class="date">' + dates(t) + '</div>'
      const img = tile.querySelector('img')
      img.addEventListener('error', () => { img.src = 'thumbs/' + t.id + '.jpg' }, {once:true})
      grid.append(tile)
    }
  }
  const live = profileTime(Date.now()).theme.id
  for (const tile of grid.children) {
    const img = tile.querySelector('img')
    const id = tile.hash.slice(1)
    const suffix = sunlight.phase === 'night' ? '' : '-' + sunlight.phase
    const file = id === 'birthday'
      ? 'https://somemedic-pulse-clock.vercel.app/art/still-lab.svg?theme=birthday&light=' + sunlight.phase
      : 'thumbs/' + id + suffix + '.jpg'
    if (img.getAttribute('src') !== file) img.src = file
    const badge = tile.querySelector('.meta span')
    const active = tile.hash === '#' + live
    badge.className = active ? 'live' : 'arrow'
    badge.textContent = active ? (sunlight.forced ? 'Today' : 'Live') : '↗'
  }
}

for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => {
    for (const other of document.querySelectorAll('[data-filter]')) {
      other.setAttribute('aria-pressed', String(other === button))
    }
    const filter = button.dataset.filter
    for (const tile of find('.grid').children) {
      tile.hidden = filter !== 'all' && tile.dataset.kind !== filter
    }
  })
}

// Set every URL before inserting the pictures so no automatic scene flashes first.
function showProfile(theme) {
  const template = document.createElement('template')
  template.innerHTML = profileMarkup
  applyLight(template.content,theme)
  find('article').replaceChildren(template.content)
}

function applyLight(root,theme) {
  for (const el of root.querySelectorAll('[src], [srcset], [href]')) {
    const attr = el.tagName === 'SOURCE' ? 'srcset' : el.tagName === 'IMG' ? 'src' : 'href'
    const url = new URL(el.getAttribute(attr))
    if (attr === 'href' && url.host !== 'somemedic.github.io') continue
    const still = url.searchParams.get('theme')?.endsWith('-still')
    url.searchParams.set('theme', theme.id + (still ? '-still' : ''))
    const file = url.pathname.split('/').pop().slice(0,-4)
    if (profileTime.lit(file)) url.searchParams.set('light',sunlight.phase)
    const src = attr === 'href' ? sunlight.link(url) : url.href
    if (src !== el.getAttribute(attr)) el.setAttribute(attr,src)
  }
  find('#play').href = sunlight.link('../?theme=' + theme.id + '#pulse')
}

function refresh() {
  const now = Date.now()
  const time = profileTime(now)
  const changed = sunlight.sync(time)
  find('#meet').href = sunlight.link(previous ? '../?theme=' + previous.id + '#pulse' : '../#pulse')
  if (previous && changed) applyLight(find('article'),previous)
  if (!previous) collection()
  clearTimeout(nextTick)
  nextTick = setTimeout(refresh,Math.min(time.next,time.nextLight)-now+100)
}

function show() {
  const theme = profileTime.lookup(location.hash.slice(1))
  if (!previous && theme) scrollPosition = window.scrollY
  find('#detail').hidden = !theme
  find('#collection').hidden = !!theme
  document.title = 'SomeMedic · ' + (theme ? theme.title : 'A year in the lab')
  if (!theme) {
    find('article').replaceChildren()
    if (previous) {
      if (!find('.grid').childElementCount) collection()
      const tile = find('.tile[href="#' + previous.id + '"]')
      if (!tile.hidden) tile.focus({preventScroll:true})
      window.scrollTo(0, scrollPosition)
    }
  } else {
    const index = scenes.indexOf(theme)
    const count = scenes.length
    find('#detail').style.setProperty('--accent', theme.accent)
    find('#prev').href = '#' + scenes[(index+count-1)%count].id
    find('#next').href = '#' + scenes[(index+1)%count].id
    find('#counter').textContent = (index+1) + ' / ' + count
    find('#title').textContent = theme.title
    find('#dates').textContent = dates(theme)
    sunlight.sync(profileTime(Date.now()))
    showProfile(theme)
    if (!previous) find('#title').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  previous = theme
  refresh()
}
window.addEventListener('hashchange', show)
window.addEventListener('keydown', event => {
  if (!previous || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.key === 'Escape') {
    event.preventDefault()
    find('.back').click()
    return
  }
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  // A second keystroke can arrive before the preceding hashchange updates the links.
  const index = scenes.indexOf(profileTime.lookup(location.hash.slice(1)))
  if (index < 0) return
  event.preventDefault()
  location.hash = scenes[(index + step + scenes.length) % scenes.length].id
})
window.addEventListener('pageshow', refresh)
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
show()
