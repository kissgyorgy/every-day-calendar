import { useState } from "react"
import { midnight } from "./calendar"

function read(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be disabled. Keep the calendar usable for this session.
  }
}

export function usePreference(key, fallback) {
  const [value, setValue] = useState(() => read(key) ?? fallback)
  return [
    value,
    (next) => {
      setValue(next)
      write(key, next)
    },
  ]
}

export function parseDays(value) {
  try {
    const times = JSON.parse(value)
    return new Set(times.map((time) => midnight(new Date(time)).getTime()))
  } catch {
    return new Set()
  }
}

export function useMarkedDays() {
  const [days, setDays] = useState(() => parseDays(read("selectedDays")))
  return [
    days,
    (next) => {
      setDays(next)
      write("selectedDays", JSON.stringify([...next]))
    },
  ]
}
