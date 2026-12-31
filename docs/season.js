// The profile, clock, interactive lab and gallery all share this UTC+3 calendar.
// The four seasons fill the days between special editions. Dates are inclusive.
const editions = [
  ['valentine', 'Valentine’s Day', 212, 215, '#ff9cbe', '#e85a91', '#fff0df', 'Two hearts', 'Pulse with a white cat', 'Two hearts in orbit'],
  ['space', 'Cosmonautics Day', 408, 415, '#91e7ff', '#9e7cff', '#ecfbff', 'In zero gravity', 'Pulse in a space suit', 'Satellites over Earth'],
  ['birthday', 'GitHub anniversary', 711, 713, '#ffd081', '#ff79b2', '#fff7de', 'Birthday wishes', 'Pulse in a party hat', 'Fireworks over Earth'],
  ['cats', 'International Cat Day', 805, 810, '#ffc68c', '#fe8557', '#fff3d5', 'Keyboard takeover', 'Pulse and the cats', 'A ball of yarn in space'],
  ['code', 'Programmer’s Day', 910, 915, '#6affdd', '#e15cff', '#ecfff8', 'Build passed', 'Pulse in pixel shades', 'A luminous wireframe Earth'],
  ['heart', 'World Heart Day', 927, 930, '#ff8f9e', '#5adedb', '#f4fbff', 'Steady rhythm', 'Pulse in a white coat', 'Earth linked by a heartbeat'],
  ['halloween', 'Halloween', 1015, 1031, '#ffad61', '#ac6aff', '#fff2d6', 'Chasing ghosts', 'Pulse in a witch hat', 'A witch flying across the globe'],
  ['noel', 'Christmas & New Year', 1201, 130, '#ffcf83', '#cc3745', '#fff7e5', 'Watching the snow', 'Pulse in a Santa hat and scarf', 'A sleigh over the Earth at night'],
  ['winter', 'Winter', 1201, 229, '#a8e4ff', '#67aacb', '#edf8ff', 'Frosty whiskers', 'Pulse on a winter night', 'Earth in the snow'],
  ['spring', 'Spring', 301, 531, '#ffb8d0', '#8ce8b8', '#fff4ef', 'Petal patrol', 'Pulse in the blossoms', 'Spring blossoms around Earth'],
  ['summer', 'Summer', 601, 831, '#fce375', '#68e9aa', '#fffad8', 'Finding fireflies', 'Pulse on a summer evening', 'Earth lit by fireflies'],
  ['autumn', 'Autumn', 901, 1130, '#ffbb6d', '#d86544', '#fff1d6', 'Chasing leaves', 'Pulse among autumn leaves', 'Autumn leaves around Earth']
].map(([id, title, start, end, accent, secondary, ink, status, cat, earth], i) =>
  ({id, title, start, end, accent, secondary, ink, status, cat, earth, season:i >= 8}))

const byTheme = Object.fromEntries(editions.map(item => [item.id, item]))
const offset = 3 * 3600000

const lights = ['dawn','day','sunset','dusk','night']
const minute = 60000
const day = 1440 * minute

// Artistic daylight in UTC+3. The longest days are in June. Round the shift
// to a quarter hour so transitions have predictable, readable local times.
function schedule(midnight) {
  const solstice = Date.UTC(new Date(midnight).getUTCFullYear(), 5, 21)
  const shift = 15 * Math.round(8 * Math.cos(2 * Math.PI * (midnight - solstice) / (365.2425 * day)))
  return [330-shift, 450-shift, 1050+shift, 1140+shift, 1230+shift]
}

function daylight(local) {
  const midnight = Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate())
  const times = schedule(midnight)
  const elapsed = (local.getTime()-midnight)/minute
  const index = times.findLastIndex(t => elapsed >= t)
  const light = index < 0 ? 'night' : lights[index]
  const until = times[index+1] ?? 1440 + schedule(midnight+day)[0]
  return {light, nextLight:midnight + until*minute - offset}
}

function profileTime(ms) {
  const local = new Date(ms + offset)
  const year = local.getUTCFullYear()
  const date = (local.getUTCMonth()+1)*100 + local.getUTCDate()
  const theme = editions.find(({start, end}) =>
    start <= end ? date >= start && date <= end : date >= start || date <= end)
  // Recheck as soon as the current edition ends or the next holiday starts.
  const boundary = (y, md, days=0) => Date.UTC(y, Math.floor(md/100)-1, md%100+days) - offset
  const endYear = year + Number(theme.end < date)
  let next = boundary(endYear, theme.end === 229 ? 301 : theme.end, theme.end === 229 ? 0 : 1)
  if (theme.season) {
    for (const other of editions) {
      if (!other.season && other.start > date) next = Math.min(next, boundary(year, other.start))
    }
  }
  return { local, theme, next, ...daylight(local) }
}

profileTime.lights = lights
profileTime.lit = name => /^(?:still-)?(?:lab|yukon|(?:ide|expert)(?:-scene)?)$/.test(name)
profileTime.editions = editions
profileTime.lookup = key => typeof key === 'string' && Object.hasOwn(byTheme, key) ? byTheme[key] : null
profileTime.anniversary = local => local.getUTCFullYear() - 2023
if (typeof module !== 'undefined') module.exports = profileTime
