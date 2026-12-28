'use strict'

const find = selector => document.querySelector(selector)
const scenes = profileTime.editions
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
let previous, scrollPosition = 0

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
      tile.innerHTML = '<img width="727" height="300" alt="" src="thumbs/' + t.id + '.jpg">' +
        '<div class="meta"><h2>' + t.title + '</h2><span></span></div><div class="date">' + dates(t) + '</div>'
      if (t.id === 'birthday') {
        // The candle count in the still SVG advances every year.
        const cake = tile.querySelector('img')
        cake.addEventListener('error', () => { cake.src = 'thumbs/birthday.jpg' }, {once:true})
        cake.src = 'https://somemedic-pulse-clock.vercel.app/art/still-lab.svg?theme=birthday'
      }
      grid.append(tile)
    }
  }
  const live = profileTime(Date.now()).theme.id
  for (const tile of grid.children) {
    const badge = tile.querySelector('.meta span')
    const active = tile.hash === '#' + live
    badge.className = active ? 'live' : 'arrow'
    badge.textContent = active ? 'Live' : '↗'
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
  for (const el of template.content.querySelectorAll('[src], [srcset], [href]')) {
    const attr = el.tagName === 'SOURCE' ? 'srcset' : el.tagName === 'IMG' ? 'src' : 'href'
    const url = new URL(el.getAttribute(attr))
    if (attr === 'href' && url.host !== 'somemedic.github.io') continue
    const still = url.searchParams.get('theme') === 'auto-still'
    url.searchParams.set('theme', theme.id + (still ? '-still' : ''))
    el.setAttribute(attr, url.href)
  }
  find('article').replaceChildren(template.content)
}

function show() {
  const theme = profileTime.lookup(location.hash.slice(1))
  if (!previous && theme) scrollPosition = window.scrollY
  find('#detail').hidden = !theme
  find('#collection').hidden = !!theme
  document.title = 'SomeMedic · ' + (theme ? theme.title : 'A year in the lab')
  if (!theme) {
    find('article').replaceChildren()
    collection()
    if (previous) {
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
    find('#play').href = '../?theme=' + theme.id + '#pulse'
    showProfile(theme)
    if (!previous) find('#title').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  previous = theme
}
window.addEventListener('hashchange', show)
window.addEventListener('keydown', event => {
  if (!previous || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const target = {ArrowRight:'#next', ArrowLeft:'#prev', Escape:'.back'}[event.key]
  if (target) {
    event.preventDefault()
    find(target).click()
  }
})
window.addEventListener('pageshow', () => { if (!previous) collection() })
document.addEventListener('visibilitychange', () => { if (!document.hidden && !previous) collection() })
show()
