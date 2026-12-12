import { months } from "../calendar"
import "./board.css"

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function moveFocus(event, date, monthly) {
  const { key } = event
  const horizontal = key === "ArrowLeft" || key === "ArrowRight"
  if (!horizontal && key !== "ArrowUp" && key !== "ArrowDown") return
  event.preventDefault()
  const step = key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1
  const next = new Date(date)
  if (!monthly && horizontal) {
    const month = date.getMonth() + step
    const last = new Date(date.getFullYear(), month + 1, 0).getDate()
    next.setMonth(month, Math.min(last, date.getDate()))
  } else {
    const distance = monthly && !horizontal ? 7 : 1
    next.setDate(date.getDate() + step * distance)
  }
  document.getElementById(`day-${next.getTime()}`)?.focus()
}

export default function Board({ days, today, marked, monthly, toggle }) {
  const first = days[0]
  const year = first.getFullYear()
  const title = monthly ? `${months[first.getMonth()]} ${year}` : String(year)
  const hasToday = first <= today && today <= days[days.length - 1]
  return (
    <section
      className={`board ${monthly ? "month" : "year"}`}
      aria-label={title}
    >
      <div className="face">
        <div className="screws" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        {monthly && <strong className="month-title">{title}</strong>}
        <div className="labels" aria-hidden="true">
          {(monthly ? weekdays : months).map((name) => (
            <span key={name}>{name.slice(0, 3)}</span>
          ))}
        </div>
        <div className="days">
          {days.map((date) => {
            const time = date.getTime()
            const current = time === today.getTime()
            const label = `${months[date.getMonth()]} ${date.getDate()}, ${year}`
            return (
              <button
                key={time}
                id={`day-${time}`}
                className="day"
                aria-label={label}
                title={label}
                aria-current={current ? "date" : undefined}
                aria-pressed={marked.has(time)}
                tabIndex={(hasToday ? current : date === first) ? 0 : -1}
                style={
                  monthly
                    ? { gridColumn: ((date.getDay() + 6) % 7) + 1 }
                    : {
                        gridColumn: date.getMonth() + 1,
                        gridRow: date.getDate(),
                      }
                }
                onClick={() => toggle(date)}
                onKeyDown={(event) => moveFocus(event, date, monthly)}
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
