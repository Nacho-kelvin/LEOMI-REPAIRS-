// Booking rules. Change hours or lead times here and the calendar, the time slots and the
// submit-time check all follow. Dates are plain 'YYYY-MM-DD' strings in business time.
export const BUSINESS_TZ = 'Africa/Nairobi' // East Africa Time (UTC+3, no daylight saving)

// Index = JavaScript weekday (0 = Sunday ... 6 = Saturday). Every day is open 7:00 AM to 10:00 PM.
const DAY = { open: '07:00', close: '22:00' }
export const BUSINESS_HOURS = [DAY, DAY, DAY, DAY, DAY, DAY, DAY]

export const SLOT_MINUTES = 60 // length of one visit window; the last window must end by closing time
export const MIN_LEAD_MINUTES = 60 // same-day requests need at least this much notice
export const MAX_DAYS_AHEAD = 60

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const pad = (n) => String(n).padStart(2, '0')
const toMinutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }

export const toDateStr = (y, m0, d) => `${y}-${pad(m0 + 1)}-${pad(d)}`
export function parseDateStr(s) {
  const [y, m, d] = s.split('-').map(Number)
  return { y, m: m - 1, d }
}
export function weekday(s) {
  const { y, m, d } = parseDateStr(s)
  return new Date(Date.UTC(y, m, d)).getUTCDay()
}
export function addDays(s, n) {
  const { y, m, d } = parseDateStr(s)
  const dt = new Date(Date.UTC(y, m, d + n))
  return toDateStr(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate())
}

/** The current date and minutes-since-midnight in the business timezone, whatever the visitor's own timezone is. */
export function nowInBusinessTz(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BUSINESS_TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t) => Number(parts.find((p) => p.type === t).value)
  return { date: toDateStr(get('year'), get('month') - 1, get('day')), minutes: get('hour') * 60 + get('minute') }
}

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
}
export function formatDateLong(s) {
  const { y, m, d } = parseDateStr(s)
  return `${DAY_NAMES[weekday(s)]} ${d} ${MONTH_NAMES[m]} ${y}`
}
export function formatDateShort(s) {
  const { m, d } = parseDateStr(s)
  return `${DAY_NAMES[weekday(s)]} ${d} ${MONTH_NAMES[m]}`
}

/** All visit windows for a date. `available` is false for windows that have already passed or are too soon. */
export function slotsFor(dateStr, now) {
  const hours = BUSINESS_HOURS[weekday(dateStr)]
  if (!hours) return []
  const open = toMinutes(hours.open)
  const close = toMinutes(hours.close)
  const out = []
  for (let start = open; start + SLOT_MINUTES <= close; start += SLOT_MINUTES) {
    const time = `${pad(Math.floor(start / 60))}:${pad(start % 60)}`
    const tooSoon = dateStr < now.date || (dateStr === now.date && start < now.minutes + MIN_LEAD_MINUTES)
    out.push({ time, label: formatTime(time), available: !tooSoon })
  }
  return out
}

export const lastBookableDate = (now) => addDays(now.date, MAX_DAYS_AHEAD)

/** Returns an error message, or '' when the date and time can be requested. */
export function validateBooking(dateStr, timeStr, now) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || '') || !/^\d{2}:\d{2}$/.test(timeStr || '')) return 'Please choose a date and a time.'
  if (dateStr < now.date || dateStr > lastBookableDate(now)) return 'Please choose a date within the next 60 days.'
  const slot = slotsFor(dateStr, now).find((s) => s.time === timeStr)
  if (!slot) return `That time is outside our opening hours (${formatTime(BUSINESS_HOURS[weekday(dateStr)].open)} to ${formatTime(BUSINESS_HOURS[weekday(dateStr)].close)}).`
  if (!slot.available) return 'That time has already passed or is too soon. Please pick a later time.'
  return ''
}

/** Month grid starting on Monday. Returns { blanks, days } for a year and 0-based month. */
export function monthGrid(y, m0) {
  const first = toDateStr(y, m0, 1)
  const count = new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate()
  return { blanks: (weekday(first) + 6) % 7, days: Array.from({ length: count }, (_, i) => toDateStr(y, m0, i + 1)) }
}
