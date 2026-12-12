import { expect, test } from "bun:test"
import { bestStreak, currentStreak, toggleDay, yearDays } from "./calendar"
import { parseDays } from "./storage"

test("the year grid includes February 29 only in leap years", () => {
  expect(yearDays(2025).length).toBe(365)
  expect(yearDays(2024).length).toBe(366)
  expect(yearDays(2024)[59]).toEqual(new Date(2024, 1, 29))
  expect(yearDays(2100)[59]).toEqual(new Date(2100, 2, 1))
})

test("saved timestamps map to one local day and toggles are year-specific", () => {
  const old = new Date(2020, 1, 29)
  const day = new Date(2024, 1, 29)
  const times = [
    old.getTime(),
    day.getTime(),
    new Date(2024, 1, 29, 14).getTime(),
  ]
  const marked = parseDays(JSON.stringify(times))
  expect(marked.size).toBe(2)
  const next = toggleDay(marked, day)
  expect([...next]).toEqual([old.getTime()])
  expect(toggleDay(next, day)).toEqual(marked)
})

test("invalid storage entries do not create phantom dates", () => {
  const time = new Date(2026, 2, 1).getTime()
  expect([...parseDays(JSON.stringify([null, time, "", 1e30]))]).toEqual([time])
  expect(parseDays("invalid").size).toBe(0)
  expect(parseDays(null).size).toBe(0)
})

test("a current streak can span years and survives until the end of today", () => {
  const marked = new Set([
    new Date(2025, 11, 31).getTime(),
    new Date(2026, 0, 1).getTime(),
  ])
  expect(currentStreak(marked, new Date(2026, 0, 2))).toBe(2)
  expect(currentStreak(marked, new Date(2026, 0, 3))).toBe(0)
})

test("the best streak can cross months but stays within the displayed year", () => {
  const marked = new Set(
    [0, 1, 2, 30, 31, 32, 33].map((day) => new Date(2025, 0, day).getTime())
  )
  expect(bestStreak(marked, yearDays(2025))).toBe(4)
  expect(bestStreak(marked, yearDays(2024))).toBe(1)
})
