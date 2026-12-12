import { expect, test } from "bun:test"
import { adjacentDay, toggleDay, yearDays } from "./calendar"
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

test("arrow keys follow the orientation of days and months", () => {
  const date = new Date(2026, 2, 8)
  const nextDay = new Date(2026, 2, 9)
  const nextMonth = new Date(2026, 3, 8)
  expect(adjacentDay(date, "ArrowRight", true)).toEqual(nextDay)
  expect(adjacentDay(date, "ArrowDown", true)).toEqual(nextMonth)
  expect(adjacentDay(date, "ArrowRight", false)).toEqual(nextMonth)
  expect(adjacentDay(date, "ArrowDown", false)).toEqual(nextDay)
})

test("keyboard navigation respects shorter months and year boundaries", () => {
  const march = new Date(2024, 2, 31)
  const february = new Date(2024, 1, 29)
  expect(adjacentDay(march, "ArrowUp", true)).toEqual(february)
  expect(adjacentDay(march, "ArrowLeft", false)).toEqual(february)
  expect(adjacentDay(new Date(2024, 0, 1), "ArrowLeft", true)).toBe(null)
  expect(adjacentDay(new Date(2024, 11, 31), "ArrowDown", false)).toBe(null)
})
