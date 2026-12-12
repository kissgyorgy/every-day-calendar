import { months } from "../calendar"
import "./board.css"

function moveFocus(event, date) {
  const { key } = event
  const horizontal = key === "ArrowLeft" || key === "ArrowRight"
  if (!horizontal && key !== "ArrowUp" && key !== "ArrowDown") return
  event.preventDefault()
  const step = key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1
  const next = new Date(date)
  if (horizontal) {
    const month = date.getMonth() + step
    const last = new Date(date.getFullYear(), month + 1, 0).getDate()
    next.setMonth(month, Math.min(last, date.getDate()))
  } else {
    next.setDate(date.getDate() + step)
  }
  document.getElementById(`day-${next.getTime()}`)?.focus()
}

export default function Board({ days, today, marked, toggle }) {
  const year = days[0].getFullYear()
  const tabStop = year === today.getFullYear() ? today : days[0]
  return (
    <section className="board" aria-label={String(year)}>
      <div className="face">
        <div className="screws" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="labels" aria-hidden="true">
          {months.map((name) => (
            <span key={name}>{name.slice(0, 3)}</span>
          ))}
        </div>
        <div className="days">
          {days.map((date) => {
            const time = date.getTime()
            const label = `${months[date.getMonth()]} ${date.getDate()}, ${year}`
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
                  gridColumn: date.getMonth() + 1,
                  gridRow: date.getDate(),
                }}
                onClick={() => toggle(date)}
                onKeyDown={(event) => moveFocus(event, date)}
              >
                <span>{date.getDate()}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
