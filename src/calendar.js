export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function midnight(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function monthDays(year, month) {
  const length = new Date(year, month + 1, 0).getDate()
  return Array.from({ length }, (_, i) => new Date(year, month, i + 1))
}

export function toggleDay(marked, date) {
  const next = new Set(marked)
  const time = date.getTime()
  if (!next.delete(time)) next.add(time)
  return next
}

export function progress(days, marked, today) {
  let count = 0
  let run = 0
  let best = 0
  for (const day of days) {
    if (marked.has(day.getTime())) {
      count++
      run++
      best = Math.max(best, run)
    } else {
      run = 0
    }
  }

  const current = days[0] <= today && today <= days[days.length - 1]
  if (!current) return { count, streak: best, current }

  // Keep yesterday's streak alive until today ends, including across New Year.
  const cursor = new Date(today)
  if (!marked.has(cursor.getTime())) cursor.setDate(cursor.getDate() - 1)
  let streak = 0
  while (marked.has(cursor.getTime())) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return { count, streak, current }
}
