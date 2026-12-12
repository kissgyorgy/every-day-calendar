import { expect, test } from "bun:test"
import { monthDays, progress, toggleDay } from "./calendar"
import { parseDays } from "./storage"

test("February follows the displayed year, including century exceptions", () => {
  expect(monthDays(2025, 1).length).toBe(28)
  expect(monthDays(2024, 1).length).toBe(29)
  expect(monthDays(2100, 1).length).toBe(28)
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
  const january = monthDays(2026, 0)
  const marked = new Set([
    new Date(2025, 11, 31).getTime(),
    january[0].getTime(),
  ])
  expect(progress(january, marked, january[1])).toEqual({
    count: 1,
    streak: 2,
    current: true,
  })
  expect(progress(january, marked, january[2]).streak).toBe(0)
})

test("other periods show the longest run within the displayed dates", () => {
  const march = monthDays(2025, 2)
  const marked = new Set([8, 9, 10, 14].map((day) => march[day - 1].getTime()))
  expect(progress(march, marked, new Date(2026, 2, 1))).toEqual({
    count: 4,
    streak: 3,
    current: false,
  })
})
