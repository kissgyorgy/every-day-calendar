import { useEffect, useMemo, useState } from "react"
import { midnight } from "./calendar"

export function usePreference(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? fallback
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    function sync(event) {
      if (event.key === key || event.key === null) {
        setValue(event.newValue ?? fallback)
      }
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [key, fallback])

  function save(next) {
    setValue(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // Storage can be disabled. Keep the calendar usable for this session.
    }
  }

  return [value, save]
}

export function parseDays(value) {
  const marked = new Set()
  let times
  try {
    times = JSON.parse(value)
  } catch {
    return marked
  }
  if (!Array.isArray(times)) return marked
  for (const time of times) {
    if (!Number.isFinite(time)) continue
    const date = midnight(new Date(time))
    if (Number.isFinite(date.getTime())) marked.add(date.getTime())
  }
  return marked
}

export function useMarkedDays() {
  const [stored, save] = usePreference("selectedDays", "[]")
  const days = useMemo(() => parseDays(stored), [stored])
  return [days, (next) => save(JSON.stringify([...next]))]
}
