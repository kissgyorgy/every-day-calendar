import { useMemo } from "react"
import { adjacentDay, months, yearDays } from "../calendar"
import "./board.css"

export default function Board({ today, marked, toggle, horizontal }) {
  const year = today.getFullYear()
  const days = useMemo(() => yearDays(year), [year])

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
        <header>{year}</header>
        <div className="dates">
          <div className="labels" aria-hidden="true">
            {months.map((name) => (
              <span key={name}>{name.slice(0, 3)}</span>
            ))}
          </div>
          <div className="days">
            {days.map((date) => {
              const time = date.getTime()
              const current = time === today.getTime()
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
                  aria-current={current ? "date" : undefined}
                  aria-pressed={marked.has(time)}
                  tabIndex={current ? 0 : -1}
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
