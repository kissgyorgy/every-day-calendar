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

export function yearDays(year) {
  return months.flatMap((_, month) => {
    const length = new Date(year, month + 1, 0).getDate()
    return Array.from({ length }, (_, i) => new Date(year, month, i + 1))
  })
}

export function toggleDay(marked, date) {
  const next = new Set(marked)
  const time = date.getTime()
  if (!next.delete(time)) next.add(time)
  return next
}

export function adjacentDay(date, key, horizontal) {
  const across = key === "ArrowLeft" || key === "ArrowRight"
  if (!across && key !== "ArrowUp" && key !== "ArrowDown") return null

  const step = key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1
  const next = new Date(date)
  if (across === horizontal) {
    next.setDate(date.getDate() + step)
  } else {
    const month = date.getMonth() + step
    const last = new Date(date.getFullYear(), month + 1, 0).getDate()
    next.setMonth(month, Math.min(last, date.getDate()))
  }
  return next.getFullYear() === date.getFullYear() ? next : null
}
