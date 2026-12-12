import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Flame } from "lucide-react"
import Board from "./components/Board"
import Settings from "./components/Settings"
import {
  bestStreak,
  currentStreak,
  midnight,
  toggleDay,
  yearDays,
} from "./calendar"
import { useMarkedDays, usePreference } from "./storage"
import { themes } from "./themes"

function useToday() {
  const [today, setToday] = useState(() => midnight(new Date()))
  useEffect(() => {
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)
    const timer = setTimeout(
      () => setToday(midnight(new Date())),
      tomorrow - Date.now()
    )
    return () => clearTimeout(timer)
  }, [today])
  return today
}

function Sunrise() {
  return (
    <svg className="sunrise" viewBox="0 0 90 55" aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        {Array.from({ length: 19 }, (_, i) => (
          <path
            key={i}
            d={`M45 18V${i % 2 ? 9 : 2}`}
            transform={`rotate(${(i - 9) * 9.5} 45 40)`}
          />
        ))}
        <path d="M2 41h86M15 47h60M30 53h30" />
      </g>
      <path d="M27 37a18 18 0 0 1 36 0Z" fill="currentColor" />
    </svg>
  )
}

export default function App() {
  const today = useToday()
  const [selectedYear, setSelectedYear] = useState(null)
  const [marked, setMarked] = useMarkedDays()
  const [themeName, setThemeName] = usePreference(
    "calendarTheme",
    themes[0].name
  )
  const theme = themes.find(({ name }) => name === themeName) ?? themes[0]
  const [color, setColor] = usePreference("selectedColor", "")
  const [muteSetting, setMuteSetting] = usePreference("muted", "false")
  const sounds = useRef([])
  const muted = muteSetting === "true"

  useEffect(() => {
    const clips = sounds.current
    return () => {
      clips.forEach((clip) => clip.pause())
      clips.length = 0
    }
  }, [theme, muted])

  const year = selectedYear ?? today.getFullYear()
  const days = yearDays(year)
  const current = year === today.getFullYear()
  const streak = current
    ? currentStreak(marked, today)
    : bestStreak(marked, days)

  function changeYear(nextYear) {
    setSelectedYear(nextYear === today.getFullYear() ? null : nextYear)
  }

  function toggle(date) {
    setMarked(toggleDay(marked, date))
    if (muted || marked.has(date.getTime())) return

    // Let notes fade naturally without piling up sound on rapid taps.
    let sound = sounds.current.find((clip) => clip.paused)
    if (!sound) {
      if (sounds.current.length >= 3) return
      sound = new Audio(theme.sound)
      sounds.current.push(sound)
    }
    sound.currentTime = 0
    sound.play().catch(() => {})
  }

  return (
    <main data-theme={theme.name} style={{ "--light": color || undefined }}>
      <header>
        <h1>
          <Sunrise /> Every Day Calendar
        </h1>
        <nav aria-label="Year">
          <button
            aria-label="Previous year"
            onClick={() => changeYear(year - 1)}
          >
            <ChevronLeft />
          </button>
          <strong aria-live="polite">{year}</strong>
          <button aria-label="Next year" onClick={() => changeYear(year + 1)}>
            <ChevronRight />
          </button>
        </nav>
        <div className="streak" aria-live="polite">
          <Flame />
          <span>{current ? "Current" : "Best"} streak</span>
          <strong>
            {streak} {streak === 1 ? "day" : "days"}
          </strong>
        </div>
      </header>
      <Board days={days} today={today} marked={marked} toggle={toggle} />
      <Settings
        theme={theme.name}
        setTheme={setThemeName}
        color={color}
        setColor={setColor}
        muted={muted}
        toggleMute={() => setMuteSetting(String(!muted))}
      />
    </main>
  )
}
