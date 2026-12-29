'use strict'

// A preview lives only in the URL. Auto always uses the profile clock.
function lightPicker(onInput) {
  const icons = {
    auto: '<circle cx="10" cy="10" r="7.2"/><path d="M10 5.8V10l3 2"/>',
    dawn: '<path d="M2 15h16M4 18h12M5 15a5 5 0 0 1 10 0M10 7V2m-2.5 2.5L10 2l2.5 2.5M3 8l1.6 1.6M17 8l-1.6 1.6"/>',
    day: '<circle cx="10" cy="10" r="4.2"/><path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.6 3.6 5 5M15 15l1.4 1.4M3.6 16.4 5 15M15 5l1.4-1.4"/>',
    sunset: '<path d="M2 15h16M4 18h12M5 15a5 5 0 0 1 10 0M10 2v5M7.5 4.5 10 7l2.5-2.5M3 8l1.6 1.6M17 8l-1.6 1.6"/>',
    dusk: '<path d="M2 14h16M5 17h10M3 11l3-3 4 4 2-2 3 4M15 2v5m-2.5-2.5h5M6 3v2M5 4h2"/>',
    night: '<path d="M17.3 12.5A7.6 7.6 0 0 1 7.5 2.7a7.65 7.65 0 1 0 9.8 9.8ZM14 3v5m-2.5-2.5h5"/>'
  }
  const buttons = []
  const title = s => s.charAt(0).toUpperCase() + s.slice(1)
  for (const group of document.querySelectorAll('.light-picker')) {
    for (const name of ['auto', ...profileTime.lights]) {
      const el = document.createElement('button')
      el.type = 'button'
      el.dataset.time = name
      el.innerHTML = `<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">${icons[name]}</svg>${title(name)}`
      el.addEventListener('click', () => {
        const url = new URL(location.href)
        if (name === 'auto') url.searchParams.delete('light')
        else url.searchParams.set('light',name)
        history.replaceState(history.state,'',url)
        onInput()
      })
      group.append(el)
      buttons.push(el)
    }
  }
  let phase, forced, current
  return {
    get phase() { return phase },
    get forced() { return forced },
    sync(time) {
      const param = new URLSearchParams(location.search).get('light')
      const preview = profileTime.lights.includes(param) ? param : null
      if (time.light === current && preview === forced) return false
      forced = preview
      current = time.light
      phase = forced || current
      document.documentElement.dataset.light = phase
      for (const button of buttons) {
        const name = button.dataset.time
        button.setAttribute('aria-pressed',String(name === (forced || 'auto')))
        button.title = name === 'auto' ? 'Live · ' + title(current) + ' (UTC+3)' : 'Preview ' + name
        button.classList.toggle('now', !forced && name === current)
      }
      return true
    },
    link(href) {
      const url = new URL(href, location.href)
      if (forced) url.searchParams.set('light',forced)
      else url.searchParams.delete('light')
      return url.href
    }
  }
}
