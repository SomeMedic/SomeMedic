// Shared by the clock, the README images and the interactive lab.
// Use the profile's UTC+3 calendar regardless of the visitor's time zone.
function profileTime(ms) {
  const offset = 3 * 60 * 60 * 1000
  const local = new Date(ms + offset)
  const year = local.getUTCFullYear()
  const end = Date.UTC(year, 0, 31) - offset
  const start = Date.UTC(year, 11, 1) - offset
  const winter = ms < end || ms >= start
  const next = ms < end ? end : ms < start ? start : Date.UTC(year + 1, 0, 31) - offset
  return { local, winter, next }
}

if (typeof module !== 'undefined') module.exports = profileTime
