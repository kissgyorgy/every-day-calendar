import { useEffect, useRef, useState } from "react"
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Flame,
} from "lucide-react"
import Board from "./components/Board"
import Settings from "./components/Settings"
import { midnight, monthDays, months, progress, toggleDay } from "./calendar"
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

function Navigation({ year, month, monthly, setMonthly, move }) {
  const period = monthly ? "month" : "year"
  return (
    <nav aria-label="Calendar navigation">
      <div className={monthly ? "period monthly" : "period"}>
        <button aria-label={`Previous ${period}`} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <strong aria-live="polite">
          {monthly && `${months[month].slice(0, 3)} `}
          {year}
        </strong>
        <button aria-label={`Next ${period}`} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="view-switch">
        <button aria-pressed={!monthly} onClick={() => setMonthly(false)}>
          Year
        </button>
        <button aria-pressed={monthly} onClick={() => setMonthly(true)}>
          Month
        </button>
      </div>
    </nav>
  )
}

export default function App() {
  const today = useToday()
  const [position, setPosition] = useState(null)
  const [marked, setMarked] = useMarkedDays()
  const [view, setView] = usePreference("calendarType", "simone")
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

  const monthly = view === "day"
  const visible = position ?? today
  const year = visible.getFullYear()
  const month = visible.getMonth()
  const days = monthly
    ? monthDays(year, month)
    : months.flatMap((_, i) => monthDays(year, i))
  const { count, streak, current } = progress(days, marked, today)
  const done = marked.has(today.getTime())

  function move(step) {
    setPosition(new Date(year, month + (monthly ? step : step * 12), 1))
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
      <section className="controls" aria-label="Calendar controls">
        <header>
          <Sunrise />
          <h1>
            Every Day <br />
            Calendar
          </h1>
        </header>
        <Navigation
          year={year}
          month={month}
          monthly={monthly}
          setMonthly={(value) => setView(value ? "day" : "simone")}
          move={move}
        />
        <div className="stats" aria-live="polite">
          <div>
            <CircleCheck />
            <strong>
              {count} <small>/ {days.length}</small>
            </strong>
            <span>Days marked</span>
          </div>
          <div>
            <Flame />
            <strong>
              {streak} <small>{streak === 1 ? "day" : "days"}</small>
            </strong>
            <span>{current ? "Current" : "Best"} streak</span>
          </div>
        </div>
        {current ? (
          <button
            className="today"
            aria-pressed={done}
            onClick={() => toggle(today)}
          >
            <Check />
            {done ? "Today marked" : "Mark today"}
            <span>
              {months[today.getMonth()].slice(0, 3)} {today.getDate()}
            </span>
          </button>
        ) : (
          <button className="today" onClick={() => setPosition(null)}>
            <CalendarDays /> Back to today
          </button>
        )}
        <Settings
          theme={theme.name}
          setTheme={setThemeName}
          color={color}
          setColor={setColor}
          muted={muted}
          toggleMute={() => setMuteSetting(String(!muted))}
        />
      </section>
      <Board
        days={days}
        today={today}
        marked={marked}
        monthly={monthly}
        toggle={toggle}
      />
    </main>
  )
}
