import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, RotateCwSquare } from "lucide-react"
import { adjacentDay, months, yearDays } from "../calendar"
import "./board.css"

export default function Board({ today, marked, toggle, horizontal, onRotate }) {
  const [selectedYear, setSelectedYear] = useState(null)
  const year = selectedYear ?? today.getFullYear()
  const days = useMemo(() => yearDays(year), [year])
  const tabStop = year === today.getFullYear() ? today : days[0]
  const rotateLabel = horizontal
    ? "Rotate board to vertical"
    : "Rotate board to horizontal"

  function changeYear(nextYear) {
    setSelectedYear(nextYear === today.getFullYear() ? null : nextYear)
  }

  function moveFocus(event, date) {
    const next = adjacentDay(date, event.key, horizontal)
    if (!next) return
    event.preventDefault()
    document.getElementById(`day-${next.getTime()}`)?.focus()
  }

  return (
    <section className="board" aria-label={String(year)}>
      <div className="face">
        <div className="screws" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <header>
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
          <button
            className="rotate"
            aria-label={rotateLabel}
            title={rotateLabel}
            onClick={onRotate}
          >
            <RotateCwSquare />
            <span>Rotate</span>
          </button>
        </header>
        <div className="dates">
          <div className="labels" aria-hidden="true">
            {months.map((name) => (
              <span key={name}>{name.slice(0, 3)}</span>
            ))}
          </div>
          <div className="days">
            {days.map((date) => {
              const time = date.getTime()
              const month = date.getMonth()
              const day = date.getDate()
              const label = `${months[month]} ${day}, ${year}`
              return (
                <button
                  key={time}
                  id={`day-${time}`}
                  className="day"
                  aria-label={label}
                  title={label}
                  aria-current={time === today.getTime() ? "date" : undefined}
                  aria-pressed={marked.has(time)}
                  tabIndex={time === tabStop.getTime() ? 0 : -1}
                  style={{
                    gridColumn: horizontal ? day : month + 1,
                    gridRow: horizontal ? month + 1 : day,
                  }}
                  onClick={() => toggle(date)}
                  onKeyDown={(event) => moveFocus(event, date)}
                >
                  <span>{day}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
